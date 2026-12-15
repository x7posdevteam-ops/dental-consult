import type { Lead, SurveyData } from "./types";

export interface LineItem {
  label: string;
  amount: number;
  /** Valor calculado por el motor, antes del ajuste del consultor. */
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

type RawItem = Pick<LineItem, "label" | "amount">;

export function buildQuote(
  survey: SurveyData,
  discountPct = 0,
  overrides: Record<string, number> = {},
): Quote {
  const raw: RawItem[] = [];

  if (survey.wantsWebsite) {
    raw.push({
      label: "Sitio corporativo base (páginas core, Maps, WhatsApp, formulario, widget WCAG 2.1 AA)",
      amount: WEB_BASE,
    });
    if (survey.specialties.length) {
      raw.push({
        label: `Landings de especialidad (${survey.specialties.length})`,
        amount: survey.specialties.length * SPECIALTY_PAGE,
      });
    }
    survey.addons.forEach((a) => raw.push({ label: a, amount: ADDON_PRICES[a] ?? 250000 }));
    if (survey.gateways.length) {
      raw.push({
        label: `Integración de pasarelas de pago (${survey.gateways.join(", ")})`,
        amount: survey.gateways.length * GATEWAY_PRICE,
      });
    }
    survey.aiModules.forEach((a) => raw.push({ label: a, amount: AI_PRICES[a] ?? 300000 }));
  }

  if (survey.wantsAutomation) {
    survey.automations.forEach((a) =>
      raw.push({ label: a, amount: AUTOMATION_PRICES[a] ?? 500000 }),
    );
  }

  const items: LineItem[] = raw.map((r) => {
    const o = overrides[r.label];
    const has = typeof o === "number" && Number.isFinite(o) && o >= 0;
    const amount = has ? Math.round(o) : r.amount;
    return { label: r.label, base: r.amount, amount, overridden: has && amount !== r.amount };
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
      `${s.businessName || "La clínica"} requiere una presencia digital que convierta búsquedas locales en horas agendadas${s.audience ? `, con foco en ${s.audience.toLowerCase()}` : ""}.`,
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
