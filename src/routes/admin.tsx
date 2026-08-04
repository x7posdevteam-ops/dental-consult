import { createFileRoute, Outlet, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/consulting/fields";
import { auth, CONSULTANT_EMAIL, CONSULTANT_PASSWORD } from "@/lib/consulting/store";

export const Route = createFileRoute("/admin")({
  ssr: false,
  component: AdminLayout,
});

function AdminLayout() {
  const [ready, setReady] = useState(false);
  const [logged, setLogged] = useState(false);

  useEffect(() => {
    setLogged(auth.isLoggedIn());
    setReady(true);
  }, []);

  if (!ready) return <div className="min-h-screen bg-background" />;
  if (!logged) return <Login onSuccess={() => setLogged(true)} />;
  return <Outlet />;
}

function Login({ onSuccess }: { onSuccess: () => void }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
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
          <p className="mt-1 text-sm text-muted-foreground">
            Ingrese sus credenciales para continuar.
          </p>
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
        <Button
          type="button"
          variant="ghost"
          className="w-full"
          onClick={() => navigate({ to: "/" })}
        >
          Volver al sitio
        </Button>
      </form>
    </div>
  );
}
