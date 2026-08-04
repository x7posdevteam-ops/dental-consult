import { Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link to="/" className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground">
            <ShieldCheck className="size-5" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-base font-semibold sm:text-lg">
              Consultoría tecnológica
            </span>
            <span className="block text-xs text-muted-foreground sm:text-sm">
              Para Clínicas Dentales
            </span>
          </span>
        </Link>
        <Button asChild variant="outline" size="sm">
          <Link to="/admin">Admin</Link>
        </Button>
      </div>
      <div className="gold-rule h-px w-full" />
    </header>
  );
}
