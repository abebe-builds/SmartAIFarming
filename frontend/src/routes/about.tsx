import { createFileRoute, Link } from "@tanstack/react-router";
import { Brand } from "@/components/Brand";
import { Button } from "@/components/ui/button";
import { AboutMeContent } from "@/components/AboutMeContent";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About me — Smart AI Farming" }] }),
  component: PublicAboutPage,
});

function PublicAboutPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-bg" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[760px]"
        style={{ background: "var(--gradient-hero)" }}
      />

      <header className="relative z-20 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/">
            <Brand />
          </Link>
          <nav className="hidden gap-8 text-sm font-medium text-muted-foreground md:flex">
            <Link to="/" className="transition-colors hover:text-foreground">
              Home
            </Link>
            <Link to="/about" className="text-foreground">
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

      <main className="relative z-10">
        <AboutMeContent mode="public" />
      </main>

      <footer className="relative z-10 border-t border-border py-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 text-xs text-muted-foreground">
          <Brand size="sm" />
          <div>© {new Date().getFullYear()} Smart AI Farming. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
