import { z } from "zod";

const MAX_PRICE = 1_000_000_000;

function requiredNumber(message: string) {
  return z.preprocess(
    (value) => {
      if (typeof value === "string") {
        const trimmed = value.trim();
        return trimmed === "" ? undefined : Number(trimmed);
      }
      return value;
    },
    z
      .number({ error: message })
      .int("Giá trị phải là số nguyên.")
      .min(0, "Giá trị không được âm.")
      .max(MAX_PRICE, "Giá trị quá lớn."),
  );
}

function optionalNumber(label: string) {
  return z.preprocess(
    (value) => {
      if (typeof value === "string") {
        const trimmed = value.trim();
        return trimmed === "" ? undefined : Number(trimmed);
      }
      return value === null ? undefined : value;
    },
    z
      .number({ error: `${label} không hợp lệ.` })
      .int(`${label} phải là số nguyên.`)
      .min(0, `${label} không được âm.`)
      .max(MAX_PRICE, `${label} quá lớn.`)
      .optional(),
  );
}

function optionalText(label: string, max: number) {
  return z.preprocess(
    (value) => {
      if (typeof value === "string") {
        const trimmed = value.trim();
        return trimmed === "" ? undefined : trimmed;
      }
      return value === null ? undefined : value;
    },
    z.string().max(max, `${label} tối đa ${max} ký tự.`).optional(),
  );
}

export const productSchema = z
  .object({
    id: z
      .string({ error: "Vui lòng nhập mã sản phẩm." })
      .trim()
      .min(2, "Mã sản phẩm tối thiểu 2 ký tự.")
      .max(60, "Mã sản phẩm tối đa 60 ký tự.")
      .regex(
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        "Mã sản phẩm chỉ gồm chữ thường, số và dấu gạch ngang (ví dụ: hop-qua-an-khang).",
      ),
    name: z
      .string({ error: "Vui lòng nhập tên sản phẩm." })
      .trim()
      .min(2, "Tên sản phẩm tối thiểu 2 ký tự.")
      .max(120, "Tên sản phẩm tối đa 120 ký tự."),
    description: z
      .string()
      .trim()
      .max(600, "Mô tả tối đa 600 ký tự.")
      .optional()
      .default(""),
    price: requiredNumber("Vui lòng nhập giá bán hợp lệ."),
    originalPrice: optionalNumber("Giá gốc"),
    image: z
      .string({ error: "Vui lòng nhập đường dẫn ảnh." })
      .trim()
      .min(1, "Vui lòng nhập đường dẫn ảnh.")
      .max(300, "Đường dẫn ảnh tối đa 300 ký tự.")
      .regex(
        /^(?:\/(?!\/).+|https:\/\/.+)$/,
        "Đường dẫn ảnh phải bắt đầu bằng / hoặc https:// (ví dụ: /images/ten-anh.jpg).",
      ),
    imageAlt: z
      .string()
      .trim()
      .max(200, "Mô tả ảnh tối đa 200 ký tự.")
      .optional()
      .default(""),
    tag: optionalText("Nhãn", 30),
    inStock: z.boolean(),
    sortOrder: optionalNumber("Thứ tự hiển thị"),
  })
  .superRefine((data, ctx) => {
    if (
      data.originalPrice !== undefined &&
      data.originalPrice <= data.price
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["originalPrice"],
        message: "Giá gốc phải lớn hơn giá bán.",
      });
    }
  });

export type ProductFormValues = z.infer<typeof productSchema>;

export type ProductParseResult =
  | { success: true; data: ProductFormValues }
  | { success: false; fieldErrors: Record<string, string> };

function stringValue(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export function parseProductFormData(formData: FormData): ProductParseResult {
  const raw = {
    id: stringValue(formData, "id"),
    name: stringValue(formData, "name"),
    description: stringValue(formData, "description"),
    price: stringValue(formData, "price"),
    originalPrice: stringValue(formData, "originalPrice"),
    image: stringValue(formData, "image"),
    imageAlt: stringValue(formData, "imageAlt"),
    tag: stringValue(formData, "tag"),
    inStock: formData.get("inStock") === "on",
    sortOrder: stringValue(formData, "sortOrder"),
  };

  const parsed = productSchema.safeParse(raw);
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
