import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type ThemeMode = "dark" | "light";

const STORAGE_KEYS = {
  theme: "saf_theme",
  compact: "saf_compact",
  emailAlerts: "saf_email_alerts",
  pushNotifications: "saf_push_notifications",
} as const;

type PreferencesContextValue = {
  theme: ThemeMode;
  compact: boolean;
  emailAlerts: boolean;
  pushNotifications: boolean;
  setTheme: (theme: ThemeMode) => void;
  setCompact: (compact: boolean) => void;
  setEmailAlerts: (enabled: boolean) => void;
  setPushNotifications: (enabled: boolean) => void;
};

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

function readStorage(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

function applyDocumentPreferences(theme: ThemeMode, compact: boolean) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.classList.toggle("light", theme === "light");
  root.setAttribute("data-theme", theme);
  root.setAttribute("data-compact", compact ? "true" : "false");
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("dark");
  const [compact, setCompactState] = useState(false);
  const [emailAlerts, setEmailAlertsState] = useState(true);
  const [pushNotifications, setPushNotificationsState] = useState(true);

  useEffect(() => {
    const savedTheme = readStorage(STORAGE_KEYS.theme);
    const nextTheme: ThemeMode = savedTheme === "light" ? "light" : "dark";
    const nextCompact = readStorage(STORAGE_KEYS.compact) === "true";
    const savedEmail = readStorage(STORAGE_KEYS.emailAlerts);
    const savedPush = readStorage(STORAGE_KEYS.pushNotifications);

    setThemeState(nextTheme);
    setCompactState(nextCompact);
    setEmailAlertsState(savedEmail === null ? true : savedEmail === "true");
    setPushNotificationsState(savedPush === null ? true : savedPush === "true");
    applyDocumentPreferences(nextTheme, nextCompact);
  }, []);

  const setTheme = useCallback(
    (next: ThemeMode) => {
      setThemeState(next);
      writeStorage(STORAGE_KEYS.theme, next);
      applyDocumentPreferences(next, compact);
    },
    [compact],
  );

  const setCompact = useCallback(
    (next: boolean) => {
      setCompactState(next);
      writeStorage(STORAGE_KEYS.compact, String(next));
      applyDocumentPreferences(theme, next);
    },
    [theme],
  );

  const setEmailAlerts = useCallback((next: boolean) => {
    setEmailAlertsState(next);
    writeStorage(STORAGE_KEYS.emailAlerts, String(next));
  }, []);

  const setPushNotifications = useCallback((next: boolean) => {
    setPushNotificationsState(next);
    writeStorage(STORAGE_KEYS.pushNotifications, String(next));
  }, []);

  return (
    <PreferencesContext.Provider
      value={{
        theme,
        compact,
        emailAlerts,
        pushNotifications,
        setTheme,
        setCompact,
        setEmailAlerts,
        setPushNotifications,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error("usePreferences must be used within PreferencesProvider");
  }
  return ctx;
}
