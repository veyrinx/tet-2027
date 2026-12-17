import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { getAdminSession } from "@/lib/admin-auth";

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
]);

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Chưa đăng nhập quản trị." },
      { status: 401 },
    );
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN?.trim()) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Chưa cấu hình BLOB_READ_WRITE_TOKEN trên Vercel. Bạn vẫn có thể nhập đường dẫn ảnh thủ công.",
      },
      { status: 503 },
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Dữ liệu tải lên không hợp lệ." },
      { status: 400 },
    );
  }

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json(
      { ok: false, error: "Vui lòng chọn file ảnh." },
      { status: 400 },
    );
  }
  if (!ALLOWED_TYPES.has(file.type)) {
    return NextResponse.json(
      { ok: false, error: "Chỉ hỗ trợ ảnh JPG, PNG, WEBP, GIF hoặc AVIF." },
      { status: 400 },
    );
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { ok: false, error: "Ảnh tối đa 5MB." },
      { status: 413 },
    );
  }

  try {
    const safeName = file.name
      .replace(/[^a-zA-Z0-9._-]/g, "-")
      .replace(/-+/g, "-")
      .slice(-80);
    const blob = await put(`products/${Date.now()}-${safeName || "image"}`, file, {
      access: "public",
      contentType: file.type,
      addRandomSuffix: true,
    });
    return NextResponse.json({ ok: true, url: blob.url });
  } catch (error) {
    console.error("[admin] upload failed", error);
    return NextResponse.json(
      { ok: false, error: "Không thể tải ảnh lên lúc này. Vui lòng thử lại." },
      { status: 500 },
    );
  }
}
