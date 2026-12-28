import { ReactNode, useState } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Sprout,
  Microscope,
  FlaskConical,
  Droplets,
  LineChart,
  User,
  UserRound,
  Settings,
  LogOut,
  Search,
  Bell,
  CloudSun,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { Brand } from "@/components/Brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence } from "@/lib/motion";
import { useAuth } from "@/components/AuthProvider";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const nav = [
  { to: "/app/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/app/crop", icon: Sprout, label: "Crop Recommendation" },
  { to: "/app/disease", icon: Microscope, label: "Disease Detection" },
  { to: "/app/fertilizer", icon: FlaskConical, label: "Fertilizer" },
  { to: "/app/irrigation", icon: Droplets, label: "Irrigation" },
  { to: "/app/yield", icon: LineChart, label: "Yield Prediction" },
  { to: "/app/profile", icon: User, label: "Profile" },
  { to: "/app/about", icon: UserRound, label: "About me" },
  { to: "/app/settings", icon: Settings, label: "Settings" },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate({ to: "/login", replace: true });
  };

  return (
    <div className="relative min-h-screen">
      <div className="pointer-events-none fixed inset-0 grid-bg opacity-50" />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-[600px]"
        style={{ background: "var(--gradient-hero)" }}
      />

      <div className="relative z-10 flex min-h-screen">
        {/* Sidebar */}
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-sidebar-border bg-sidebar/92 backdrop-blur-xl lg:flex lg:flex-col">
          <div className="p-5">
            <Brand />
          </div>
          <nav className="flex-1 space-y-1 px-3">
            {nav.map((item) => {
              const active = pathname === item.to;
              return (
                <Link key={item.to} to={item.to} className="block">
                  <motion.div
                    whileHover={{ x: 2 }}
                    className={`relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                      active
                        ? "font-semibold text-foreground"
                        : "font-medium text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
                    }`}
                  >
                    {active && (
                      <motion.div
                        layoutId="active-nav"
                        className="nav-active-pill absolute inset-0 rounded-xl"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      >
                        <span className="nav-active-bar absolute left-0 top-2 bottom-2 w-[2.5px] rounded-r-full" />
                      </motion.div>
                    )}
                    <item.icon className={`relative h-4 w-4 shrink-0 ${active ? "text-pine" : ""}`} />
                    <span className="relative">{item.label}</span>
                  </motion.div>
                </Link>
              );
            })}
          </nav>
          <div className="p-3">
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
            >
              <LogOut className="h-4 w-4" /> Logout
            </button>
          </div>
        </aside>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-40 bg-black/65 lg:hidden"
                onClick={() => setMobileOpen(false)}
              />
              <motion.aside
                initial={{ x: -300 }}
                animate={{ x: 0 }}
                exit={{ x: -300 }}
                transition={{ type: "spring", stiffness: 280, damping: 30 }}
                className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-border bg-sidebar/95 backdrop-blur-xl lg:hidden"
              >
                <div className="flex items-center justify-between p-5">
                  <Brand />
                  <button onClick={() => setMobileOpen(false)}>
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <nav className="flex-1 space-y-1 px-3">
                  {nav.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
                    >
                      <item.icon className="h-4 w-4" /> {item.label}
                    </Link>
                  ))}
                </nav>
                <div className="p-3">
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      handleLogout();
                    }}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
                  >
                    <LogOut className="h-4 w-4" /> Logout
                  </button>
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Main */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Top nav */}
          <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border/70 bg-background/80 px-4 backdrop-blur-xl md:px-8">
            <button className="lg:hidden" onClick={() => setMobileOpen(true)}>
              <Menu className="h-5 w-5" />
            </button>
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/90" />
              <Input placeholder="Search predictions, fields, crops…" className="h-10 pl-9 glass" />
            </div>
            <div className="hidden items-center gap-2 rounded-full glass px-3 py-1.5 text-xs md:flex">
              <CloudSun className="h-4 w-4 text-water" />
              <span className="font-medium tabular-nums">28°C</span>
              <span className="text-muted-foreground">· Partly cloudy</span>
            </div>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-4 w-4" />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-amber shadow-[0_0_8px_rgba(219,174,84,0.9)]" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 rounded-full glass px-2 py-1.5">
                  <div className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-[#F4D27C] to-[#C88E28] text-xs font-semibold text-[#151005] ring-1 ring-inset ring-white/30 shadow-[0_0_16px_-4px_rgba(227,176,75,0.50)]">
                    {user?.name?.charAt(0).toUpperCase() || "U"}
                  </div>
                  <span className="hidden text-sm font-medium md:inline">
                    {user?.name || "User"}
                  </span>
                  <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>My account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate({ to: "/app/profile" })}>
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate({ to: "/app/settings" })}>
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </header>

          <main className="flex-1 px-4 py-6 md:px-8 md:py-10">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] as any }}
            >
              {children}
            </motion.div>
          </main>
        </div>
      </div>
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  eyebrowClassName = "text-primary",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  eyebrowClassName?: string;
}) {
  return (
    <div className="pref-page-header mb-8 max-w-3xl">
      {eyebrow && (
        <div className={`text-xs font-medium uppercase tracking-[0.2em] ${eyebrowClassName}`}>
          {eyebrow}
        </div>
      )}
      <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
        {title}
      </h1>
      {description && (
        <p className="mt-2 text-sm text-muted-foreground md:text-base">{description}</p>
      )}
    </div>
  );
}

export function GlassCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`pref-card relative overflow-hidden rounded-2xl glass specular-top p-6 ${className}`}>{children}</div>;
}
