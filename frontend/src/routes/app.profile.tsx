import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/app/AppShell";
import { Field, FieldGrid, Section } from "@/components/app/ResultCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/components/AuthProvider";
import { Download, ShieldCheck, Smartphone, User } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/app/profile")({
  head: () => ({ meta: [{ title: "Profile — Smart AI Farming" }] }),
  component: ProfilePage,
});

function ProfilePage() {
  const { user } = useAuth();
  return (
    <div className="pref-stack space-y-8">
      <PageHeader
        eyebrow="Account"
        title="Your profile"
        description="Manage your farmer profile and account details."
      />

      <div className="pref-card relative flex flex-wrap items-center gap-5 overflow-hidden rounded-2xl glass specular-top p-6">
        <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-primary/14 blur-3xl" />
        <div className="relative grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#F4D27C] to-[#C88E28] text-xl font-semibold text-[#151005] ring-1 ring-inset ring-white/35 shadow-[0_10px_28px_-8px_rgba(227,176,75,0.48)]">
          {user?.name?.charAt(0).toUpperCase() || "U"}
        </div>
        <div className="relative min-w-0 flex-1">
          <div className="font-display text-xl font-semibold tracking-tight text-foreground">
            {user?.name || "Loading..."}
          </div>
          <div className="text-sm text-muted-foreground">{user?.email || ""}</div>
        </div>
        <span className="relative inline-flex items-center gap-1.5 rounded-full border border-primary/28 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-leaf" />
          Signed in
        </span>
      </div>

      <Section title="Edit profile" icon={<User className="h-4 w-4" />}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            toast.success("Profile updated");
          }}
          className="space-y-6"
        >
          <FieldGrid>
            <Field label="Farmer name">
              <Input defaultValue={user?.name || ""} className="h-11 glass" />
            </Field>
            <Field label="Email">
              <Input type="email" defaultValue={user?.email || ""} className="h-11 glass" />
            </Field>
            <Field label="Region">
              <Input defaultValue="Telangana, India" className="h-11 glass" />
            </Field>
            <Field label="Farm size" hint="hectares">
              <Input type="number" defaultValue={42} className="h-11 glass" />
            </Field>
          </FieldGrid>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" className="glass">
              Cancel
            </Button>
            <Button className="bg-primary text-primary-foreground hover:bg-primary-hover">
              Save changes
            </Button>
          </div>
        </form>
      </Section>

      <Section
        title="Account settings"
        description="Quick links to account-level controls."
        icon={<ShieldCheck className="h-4 w-4" />}
      >
        <div className="grid gap-3 md:grid-cols-3">
          {[
            { label: "Two-factor auth", icon: ShieldCheck },
            { label: "Connected devices", icon: Smartphone },
            { label: "Export data", icon: Download },
          ].map((item) => (
            <button
              key={item.label}
              className="card-interactive flex items-center justify-between rounded-xl glass p-4 text-left text-sm font-medium text-foreground"
            >
              <span className="flex items-center gap-2.5">
                <item.icon className="h-4 w-4 text-primary" />
                {item.label}
              </span>
              <span className="text-muted-foreground">→</span>
            </button>
          ))}
        </div>
      </Section>
    </div>
  );
}

