import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { CheckCircle2, Globe, Workflow } from "lucide-react";
import { SiteHeader } from "@/components/consulting/SiteHeader";
import { Stepper } from "@/components/consulting/Stepper";
import { OptionPicker, PALETTE_CUSTOM_LABEL, PALETTE_PRESETS, SurveyHero, TextArea, heroSubtitle } from "@/components/survey-kit";
import { Field, OptionList, ToggleCard } from "@/components/consulting/fields";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ADDONS,
  AI_MODULES,
  AUDIENCES,
  AUTOMATIONS,
  BRAND_TONES,
  GATEWAYS,
  PRIVACY_NOTE,
  SPECIALTIES,
} from "@/lib/consulting/options";
import { emptySurvey, type SurveyData } from "@/lib/consulting/types";
import { leadStore } from "@/lib/consulting/store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Diagnóstico digital para clínicas dentales | Santiago" },
      {
        name: "description",
        content:
          "Consultoría tecnológica para clínicas dentales en Santiago: diagnóstico de cuellos de botella, sitio web y automatización operativa con propuesta comercial en 48 horas.",
      },
      { property: "og:title", content: "Diagnóstico digital para clínicas dentales" },
      {
        property: "og:description",
        content:
          "Responda el diagnóstico y reciba un PRD y propuesta comercial para su clínica dental en Santiago.",
      },
    ],
  }),
  component: SurveyPage,
});

function SurveyPage() {
  const [data, setData] = useState<SurveyData>(emptySurvey);
  const [index, setIndex] = useState(0);
  const [sent, setSent] = useState(false);

  const set = <K extends keyof SurveyData>(key: K, value: SurveyData[K]) =>
    setData((d) => ({ ...d, [key]: value }));

  const steps = useMemo(() => {
    const base = [
      { id: 1, label: "Contacto" },
      { id: 2, label: "Negocio" },
    ];
    if (data.wantsWebsite) {
      base.push(
        { id: 3, label: "Presencia digital" },
        { id: 4, label: "Especialidades" },
        { id: 5, label: "Funcionalidades" },
      );
    }
    base.push({ id: 6, label: "Automatización" });
    return base;
  }, [data.wantsWebsite]);

  const current = Math.min(index, steps.length - 1);
  const stepId = steps[current]!.id;
  const isLast = current === steps.length - 1;

  const goNext = () => {
    if (stepId === 1 && (!data.contactName.trim() || !/\S+@\S+\.\S+/.test(data.contactEmail))) {
      toast.error("Complete el nombre y un email de contacto válido.");
      return;
    }
    if (stepId === 2 && !data.businessName.trim()) {
      toast.error("Ingrese el nombre de la clínica.");
      return;
    }
    if (stepId === 2 && data.audience.length === 0) {
      toast.error("Seleccione al menos un público objetivo.");
      return;
    }
    if (stepId === 3 && !data.brandTone) {
      toast.error("Seleccione el tono de marca.");
      return;
    }
    if (stepId === 3 && !data.palette.trim()) {
      toast.error("Elija una paleta de colores o escriba su combinación.");
      return;
    }
    if (stepId === 3 && data.hasDomain && !data.domain.trim()) {
      toast.error("Indique el dominio actual.");
      return;
    }
    setIndex(current + 1);
  };

  const submit = () => {
    leadStore.create(data);
    setSent(true);
  };

  if (sent) {
    return (
      <div className="surface-grid min-h-screen bg-background">

        <SiteHeader />
        <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
          <div className="surface-elegant p-8 text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-secondary text-primary">
              <CheckCircle2 className="size-8" />
            </span>
            <h1 className="mt-5 font-display text-2xl font-semibold">Diagnóstico recibido</h1>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
              Un consultor revisará su solicitud y enviará el diagnóstico junto a la propuesta
              comercial en un plazo de 48 horas hábiles al correo indicado.
            </p>
            <Button
              className="mt-6"
              onClick={() => {
                setData(emptySurvey());
                setIndex(0);
                setSent(false);
              }}
            >
              Volver
            </Button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="surface-grid min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <SurveyHero
          title="Diagnóstico tecnológico de su clínica"
          subtitle={heroSubtitle(steps.length, "clínica dental")}
        />

        <div className="mx-auto mt-8 w-full max-w-5xl">
          <Stepper steps={steps} current={current} />
        </div>

        <div className="surface-elegant mx-auto mt-6 max-w-3xl p-6 sm:p-8">
          {stepId === 1 && (

            <section className="space-y-5">
              <StepTitle title="Información de contacto" desc="¿Con quién coordinamos el diagnóstico?" />
              <Field label="Nombre del contacto">
                <Input
                  value={data.contactName}
                  onChange={(e) => set("contactName", e.target.value)}
                  placeholder="Camila Rojas"
                  maxLength={100}
                />
              </Field>
              <Field label="Email de contacto">
                <Input
                  type="email"
                  value={data.contactEmail}
                  onChange={(e) => set("contactEmail", e.target.value)}
                  placeholder="contacto@suclinica.cl"
                  maxLength={255}
                />
              </Field>
              <Field label="Teléfono de contacto">
                <Input
                  value={data.contactPhone}
                  onChange={(e) => set("contactPhone", e.target.value)}
                  placeholder="+56 9 1234 5678"
                  maxLength={30}
                />
              </Field>
            </section>
          )}

          {stepId === 2 && (
            <section className="space-y-5">
              <StepTitle title="Información del negocio" desc="Datos operativos de la clínica." />
              <Field label="Nombre del negocio / clínica">
                <Input
                  value={data.businessName}
                  onChange={(e) => set("businessName", e.target.value)}
                  placeholder="Clínica Sonrisa Viva"
                  maxLength={120}
                />
              </Field>
              <Field label="Razón social">
                <Input
                  value={data.legalName}
                  onChange={(e) => set("legalName", e.target.value)}
                  placeholder="Sonrisa Viva SpA"
                  maxLength={120}
                />
              </Field>
              <Field label="Dirección (Santiago, Chile)">
                <Input
                  value={data.address}
                  onChange={(e) => set("address", e.target.value)}
                  placeholder="Av. Apoquindo 4501, Las Condes"
                  maxLength={160}
                />
              </Field>
              <Field label="Teléfono">
                <Input
                  value={data.businessPhone}
                  onChange={(e) => set("businessPhone", e.target.value)}
                  placeholder="+56 2 2456 7788"
                  maxLength={30}
                />
              </Field>
              <Field label="Horario de atención">
                <Input
                  value={data.schedule}
                  onChange={(e) => set("schedule", e.target.value)}
                  placeholder="Lun a Vie 09:00–20:00 · Sáb 10:00–14:00"
                  maxLength={120}
                />
              </Field>
              <Field label="Propuesta de valor / concepto">
                <TextArea
                  rows={3}
                  value={data.valueProposition}
                  onChange={(e) => set("valueProposition", e.target.value)}
                  placeholder="Ej.: Odontología familiar sin dolor, con agenda online y resultados visibles"
                  maxLength={600}
                />
              </Field>
              <Field label="Público objetivo">
                <OptionList
                  options={AUDIENCES}
                  multiple
                  value={data.audience}
                  onChange={(v) => set("audience", v as string[])}
                />
              </Field>
              <ToggleCard
                icon={<Globe className="size-5" />}
                title="Solicitar sitio web"
                subtitle="Sitio corporativo completo con páginas core, Google Maps, WhatsApp, formulario, widget de accesibilidad WCAG 2.1 AA y add-ons opcionales."
                checked={data.wantsWebsite}
                onCheckedChange={(v) => set("wantsWebsite", v)}
              />
            </section>
          )}

          {stepId === 3 && (
            <section className="space-y-5">
              <StepTitle title="Presencia digital" desc="Identidad, dominio y tono de marca." />
              <Field label="¿Tiene dominio propio?">
                <OptionList
                  options={["Sí", "No"]}
                  value={data.hasDomain ? "Sí" : "No"}
                  onChange={(v) => set("hasDomain", v === "Sí")}
                  columns={2}
                />
              </Field>
              {data.hasDomain && (
                <Field label="Dominio">
                  <Input
                    value={data.domain}
                    onChange={(e) => set("domain", e.target.value)}
                    placeholder="suclinica.cl"
                    maxLength={120}
                  />
                </Field>
              )}
              <Field label="Correo de la empresa">
                <Input
                  type="email"
                  value={data.companyEmail}
                  onChange={(e) => set("companyEmail", e.target.value)}
                  placeholder="contacto@suclinica.cl"
                  maxLength={255}
                />
              </Field>
              <Field label="Tono de la marca">
                <OptionList
                  options={BRAND_TONES}
                  value={data.brandTone}
                  onChange={(v) => set("brandTone", v as string)}
                />
              </Field>
              <Field label="Preferencia de colores / paleta" hint="Elija una paleta o describa su propia combinación">
                <OptionPicker options={PALETTE_PRESETS} value={data.palette} onChange={(v) => set("palette", v)} custom={PALETTE_CUSTOM_LABEL} />
              </Field>
            </section>
          )}

          {stepId === 4 && (
            <section className="space-y-5">
              <StepTitle
                title="Especialidades"
                desc="Seleccione las especialidades que tendrán landing dedicada."
              />
              <OptionList
                options={SPECIALTIES}
                value={data.specialties}
                onChange={(v) => set("specialties", v as string[])}
                multiple
              />
            </section>
          )}

          {stepId === 5 && (
            <section className="space-y-6">
              <StepTitle title="Funcionalidades avanzadas" desc="Add-ons, pagos y módulos de IA." />
              <Field label="Add-ons del sitio">
                <OptionList
                  options={ADDONS}
                  value={data.addons}
                  onChange={(v) => set("addons", v as string[])}
                  multiple
                />
              </Field>
              <Field label="Pasarela de pagos">
                <OptionList
                  options={GATEWAYS}
                  value={data.gateways}
                  onChange={(v) => set("gateways", v as string[])}
                  multiple
                  columns={2}
                />
              </Field>
              <Field label="Módulos de IA">
                <OptionList
                  options={AI_MODULES}
                  value={data.aiModules}
                  onChange={(v) => set("aiModules", v as string[])}
                  multiple
                />
              </Field>
            </section>
          )}

          {stepId === 6 && (
            <section className="space-y-5">
              <StepTitle
                title="Automatización operativa"
                desc="Procesos administrativos que hoy consumen horas del equipo."
              />
              <ToggleCard
                icon={<Workflow className="size-5" />}
                title="Solicitar Automatización Operativa"
                subtitle="Diagnóstico de cuellos de botella y roadmap modular por fases."
                checked={data.wantsAutomation}
                onCheckedChange={(v) => set("wantsAutomation", v)}
              />
              {data.wantsAutomation && (
                <Field label="Procesos a automatizar">
                  <OptionList
                    options={AUTOMATIONS}
                    value={data.automations}
                    onChange={(v) => set("automations", v as string[])}
                    multiple
                  />
                </Field>
              )}
            </section>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
            {current > 0 && (
              <Button variant="outline" onClick={() => setIndex(current - 1)} className="mr-auto">
                Atrás
              </Button>
            )}
            {isLast ? (
              <Button onClick={submit}>Solicitar diagnóstico y propuesta</Button>
            ) : (
              <Button onClick={goNext}>Continuar</Button>
            )}
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">{PRIVACY_NOTE}</p>

      </main>
    </div>
  );
}

function StepTitle({ title, desc }: { title: string; desc: string }) {
  return (
    <div>
      <h2 className="font-display text-xl font-semibold">{title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
    </div>
  );
}
