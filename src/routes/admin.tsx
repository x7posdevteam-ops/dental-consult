import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { FileText, Inbox, LogOut, Send, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/consulting/fields";
import { auth, CONSULTANT_EMAIL, CONSULTANT_PASSWORD, leadStore } from "@/lib/consulting/store";
import { STATUS_LABEL, type Lead } from "@/lib/consulting/types";

export const Route = createFileRoute("/admin")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Panel Consultor | Revisión de diagnósticos" },
      {
        name: "description",
        content:
          "Panel privado del consultor para revisar leads, diagnósticos y propuestas comerciales de clínicas dentales.",
      },
      { property: "og:title", content: "Panel Consultor" },
      { property: "og:description", content: "Revisión de diagnósticos y propuestas comerciales." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const [logged, setLogged] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);

  useEffect(() => {
    setLogged(auth.isLoggedIn());
  }, []);

  useEffect(() => {
    if (!logged) return;
    const load = () => setLeads(leadStore.list());
    load();
    return leadStore.subscribe(load);
  }, [logged]);

  if (!logged) return <Login onSuccess={() => setLogged(true)} />;

  const nuevos = leads.filter((l) => l.status === "nuevo").length;
  const enviadas = leads.filter((l) => l.status === "propuesta_enviada").length;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-slate-header text-slate-header-foreground">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
          <div>
            <h1 className="font-display text-lg font-semibold sm:text-xl">Panel Consultor</h1>
            <p className="text-xs opacity-70 sm:text-sm">Revisión de diagnósticos</p>
          </div>
          <div className="flex items-center gap-2">
            <Button asChild variant="secondary" size="sm">
              <Link to="/">Ver sitio</Link>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-slate-header-foreground hover:bg-white/10"
              onClick={() => {
                auth.logout();
                setLogged(false);
              }}
            >
              <LogOut className="mr-1 size-4" /> Salir
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard icon={<Users className="size-5" />} label="Total leads" value={leads.length} />
          <StatCard icon={<Inbox className="size-5" />} label="Nuevos" value={nuevos} />
          <StatCard icon={<Send className="size-5" />} label="Propuestas enviadas" value={enviadas} />
        </div>

        <div className="surface-elegant overflow-hidden">
          <div className="flex items-center gap-2 border-b border-border px-5 py-4">
            <FileText className="size-4 text-muted-foreground" />
            <h2 className="font-display text-base font-semibold">Solicitudes recibidas</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/60 text-left text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="px-5 py-3">Clínica</th>
                  <th className="px-5 py-3">Contacto</th>
                  <th className="px-5 py-3">Email</th>
                  <th className="px-5 py-3">Estado</th>
                  <th className="px-5 py-3 text-right">Acción</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id} className="border-t border-border/70">
                    <td className="px-5 py-3 font-medium">{lead.survey.businessName || "—"}</td>
                    <td className="px-5 py-3">{lead.survey.contactName || "—"}</td>
                    <td className="px-5 py-3 text-muted-foreground">{lead.survey.contactEmail || "—"}</td>
                    <td className="px-5 py-3">
                      <span className="inline-flex rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                        {STATUS_LABEL[lead.status]}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <Button asChild size="sm" variant="outline">
                        <Link to="/admin/$leadId" params={{ leadId: lead.id }}>
                          Revisar
                        </Link>
                      </Button>
                    </td>
                  </tr>
                ))}
                {!leads.length && (
                  <tr>
                    <td colSpan={5} className="px-5 py-10 text-center text-muted-foreground">
                      Aún no hay solicitudes recibidas.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <div className="surface-elegant flex items-center gap-4 p-5">
      <span className="grid size-11 place-items-center rounded-xl bg-secondary text-primary">
        {icon}
      </span>
      <div>
        <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
        <p className="font-display text-2xl font-semibold">{value}</p>
      </div>
    </div>
  );
}

function Login({ onSuccess }: { onSuccess: () => void }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <form
        className="surface-elegant w-full max-w-sm space-y-5 p-7"
        onSubmit={(e) => {
          e.preventDefault();
          if (auth.login(email, password)) onSuccess();
          else setError(true);
        }}
      >
        <div>
          <h1 className="font-display text-xl font-semibold">Acceso consultor</h1>
          <p className="mt-1 text-sm text-muted-foreground">Ingrese sus credenciales para continuar.</p>
        </div>
        <Field label="Email">
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={CONSULTANT_EMAIL}
            autoComplete="username"
          />
        </Field>
        <Field label="Contraseña">
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
        </Field>
        {error && <p className="text-sm text-destructive">Credenciales incorrectas.</p>}
        <Button type="submit" className="w-full">
          Ingresar
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          Demo: {CONSULTANT_EMAIL} / {CONSULTANT_PASSWORD}
        </p>
        <Button type="button" variant="ghost" className="w-full" onClick={() => navigate({ to: "/" })}>
          Volver al sitio
        </Button>
      </form>
    </div>
  );
}
