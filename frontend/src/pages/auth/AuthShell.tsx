import { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Brand } from "@/components/Brand";
import { BotanicalAuthAccent } from "@/components/BotanicalAuthAccent";
import { motion } from "@/lib/motion";

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
  botanical = false,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
  botanical?: boolean;
}) {
  return (
    <div className="relative grid min-h-screen grid-cols-1 overflow-hidden bg-background lg:grid-cols-2">
      {/* Exact same atmospheric glow + subtle grid identity as the Home page */}
      <div className="pointer-events-none fixed inset-0 grid-bg opacity-65" />
      <div
        className="pointer-events-none fixed inset-0"
        style={{ background: "var(--gradient-hero)" }}
      />
      {botanical && <BotanicalAuthAccent />}

      {/* Left visual — shares the exact Home canvas palette & identity */}
      <div className="relative z-10 hidden overflow-hidden lg:block">
        {/* Whisper-soft luminous seam between left & right halves */}
        <div className="auth-panel-seam pointer-events-none absolute inset-y-0 right-0 w-px" />
        <div className="relative z-10 flex h-full flex-col justify-between p-10">
          <Link to="/">
            <Brand />
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="max-w-md font-display text-4xl font-semibold leading-tight tracking-tight text-foreground dark:drop-shadow-[0_2px_16px_rgba(2,6,16,0.55)]">
              The operating system for the{" "}
              <span className="font-editorial italic font-normal text-gradient">
                modern farm.
              </span>
            </h2>
            <p className="max-w-md text-sm text-foreground/78">
              Crop, disease, fertilizer, irrigation and yield intelligence — in one calm, fast
              workspace.
            </p>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Crop AI", dot: "bg-primary shadow-[0_0_8px_rgba(227,176,75,0.55)]" },
                { label: "Disease CV", dot: "bg-water shadow-[0_0_8px_rgba(85,179,224,0.55)]" },
                { label: "Yield ML", dot: "bg-leaf shadow-[0_0_8px_rgba(82,202,145,0.55)]" },
              ].map((t) => (
                <span
                  key={t.label}
                  className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/72 px-3.5 py-1.5 text-xs font-medium text-foreground/92 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.10)]"
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${t.dot}`} />
                  {t.label}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right form — floating frosted card over the exact same Home canvas */}
      <div className="relative z-10 flex items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative w-full max-w-md"
        >
          {/* Subtle ambient halo anchoring the glass card cleanly */}
          <div className="pointer-events-none absolute -inset-6 rounded-[32px] bg-gradient-to-br from-water/14 via-transparent to-primary/14 blur-3xl dark:opacity-100 opacity-35" />
          <div className="relative mb-8 lg:hidden">
            <Link to="/">
              <Brand />
            </Link>
          </div>
          <div className="auth-form-card relative overflow-hidden rounded-2xl glass-strong specular-top p-8 shadow-[var(--shadow-elegant)]">
            <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground">
              {title}
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">{subtitle}</p>
            <div className="mt-6">{children}</div>
            {footer && (
              <div className="mt-6 text-center text-sm text-muted-foreground">{footer}</div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
