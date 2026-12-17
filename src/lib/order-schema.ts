import { z } from "zod";

export const ORDER_QUANTITY_MAX = 50;

export const orderSchema = z.object({
  fullName: z
    .string({ error: "Vui lòng nhập họ và tên." })
    .trim()
    .min(2, "Vui lòng nhập họ và tên.")
    .max(80, "Họ và tên quá dài.")
    .regex(/^[\p{L}\s'.-]+$/u, "Họ và tên chỉ gồm chữ cái và khoảng trắng."),
  phone: z
    .string({ error: "Vui lòng nhập số điện thoại." })
    .trim()
    .transform((value) => value.replace(/[\s.\-()]/g, ""))
    .pipe(
      z
        .string()
        .regex(
          /^(?:0|\+84)(?:3|5|7|8|9)\d{8}$/,
          "Số điện thoại chưa hợp lệ (ví dụ: 0912 345 678).",
        ),
    ),
  productId: z
    .string({ error: "Vui lòng chọn sản phẩm." })
    .trim()
    .min(1, "Vui lòng chọn sản phẩm.")
    .max(60, "Sản phẩm không hợp lệ."),
  quantity: z
    .coerce
    .number({ error: "Số lượng không hợp lệ." })
    .int("Số lượng phải là số nguyên.")
    .min(1, "Số lượng tối thiểu là 1.")
    .max(ORDER_QUANTITY_MAX, `Số lượng tối đa là ${ORDER_QUANTITY_MAX}.`),
  address: z
    .string({ error: "Vui lòng nhập địa chỉ nhận quà." })
    .trim()
    .min(10, "Vui lòng nhập địa chỉ chi tiết (tối thiểu 10 ký tự).")
    .max(300, "Địa chỉ quá dài."),
  note: z
    .string({ error: "Ghi chú không hợp lệ." })
    .trim()
    .max(500, "Ghi chú tối đa 500 ký tự.")
    .optional()
    .default(""),
  couponCode: z
    .string({ error: "Mã giảm giá không hợp lệ." })
    .trim()
    .max(30, "Mã giảm giá tối đa 30 ký tự.")
    .optional()
    .default("")
    .transform((value) => value.toUpperCase()),
  paymentMethod: z
    .enum(["cod", "transfer"], { error: "Phương thức thanh toán không hợp lệ." })
    .optional()
    .default("cod"),
});

export type OrderPayload = z.infer<typeof orderSchema>;
