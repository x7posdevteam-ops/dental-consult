import { cn } from "@/lib/utils";

export function Stepper({
  steps,
  current,
}: {
  steps: { id: number; label: string }[];
  current: number;
}) {
  const pct = ((current + 1) / steps.length) * 100;

  return (
    <div className="w-full space-y-3">
      <div className="flex w-full items-center justify-between gap-2 text-sm">
        {steps.map((step, i) => {
          const active = i === current;
          const done = i < current;
          return (
            <div key={step.id} className="flex min-w-0 items-center gap-2">
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full text-xs font-semibold transition-colors duration-300",
                  active || done
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground",
                )}
              >
                {i + 1}
              </span>
              <span
                className={cn(
                  "hidden truncate md:inline",
                  active ? "font-semibold text-foreground" : "text-muted-foreground",
                )}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-muted/60">
        <div
          className="h-full rounded-full bg-primary transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
