import type { Lead, SurveyData } from "./types";
import { OTHER_DEFAULT_PRICE, splitOthers } from "@/components/survey-kit";
import { audienceList } from "./types";

export interface LineItem {
  label: string;
  qty: number;
  /** Valor unitario vigente (calculado o ajustado por el consultor). */
  unit: number;
  /** Total de la línea = qty × unit. */
  amount: number;
  /** Valor unitario calculado por el motor, antes del ajuste del consultor. */
  base: number;
  overridden: boolean;
}

const WEB_BASE = 1290000;
const SPECIALTY_PAGE = 90000;

const ADDON_PRICES: Record<string, number> = {
  "Agendamiento online integrado": 450000,
  "Chatbot FAQ de atención rápida con IA": 380000,
  "Portal de pacientes / historias clínicas resumidas": 620000,
  "Calculadora de presupuestos dentales": 260000,
};

const AI_PRICES: Record<string, number> = {
  "Asistente virtual de pre-diagnóstico por síntomas": 520000,
  "Recordatorios inteligentes de citas vía WhatsApp y SMS": 340000,
  "Análisis automatizado de satisfacción del paciente": 290000,
};

const AUTOMATION_PRICES: Record<string, number> = {
  "Emisión y recepción masiva de DTEs / integración con SII": 780000,
  "Conciliación bancaria automática (Fintoc / Belvo)": 640000,
  "Gestión de remuneraciones y Previred para staff médico/administrativo": 520000,
  "Automatización de fichas clínicas y recordatorios de no-asistencia (RPA / WhatsApp)": 690000,
  "Procesamiento OCR de órdenes de laboratorio dental y facturas de insumos": 730000,
};

const GATEWAY_PRICE = 180000;

export function formatCLP(value: number) {
  return `$${Math.round(value).toLocaleString("es-CL")} CLP`;
}

export interface Quote {
  items: LineItem[];
  subtotal: number;
  discount: number;
  net: number;
  vat: number;
  total: number;
}

type RawItem = { label: string; qty?: number; unit: number };

export function buildQuote(
  survey: SurveyData,
  discountPct = 0,
  overrides: Record<string, number> = {},
): Quote {
  const raw: RawItem[] = [];
  /** Cada "Otros" marcado es una línea aparte, con precio base editable por el consultor. */
  const others = (cat: string, list: string[]) =>
    splitOthers(list).others.forEach((t) =>
      raw.push({ label: `Otros (${cat}): ${t || "sin especificar"}`, unit: OTHER_DEFAULT_PRICE }),
    );
  const spec = splitOthers(survey.specialties).regular;
  const addons = splitOthers(survey.addons).regular;
  const gateways = splitOthers(survey.gateways).regular;
  const ai = splitOthers(survey.aiModules).regular;
  const autos = splitOthers(survey.automations).regular;

  if (survey.wantsWebsite) {
    raw.push({
      label: "Sitio corporativo base (páginas core, Maps, WhatsApp, formulario, widget WCAG 2.1 AA)",
      unit: WEB_BASE,
    });
    if (spec.length) {
      raw.push({
        label: `Landings de especialidad (${spec.length})`,
        qty: spec.length,
        unit: SPECIALTY_PAGE,
      });
    }
    others("especialidad", survey.specialties);
    addons.forEach((a) => raw.push({ label: a, unit: ADDON_PRICES[a] ?? 250000 }));
    others("add-on", survey.addons);
    if (gateways.length) {
      raw.push({
        label: `Integración de pasarelas de pago (${gateways.join(", ")})`,
        qty: gateways.length,
        unit: GATEWAY_PRICE,
      });
    }
    others("pasarela de pago", survey.gateways);
    ai.forEach((a) => raw.push({ label: a, unit: AI_PRICES[a] ?? 300000 }));
    others("módulo IA", survey.aiModules);
  }

  if (survey.wantsAutomation) {
    autos.forEach((a) => raw.push({ label: a, unit: AUTOMATION_PRICES[a] ?? 500000 }));
    others("automatización", survey.automations);
  }

  const items: LineItem[] = raw.map((r) => {
    const o = overrides[r.label];
    const has = typeof o === "number" && Number.isFinite(o) && o >= 0;
    const qty = r.qty ?? 1;
    const unit = has ? Math.round(o) : r.unit;
    return { label: r.label, qty, base: r.unit, unit, amount: qty * unit, overridden: has && unit !== r.unit };
  });
  const subtotal = items.reduce((s, i) => s + i.amount, 0);
  const discount = Math.round((subtotal * discountPct) / 100);
  const net = subtotal - discount;
  const vat = Math.round(net * 0.19);
  return { items, subtotal, discount, net, vat, total: net + vat };
}

export function autoDiagnosis(lead: Lead): string {
  const s = lead.survey;
  const points: string[] = [];
  if (s.wantsWebsite) {
    points.push(
      `${s.businessName || "La clínica"} requiere una presencia digital que convierta búsquedas locales en horas agendadas${audienceList(s.audience).length ? `, con foco en ${audienceList(s.audience).join(", ").toLowerCase()}` : ""}.`,
    );
    if (!s.hasDomain) points.push("No existe dominio propio: la identidad digital y el correo corporativo dependen de terceros, lo que debilita confianza y trazabilidad.");
    if (s.addons.includes("Agendamiento online integrado"))
      points.push("La captación de horas depende de llamadas telefónicas, generando pérdida de demanda fuera de horario.");
  }
  if (s.wantsAutomation) {
    points.push(
      `Se detectan cuellos de botella operativos en ${s.automations.length} proceso(s) administrativos ejecutados hoy de forma manual, con riesgo de error tributario y sobrecarga del equipo.`,
    );
    if (s.automations.some((a) => a.includes("DTE")))
      points.push("La emisión y recepción de DTEs manual expone a la clínica a rechazos del SII y descuadres contables.");
    if (s.automations.some((a) => a.includes("no-asistencia")))
      points.push("La tasa de no-asistencia (no-show) impacta directamente la ocupación de sillón y el ingreso por hora clínica.");
  }
  if (!points.length) points.push("Solicitud sin alcance definido: se requiere sesión de levantamiento inicial.");
  return points.map((p) => `- ${p}`).join("\n");
}
