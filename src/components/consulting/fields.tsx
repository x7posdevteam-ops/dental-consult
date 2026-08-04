import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium">{label}</Label>
      {children}
      {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

export function OptionList({
  options,
  value,
  onChange,
  multiple = false,
  columns = 1,
}: {
  options: string[];
  value: string[] | string;
  onChange: (next: string[] | string) => void;
  multiple?: boolean;
  columns?: 1 | 2;
}) {
  const selected = (opt: string) =>
    multiple ? (value as string[]).includes(opt) : value === opt;

  const toggle = (opt: string) => {
    if (!multiple) return onChange(opt);
    const arr = value as string[];
    onChange(arr.includes(opt) ? arr.filter((a) => a !== opt) : [...arr, opt]);
  };

  return (
    <div className={cn("grid gap-3", columns === 2 && "sm:grid-cols-2")}>
      {options.map((opt) => {
        const isOn = selected(opt);
        return (
          <button
            key={opt}
            type="button"
            onClick={() => toggle(opt)}
            className={cn(
              "flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all duration-200",
              isOn
                ? "border-primary bg-secondary shadow-soft"
                : "border-border bg-card hover:border-primary/40 hover:bg-secondary/50",
            )}
          >
            <span className="font-medium">{opt}</span>
            <span
              className={cn(
                "grid size-5 shrink-0 place-items-center rounded-full border transition-colors",
                isOn ? "border-primary bg-primary text-primary-foreground" : "border-border",
                !multiple && "rounded-full",
              )}
            >
              {isOn ? <Check className="size-3" /> : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function ToggleCard({
  icon,
  title,
  subtitle,
  checked,
  onCheckedChange,
}: {
  icon: ReactNode;
  title: string;
  subtitle: string;
  checked: boolean;
  onCheckedChange: (v: boolean) => void;
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-4 rounded-xl border p-4 transition-colors duration-200",
        checked ? "border-primary bg-secondary/70" : "border-border bg-card",
      )}
    >
      <span
        className={cn(
          "grid size-11 shrink-0 place-items-center rounded-xl",
          checked ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
        )}
      >
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-display text-base font-semibold">{title}</p>
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
      </div>
      <Switch checked={checked} onCheckedChange={onCheckedChange} className="mt-1" />
    </div>
  );
}
