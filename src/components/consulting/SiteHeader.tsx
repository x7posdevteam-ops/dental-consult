import { Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
            <ShieldCheck className="size-5" />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-base font-semibold sm:text-lg">
              Consultoría tecnológica
            </span>
            <span className="block truncate text-xs text-ink-foreground/70 sm:text-sm">
              Para Clínicas Dentales
            </span>
          </span>
        </Link>
        <Button
          asChild
          variant="outline"
          size="sm"
          className="shrink-0 border-ink-foreground/25 bg-transparent text-ink-foreground hover:bg-ink-foreground/10 hover:text-ink-foreground"
        >
          <Link to="/admin">Admin</Link>
        </Button>
      </div>
      <div className="gold-rule h-px w-full" />
    </header>
  );
}
