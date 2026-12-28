import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Cpu,
  Database,
  Layers,
  Palette,
  Server,
  ShieldCheck,
  Sprout,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, fadeUp, stagger } from "@/lib/motion";
import developerPhoto from "@/assets/developer-photo.jpg";

const STACK_GROUPS = [
  {
    icon: Layers,
    title: "Frontend & UX",
    tone: "text-water",
    bg: "bg-water/12 ring-water/25",
    items: ["React 19 + TypeScript", "Vite + TanStack Start", "Tailwind CSS v4", "Motion & accessible SVG"],
  },
  {
    icon: Server,
    title: "Backend & Security",
    tone: "text-primary",
    bg: "bg-primary/12 ring-primary/25",
    items: ["Node.js + Express 5", "MySQL (mysql2 pool)", "HS256 JWT + bcryptjs", "SHA-256 reset tokens"],
  },
  {
    icon: Cpu,
    title: "AI / ML Services",
    tone: "text-leaf",
    bg: "bg-leaf/12 ring-leaf/25",
    items: ["Crop Recommendation (RF)", "Fertilizer & Irrigation (RF)", "Yield Forecasting (RF Reg.)", "Disease CNN pipeline (Keras)"],
  },
] as const;

const HIGHLIGHTS = [
  {
    icon: Database,
    title: "MySQL Migration",
    desc: "Replaced MongoDB/Mongoose with parameterized mysql2 queries on XAMPP while preserving the original user schema and API behavior.",
    accent: "text-primary",
  },
  {
    icon: ShieldCheck,
    title: "Hardened Authentication",
    desc: "Verified session checks, cross-tab sync, hashed 10-minute password-reset tokens, atomic updates, and private AI proxy routing.",
    accent: "text-water",
  },
  {
    icon: Palette,
    title: "Unified Design System",
    desc: "Built dual Midnight Sapphire & Harvest Gold (Dark) and Porcelain Ivory & Royal Navy (Light) themes with high contrast and reduced-motion support.",
    accent: "text-leaf",
  },
] as const;

export function AboutMeContent({ mode }: { mode: "public" | "app" }) {
  return (
    <div className={mode === "app" ? "pref-stack space-y-8" : "mx-auto max-w-5xl space-y-12 px-6 py-12 md:py-16"}>
      {/* Header / Intro */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="max-w-3xl"
      >
        <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-primary">
          <Sprout className="h-3.5 w-3.5" />
          About me
        </div>
        <h1 className="mt-2.5 font-display text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
          Building calm, intelligent tools for{" "}
          <span className="font-editorial italic font-normal text-gradient">modern agriculture.</span>
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
          Smart AI Farming brings full-stack web engineering and machine learning together in one
          reliable workspace — built for clarity, accuracy, and real-world usability on desktop and mobile.
        </p>
      </motion.div>

      {/* Main Developer Portrait Card */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="relative"
      >
        <div className="pointer-events-none absolute -inset-4 rounded-[32px] bg-gradient-to-r from-primary/14 via-water/12 to-leaf/10 blur-3xl opacity-30 dark:opacity-100" />
        <div className="pref-card relative overflow-hidden rounded-3xl glass-strong specular-top p-7 shadow-[var(--shadow-elegant)] md:p-10">
          <div className="pointer-events-none absolute inset-0 instrument-grid opacity-30" />
          <div className="relative flex flex-col items-center gap-8 md:flex-row md:items-center md:gap-10">
            {/* Double-bezel jewel portrait frame */}
            <div className="shrink-0">
              <div className="rounded-2xl bg-gradient-to-br from-primary/75 via-water/45 to-leaf/40 p-[2px] shadow-[0_18px_40px_-14px_rgba(2,6,16,0.42)]">
                <div className="aspect-square w-48 overflow-hidden rounded-[14px] bg-card sm:w-56 md:w-60">
                  <img
                    src={developerPhoto}
                    alt="Developer of Smart AI Farming"
                    className="h-full w-full object-cover object-top contrast-[1.03] brightness-[0.99]"
                  />
                </div>
              </div>
            </div>

            <div className="min-w-0 flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/28 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-leaf" />
                Developer · Smart AI Farming
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                Full-Stack &amp; Machine Learning Developer
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-[15px]">
                I engineered and customized this Smart AI Farming platform from database migration
                and secure authentication through the Express AI proxy, Flask model services,
                LAN/hotspot readiness, and the dual-theme interface you are exploring now.
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-2.5 md:justify-start">
                {["Full-Stack Web", "Machine Learning", "Database Engineering", "UI / UX Craft"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-full border border-border/80 bg-background/65 px-3 py-1 text-xs font-medium text-foreground/90 backdrop-blur-md"
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Tech Stack Cards */}
      <div>
        <h2 className="mb-5 font-display text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Architecture &amp; Stack
        </h2>
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid gap-4 md:grid-cols-3"
        >
          {STACK_GROUPS.map((group) => (
            <motion.div
              key={group.title}
              variants={fadeUp}
              className="pref-card relative overflow-hidden rounded-2xl glass specular-top p-6"
            >
              <div className={`grid h-10 w-10 place-items-center rounded-xl ring-1 ring-inset ${group.bg} ${group.tone}`}>
                <group.icon className="h-5 w-5" />
              </div>
              <div className="mt-4 font-display text-base font-semibold text-foreground">
                {group.title}
              </div>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Engineering Highlights */}
      <div>
        <h2 className="mb-5 font-display text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Key Engineering Highlights
        </h2>
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid gap-4 md:grid-cols-3"
        >
          {HIGHLIGHTS.map((h) => (
            <motion.div
              key={h.title}
              variants={fadeUp}
              className="pref-card relative overflow-hidden rounded-2xl glass specular-top p-6"
            >
              <h.icon className={`h-5 w-5 ${h.accent}`} />
              <div className="mt-3 font-display text-base font-semibold text-foreground">
                {h.title}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{h.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Action Footer */}
      <div className="pref-card relative flex flex-wrap items-center justify-between gap-4 overflow-hidden rounded-2xl glass specular-top p-6">
        <div>
          <div className="font-display text-base font-semibold text-foreground">
            Explore the Smart AI Farming workspace
          </div>
          <div className="mt-0.5 text-sm text-muted-foreground">
            {mode === "app"
              ? "Jump straight into the AI prediction modules or customize your theme."
              : "Return home or create an account to try the platform."}
          </div>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {mode === "app" ? (
            <>
              <Button asChild variant="outline" className="glass">
                <Link to="/app/settings">Settings</Link>
              </Button>
              <Button asChild className="bg-primary text-primary-foreground hover:bg-primary-hover">
                <Link to="/app/dashboard">
                  Dashboard <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
            </>
          ) : (
            <>
              <Button asChild variant="outline" className="glass">
                <Link to="/">
                  <ArrowLeft className="mr-1.5 h-4 w-4" /> Home
                </Link>
              </Button>
              <Button asChild className="bg-primary text-primary-foreground hover:bg-primary-hover">
                <Link to="/register">
                  Get started <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
