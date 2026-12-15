import { buildQuote, formatCLP } from "./pricing";
import { audienceList, type Lead } from "./types";

const dash = "—";
const list = (arr: string[]) => (arr.length ? arr.map((a) => `- ${a}`).join("\n") : `- ${dash}`);

function validity() {
  const d = new Date();
  d.setDate(d.getDate() + 30);
  return d.toLocaleDateString("es-CL");
}

export function websitePRD(lead: Lead): string {
  const s = lead.survey;
  if (!s.wantsWebsite)
    return `# Website PRD\n\n*La clínica no solicitó desarrollo web en esta etapa.*`;
  return `# Website PRD ${dash} ${s.businessName || "Clínica dental"}

## 1. Contexto
- Razón social: ${s.legalName || dash}
- Dirección: ${s.address || dash}
- Teléfono: ${s.businessPhone || dash}
- Horario de atención: ${s.schedule || dash}
- Propuesta de valor / concepto: ${s.valueProposition || dash}
- Público objetivo: ${audienceList(s.audience).join(", ") || dash}

## 2. Identidad y marca
- Dominio: ${s.hasDomain ? s.domain || "declarado sin detalle" : "sin dominio propio (se gestiona registro .cl)"}
- Correo corporativo: ${s.companyEmail || dash}
- Tono de marca: ${s.brandTone || dash}
- Paleta preferida: ${s.palette || dash}

## 3. Alcance base del sitio
- Páginas core: Home, Especialidades, Equipo clínico, Precios/Convenios, Blog, Contacto
- Integración Google Maps con ficha de la clínica
- Botón flotante de WhatsApp con mensaje precargado
- Formulario de contacto validado (Zod) con anti-spam
- Widget de Accesibilidad Universal WCAG 2.1 AA: escala tipográfica, alto contraste, escala de grises y fuente OpenDyslexic
- SEO local técnico: metadatos por página, JSON-LD \`Dentist\`, sitemap y canonical
- Rendimiento objetivo: LCP < 2,5s en 4G, Core Web Vitals en verde

## 4. Especialidades (landings dedicadas)
${list(s.specialties)}

## 5. Add-ons solicitados
${list(s.addons)}

## 6. Pasarelas de pago
${list(s.gateways)}

## 7. Módulos de IA
${list(s.aiModules)}

## 8. Requisitos no funcionales
- Responsive mobile-first, soporte navegadores últimas 2 versiones
- Hosting en CDN con TLS y respaldos diarios
- Cumplimiento Ley 19.628 (protección de datos personales) y consentimiento explícito en formularios
- Analítica de conversión: eventos de agenda, WhatsApp y formulario

## 9. Criterios de aceptación
- Todas las páginas core publicadas y navegables
- Widget de accesibilidad operativo y persistente entre páginas
- Formulario entrega notificación al correo corporativo
- Auditoría Lighthouse ≥ 90 en Accesibilidad y SEO`;
}

export function automationBlueprint(lead: Lead): string {
  const s = lead.survey;
  if (!s.wantsAutomation)
    return `# Automation Blueprint\n\n*La clínica no solicitó automatización operativa en esta etapa.*`;
  return `# Automation Blueprint ${dash} ${s.businessName || "Clínica dental"}

## 1. Procesos a automatizar
${list(s.automations)}

## 2. Diagnóstico de cuellos de botella
${lead.notes.diagnosis || "- Pendiente de síntesis del consultor."}

## 3. Arquitectura propuesta
- Orquestador de flujos con colas y reintentos idempotentes
- Capa de integración con proveedores locales (SII, Fintoc/Belvo, Previred, WhatsApp Business API)
- Bóveda de credenciales cifrada y registro de auditoría por ejecución
- Panel de monitoreo con alertas por falla y SLA de reproceso

## 4. Roadmap modular por fases
| Fase | Foco | Duración |
| --- | --- | --- |
| Fase 1 | Levantamiento, accesos y automatización del proceso crítico | 2 semanas |
| Fase 2 | Automatizaciones complementarias e integración contable | 2 semanas |
| Fase 3 | Monitoreo, alertas, capacitación y traspaso | 1-2 semanas |

## 5. Cumplimiento
- Ley 19.628 sobre protección de la vida privada
- Ley 19.799 de documentos y firma electrónica
- Normativa del SII para emisión y recepción de DTEs

## 6. Métricas de éxito
- Reducción de horas administrativas mensuales
- Disminución de rechazos tributarios a 0 casos evitables
- Reducción de la tasa de no-asistencia de pacientes`;
}

export function commercialProposal(lead: Lead): string {
  const s = lead.survey;
  const q = buildQuote(s, lead.notes.discountPct, lead.notes.priceOverrides);
  const priceRows = q.items.map((i) => `| ${i.label} | ${formatCLP(i.amount)} |`).join("\n");

  return `# Propuesta Comercial

**Cliente:** ${s.businessName || dash} (${s.legalName || dash})
**Contacto:** ${s.contactName || dash} ${dash} ${s.contactEmail || dash} ${dash} ${s.contactPhone || dash}
**Fecha:** ${new Date().toLocaleDateString("es-CL")} · **Vigencia:** 30 días (hasta ${validity()})

## 1. Resumen ejecutivo
Programa de consultoría tecnológica orientado a convertir la operación de ${s.businessName || "la clínica"} en un flujo digital medible: captación de pacientes desde búsqueda local, agenda sin fricción y administración automatizada según normativa chilena.

## 2. Objetivo del negocio
Aumentar la ocupación de sillón clínico y liberar horas administrativas, reduciendo errores tributarios y pérdidas por no-asistencia${audienceList(s.audience).length ? `, con foco comercial en ${audienceList(s.audience).join(", ").toLowerCase()}` : ""}.

## 3. Diagnóstico
${lead.notes.diagnosis || "- Pendiente de síntesis del consultor."}

## 4. Alcance Web
${
  s.wantsWebsite
    ? `- Páginas core: Home, Especialidades, Equipo, Precios/Convenios, Blog y Contacto
- Google Maps embebido con ficha verificada de la clínica
- WhatsApp con mensaje precargado y trazabilidad de clics
- Formulario de contacto validado con consentimiento Ley 19.628
- Widget de Accesibilidad Universal WCAG 2.1 AA: controles dinámicos de tipografía, alto contraste, escala de grises y fuente OpenDyslexic
- SEO local técnico, analítica de conversión y hosting CDN con TLS`
    : "- No incluido en esta etapa."
}

### 4.1 Especialidades
${list(s.specialties)}

### 4.2 Add-ons
${list(s.addons)}

### 4.3 Pasarelas de pago
${list(s.gateways)}

### 4.4 Módulos de IA
${list(s.aiModules)}

## 5. Automatización operativa
${s.wantsAutomation ? list(s.automations) : "- No incluida en esta etapa."}

## 6. Inversión
| Ítem | Valor |
| --- | --- |
${priceRows || `| ${dash} | ${dash} |`}
| **Subtotal** | **${formatCLP(q.subtotal)}** |
| Descuento comercial (${lead.notes.discountPct}%) | -${formatCLP(q.discount)} |
| Neto | ${formatCLP(q.net)} |
| IVA 19% | ${formatCLP(q.vat)} |
| **Total** | **${formatCLP(q.total)}** |

## 7. Cumplimiento regulatorio y accesibilidad en Chile
- **Ley 19.628** sobre protección de la vida privada: consentimiento explícito, finalidad declarada y derecho de supresión.
- **Ley 19.799** de documentos electrónicos y firma electrónica: validez de aceptaciones y firmas digitales.
- **Normativa del SII** para emisión, recepción y conservación de DTEs.
- **WCAG 2.1 AA**: contraste, navegación por teclado, foco visible y widget de accesibilidad universal.

## 8. Plan de trabajo (3 sprints / 4-6 semanas)
| Sprint | Entregables | Duración |
| --- | --- | --- |
| Sprint 1 | Levantamiento, arquitectura de contenidos, diseño UI y setup de infraestructura | 1-2 semanas |
| Sprint 2 | Desarrollo del sitio, especialidades, add-ons e integraciones de pago | 2 semanas |
| Sprint 3 | Automatizaciones, IA, QA de accesibilidad, capacitación y publicación | 1-2 semanas |

## 9. Condiciones de pago, SLA y mantenimiento
- ${lead.notes.paymentTerms}
- Disponibilidad comprometida: **99,5% mensual**
- Respuesta a incidentes **P1 < 4 horas hábiles**; P2 < 1 día hábil
- Mantenimiento evolutivo mensual opcional con bolsa de horas

## 10. Supuestos, exclusiones y notas
- El cliente provee contenidos, imágenes clínicas y accesos a proveedores (dominio, SII, banco).
- No incluye pauta publicitaria, producción fotográfica ni licencias de terceros.
- Cambios de alcance se gestionan como adenda valorizada.
${lead.notes.observations ? `- ${lead.notes.observations}` : ""}

## 11. Aceptación y firma
| Por el cliente | Por el consultor |
| --- | --- |
| Nombre: ${s.contactName || "________________"} | Nombre: ${lead.notes.consultantName || "________________"} |
| Cargo: ________________ | Cargo: ${lead.notes.consultantRole || "Consultor Tecnológico"} |
| Firma: ________________ | Firma: ________________ |
| Fecha: ____ / ____ / ______ | Fecha: ____ / ____ / ______ |

---

*Documento confidencial. Su contenido no debe reproducirse sin autorización expresa.*`;
}
