import { ShieldCheck } from "lucide-react";
import { SurveyHeader } from "@/components/survey-kit";

export function SiteHeader() {
  return (
    <SurveyHeader
      sticky
      icon={<ShieldCheck className="size-5" />}
      title="Consultoría tecnológica"
      subtitle="Para Clínicas Dentales"
    />
  );
}
