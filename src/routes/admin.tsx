import { createFileRoute, Outlet, useNavigate } from "@tanstack/react-router";
import { ConsultantGate } from "@/lib/consultant-auth";

export const Route = createFileRoute("/admin")({
  ssr: false,
  component: AdminLayout,
});

function AdminLayout() {
  const navigate = useNavigate();
  return (
    <ConsultantGate onExit={() => navigate({ to: "/" })}>
      <Outlet />
    </ConsultantGate>
  );
}
