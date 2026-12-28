import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { AuthShell } from "@/pages/auth/AuthShell";
import { API_BASE_URL } from "@/lib/api";
import { parseJsonSafe } from "@/lib/auth";
import { useAuth } from "@/components/AuthProvider";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Login — Smart AI Farming" }] }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const { signInWithToken } = useAuth();
  const [loading, setLoading] = useState(false);
  return (
    <AuthShell
      botanical
      title="Welcome back"
      subtitle="Sign in to your Smart AI Farming workspace."
      footer={
        <>
          Don't have an account?{" "}
          <Link to="/register" className="font-semibold text-primary transition-colors hover:text-water hover:underline">
            Create one
          </Link>
        </>
      }
    >
      <form
        className="space-y-4"
        onSubmit={async (e) => {
          e.preventDefault();
          setLoading(true);
          const form = new FormData(e.currentTarget);

          const email = String(form.get("email") ?? "").trim();
          const password = String(form.get("password") ?? "");

          if (!email || !password) {
            toast.error("Email and password are required");
            setLoading(false);
            return;
          }

          try {
            const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                email,
                password,
              }),
            });

            const data = await parseJsonSafe<{ message?: string; token?: string }>(response);

            if (!response.ok) {
              throw new Error(data?.message || "Invalid email or password");
            }

            if (!data?.token) {
              throw new Error("Authentication token was not returned by the server");
            }

            const session = await signInWithToken(data.token);
            if (!session.ok) {
              throw new Error(session.error || "Unable to initialize session");
            }

            navigate({
              to: "/app/dashboard",
              replace: true,
            });
          } catch (error) {
            if (error instanceof Error) {
              toast.error(error.message);
            } else {
              toast.error("Login failed");
            }
          } finally {
            setLoading(false);
          }
        }}
      >
        <div className="space-y-1.5">
          <Label>Email</Label>
          <Input
            type="email"
            name="email"
            required
            placeholder="you@farm.io"
            className="h-11 glass"
          />
        </div>
        <div className="space-y-1.5">
          <Label>Password</Label>
          <Input
            type="password"
            name="password"
            required
            placeholder="••••••••"
            className="h-11 glass"
          />
        </div>
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-muted-foreground">
            <Checkbox /> Remember me
          </label>
          <Link to="/forgot-password" className="font-medium text-primary transition-colors hover:text-water hover:underline">
            Forgot password?
          </Link>
        </div>
        <Button
          disabled={loading}
          className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary-hover"
        >
          {loading ? "Signing in…" : "Sign in"}
        </Button>
      </form>
    </AuthShell>
  );
}
