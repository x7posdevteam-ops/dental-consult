# Consultoria a Clínicas Dentales 

Desarrolla una aplicación web completa, profesional y moderna enfocada en la consultoría tecnológica para clínicas dentales en Santiago de Chile. La aplicación debe permitir generar dinámicamente un Diagnóstico, un PRD.md y una Propuesta Comercial detallada basados en las respuestas de un formulario multi-step o en la gestión interna de un consultor.

### 1. Directrices de Diseño y Estilos (Basado en el archivo CSS adjunto)

- Utiliza la configuración de Tailwind CSS con las variables OKLCH provistas en el sistema (soporte completo para modo claro y oscuro, fuentes tipográficas `--font-sans: "Manrope"` y `--font-display: "Fraunces"`).

- Respeta estrictamente los colores institucionales definidos en el tema (variables como `--color-primary`, `--color-muted`, `--color-card`, bordes redondeados `--radius-xl`, y sombras elegantes `--shadow-elegant`).

- Diseño limpio, minimalista, de nivel corporativo/financiero-sanitario, con transiciones fluidas y tarjetas con bordes refinados.

### 2. Estructura de Accesos

La aplicación contará con dos tipos de acceso:

1. **Cliente / Usuario Normal (Público):**

   - Sitio web interactivo con un survey multi-step.

   - Solución orientada al diagnóstico y automatización de procesos de cuellos de botella operativos en clínicas dentales.

2. **Consultor (Panel Administrativo protegido):**

   - Acceso mediante credenciales (Email y contraseña).

   - Panel de control para visualizar estadísticas, leads y revisar el detalle completo de las solicitudes, con capacidad de editar, guardar, descargar en PDF y enviar por correo mediante el cliente nativo (`mailto:`).

---

### 3. Panel de Usuario: Survey Multi-Step

Todos los pasos del formulario de cliente mantendrán estrictamente la siguiente estructura visual:

- **Stepper Header:** Puntos/pasos horizontales alineados en un solo contenedor (`flex items-center justify-between overflow-x-auto gap-2 text-sm`). 

  - Versión Desktop: Muestra número y texto del paso.

  - Versión Mobile: Muestra únicamente el número del paso para evitar saltos de línea indeseados.

  - Círculo Activo: Fondo `bg-primary` con texto blanco; los inactivos en gris suave (`muted`). Centrado en pantalla.

- **Barra de Progreso Continua:** Ubicada justo debajo del stepper header. Contenedor pista (`w-full h-2 rounded-full bg-muted/60 overflow-hidden`) y relleno activo (`h-full bg-primary transition-all duration-300`) con el porcentaje dinámico exacto según el paso actual.

- **Cuadro de Contenido:** Contenedor central con el formulario del paso correspondiente.

- **Texto Explicativo Obligatorio al pie de cada paso:** *"Sus datos se procesan bajo Ley 19.628. No compartimos información con terceros."*

#### Flujo de Pasos del Survey:

- **Paso 1: Información de contacto**

  - Nombre del contacto

  - Email de contacto

  - Teléfono de contacto

- **Paso 2: Información del negocio**

  - Nombre del negocio / clínica

  - Razón social

  - Dirección (Santiago, Chile)

  - Teléfono

  - Horario de atención

  - Público objetivo (Opciones recomendadas: Pacientes particulares de alto estándar, Familias y seguros complementarios, Pacientes de ortodoncia e implantes/estética avanzada, Urgencias dentales 24/7).

  - **Toggle principal de alcance web:** 

    - Icono descriptivo.

    - Título: *Solicitar sitio web*.

    - Subtítulo: *Sitio corporativo completo con páginas core, Google Maps, WhatsApp, formulario, widget de accesibilidad WCAG 2.1 AA y add-ons opcionales*.

    - Toggle interactivo para activar o desactivar el desarrollo web.

- **Paso 3: Presencia digital (Activo solo si el toggle web está encendido)**

  - ¿Tiene dominio propio? (Sí / No). Si responde "Sí", despliega campo de libre escritura para el dominio.

  - Correo de la empresa.

  - Tono de la marca (Selección simple: *Tradicional / Formal*, *Moderno / Cercano*, *Cálido / Familiar*).

  - Preferencia de colores / Paleta (Campo de libre escritura con hint, ej: *Celeste clínico y Gris plata*).

- **Paso 4: Especialidades (Activo solo si el toggle web está encendido)**

  - Selección múltiple de especialidades odontológicas recomendadas: 

    - Rehabilitación Oral e Implantes

    - Ortodoncia y Ortopedia Dento maxilar

    - Estética Dental y Diseño de Sonrisa

    - Odontopediatría

    - Endodoncia y Periodoncia

    - Urgencias Dentales

- **Paso 5: Funcionalidades avanzadas (Activo solo si el toggle web está encendido)**

  - Add-ons del sitio (Selección múltiple recomendada: *Agendamiento online integrado*, *Chatbot FAQ de atención rápida con IA*, *Portal de pacientes / historias clínicas resumidas*, *Calculadora de presupuestos dentales*).

  - Pasarela de pagos (Selección múltiple: *Flow*, *Webpay*, *Mercado Pago*, *Transbank*).

  - Módulos de IA (Selección múltiple recomendada: *Asistente virtual de pre-diagnóstico por síntomas*, *Recordatorios inteligentes de citas vía WhatsApp y SMS*, *Análisis automatizado de satisfacción del paciente*).

- **Paso 6 (o Paso 3 si no seleccionó web): Automatización operativa**

  - **Toggle de Automatización Operativa:**

    - Icono descriptivo.

    - Título: *Solicitar Automatización Operativa*.

    - Subtítulo: *Diagnóstico de cuellos de botella y roadmap modular por fases*.

    - Si está activo, despliega selección múltiple de procesos operativos a automatizar en clínicas chilenas:

      - Emisión y recepción masiva de DTEs / integración con SII

      - Conciliación bancaria automática (Fintoc / Belvo)

      - Gestión de remuneraciones y Previred para staff médico/administrativo

      - Automatización de fichas clínicas y recordatorios de no-asistencia (RPA / WhatsApp)

      - Procesamiento OCR de órdenes de laboratorio dental y facturas de insumos

#### Botones de Navegación en el Survey:

- **Atrás:** Visible en pasos 2, 3, 4, 5 y 6.

- **Continuar:** Visible en pasos 1, 2, 3, 4 y 5.

- **Solicitar diagnóstico y propuesta:** Únicamente en el último paso (Paso 6 o 3 según corresponda). Al hacer clic, despliega un cuadro de éxito modal o integrado con:

  - Icono de éxito, Título *"Diagnóstico recibido"*, Detalle indicando que un consultor revisará la solicitud y enviará respuesta en 48 horas hábiles, y un botón *"Volver"* que retorna al usuario al Paso 1.

---

### 4. Header del Panel de Usuario

- Izquierda: Título *"Consultoría tecnológica"* y Subtítulo *"Para Clínicas Dentales"*.

- Derecha: Botón de acceso al panel de administración con el texto *"Admin"*.

---

### 5. Panel de Administración (Consultor)

- **Acceso:** Pantalla de login simple con email y contraseña.

- **Header del Admin:** Título *"Panel Consultor"* / Subtítulo *"Revisión de diagnósticos"*.

- **Cuerpo del Panel:**

  - 3 Cards estadísticas: *Total leads*, *Nuevos*, *Propuestas enviadas*.

  - Tabla de solicitudes recibidas (Campos: Nombre de la clínica, Contacto, Email, Estado, Botón de "Revisar").

---

### 6. Pantalla de Detalle de la Solicitud (Vista Consultor)

- **Header del Detalle:**

  - Botón a la izquierda para volver a la lista de diagnósticos.

  - Izquierda: Título con el nombre de la clínica, nombre e email del contacto.

  - Derecha: Tres botones operativos:

    1. *Guardar* (guarda cambios analíticos).

    2. *Descargar .PDF* (descarga el reporte correspondiente a la pestaña activa).

    3. *Aprobar y enviar propuesta por email* (lanza enlace `mailto:` con el email del cliente como destinatario y la propuesta integrada).

- **Cuerpo del Detalle (Estructura de Dos Columnas):**

  - **Columna 1:** Diagnóstico sintetizado, Motor de precios dinámico, y Notas y condiciones (Términos de pago, Observaciones del consultor).

  - **Columna 2 (Organizada en 3 pestañas con opción de copiar código Markdown en cada una):**

    - **Pestaña 1: Website PRD:** Datos técnicos consolidados del proyecto web base + requerimientos específicos elegidos.

    - **Pestaña 2: Automation Blueprint:** Requerimientos de automatización operativa seleccionados por la clínica.

    - **Pestaña 3: Propuesta Comercial:** 

      - Título: *Propuesta Comercial*. Datos de cliente y vigencia (30 días).

      - Resumen ejecutivo y Objetivo del negocio.

      - Alcance Web detallado (Páginas core, Google Maps, WhatsApp, formulario validado, Widget de Accesibilidad Universal WCAG 2.1 AA con controles dinámicos de tipografía, alto contraste, escala de grises y fuente OpenDyslexic).

      - Especialidades, add-ons y pasarelas de pago elegidas.

      - Inversión (con desglose del motor de precios).

      - Cumplimiento Regulatorio y Accesibilidad en Chile (Ley 19.628 de Protección de Datos Personales, Ley 19.799 de Firma Electrónica, y normativa estricta del SII para DTEs).

      - Plan de Trabajo (Sprint Roadmap adaptado a 3 sprints / 4-6 semanas en formato tabla).

      - Condiciones de pago, SLA y Mantenimiento (disponibilidad 99.5%, respuesta P1 < 4 horas hábiles).

      - Supuestos, exclusiones y notas del consultor.

      - Sección de Aceptación y Firma (cuadro a 2 columnas: Por el cliente y Por el consultor con nombre, cargo, firma y fecha).

      - Rótulo final: *"Documento confidencial. Su contenido no debe reproducirse sin autorización expresa."*

Asegúrate de que toda la aplicación sea completamente funcional, interactiva, con gestión de estado local y un diseño impecable basado estrictamente en el diseño y los tokens del archivo CSS provisto[cite: 1].

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://dental-consult.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4c366ee4-374c-44be-bd3b-ae4318a414d9).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
