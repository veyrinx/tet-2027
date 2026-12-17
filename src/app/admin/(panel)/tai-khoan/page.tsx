import { redirect } from "next/navigation";
import { ShieldCheck, Trash2 } from "lucide-react";
import { deleteAdminAction } from "@/app/admin/actions";
import { AdminAccountForm } from "@/components/admin/AdminAccountForm";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { getAdminSession } from "@/lib/admin-auth";
import { adminHref } from "@/lib/admin-path";
import { getAdminUsername, isDefaultDevPassword } from "@/lib/admin-session";
import { listAdmins } from "@/lib/store/admins";
import { ADMIN_ROLE_LABELS } from "@/lib/store/types";

export const instant = false;

type Props = {
  searchParams: Promise<{ created?: string; deleted?: string; error?: string }>;
};

export default async function AdminAccountsPage({ searchParams }: Props) {
  const session = await getAdminSession();
  if (!session || session.role !== "owner") {
    redirect(adminHref());
  }
  const [admins, query] = await Promise.all([listAdmins(), searchParams]);
  const envUsername = getAdminUsername();

  return (
    <div>
      <AdminPageHeader
        eyebrow="Hệ thống"
        title="Tài khoản quản trị"
        description="Quản lý tài khoản và phân quyền chủ sở hữu / nhân viên."
      />

      {query.created ? (
        <div role="status" className="mt-6 rounded-xl border border-[#6d8b57]/35 bg-[#6d8b57]/10 px-4 py-3 text-sm text-[#4d6a3a]">
          Đã tạo tài khoản.
        </div>
      ) : null}
      {query.deleted ? (
        <div role="status" className="mt-6 rounded-xl border border-[#6d8b57]/35 bg-[#6d8b57]/10 px-4 py-3 text-sm text-[#4d6a3a]">
          Đã xoá tài khoản.
        </div>
      ) : null}
      {query.error ? (
        <div role="alert" className="mt-6 rounded-xl border border-wine/25 bg-wine/8 px-4 py-3 text-sm text-wine">
          Không thể thực hiện thao tác (không thể tự xoá hoặc xoá chủ sở hữu cuối cùng).
        </div>
      ) : null}

      <div className="mt-7">
        <AdminAccountForm />
      </div>

      <section className="mt-7 space-y-3">
        <h2 className="font-display text-2xl text-burgundy">Danh sách tài khoản</h2>
        <article className="rounded-2xl border border-gold/35 bg-gold/10 p-5">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-4 w-4 text-gold-deep" aria-hidden="true" />
            <p className="text-sm font-semibold text-burgundy">{envUsername}</p>
            <span className="rounded-full bg-gold/25 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-gold-deep">
              {ADMIN_ROLE_LABELS.owner} · ADMIN_PASSWORD
            </span>
          </div>
          <p className="mt-1.5 text-xs text-ink/55">
            Tài khoản chủ sở hữu mặc định từ biến môi trường ADMIN_PASSWORD
            {isDefaultDevPassword() ? " (mật khẩu dev đang dùng)" : ""}.
          </p>
        </article>

        {admins.map((admin) => (
          <article key={admin.username} className="flex flex-wrap items-start justify-between gap-3 admin-card p-5">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-sm font-semibold text-burgundy">{admin.username}</h3>
                <span className="rounded-full bg-cream px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink/60">
                  {ADMIN_ROLE_LABELS[admin.role]}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-ink/70">{admin.name}</p>
            </div>
            {admin.username !== session.username ? (
              <ConfirmSubmit
                action={deleteAdminAction}
                fields={{ username: admin.username }}
                confirmMessage={`Xoá tài khoản ${admin.username}?`}
                pendingLabel="Đang xoá..."
                className="admin-btn admin-btn-danger h-9 px-3.5 text-[10px] tracking-[0.14em]"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Xoá
              </ConfirmSubmit>
            ) : (
              <span className="rounded-full bg-cream px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink/45">
                Tài khoản hiện tại
              </span>
            )}
          </article>
        ))}
      </section>
    </div>
  );
}
