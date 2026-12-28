import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/app/AppShell";
import { Section, Field, FieldGrid } from "@/components/app/ResultCard";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { usePreferences } from "@/components/PreferencesProvider";
import { Bell, Palette, Shield } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

export const Route = createFileRoute("/app/settings")({
  head: () => ({ meta: [{ title: "Settings — Smart AI Farming" }] }),
  component: SettingsPage,
});

function Row({
  title,
  desc,
  children,
}: {
  title: string;
  desc: string;
  children: React.ReactNode;
}) {
  return (
    <div className="pref-row flex items-center justify-between gap-4 border-b border-border/60 py-4 last:border-0">
      <div>
        <div className="text-sm font-medium text-foreground">{title}</div>
        <div className="text-xs text-muted-foreground">{desc}</div>
      </div>
      {children}
    </div>
  );
}

function SettingsPage() {
  const {
    theme,
    compact,
    emailAlerts,
    pushNotifications,
    setTheme,
    setCompact,
    setEmailAlerts,
    setPushNotifications,
  } = usePreferences();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const isDark = theme === "dark";

  return (
    <div className="pref-stack space-y-8">
      <PageHeader
        eyebrow="Workspace"
        title="Settings"
        description="Personalize the workspace and control notifications & security."
      />

      <Section title="Theme" icon={<Palette className="h-4 w-4" />}>
        <Row
          title="Dark mode"
          desc={
            isDark
              ? "Midnight Sapphire & Harvest Gold dark active — saved on this device."
              : "Porcelain Ivory & Royal Navy light active — saved on this device."
          }
        >
          <Switch
            aria-label="Toggle dark mode"
            checked={isDark}
            onCheckedChange={(checked) => {
              setTheme(checked ? "dark" : "light");
            }}
          />
        </Row>
        <Row title="Compact layout" desc="Denser spacing across the dashboard and forms.">
          <Switch
            aria-label="Toggle compact layout"
            checked={compact}
            onCheckedChange={(checked) => {
              setCompact(checked);
            }}
          />
        </Row>
      </Section>

      <Section title="Notifications" icon={<Bell className="h-4 w-4" />}>
        <Row
          title="Email alerts"
          desc="Preference saved on this device (weekly digest delivery isn't connected yet)."
        >
          <Switch
            aria-label="Toggle email alerts preference"
            checked={emailAlerts}
            onCheckedChange={(checked) => {
              setEmailAlerts(checked);
            }}
          />
        </Row>
        <Row
          title="Push notifications"
          desc="Preference saved on this device (live alert delivery isn't connected yet)."
        >
          <Switch
            aria-label="Toggle push notifications preference"
            checked={pushNotifications}
            onCheckedChange={(checked) => {
              setPushNotifications(checked);
            }}
          />
        </Row>
      </Section>

      <Section
        title="Security"
        icon={<Shield className="h-4 w-4" />}
        description="Password changes while signed in require a server endpoint that isn't enabled yet."
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!currentPassword || !newPassword || !confirmPassword) {
              toast.error("Fill in all three password fields");
              return;
            }
            if (newPassword.length < 6) {
              toast.error("New password must be at least 6 characters");
              return;
            }
            if (newPassword !== confirmPassword) {
              toast.error("New passwords do not match");
              return;
            }
            toast.info(
              "Direct password change isn't wired on the server yet. Use the email reset link flow to update your password.",
            );
          }}
          className="space-y-4"
        >
          <FieldGrid>
            <Field label="Current password">
              <Input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="••••••••"
                className="h-11 glass"
              />
            </Field>
            <Field label="New password">
              <Input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••"
                className="h-11 glass"
              />
            </Field>
            <Field label="Confirm new password">
              <Input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="h-11 glass"
              />
            </Field>
          </FieldGrid>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">
              Need to change your password right now?{" "}
              <Link
                to="/forgot-password"
                className="font-semibold text-primary transition-colors hover:text-water hover:underline"
              >
                Use email reset
              </Link>
              .
            </p>
            <Button className="bg-primary text-primary-foreground hover:bg-primary-hover">
              Update password
            </Button>
          </div>
        </form>
      </Section>
    </div>
  );
}
