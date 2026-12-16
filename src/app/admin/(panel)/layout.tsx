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
  await requireAdminPage();

  return <AdminShell mock={!isNeonConfigured()}>{children}</AdminShell>;
}
