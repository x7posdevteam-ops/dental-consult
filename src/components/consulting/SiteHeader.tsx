import { Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SurveyHeader, headerButtonClass } from "@/components/survey-kit";

export function SiteHeader() {
  return (
    <SurveyHeader
      sticky
      icon={<ShieldCheck className="size-5" />}
      title="Consultoría tecnológica"
      subtitle="Para Clínicas Dentales"
      right={
        <Button asChild variant="outline" size="sm" className={headerButtonClass}>
          <Link to="/admin">Admin</Link>
        </Button>
      }
    />
  );
}
