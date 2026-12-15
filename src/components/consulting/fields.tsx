import type { ReactNode } from "react";
import { OptionPicker, ToggleRow } from "@/components/survey-kit";
import { Label } from "@/components/ui/label";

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

/** Selector unificado (aspecto de veterinarias). Ver OptionPicker en survey-kit. */
export function OptionList({
  options,
  value,
  onChange,
  multiple = false,
  columns,
}: {
  options: string[];
  value: string[] | string;
  onChange: (next: string[] | string) => void;
  multiple?: boolean;
  columns?: 1 | 2;
}) {
  return <OptionPicker options={options} value={value} onChange={onChange} multiple={multiple} cols={columns === 1 ? 1 : undefined} />;
}

/** Interruptor con icono (aspecto de dental, idéntico en todas las encuestas). */
export function ToggleCard(props: {
  icon: ReactNode;
  title: string;
  subtitle: string;
  checked: boolean;
  onCheckedChange: (v: boolean) => void;
}) {
  return (
    <ToggleRow
      icon={props.icon}
      title={props.title}
      subtitle={props.subtitle}
      checked={props.checked}
      onChange={props.onCheckedChange}
    />
  );
}
