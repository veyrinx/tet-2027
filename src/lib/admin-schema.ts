import { z } from "zod";

export const adminAccountSchema = z.object({
  username: z
    .string({ error: "Vui lòng nhập tên đăng nhập." })
    .trim()
    .min(3, "Tên đăng nhập tối thiểu 3 ký tự.")
    .max(30, "Tên đăng nhập tối đa 30 ký tự.")
    .regex(/^[a-z0-9._-]+$/, "Tên đăng nhập chỉ gồm chữ thường, số, dấu chấm, gạch ngang.")
    .transform((value) => value.toLowerCase()),
  name: z
    .string({ error: "Vui lòng nhập tên hiển thị." })
    .trim()
    .min(2, "Tên hiển thị tối thiểu 2 ký tự.")
    .max(80, "Tên hiển thị tối đa 80 ký tự."),
  password: z
    .string({ error: "Vui lòng nhập mật khẩu." })
    .min(8, "Mật khẩu tối thiểu 8 ký tự.")
    .max(100, "Mật khẩu quá dài."),
  role: z.enum(["owner", "staff"]),
});

export type AdminAccountFormValues = z.infer<typeof adminAccountSchema>;

export function parseAdminAccountFormData(
  formData: FormData,
):
  | { success: true; data: AdminAccountFormValues }
  | { success: false; fieldErrors: Record<string, string> } {
  const value = (key: string) => {
    const raw = formData.get(key);
    return typeof raw === "string" ? raw : "";
  };
  const parsed = adminAccountSchema.safeParse({
    username: value("username"),
    name: value("name"),
    password: value("password"),
    role: value("role"),
  });
  if (parsed.success) {
    return { success: true, data: parsed.data };
  }
  const fieldErrors: Record<string, string> = {};
  for (const issue of parsed.error.issues) {
    const field = String(issue.path[0] ?? "form");
    if (!(field in fieldErrors)) {
      fieldErrors[field] = issue.message;
    }
  }
  return { success: false, fieldErrors };
}
