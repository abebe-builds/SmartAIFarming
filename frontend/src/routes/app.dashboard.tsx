import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Sprout,
  Microscope,
  FlaskConical,
  Droplets,
  LineChart,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";
import { PageHeader } from "@/components/app/AppShell";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { motion, fadeUp, stagger } from "@/lib/motion";

export const Route = createFileRoute("/app/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — Smart AI Farming" }] }),
  component: Dashboard,
});

const stats = [
  { label: "Total predictions", value: 1284, icon: TrendingUp, delta: "+12.4%" },
  { label: "Diseases detected", value: 327, icon: Microscope, delta: "+4.1%" },
  { label: "Litres of water saved", value: 184500, icon: Droplets, delta: "+22%" },
  { label: "Crop recommendations", value: 612, icon: Sprout, delta: "+8.6%" },
  { label: "Yield forecasts", value: 245, icon: LineChart, delta: "+15%" },
];

const features = [
  {
    to: "/app/crop",
    icon: Sprout,
    title: "Crop Recommendation",
    desc: "Soil & climate based ML model.",
    grad: "from-leaf/30 to-water/10",
    tile: "bg-gradient-to-br from-[#5ED9A0] to-[#279C68] text-[#071A10] ring-1 ring-inset ring-white/25 shadow-[0_10px_24px_-8px_rgba(82,202,145,0.48)]",
  },
  {
    to: "/app/disease",
    icon: Microscope,
    title: "Disease Detection",
    desc: "Vision model for leaf disease diagnosis.",
    grad: "from-amber/30 to-primary/10",
    tile: "bg-gradient-to-br from-[#F4D27C] to-[#C89128] text-[#151005] ring-1 ring-inset ring-white/25 shadow-[0_10px_24px_-8px_rgba(227,176,75,0.50)]",
  },
  {
    to: "/app/fertilizer",
    icon: FlaskConical,
    title: "Fertilizer Recommendation",
    desc: "Right NPK mix for any crop.",
    grad: "from-soil/30 to-primary/10",
    tile: "bg-gradient-to-br from-[#E2A57F] to-[#B06C42] text-[#180C05] ring-1 ring-inset ring-white/25 shadow-[0_10px_24px_-8px_rgba(210,143,101,0.48)]",
  },
  {
    to: "/app/irrigation",
    icon: Droplets,
    title: "Irrigation Recommendation",
    desc: "Optimize water usage by need level.",
    grad: "from-water/34 to-primary/10",
    tile: "bg-gradient-to-br from-[#6FCBF0] to-[#2B82B2] text-[#06141F] ring-1 ring-inset ring-white/25 shadow-[0_10px_24px_-8px_rgba(85,179,224,0.52)]",
  },
  {
    to: "/app/yield",
    icon: LineChart,
    title: "Yield Prediction",
    desc: "Forecast harvest with climate inputs.",
    grad: "from-harvest/34 to-water/10",
    tile: "bg-gradient-to-br from-[#F7DC88] to-[#C8942E] text-[#151005] ring-1 ring-inset ring-white/25 shadow-[0_10px_24px_-8px_rgba(242,203,110,0.52)]",
  },
];

function Dashboard() {
  return (
    <div>
      <PageHeader
        eyebrow="Smart AI Farming"
        title="AI powered smart farming"
        description="Improve crop productivity using machine learning, disease detection, fertilizer optimization, irrigation planning, and yield forecasting."
      />

      {/* Stats */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5"
      >
        {stats.map((s) => (
          <motion.div
            key={s.label}
            variants={fadeUp}
            whileHover={{ y: -3 }}
            className="pref-card relative overflow-hidden rounded-2xl glass specular-top p-5"
          >
            <div className="flex items-center justify-between">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary/22 to-water/12 text-primary ring-1 ring-inset ring-primary/28 shadow-[0_0_20px_-6px_rgba(227,176,75,0.34)]">
                <s.icon className="h-4 w-4" />
              </div>
              <span className="text-xs font-medium text-water tabular-nums">{s.delta}</span>
            </div>
            <div className="mt-4 text-2xl font-semibold tracking-tight text-foreground tabular-nums md:text-3xl">
              <AnimatedCounter value={s.value} />
            </div>
            <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Feature cards */}
      <div className="mt-12 flex items-end justify-between">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          Run a prediction
        </h2>
        <span className="text-xs text-muted-foreground">Pick a model to get started</span>
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3"
      >
        {features.map((f) => (
          <motion.div
            key={f.to}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          >
            <Link to={f.to} className="group block">
              <div className="card-interactive pref-card relative overflow-hidden rounded-2xl glass specular-top p-6">
                <div
                  className={`absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br ${f.grad} blur-3xl transition group-hover:scale-125`}
                />
                <div className="relative flex items-start justify-between">
                  <div className={`grid h-12 w-12 place-items-center rounded-2xl ${f.tile}`}>
                    <f.icon className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition group-hover:text-pine" />
                </div>
                <div className="relative mt-6 font-display text-lg font-semibold text-foreground">
                  {f.title}
                </div>
                <div className="relative mt-1 text-sm text-muted-foreground">{f.desc}</div>
                <div className="relative mt-5 inline-flex items-center gap-1 text-xs font-medium text-pine">
                  Open module →
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
