import type { ReactNode } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdminPage } from "@/lib/admin-auth";
import { isNeonConfigured } from "@/lib/store/neon";

export const instant = false;

export default async function AdminPanelLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await requireAdminPage();

  return (
    <AdminShell
      mock={!isNeonConfigured()}
      username={session.username}
      role={session.role}
    >
      {children}
    </AdminShell>
  );
}
