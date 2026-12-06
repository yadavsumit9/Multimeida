import { Outlet, createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/admin")({
  beforeLoad: ({ location }) => {
    if (location.pathname === "/admin" || location.pathname === "/admin/") {
      throw redirect({ to: "/admin/client-stories", replace: true });
    }
  },
  component: AdminLayout,
});

function AdminLayout() {
  return <Outlet />;
}
