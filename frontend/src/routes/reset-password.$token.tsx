import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { AuthShell } from "@/pages/auth/AuthShell";
import { API_BASE_URL } from "@/lib/api";
import { parseJsonSafe } from "@/lib/auth";
import { toast } from "sonner";

export const Route = createFileRoute("/reset-password/$token")({
  head: () => ({ meta: [{ title: "Set new password — Smart AI Farming" }] }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const { token } = Route.useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  return (
    <AuthShell
      title="Set a new password"
      subtitle="Enter and confirm your new password below."
      footer={
        <>
          Remembered it?{" "}
          <Link to="/login" className="font-semibold text-primary transition-colors hover:text-water hover:underline">
            Back to login
          </Link>
        </>
      }
    >
      <form
        className="space-y-4"
        onSubmit={async (e) => {
          e.preventDefault();

          const form = new FormData(e.currentTarget);
          const password = String(form.get("password") ?? "");
          const confirm = String(form.get("confirm") ?? "");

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
            const response = await fetch(
              `${API_BASE_URL}/api/auth/reset-password/${encodeURIComponent(token)}`,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  password,
                }),
              }
            );

            const data = await parseJsonSafe<{ message?: string }>(response);

            if (!response.ok) {
              throw new Error(data?.message || "Failed to reset password");
            }

            toast.success(data?.message || "Password reset successful");

            navigate({
              to: "/login",
              replace: true,
            });
          } catch (error) {
            if (error instanceof Error) {
              toast.error(error.message);
            } else {
              toast.error("Failed to reset password");
            }
          } finally {
            setLoading(false);
          }
        }}
      >
        <div className="space-y-1.5">
          <Label>New password</Label>
          <Input
            name="password"
            type="password"
            required
            placeholder="••••••••"
            className="h-11 glass"
          />
        </div>
        <div className="space-y-1.5">
          <Label>Confirm password</Label>
          <Input
            name="confirm"
            type="password"
            required
            placeholder="••••••••"
            className="h-11 glass"
          />
        </div>
        <Button
          disabled={loading}
          className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary-hover"
        >
          {loading ? "Resetting…" : "Reset password"}
        </Button>
      </form>
    </AuthShell>
  );
}
