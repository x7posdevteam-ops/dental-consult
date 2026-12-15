import { defaultNotes, emptySurvey, type ConsultantNotes, type Lead, type LeadStatus, type SurveyData } from "./types";
import { submitLead } from "@/lib/lead-sync";

const KEY = "dentaltech-leads-v1";
const AUTH_KEY = "dentaltech-consultant-session";

export const CONSULTANT_EMAIL = "consultor@dentaltech.cl";
export const CONSULTANT_PASSWORD = "consultor2026";

const listeners = new Set<() => void>();

function read(): Lead[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return seed();
    return JSON.parse(raw) as Lead[];
  } catch {
    return [];
  }
}

function write(leads: Lead[]) {
  window.localStorage.setItem(KEY, JSON.stringify(leads));
  listeners.forEach((l) => l());
}

function seed(): Lead[] {
  const demo: Lead[] = [
    {
      id: "demo-1",
      createdAt: new Date().toISOString(),
      status: "nuevo",
      survey: {
        ...emptySurvey(),
        contactName: "Camila Rojas",
        contactEmail: "camila.rojas@clinicasonrisaviva.cl",
        contactPhone: "+56 9 8712 4433",
        businessName: "Clínica Sonrisa Viva",
        legalName: "Sonrisa Viva SpA",
        address: "Av. Apoquindo 4501, Las Condes, Santiago",
        businessPhone: "+56 2 2456 7788",
        schedule: "Lun a Vie 09:00–20:00 · Sáb 09:00–14:00",
        audience: "Pacientes particulares de alto estándar",
        wantsWebsite: true,
        hasDomain: true,
        domain: "clinicasonrisaviva.cl",
        companyEmail: "contacto@clinicasonrisaviva.cl",
        brandTone: "Moderno / Cercano",
        palette: "Celeste clínico y gris plata",
        specialties: ["Rehabilitación Oral e Implantes", "Estética Dental y Diseño de Sonrisa"],
        addons: ["Agendamiento online integrado", "Chatbot FAQ de atención rápida con IA"],
        gateways: ["Webpay", "Flow"],
        aiModules: ["Recordatorios inteligentes de citas vía WhatsApp y SMS"],
        wantsAutomation: true,
        automations: [
          "Emisión y recepción masiva de DTEs / integración con SII",
          "Conciliación bancaria automática (Fintoc / Belvo)",
        ],
      },
      notes: defaultNotes(),
    },
  ];
  if (typeof window !== "undefined") window.localStorage.setItem(KEY, JSON.stringify(demo));
  return demo;
}

export const leadStore = {
  subscribe(cb: () => void) {
    listeners.add(cb);
    return () => {
      listeners.delete(cb);
    };
  },
  list(): Lead[] {
    return read().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },
  get(id: string): Lead | undefined {
    return read().find((l) => l.id === id);
  },
  create(survey: SurveyData): Lead {
    const lead: Lead = {
      id: `lead-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: "nuevo",
      survey,
      notes: defaultNotes(),
    };
    write([...read(), lead]);
    submitLead({
      sector: "dental",
      source: "dental-consult",
      contact_name: survey.contactName,
      company_name: survey.businessName,
      email: survey.contactEmail,
      phone: survey.contactPhone,
      wants_website: survey.wantsWebsite,
      wants_automation: survey.wantsAutomation,
      answers: survey,
    });
    return lead;
  },
  update(id: string, patch: { notes?: Partial<ConsultantNotes>; status?: LeadStatus }) {
    write(
      read().map((l) =>
        l.id === id
          ? { ...l, status: patch.status ?? l.status, notes: { ...l.notes, ...patch.notes } }
          : l,
      ),
    );
  },
};

export const auth = {
  isLoggedIn() {
    if (typeof window === "undefined") return false;
    return window.sessionStorage.getItem(AUTH_KEY) === "1";
  },
  login(email: string, password: string) {
    const ok =
      email.trim().toLowerCase() === CONSULTANT_EMAIL && password === CONSULTANT_PASSWORD;
    if (ok) window.sessionStorage.setItem(AUTH_KEY, "1");
    return ok;
  },
  logout() {
    window.sessionStorage.removeItem(AUTH_KEY);
  },
};
