"use client";

import type { ReactElement, ReactNode, SVGProps } from "react";
import { useEffect, useRef, useState } from "react";

type IconName =
  | "calendar"
  | "route"
  | "shield"
  | "clock"
  | "spark"
  | "chart"
  | "building"
  | "stack"
  | "document"
  | "team";

type RevealSectionProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  id?: string;
};

const iconLibrary: Record<
  IconName,
  (props: SVGProps<SVGSVGElement>) => ReactElement
> = {
  calendar: (props) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      {...props}
    >
      <path d="M7 4v3m10-3v3M4 9h16" />
      <rect x={4} y={4} width={16} height={16} rx={2.5} />
      <path d="M8 13h4m-4 4h8" />
    </svg>
  ),
  route: (props) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      {...props}
    >
      <path d="M6 20c0-3 3-4 6-6s3-3 3-6S12 4 9 4 4 5 4 8" />
      <path d="M18 4c0 3-3 4-6 6s-3 3-3 6 3 4 6 4 5-1 5-4" />
      <circle cx={6} cy={20} r={2} />
      <circle cx={18} cy={4} r={2} />
    </svg>
  ),
  shield: (props) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      {...props}
    >
      <path d="M12 3 5 6v6c0 5.2 3.4 7.8 7 9 3.6-1.2 7-3.8 7-9V6l-7-3Z" />
      <path d="M9 12.5 11.2 15 15 9" />
    </svg>
  ),
  clock: (props) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      {...props}
    >
      <circle cx={12} cy={12} r={8.5} />
      <path d="M12 7v5l3 3" />
    </svg>
  ),
  spark: (props) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      {...props}
    >
      <path d="m12 3 1.4 5.1L18 9l-4.6 2.2L12 16l-1.4-4.8L6 9l4.6-0.9L12 3Z" />
      <path d="m6 15 0.8 2.5L9 18l-2.2 1-0.8 2.5L5 19l-2-1 2-1.1L6 15Z" />
      <path d="m18 15 0.8 2.5L21 18l-2.2 1-0.8 2.5L17 19l-2-1 2-1.1L18 15Z" />
    </svg>
  ),
  chart: (props) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      {...props}
    >
      <path d="M4 20h16" />
      <path d="M7 20v-6m5 6V8m5 12V4" />
    </svg>
  ),
  building: (props) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      {...props}
    >
      <path d="M4 20V7l8-4 8 4v13" />
      <path d="M4 20h16" />
      <path d="M9 20v-6h6v6" />
      <path d="M9 9h6m-6 3h6" />
    </svg>
  ),
  stack: (props) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      {...props}
    >
      <path d="M4 7 12 3l8 4-8 4-8-4Z" />
      <path d="m4 12 8 4 8-4" />
      <path d="m4 17 8 4 8-4" />
    </svg>
  ),
  document: (props) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      {...props}
    >
      <path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6m-6 4h6" />
    </svg>
  ),
  team: (props) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      {...props}
    >
      <circle cx={8} cy={9} r={3} />
      <circle cx={17} cy={8} r={2.5} />
      <path d="M3 19c0-3 2.5-5.5 5.5-5.5S14 16 14 19" />
      <path d="M15 19c0-2 1.6-3.6 3.6-3.6S22 17 22 19" />
    </svg>
  ),
};

const Icon = ({ name, className }: { name: IconName; className?: string }) => {
  const Component = iconLibrary[name];
  return <Component className={className} />;
};

const RevealSection = ({
  children,
  className = "",
  delay = 0,
  id,
}: RevealSectionProps) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      className={`reveal-section ${visible ? "visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </section>
  );
};

const featureHighlights = [
  {
    title: "Agenda inteligente",
    description:
      "Gestiona reservas, recordatorios y reasignaciones en cuestión de segundos para evitar ausencias y retrasos.",
    icon: "calendar" as IconName,
    chips: ["Turnos multi-técnico", "Recordatorios WhatsApp"],
  },
  {
    title: "Rutas optimizadas",
    description:
      "Diseña rutas dinámicas para técnicos con reglas y control de materiales en cada visita.",
    icon: "route" as IconName,
    chips: ["Visión global", "Geolocalización"],
  },
  {
    title: "Cumplimiento laboral",
    description:
      "Controla fichajes, vacaciones y horas extra con firmas de usuario válidas ante la normativa laboral española.",
    icon: "clock" as IconName,
    chips: ["Portal del empleado", "Alertas de jornada"],
  },
  {
    title: "Verifactu + Billing",
    description:
      "Genera facturas seguras, firma digital y envíos preparados para Verifactu 2026, SII y conciliación bancaria.",
    icon: "document" as IconName,
    chips: ["Auditoría automática", "Pagos integrados"],
  },
];

const industries = [
  {
    title: "Servicios técnicos",
    description:
      "Control total de cuadrillas, repuestos y rutas urgentes desde una sola pantalla.",
    stat: "↓32% traslados vacíos",
  },
  {
    title: "Salud y bienestar",
    description:
      "Agenda quirúrgica, teleconsultas y facturación sanitaria sin fricciones.",
    stat: "↑18% ocupación de salas",
  },
  {
    title: "Energía y utilities",
    description:
      "Planifica mantenimientos regulados, lecturas y cortes con trazabilidad completa.",
    stat: "↓22% incidencias repetidas",
  },
  {
    title: "Retail & Facility",
    description:
      "Coordina visitas a tiendas, checklist de calidad y proveedores en tiempo real.",
    stat: "↑3 ptos NPS operativo",
  },
];

const suiteModules = [
  {
    title: "Panel MiO Operaciones",
    description:
      "Monitoriza cada promesa de servicio y activa flujos correctivos inteligentes.",
    icon: "chart" as IconName,
    bullets: [
      "Capacidad vs demanda en vivo",
      "Alertas predictivas",
      "KPIs accionables",
    ],
  },
  {
    title: "Hub de Personas",
    description:
      "Gestión integral del talento móvil con fichaje, vacaciones y skills matrix.",
    icon: "team" as IconName,
    bullets: [
      "Fichaje móvil",
      "Calendarios compartidos",
      "Workflows aprobatorios",
    ],
  },
  {
    title: "MiO Billing",
    description:
      "Facturación certificada, Verifactu listo y reconciliación automática.",
    icon: "stack" as IconName,
    bullets: [
      "Firma digital + sello de tiempo",
      "Integración bancaria",
      "Reporting fiscal",
    ],
  },
];

const timeline = [
  {
    title: "Mapa inicial",
    period: "Hoy",
    description:
      "Auditamos procesos, datos y sistemas para definir el modelo operativo objetivo.",
  },
  {
    title: "Automatización",
    period: "Q2 2025",
    description:
      "Digitalizamos agendas, rutas, fichajes y vacaciones con inteligencia MiO.",
  },
  {
    title: "Verifactu listo",
    period: "Ene 2026",
    description:
      "Tus facturas viajan con firma, QR y sellos oficiales sin tocar código. Auditorías listas en minutos.",
  },
  {
    title: "Optimización continua",
    period: "Después",
    description:
      "Modelos predictivos alimentados por tus propios datos para descubrir nuevas eficiencias.",
  },
];

const stats = [
  { value: "97%", label: "de citas sin reprogramaciones" },
  { value: "35%", label: "reducción en costes de campo" },
  { value: "72h", label: "puesta en marcha promedio" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="relative isolate overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-[-200px] flex justify-center blur-3xl">
          <div className="h-72 w-[40rem] bg-gradient-to-r from-sky-500/40 via-indigo-400/30 to-purple-600/30 opacity-60" />
        </div>

        <header className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-8 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold tracking-wider text-sky-200">
              MiO
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                Mi Organizador
              </p>
              <p className="text-lg font-semibold text-white">
                Software profesional
              </p>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex">
            <a className="transition hover:text-white" href="#soluciones">
              Soluciones
            </a>
            <a className="transition hover:text-white" href="#industrias">
              Industrias
            </a>
            <a className="transition hover:text-white" href="#suite">
              Suite
            </a>
            <a className="transition hover:text-white" href="#verifactu">
              Verifactu
            </a>
            <a className="transition hover:text-white" href="#contacto">
              Contacto
            </a>
          </nav>
          <a
            href="#contacto"
            className="hidden rounded-full border border-sky-300/60 bg-gradient-to-r from-sky-400/20 to-indigo-500/30 px-6 py-2 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:scale-[1.02] sm:inline-flex"
          >
            Solicitar demo
          </a>
        </header>

        <main>
          <section className="mx-auto flex max-w-6xl flex-col gap-12 px-6 pb-16 pt-8 lg:flex-row lg:items-center lg:px-8">
            <div className="space-y-6 lg:w-1/2">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-200/80">
                Plataforma MiO
                <span className="text-sky-300">2025</span>
              </span>
              <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                La suite que orquesta agendas, rutas, Verifactu y más para
                equipos profesionales.
              </h1>
              <p className="text-lg text-slate-300">
                Miorganizador.com integra cada cita, desplazamiento, fichajes,
                facturas y mucho más en un flujo continuo para empresas que no
                se permiten errores.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#contacto"
                  className="group inline-flex items-center justify-center rounded-full bg-gradient-to-r from-sky-400 to-indigo-500 px-6 py-3 text-base font-semibold text-white shadow-xl shadow-sky-500/30 transition hover:translate-y-0.5"
                >
                  Ver MiO en acción
                  <span className="ml-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-xs font-semibold transition group-hover:bg-white/30">
                    →
                  </span>
                </a>
                <a
                  href="#verifactu"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-base font-semibold text-white transition hover:border-white/40"
                >
                  Plan Verifactu
                </a>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  "Turnos + rutas + facturación y más en un mismo panel",
                  "Datos seguros en la nube europea",
                ].map((text) => (
                  <div
                    key={text}
                    className="flex items-center gap-3 text-sm text-slate-300"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-400/20 text-sky-200">
                      ✓
                    </span>
                    {text}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:w-1/2">
              <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-sky-900/40 backdrop-blur">
                <div className="mb-6 flex items-center justify-between text-sm text-slate-300">
                  <span className="font-semibold text-white">
                    Panel MiO • Operaciones
                  </span>
                  <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-semibold text-emerald-200">
                    Actualizado
                  </span>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <p className="text-xs text-slate-400">SLA cumplido</p>
                    <p className="text-3xl font-semibold text-white">99.8%</p>
                    <p className="text-xs text-emerald-300">
                      ↑ +4.2% esta semana
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <p className="text-xs text-slate-400">
                      Facturación emitida
                    </p>
                    <p className="text-3xl font-semibold text-white">€0.2M</p>
                    <p className="text-xs text-sky-300">Verifactu asegurado</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-500/30 to-sky-400/20 p-4">
                    <p className="text-xs text-slate-100">Rutas óptimas</p>
                    <p className="text-lg font-semibold text-white">
                      125 técnicos
                    </p>
                    <p className="text-xs text-slate-200">
                      Ahorrando km y emisiones
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <p className="text-xs text-slate-400">
                      Fichajes confirmados
                    </p>
                    <p className="text-3xl font-semibold text-white">1.8k</p>
                    <p className="text-xs text-emerald-300">
                      Cumplimiento laboral
                    </p>
                  </div>
                </div>
                <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-r from-white/10 to-white/5 p-4">
                  <p className="text-sm text-slate-200">
                    “MiO detectó una congestión de turnos y redistribuyó en
                    segundos. El equipo llega preparado y facturamos al
                    momento.”
                  </p>
                  <p className="mt-3 text-xs text-slate-400">
                    Centro de Servicios Técnicos
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-6xl px-6 pb-16 lg:px-8">
            <div className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 sm:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center sm:text-left">
                  <p className="text-4xl font-semibold text-white">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-slate-300">{stat.label}</p>
                </div>
              ))}
            </div>
          </section>

          <RevealSection
            id="soluciones"
            className="mx-auto max-w-6xl px-6 pb-16 lg:px-8"
          >
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                  Soluciones MiO
                </p>
                <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
                  Control obsesivo en cada punto de la operación.
                </h2>
              </div>
              <p className="text-base text-slate-300 sm:max-w-md">
                Integra agendas, rutas, fichajes, vacaciones, gastos y
                facturación certificada en un mismo flujo, sin saltar entre
                plataformas.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {featureHighlights.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/60 to-slate-900/20 p-6 transition hover:border-sky-500/30"
                  style={{ backdropFilter: "blur(20px)" }}
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-sky-500/15 p-3 text-sky-200">
                      <Icon name={feature.icon} className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm text-slate-300">
                    {feature.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {feature.chips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </RevealSection>

          <RevealSection
            id="industrias"
            className="mx-auto max-w-6xl px-6 pb-16 lg:px-8"
            delay={150}
          >
            <div className="mb-10">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                Industrias que confían
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
                Una sola suite, múltiples modelos de operación.
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {industries.map((industry) => (
                <div
                  key={industry.title}
                  className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-sky-500/30"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-2xl font-semibold text-white">
                        {industry.title}
                      </h3>
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-200">
                        MiO
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-slate-300">
                      {industry.description}
                    </p>
                  </div>
                  <p className="mt-6 text-sm font-semibold text-emerald-300">
                    {industry.stat}
                  </p>
                </div>
              ))}
            </div>
          </RevealSection>

          <RevealSection
            id="suite"
            className="mx-auto max-w-6xl px-6 pb-16 lg:px-8"
            delay={250}
          >
            <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                  Suite modular
                </p>
                <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
                  Elige módulos o llévatelos todos.
                </h2>
              </div>
              <p className="text-base text-slate-300 lg:max-w-lg">
                Desde el primer día cuentas controles de seguridad de grado
                empresarial. Crece con MiO sin migraciones traumáticas.
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {suiteModules.map((module) => (
                <div
                  key={module.title}
                  className="flex h-full flex-col rounded-3xl border border-white/10 bg-slate-950/60 p-6 shadow-[0_0_40px_rgba(15,23,42,0.35)]"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-indigo-500/20 p-3 text-indigo-200">
                      <Icon name={module.icon} className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">
                      {module.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm text-slate-300">
                    {module.description}
                  </p>
                  <ul className="mt-5 space-y-2 text-sm text-slate-200">
                    {module.bullets.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1 h-2 w-2 rounded-full bg-sky-300" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </RevealSection>

          <RevealSection
            id="verifactu"
            className="mx-auto max-w-6xl px-6 pb-16 lg:px-8"
            delay={350}
          >
            <div className="rounded-[32px] border border-sky-400/40 bg-gradient-to-br from-sky-500/20 via-indigo-500/20 to-purple-600/20 p-8 shadow-2xl shadow-sky-900/40">
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-sky-100">
                    Ruta Verifactu
                  </p>
                  <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
                    Cumple con Verifactu 2026 antes de que te lo exijan.
                  </h2>
                </div>
                <span className="rounded-full bg-white/20 px-4 py-2 text-xs font-semibold text-white">
                  Homologación MiO en curso
                </span>
              </div>
              <div className="grid gap-6 lg:grid-cols-4">
                {timeline.map((step) => (
                  <div
                    key={step.title}
                    className="rounded-2xl border border-white/20 bg-white/10 p-4"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-200">
                      {step.period}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-100">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </RevealSection>

          <RevealSection
            className="mx-auto max-w-5xl px-6 pb-16 text-white lg:px-8"
            delay={450}
          >
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-10 text-center shadow-2xl">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-300">
                Historias MiO
              </p>
              <p className="mt-6 text-2xl font-medium text-white sm:text-3xl">
                “Con MiO reducimos tres plataformas a una. Los técnicos reciben
                el parte, las rutas y facturan desde el móvil. Los fichajes y
                vacaciones se validan en segundos.”
              </p>
              <p className="mt-4 text-sm font-semibold text-slate-300">
                Laura Ponce • Directora de Operaciones
              </p>
            </div>
          </RevealSection>

          <RevealSection
            id="contacto"
            className="mx-auto max-w-5xl px-6 pb-20 text-white lg:px-8"
            delay={550}
          >
            <div className="rounded-[32px] border border-white/10 bg-gradient-to-r from-slate-900/80 to-slate-900/40 p-10 text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                ¿Listo para MiO?
              </p>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                Agenda una demo personalizada con nuestro equipo experto.
              </h2>
              <p className="mt-4 text-base text-slate-300">
                Plan conjunto, migración guiada y formación para cada rol. MiO
                se adapta a tu stack actual y aporta gobierno en semanas, no
                meses.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href="mailto:hola@miorganizador.com"
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-sky-400 to-indigo-500 px-8 py-3 text-base font-semibold shadow-lg shadow-indigo-800/40 transition hover:translate-y-0.5"
                >
                  hola@miorganizador.com
                </a>
              </div>
            </div>
          </RevealSection>
        </main>

        <footer className="border-t border-white/5 bg-black/20">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-slate-400 md:flex-row md:items-center md:justify-between lg:px-8">
            <div>
              <p className="text-base font-semibold text-white">
                Mi organizador · MiO
              </p>
              <p className="text-xs text-slate-500">
                Software español para operaciones críticas.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a href="#soluciones" className="transition hover:text-white">
                Soluciones
              </a>
              <a href="#industrias" className="transition hover:text-white">
                Industrias
              </a>
              <a href="#suite" className="transition hover:text-white">
                Suite
              </a>
              <a href="#verifactu" className="transition hover:text-white">
                Verifactu
              </a>
              <a href="#contacto" className="transition hover:text-white">
                Contacto
              </a>
            </div>
            <p className="text-xs text-slate-500">
              © {new Date().getFullYear()} Miorganizador.com
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
