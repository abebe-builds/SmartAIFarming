import { Link } from "@tanstack/react-router";
import {
  Sprout,
  Microscope,
  FlaskConical,
  Droplets,
  LineChart,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Leaf,
  Star,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Brand } from "@/components/Brand";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { BotanicalHeroGrowth } from "@/components/BotanicalHeroGrowth";
import { motion, fadeUp, stagger } from "@/lib/motion";

const features = [
  {
    icon: Sprout,
    title: "Crop Recommendation",
    desc: "ML-driven crop selection from soil & climate inputs.",
    color: "text-leaf",
  },
  {
    icon: Microscope,
    title: "Disease Detection",
    desc: "Computer-vision diagnosis from a single leaf photo.",
    color: "text-amber",
  },
  {
    icon: FlaskConical,
    title: "Fertilizer Optimization",
    desc: "Right nutrient mix, every season, every field.",
    color: "text-soil",
  },
  {
    icon: Droplets,
    title: "Irrigation Planning",
    desc: "Save water with predictive irrigation scheduling.",
    color: "text-water",
  },
  {
    icon: LineChart,
    title: "Yield Forecasting",
    desc: "Forecast harvest with rainfall & climate models.",
    color: "text-harvest",
  },
  {
    icon: ShieldCheck,
    title: "Farm Intelligence",
    desc: "All decisions, one dashboard. Built for scale.",
    color: "text-pine",
  },
];

const stats = [
  { label: "Predictions delivered", value: 184230, suffix: "+" },
  { label: "Diseases identified", value: 27, suffix: "k+" },
  { label: "Litres of water saved", value: 9.4, suffix: "M" },
  { label: "Farmer accuracy rating", value: 98.6, suffix: "%" },
];

const testimonials = [
  {
    name: "Anita Reddy",
    role: "Cotton farmer, Telangana",
    text: "Disease detection caught early blight before it spread. Saved my season.",
  },
  {
    name: "Rohan Mehta",
    role: "Agronomist, Pune",
    text: "The irrigation engine cut our water use by 31% across 600 hectares.",
  },
  {
    name: "Sara Okafor",
    role: "Co-op lead, Kano",
    text: "Crop recommendations are scary accurate. Our co-op now plans by it.",
  },
];

export function Landing() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background grid + glow */}
      <div className="pointer-events-none absolute inset-0 grid-bg" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[900px]"
        style={{ background: "var(--gradient-hero)" }}
      />

      {/* Nav */}
      <header className="relative z-20">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Brand />
          <nav className="hidden gap-8 text-sm font-medium text-muted-foreground md:flex">
            <a href="#features" className="hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#stats" className="hover:text-foreground transition-colors">
              Impact
            </a>
            <a href="#testimonials" className="hover:text-foreground transition-colors">
              Farmers
            </a>
            <Link to="/about" className="hover:text-foreground transition-colors">
              About me
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost">
              <Link to="/login">Login</Link>
            </Button>
            <Button asChild className="bg-primary text-primary-foreground hover:bg-primary-hover">
              <Link to="/register">Create account</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 overflow-hidden">
        <BotanicalHeroGrowth />
        <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-28 md:pt-24">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="mx-auto max-w-4xl text-center"
        >
          <motion.div
            variants={fadeUp}
            className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-foreground/85 ring-1 ring-inset ring-amber/20"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber drop-shadow-[0_0_8px_rgba(219,174,84,0.8)]" />
            New · Disease detection v2 — 12% more accurate
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-7xl"
          >
            Precision agriculture, <br />
            <span className="font-editorial italic font-normal text-gradient">powered by AI.</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground md:text-lg"
          >
            One intelligent platform for crop recommendations, disease detection, fertilizer
            planning, irrigation, and yield forecasting — built on production ML pipelines used by
            real farms.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-10 flex items-center justify-center gap-3">
            <Button
              asChild
              size="lg"
              className="h-12 bg-primary text-primary-foreground hover:bg-primary-hover"
            >
              <Link to="/register">
                Start free <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 glass">
              <Link to="/login">View dashboard</Link>
            </Button>
          </motion.div>
        </motion.div>

        {/* Floating preview card — exact original HEAD markup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-20 max-w-5xl"
        >
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-water/24 via-primary/18 to-harvest/18 blur-3xl opacity-30 dark:opacity-100" />
          <div className="relative overflow-hidden rounded-3xl border border-[#1A2E4C]/12 bg-[#FAF8F2]/45 p-1.5 specular-top shadow-[0_24px_56px_-20px_rgba(19,32,51,0.28),0_4px_14px_-4px_rgba(19,32,51,0.10)] dark:border-white/12 dark:bg-[#101C32]/40 dark:shadow-[var(--shadow-elegant)]">
            <div className="relative overflow-hidden rounded-[18px] bg-gradient-to-br from-[#101C32]/90 via-[#0B1424]/90 to-[#070D19]/90 p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.10)]">
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(70% 80% at 15% 0%, rgba(85, 179, 224, 0.14), transparent 65%), radial-gradient(60% 70% at 88% 100%, rgba(227, 176, 75, 0.14), transparent 65%)",
                }}
              />
              <div className="relative grid gap-6 md:grid-cols-3">
                {[
                  {
                    icon: Leaf,
                    label: "Recommended crop",
                    value: "Rice",
                    note: "+12% over baseline",
                    color: "text-[#52CA91]",
                  },
                  {
                    icon: Droplets,
                    label: "Irrigation need",
                    value: "Medium",
                    note: "Save 22% water",
                    color: "text-[#6DC7EE]",
                  },
                  {
                    icon: LineChart,
                    label: "Forecasted yield",
                    value: "4.8 t/ha",
                    note: "Confidence 94%",
                    color: "text-[#F4D27C]",
                  },
                ].map((c) => (
                  <div
                    key={c.label}
                    className="rounded-2xl border border-white/14 bg-[#080E1A] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_12px_32px_-12px_rgba(2,6,16,0.72)]"
                  >
                    <div className="flex items-center gap-2 text-xs text-[#A8B8D0]">
                      <c.icon className={`h-4 w-4 ${c.color}`} />
                      {c.label}
                    </div>
                    <div className="mt-3 text-3xl font-semibold tracking-tight text-[#F5F3EC] tabular-nums">
                      {c.value}
                    </div>
                    <div className="mt-1 text-xs font-medium text-[#F4D27C]">{c.note}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="relative z-10 mx-auto max-w-7xl px-6 py-20">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 gap-4 md:grid-cols-4"
        >
          {stats.map((s) => (
            <motion.div key={s.label} variants={fadeUp} className="relative overflow-hidden rounded-2xl glass specular-top p-6">
              <div className="text-3xl font-semibold tracking-tight text-foreground tabular-nums md:text-4xl">
                <AnimatedCounter value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-xs text-muted-foreground">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 mx-auto max-w-7xl px-6 py-24">
        <div className="mb-12 max-w-2xl">
          <div className="text-xs font-medium uppercase tracking-[0.2em] text-pine">
            The platform
          </div>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            Every decision a farm makes — modeled, measured, optimized.
          </h2>
        </div>
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="group relative overflow-hidden rounded-2xl glass specular-top p-6"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-pine/10 blur-3xl transition group-hover:bg-pine/22" />
              <f.icon className={`h-7 w-7 ${f.color}`} />
              <div className="mt-4 font-display text-lg font-semibold text-foreground">
                {f.title}
              </div>
              <div className="mt-1.5 text-sm text-muted-foreground">{f.desc}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="relative z-10 mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Trusted on the ground.
          </h2>
          <div className="hidden gap-1 text-amber md:flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="h-4 w-4 fill-current drop-shadow-[0_0_8px_rgba(219,174,84,0.55)]"
              />
            ))}
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="relative overflow-hidden rounded-2xl glass specular-top p-6">
              <Cpu className="h-5 w-5 text-pine" />
              <p className="mt-4 text-sm leading-relaxed text-foreground">"{t.text}"</p>
              <div className="mt-5 text-sm font-semibold text-foreground">{t.name}</div>
              <div className="text-xs text-muted-foreground">{t.role}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-28">
        <div className="relative overflow-hidden rounded-3xl glass-strong specular-top p-12 text-center shadow-[var(--shadow-elegant)]">
          <div
            className="absolute inset-0 opacity-60"
            style={{ background: "var(--gradient-hero)" }}
          />
          <div className="relative">
            <h3 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              Bring AI to your fields today.
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
              Create your free account and run your first prediction in under a minute.
            </p>
            <Button
              asChild
              size="lg"
              className="mt-8 h-12 bg-primary text-primary-foreground hover:bg-primary-hover"
            >
              <Link to="/register">
                Get started <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-border py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 text-xs text-muted-foreground">
          <Brand size="sm" />
          <div className="flex items-center gap-6">
            <Link to="/about" className="transition-colors hover:text-foreground">
              About me
            </Link>
            <div>© {new Date().getFullYear()} Smart AI Farming. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
