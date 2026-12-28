import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { AuthShell } from "@/pages/auth/AuthShell";
import { API_BASE_URL } from "@/lib/api";
import { parseJsonSafe } from "@/lib/auth";
import { toast } from "sonner";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Create account — Smart AI Farming" }] }),
  component: RegisterPage,
});

function RegisterPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  return (
    <AuthShell
      botanical
      title="Create your account"
      subtitle="Start running AI predictions on your farm in minutes."
      footer={
        <>
          Already a member?{" "}
          <Link to="/login" className="font-semibold text-primary transition-colors hover:text-water hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form
        className="space-y-4"
        onSubmit={async (e) => {
          e.preventDefault();

          const form = new FormData(e.currentTarget);

          const name = String(form.get("name") ?? "").trim();
          const email = String(form.get("email") ?? "").trim();
          const password = String(form.get("password") ?? "");
          const confirm = String(form.get("confirm") ?? "");

          if (!name || !email || !password) {
            toast.error("Name, email, and password are required");
            return;
          }

          if (password.length < 6) {
            toast.error("Password must be at least 6 characters");
            return;
          }

          if (password !== confirm) {
            toast.error("Passwords do not match");
            return;
          }

          setLoading(true);

          try {
            const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                name,
                email,
                password,
              }),
            });

            const data = await parseJsonSafe<{ message?: string }>(response);

            if (!response.ok) {
              throw new Error(data?.message || "Registration failed");
            }

            toast.success(data?.message || "User registered successfully");

            navigate({
              to: "/login",
            });
          } catch (error) {
            if (error instanceof Error) {
              toast.error(error.message);
            } else {
              toast.error("Registration failed");
            }
          } finally {
            setLoading(false);
          }
        }}
      >
        <div className="space-y-1.5">
          <Label>Full name</Label>
          <Input name="name" required placeholder="Anita Reddy" className="h-11 glass" />
        </div>
        <div className="space-y-1.5">
          <Label>Email</Label>
          <Input
            name="email"
            type="email"
            required
            placeholder="you@farm.io"
            className="h-11 glass"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label>Password</Label>
            <Input
              name="password"
              type="password"
              required
              placeholder="••••••••"
              className="h-11 glass"
            />
          </div>
          <div className="space-y-1.5">
            <Label>Confirm</Label>
            <Input
              name="confirm"
              type="password"
              required
              placeholder="••••••••"
              className="h-11 glass"
            />
          </div>
        </div>
        <Button
          disabled={loading}
          className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary-hover"
        >
          {loading ? "Creating…" : "Create account"}
        </Button>
      </form>
    </AuthShell>
  );
}
