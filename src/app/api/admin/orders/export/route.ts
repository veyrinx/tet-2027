import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { ordersToCsv } from "@/lib/csv";
import { listOrders } from "@/lib/store/orders";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Chưa đăng nhập quản trị." },
      { status: 401 },
    );
  }

  try {
    const orders = await listOrders();
    const csv = `\uFEFF${ordersToCsv(orders)}`;
    const date = new Date().toISOString().slice(0, 10);
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="don-hang-${date}.csv"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("[admin] export orders failed", error);
    return NextResponse.json(
      { ok: false, error: "Không thể xuất đơn hàng lúc này." },
      { status: 500 },
    );
  }
}
