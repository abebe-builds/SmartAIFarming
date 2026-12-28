import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { API_BASE_URL } from "@/lib/api";
import {
  TOKEN_STORAGE_KEY,
  clearStoredToken,
  getStoredToken,
  isValidAuthUser,
  parseJsonSafe,
  setStoredToken,
  type AuthUser,
} from "@/lib/auth";

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  authError: string | null;
  signInWithToken: (token: string) => Promise<{ ok: boolean; error?: string }>;
  refreshSession: () => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  const requestIdRef = useRef(0);

  const clearSession = useCallback(() => {
    clearStoredToken();
    setToken(null);
    setUser(null);
    setAuthError(null);
    setIsLoading(false);
  }, []);

  const verifyToken = useCallback(
    async (candidateToken: string): Promise<{ ok: boolean; error?: string }> => {
      const requestId = ++requestIdRef.current;
      setIsLoading(true);
      setAuthError(null);

      try {
        const response = await fetch(`${API_BASE_URL}/api/auth/profile`, {
          headers: {
            Authorization: `Bearer ${candidateToken}`,
          },
        });

        const data = await parseJsonSafe<AuthUser & { message?: string }>(response);

        if (requestId !== requestIdRef.current) {
          return { ok: false };
        }

        if (response.status === 401 || response.status === 403) {
          clearSession();
          return {
            ok: false,
            error: data?.message || "Your session is invalid or has expired. Please sign in again.",
          };
        }

        if (!response.ok) {
          const message = data?.message || "Unable to verify your session right now.";
          setToken(candidateToken);
          setUser(null);
          setAuthError(message);
          setIsLoading(false);
          return { ok: false, error: message };
        }

        if (!isValidAuthUser(data)) {
          clearSession();
          return {
            ok: false,
            error: "Received an invalid profile response. Please sign in again.",
          };
        }

        setStoredToken(candidateToken);
        setToken(candidateToken);
        setUser(data);
        setAuthError(null);
        setIsLoading(false);
        return { ok: true };
      } catch {
        if (requestId !== requestIdRef.current) {
          return { ok: false };
        }

        const message = "Unable to reach the authentication server. Please check your connection.";
        setToken(candidateToken);
        setUser(null);
        setAuthError(message);
        setIsLoading(false);
        return { ok: false, error: message };
      }
    },
    [clearSession]
  );

  const refreshSession = useCallback(async () => {
    const stored = getStoredToken();
    if (!stored) {
      requestIdRef.current++;
      clearSession();
      return;
    }
    await verifyToken(stored);
  }, [clearSession, verifyToken]);

  const signInWithToken = useCallback(
    async (newToken: string) => {
      if (!newToken || !newToken.trim()) {
        return { ok: false, error: "Invalid authentication token received." };
      }
      const trimmed = newToken.trim();
      setStoredToken(trimmed);
      return await verifyToken(trimmed);
    },
    [verifyToken]
  );

  const logout = useCallback(() => {
    requestIdRef.current++;
    clearSession();
  }, [clearSession]);

  useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  // Keep auth state synchronized across browser tabs
  useEffect(() => {
    if (typeof window === "undefined") return;

    const onStorage = (event: StorageEvent) => {
      if (event.key !== TOKEN_STORAGE_KEY && event.key !== null) return;
      void refreshSession();
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [refreshSession]);

  const isAuthenticated = Boolean(token && user && !authError);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        isLoading,
        authError,
        signInWithToken,
        refreshSession,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
