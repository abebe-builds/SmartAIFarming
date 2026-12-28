import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { AuthShell } from "@/pages/auth/AuthShell";
import { API_BASE_URL } from "@/lib/api";
import { parseJsonSafe } from "@/lib/auth";
import { toast } from "sonner";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [{ title: "Reset password — Smart AI Farming" }] }),
  component: ForgotPage,
});

function ForgotPage() {
  const [loading, setLoading] = useState(false);
  return (
    <AuthShell
      title="Reset your password"
      subtitle="We'll email you a link to reset it."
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
          setLoading(true);
          const form = new FormData(e.currentTarget);
          const email = String(form.get("email") ?? "").trim();

          if (!email) {
            toast.error("Please enter a valid email address");
            setLoading(false);
            return;
          }

          try {
            const response = await fetch(`${API_BASE_URL}/api/auth/forgot-password`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                email,
              }),
            });

            const data = await parseJsonSafe<{ message?: string }>(response);

            if (!response.ok) {
              throw new Error(data?.message || "Failed to send reset link");
            }

            toast.success(data?.message || "Reset link sent");
          } catch (error) {
            if (error instanceof Error) {
              toast.error(error.message);
            } else {
              toast.error("Failed to send reset link");
            }
          } finally {
            setLoading(false);
          }
        }}
      >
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
        <Button
          disabled={loading}
          className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary-hover"
        >
          {loading ? "Sending…" : "Send reset link"}
        </Button>
      </form>
    </AuthShell>
  );
}
