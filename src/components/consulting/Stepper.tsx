import { SurveyStepper } from "@/components/survey-kit";

export function Stepper({ steps, current }: { steps: { id: number; label: string }[]; current: number }) {
  return <SurveyStepper steps={steps.map((s) => s.label)} current={current} />;
}
