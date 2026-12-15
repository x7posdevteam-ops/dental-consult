import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Check, Copy, Download, Mail, Save } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Field } from "@/components/consulting/fields";
import { leadStore } from "@/lib/consulting/store";
import { autoDiagnosis, buildQuote, formatCLP } from "@/lib/consulting/pricing";
import { automationBlueprint, commercialProposal, websitePRD } from "@/lib/consulting/documents";
import { markdownToHtml } from "@/lib/consulting/markdown";
import { printProposal } from "@/lib/proposal-document";
import { STATUS_LABEL, type ConsultantNotes, type Lead } from "@/lib/consulting/types";

export const Route = createFileRoute("/admin/$leadId")({
  head: () => ({
    meta: [
      { title: "Detalle de solicitud | Panel Consultor" },
      {
        name: "description",
        content: "Diagnóstico, motor de precios y documentos generados para la clínica solicitante.",
      },
      { property: "og:title", content: "Detalle de solicitud" },
      { property: "og:description", content: "PRD, blueprint de automatización y propuesta comercial." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: LeadDetail,
});

type TabKey = "prd" | "automation" | "proposal";

function LeadDetail() {
  const { leadId } = useParams({ from: "/admin/$leadId" });
  const [lead, setLead] = useState<Lead | undefined>();
  const [notes, setNotes] = useState<ConsultantNotes | null>(null);
  const [tab, setTab] = useState<TabKey>("prd");

  useEffect(() => {
    const found = leadStore.get(leadId);
    setLead(found);
    if (found) {
      setNotes({ ...found.notes, diagnosis: found.notes.diagnosis || autoDiagnosis(found) });
    }
  }, [leadId]);

  const preview = useMemo(() => {
    if (!lead || !notes) return null;
    const merged: Lead = { ...lead, notes };
    return {
      prd: websitePRD(merged),
      automation: automationBlueprint(merged),
      proposal: commercialProposal(merged),
      quote: buildQuote(merged.survey, notes.discountPct, notes.priceOverrides),
    };
  }, [lead, notes]);

  if (!lead || !notes || !preview) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-muted-foreground">Solicitud no encontrada.</p>
        <Button asChild className="mt-4" variant="outline">
          <Link to="/admin">Volver al listado</Link>
        </Button>
      </div>
    );
  }

  const docs: Record<TabKey, { title: string; md: string }> = {
    prd: { title: "Website PRD", md: preview.prd },
    automation: { title: "Automation Blueprint", md: preview.automation },
    proposal: { title: "Propuesta Comercial", md: preview.proposal },
  };

  const save = () => {
    leadStore.update(lead.id, { notes, status: lead.status === "nuevo" ? "en_revision" : lead.status });
    const updated = leadStore.get(lead.id);
    if (updated) setLead(updated);
    toast.success("Cambios guardados");
  };

  const download = () => {
    const ok = printProposal({
      title: docs[tab].title,
      markdown: docs[tab].md,
      sector: "dental",
      clientName: lead.survey.businessName,
    });
    if (!ok) toast.error("No se pudo abrir la impresión.");
  };

  const sendProposal = () => {
    leadStore.update(lead.id, { notes, status: "propuesta_enviada" });
    const updated = leadStore.get(lead.id);
    if (updated) setLead(updated);
    const subject = `Propuesta Comercial — ${lead.survey.businessName}`;
    const body = preview.proposal.replace(/\*\*/g, "").replace(/^#+\s*/gm, "");
    window.location.href = `mailto:${encodeURIComponent(lead.survey.contactEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.slice(0, 1800))}`;
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="no-print bg-slate-header text-slate-header-foreground">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
          <Button asChild variant="ghost" size="sm" className="mb-3 -ml-2 hover:bg-white/10">
            <Link to="/admin">
              <ArrowLeft className="mr-1 size-4" /> Volver a diagnósticos
            </Link>
          </Button>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-xl font-semibold sm:text-2xl">
                {lead.survey.businessName || "Clínica sin nombre"}
              </h1>
              <p className="text-sm opacity-75">
                {lead.survey.contactName} · {lead.survey.contactEmail}
              </p>
              <p className="mt-1 text-xs opacity-60">Estado: {STATUS_LABEL[lead.status]}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" onClick={save}>
                <Save className="mr-1 size-4" /> Guardar
              </Button>
              <Button variant="secondary" size="sm" onClick={download}>
                <Download className="mr-1 size-4" /> Descargar .PDF
              </Button>
              <Button size="sm" onClick={sendProposal} className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Mail className="mr-1 size-4" /> Aprobar y enviar propuesta
              </Button>
            </div>
          </div>
        </div>
        <div className="gold-rule h-px w-full" />
      </header>

      <main className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
        <div className="space-y-6">
          <section className="surface-elegant p-5">
            <h2 className="font-display text-base font-semibold">Diagnóstico sintetizado</h2>
            <Textarea
              className="mt-3 min-h-48 font-mono text-xs"
              value={notes.diagnosis}
              onChange={(e) => setNotes({ ...notes, diagnosis: e.target.value })}
            />
            <Button
              variant="outline"
              size="sm"
              className="mt-3"
              onClick={() => setNotes({ ...notes, diagnosis: autoDiagnosis(lead) })}
            >
              Regenerar diagnóstico
            </Button>
          </section>

          <section className="surface-elegant p-5">
            <h2 className="font-display text-base font-semibold">Motor de precios</h2>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-left text-xs uppercase text-muted-foreground">
                  <tr>
                    <th className="py-2 font-semibold">Ítem</th>
                    <th className="px-3 py-2 text-right font-semibold">Cant.</th>
                    <th className="py-2 pl-3 text-right font-semibold">Valor unitario</th>
                    <th className="py-2 pl-3 text-right font-semibold">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {preview.quote.items.map((item) => (
                    <tr key={item.label} className="border-t border-border">
                      <td className="py-2 pr-3 text-muted-foreground">{item.label}</td>
                      <td className="px-3 py-2 text-right">{item.qty}</td>
                      <td className="py-2 pl-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          {item.overridden && (
                            <button
                              type="button"
                              title={`Restaurar valor calculado (${formatCLP(item.base)})`}
                              aria-label="Restaurar valor calculado"
                              className="text-xs text-primary underline"
                              onClick={() => {
                                const next = { ...(notes.priceOverrides ?? {}) };
                                delete next[item.label];
                                setNotes({ ...notes, priceOverrides: next });
                              }}
                            >
                              restaurar
                            </button>
                          )}
                          <Input
                            type="number"
                            min={0}
                            step={1000}
                            aria-label={`Valor unitario: ${item.label}`}
                            className={`h-9 w-28 text-right ${item.overridden ? "border-primary" : ""}`}
                            value={item.unit}
                            onChange={(e) =>
                              setNotes({
                                ...notes,
                                priceOverrides: {
                                  ...(notes.priceOverrides ?? {}),
                                  [item.label]: Math.max(0, Number(e.target.value) || 0),
                                },
                              })
                            }
                          />
                        </div>
                      </td>
                      <td className="whitespace-nowrap py-2 pl-3 text-right font-semibold">{formatCLP(item.amount)}</td>
                    </tr>
                  ))}
                  {!preview.quote.items.length && (
                    <tr>
                      <td colSpan={4} className="py-2 text-muted-foreground">Sin ítems seleccionados.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="mt-4 space-y-1 text-sm">
              <Row label="Subtotal" value={formatCLP(preview.quote.subtotal)} />
              <Row label={`Descuento (${notes.discountPct}%)`} value={`-${formatCLP(preview.quote.discount)}`} />
              <Row label="Neto" value={formatCLP(preview.quote.net)} />
              <Row label="IVA 19%" value={formatCLP(preview.quote.vat)} />
              <div className="flex justify-between border-t border-border pt-2 font-display text-base font-semibold">
                <span>Total</span>
                <span>{formatCLP(preview.quote.total)}</span>
              </div>
            </div>
            <div className="mt-4">
              <Field label="Descuento comercial (%)">
                <Input
                  type="number"
                  min={0}
                  max={40}
                  value={notes.discountPct}
                  onChange={(e) =>
                    setNotes({ ...notes, discountPct: Math.max(0, Math.min(40, Number(e.target.value) || 0)) })
                  }
                />
              </Field>
            </div>
          </section>

          <section className="surface-elegant space-y-4 p-5">
            <h2 className="font-display text-base font-semibold">Notas y condiciones</h2>
            <Field label="Términos de pago">
              <Textarea
                className="min-h-24 text-sm"
                value={notes.paymentTerms}
                onChange={(e) => setNotes({ ...notes, paymentTerms: e.target.value })}
              />
            </Field>
            <Field label="Observaciones del consultor">
              <Textarea
                className="min-h-24 text-sm"
                value={notes.observations}
                onChange={(e) => setNotes({ ...notes, observations: e.target.value })}
                placeholder="Supuestos, exclusiones o acuerdos particulares."
              />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Consultor">
                <Input
                  value={notes.consultantName}
                  onChange={(e) => setNotes({ ...notes, consultantName: e.target.value })}
                  placeholder="Nombre del consultor"
                />
              </Field>
              <Field label="Cargo">
                <Input
                  value={notes.consultantRole}
                  onChange={(e) => setNotes({ ...notes, consultantRole: e.target.value })}
                />
              </Field>
            </div>
          </section>
        </div>

        <Tabs value={tab} onValueChange={(v) => setTab(v as TabKey)} className="min-w-0">
          <TabsList className="no-print grid w-full grid-cols-3">
            <TabsTrigger value="prd">Website PRD</TabsTrigger>
            <TabsTrigger value="automation">Automation Blueprint</TabsTrigger>
            <TabsTrigger value="proposal">Propuesta Comercial</TabsTrigger>
          </TabsList>
          {(Object.keys(docs) as TabKey[]).map((key) => (
            <TabsContent key={key} value={key} className="mt-4">
              <DocPanel title={docs[key].title} md={docs[key].md} />
            </TabsContent>
          ))}
        </Tabs>
      </main>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-muted-foreground">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

function DocPanel({ title, md }: { title: string; md: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(md);
    setCopied(true);
    toast.success("Markdown copiado");
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="surface-elegant overflow-hidden">
      <div className="no-print flex items-center justify-between gap-3 border-b border-border px-5 py-3">
        <h2 className="font-display text-sm font-semibold">{title}</h2>
        <Button variant="outline" size="sm" onClick={copy}>
          {copied ? <Check className="mr-1 size-4" /> : <Copy className="mr-1 size-4" />}
          Copiar Markdown
        </Button>
      </div>
      <div
        className="doc-preview max-h-[70vh] overflow-y-auto px-6 py-5"
        dangerouslySetInnerHTML={{ __html: markdownToHtml(md) }}
      />
    </div>
  );
}
