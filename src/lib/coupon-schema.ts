import { z } from "zod";
import { normalizeCouponCode } from "@/lib/pricing";

export const couponSchema = z.object({
  code: z
    .string({ error: "Vui lòng nhập mã giảm giá." })
    .trim()
    .min(2, "Mã giảm giá tối thiểu 2 ký tự.")
    .max(30, "Mã giảm giá tối đa 30 ký tự.")
    .regex(/^[A-Za-z0-9_-]+$/, "Mã chỉ gồm chữ, số, gạch ngang hoặc gạch dưới.")
    .transform(normalizeCouponCode),
  description: z
    .string()
    .trim()
    .max(200, "Mô tả tối đa 200 ký tự.")
    .optional()
    .default(""),
  discountType: z.enum(["percent", "fixed"]),
  discountValue: z.coerce
    .number({ error: "Giá trị giảm không hợp lệ." })
    .int("Giá trị giảm phải là số nguyên.")
    .min(1, "Giá trị giảm tối thiểu là 1."),
  minSubtotal: z.coerce
    .number({ error: "Giá trị đơn tối thiểu không hợp lệ." })
    .int("Giá trị đơn tối thiểu phải là số nguyên.")
    .min(0, "Giá trị đơn tối thiểu không được âm.")
    .max(1_000_000_000, "Giá trị quá lớn.")
    .optional()
    .default(0),
  active: z.boolean().optional().default(true),
}).superRefine((data, ctx) => {
  if (data.discountType === "percent" && data.discountValue > 100) {
    ctx.addIssue({
      code: "custom",
      path: ["discountValue"],
      message: "Mức giảm phần trăm tối đa là 100%.",
    });
  }
});

export type CouponFormValues = z.infer<typeof couponSchema>;

export function parseCouponFormData(
  formData: FormData,
): { success: true; data: CouponFormValues } | { success: false; fieldErrors: Record<string, string> } {
  const value = (key: string) => {
    const raw = formData.get(key);
    return typeof raw === "string" ? raw : "";
  };
  const parsed = couponSchema.safeParse({
    code: value("code"),
    description: value("description"),
    discountType: value("discountType"),
    discountValue: value("discountValue"),
    minSubtotal: value("minSubtotal"),
    active: formData.get("active") === "on",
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
