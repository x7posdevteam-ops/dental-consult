export type LeadStatus = "nuevo" | "en_revision" | "propuesta_enviada";

export interface SurveyData {
  contactName: string;
  contactEmail: string;
  contactPhone: string;

  businessName: string;
  legalName: string;
  address: string;
  businessPhone: string;
  schedule: string;
  /** Propuesta de valor / concepto del negocio (entra al PRD del sitio). */
  valueProposition: string;
  /** Selección múltiple (los leads antiguos guardaban un texto único). */
  audience: string[];
  wantsWebsite: boolean;

  hasDomain: boolean;
  domain: string;
  companyEmail: string;
  brandTone: string;
  palette: string;

  specialties: string[];
  addons: string[];
  gateways: string[];
  aiModules: string[];

  wantsAutomation: boolean;
  automations: string[];
}

export interface ConsultantNotes {
  diagnosis: string;
  paymentTerms: string;
  observations: string;
  discountPct: number;
  /** Valor fijado por el consultor por ítem (clave = etiqueta del ítem). */
  priceOverrides?: Record<string, number>;
  consultantName: string;
  consultantRole: string;
}

export interface Lead {
  id: string;
  createdAt: string;
  status: LeadStatus;
  survey: SurveyData;
  notes: ConsultantNotes;
}

export const emptySurvey = (): SurveyData => ({
  contactName: "",
  contactEmail: "",
  contactPhone: "",
  businessName: "",
  legalName: "",
  address: "",
  businessPhone: "",
  schedule: "Lun a Vie 09:00–20:00 · Sáb 10:00–14:00",
  valueProposition: "",
  audience: [],
  wantsWebsite: true,
  hasDomain: false,
  domain: "",
  companyEmail: "",
  brandTone: "",
  palette: "",
  specialties: [],
  addons: [],
  gateways: [],
  aiModules: [],
  wantsAutomation: false,
  automations: [],
});

export const defaultNotes = (): ConsultantNotes => ({
  diagnosis: "",
  paymentTerms: "50% al inicio del proyecto, 30% al cierre del Sprint 2 y 20% contra entrega final. Facturación electrónica (DTE) a 15 días.",
  observations: "",
  discountPct: 0,
  consultantName: "",
  consultantRole: "Consultor Tecnológico",
});

export const STATUS_LABEL: Record<LeadStatus, string> = {
  nuevo: "Nuevo",
  en_revision: "En revisión",
  propuesta_enviada: "Propuesta enviada",
};

/** Normaliza el público objetivo (compatibilidad con leads guardados como texto). */
export function audienceList(a: string | string[] | undefined): string[] {
  if (Array.isArray(a)) return a;
  return a ? [a] : [];
}
