import { ReactNode } from "react";
import { Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "@/lib/motion";

const ACCENT_STYLES = {
  crop: {
    border:
      "linear-gradient(135deg, rgba(82, 202, 145, 0.72), rgba(227, 176, 75, 0.42), rgba(190, 210, 240, 0.10))",
    haloA: "bg-leaf/22",
    haloB: "bg-harvest/14",
    label: "text-leaf",
  },
  disease: {
    border:
      "linear-gradient(135deg, rgba(229, 166, 68, 0.74), rgba(85, 179, 224, 0.40), rgba(190, 210, 240, 0.10))",
    haloA: "bg-amber/22",
    haloB: "bg-water/14",
    label: "text-amber",
  },
  fertilizer: {
    border:
      "linear-gradient(135deg, rgba(210, 143, 101, 0.76), rgba(227, 176, 75, 0.40), rgba(190, 210, 240, 0.10))",
    haloA: "bg-soil/24",
    haloB: "bg-harvest/14",
    label: "text-soil",
  },
  irrigation: {
    border:
      "linear-gradient(135deg, rgba(85, 179, 224, 0.78), rgba(227, 176, 75, 0.36), rgba(190, 210, 240, 0.10))",
    haloA: "bg-water/26",
    haloB: "bg-primary/14",
    label: "text-water",
  },
  yield: {
    border:
      "linear-gradient(135deg, rgba(242, 203, 110, 0.80), rgba(85, 179, 224, 0.42), rgba(190, 210, 240, 0.10))",
    haloA: "bg-harvest/24",
    haloB: "bg-water/16",
    label: "text-harvest",
  },
} as const;

export function ResultCard({
  label,
  value,
  meta,
  visible,
  accent = "crop",
  children,
}: {
  label: string;
  value?: ReactNode;
  meta?: ReactNode;
  visible: boolean;
  accent?: keyof typeof ACCENT_STYLES;
  children?: ReactNode;
}) {
  const tone = ACCENT_STYLES[accent];
  return (
    <AnimatePresence mode="wait">
      {visible && (
        <motion.div
          key="result"
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as any }}
          className="relative overflow-hidden rounded-2xl p-[1px] shadow-[0_24px_64px_-20px_rgba(2,6,16,0.78),0_0_48px_-14px_rgba(227,176,75,0.22)]"
          style={{ background: tone.border }}
        >
          <div className="relative overflow-hidden rounded-2xl bg-card/94 p-8 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <div className="pointer-events-none absolute inset-0 instrument-grid opacity-80" />
            <div
              className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full ${tone.haloA} blur-3xl`}
            />
            <div
              className={`pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full ${tone.haloB} blur-3xl`}
            />
            <div
              className={`relative flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] ${tone.label}`}
            >
              <Sparkles className="h-3.5 w-3.5 text-harvest drop-shadow-[0_0_6px_rgba(234,196,102,0.75)]" />{" "}
              {label}
            </div>
            {value !== undefined && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.5 }}
                className="relative mt-4 font-display text-5xl font-semibold tracking-tight tabular-nums md:text-6xl"
              >
                <span className="text-gradient">{value}</span>
              </motion.div>
            )}
            {meta && <div className="relative mt-3 text-sm text-muted-foreground">{meta}</div>}
            {children && <div className="relative mt-6">{children}</div>}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function FieldGrid({ children }: { children: ReactNode }) {
  return <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{children}</div>;
}

export function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-muted-foreground">{label}</label>
      {children}
      {hint && <div className="text-xs text-muted-foreground/80">{hint}</div>}
    </div>
  );
}

export function PredictionEmpty({
  accent = "crop",
  icon,
  title,
  description,
}: {
  accent?: keyof typeof ACCENT_STYLES;
  icon: ReactNode;
  title: string;
  description: string;
}) {
  const tone = ACCENT_STYLES[accent];
  return (
    <div className="pref-card relative overflow-hidden rounded-2xl glass specular-top p-6">
      <div className="pointer-events-none absolute inset-0 instrument-grid opacity-55" />
      <div
        className={`pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full ${tone.haloA} blur-3xl opacity-70`}
      />
      <div className="relative">
        <div
          className={`grid h-10 w-10 place-items-center rounded-xl bg-background/70 ring-1 ring-inset ring-border/80 ${tone.label} shadow-[0_8px_20px_-8px_rgba(2,6,16,0.4)]`}
        >
          {icon}
        </div>
        <div className="mt-4 font-display text-sm font-semibold text-foreground">{title}</div>
        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}

export function Section({
  title,
  description,
  icon,
  children,
}: {
  title: string;
  description?: string;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="pref-section relative overflow-hidden rounded-2xl glass specular-top p-6">
      <div className="pref-section-head mb-5 flex items-start gap-3">
        {icon && (
          <div className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary/12 text-primary ring-1 ring-inset ring-primary/22">
            {icon}
          </div>
        )}
        <div className="min-w-0">
          <div className="font-display text-base font-semibold text-foreground">{title}</div>
          {description && <div className="text-sm text-muted-foreground">{description}</div>}
        </div>
      </div>
      {children}
    </div>
  );
}
