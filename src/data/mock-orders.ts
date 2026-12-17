import { products } from "@/data/site";
import type { OrderStatus, StoredOrder } from "@/lib/store/types";

type OrderSeed = {
  id: string;
  createdAt: string;
  status: OrderStatus;
  fullName: string;
  phone: string;
  productId: string;
  quantity: number;
  address: string;
  note: string;
};

const seeds: OrderSeed[] = [
  {
    id: "VT-261216-A1B2C3",
    createdAt: "2026-12-16T09:42:00.000Z",
    status: "new",
    fullName: "Nguyễn Thu Hà",
    phone: "0912345678",
    productId: "mam-qua-thinh-vuong",
    quantity: 1,
    address: "18 Hàng Trống, Hoàn Kiếm, Hà Nội",
    note: "Giao buổi sáng, kèm thiệp chúc Tết",
  },
  {
    id: "VT-261216-D4E5F6",
    createdAt: "2026-12-16T07:15:00.000Z",
    status: "new",
    fullName: "Trần Minh Quân",
    phone: "0987654321",
    productId: "hop-qua-an-khang",
    quantity: 3,
    address: "Tòa nhà Bitexco, 2 Hải Triều, Quận 1, TP.HCM",
    note: "Đặt cho phòng Marketing, giao trước 25 tháng Chạp",
  },
  {
    id: "VT-261215-7A8B9C",
    createdAt: "2026-12-15T14:30:00.000Z",
    status: "confirmed",
    fullName: "Lê Ngọc Mai",
    phone: "0905123456",
    productId: "bo-qua-doan-vien",
    quantity: 2,
    address: "45 Nguyễn Văn Linh, Hải Châu, Đà Nẵng",
    note: "",
  },
  {
    id: "VT-261215-0D1E2F",
    createdAt: "2026-12-15T10:05:00.000Z",
    status: "new",
    fullName: "Phạm Anh Tuấn",
    phone: "0938765432",
    productId: "tuyen-tap-li-xi",
    quantity: 10,
    address: "72 Trần Phú, Lộc Thọ, Nha Trang, Khánh Hòa",
    note: "Giao trước Tết, gọi trước 30 phút",
  },
  {
    id: "VT-261214-3C4D5E",
    createdAt: "2026-12-14T16:20:00.000Z",
    status: "shipping",
    fullName: "Võ Thị Bích Ngọc",
    phone: "0911222333",
    productId: "mam-qua-thinh-vuong",
    quantity: 1,
    address: "12 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội",
    note: "Giao giờ hành chính",
  },
  {
    id: "VT-261214-6F7A8B",
    createdAt: "2026-12-14T08:50:00.000Z",
    status: "confirmed",
    fullName: "Đặng Hoàng Nam",
    phone: "0944556677",
    productId: "hop-qua-an-khang",
    quantity: 1,
    address: "88 Nguyễn Trãi, Thanh Xuân, Hà Nội",
    note: "Thiệp ghi: Chúc mừng năm mới",
  },
  {
    id: "VT-261213-9C0D1E",
    createdAt: "2026-12-13T13:10:00.000Z",
    status: "completed",
    fullName: "Bùi Thị Hồng Nhung",
    phone: "0977888999",
    productId: "bo-qua-doan-vien",
    quantity: 4,
    address: "25 Đại lộ Lê Lợi, TP. Thanh Hóa",
    note: "Xuất hoá đơn công ty",
  },
  {
    id: "VT-261213-2F3A4B",
    createdAt: "2026-12-13T06:40:00.000Z",
    status: "completed",
    fullName: "Hoàng Đức Thịnh",
    phone: "0966777888",
    productId: "tuyen-tap-li-xi",
    quantity: 5,
    address: "31 Quang Trung, Hà Đông, Hà Nội",
    note: "",
  },
  {
    id: "VT-261212-5C6D7E",
    createdAt: "2026-12-12T15:25:00.000Z",
    status: "shipping",
    fullName: "Nguyễn Thị Kim Oanh",
    phone: "0901999888",
    productId: "mam-qua-thinh-vuong",
    quantity: 2,
    address: "Khu đô thị Vinhomes, Long Biên, Hà Nội",
    note: "Gọi trước khi giao",
  },
  {
    id: "VT-261212-8F9A0B",
    createdAt: "2026-12-12T09:00:00.000Z",
    status: "confirmed",
    fullName: "Dương Văn Hùng",
    phone: "0923456789",
    productId: "hop-qua-an-khang",
    quantity: 2,
    address: "156 Trần Hưng Đạo, Hồng Bàng, Hải Phòng",
    note: "",
  },
  {
    id: "VT-261211-1B2C3D",
    createdAt: "2026-12-11T11:35:00.000Z",
    status: "cancelled",
    fullName: "Lý Thanh Trúc",
    phone: "0955666777",
    productId: "bo-qua-doan-vien",
    quantity: 1,
    address: "9 Phan Chu Trinh, Ninh Kiều, Cần Thơ",
    note: "Khách huỷ do đổi địa chỉ nhận",
  },
  {
    id: "VT-261210-4D5E6F",
    createdAt: "2026-12-10T04:20:00.000Z",
    status: "new",
    fullName: "Ngô Quốc Bảo",
    phone: "0888999000",
    productId: "mam-qua-thinh-vuong",
    quantity: 1,
    address: "Tầng 12, 68 Bạch Đằng, Hải Châu, Đà Nẵng",
    note: "Giao sau 18h",
  },
];

export const mockSeedOrders: StoredOrder[] = seeds.map((seed) => {
  const product = products.find((item) => item.id === seed.productId);
  if (!product) {
    throw new Error(`Sản phẩm seed không tồn tại: ${seed.productId}`);
  }

  return {
    id: seed.id,
    createdAt: seed.createdAt,
    status: seed.status,
    customer: {
      fullName: seed.fullName,
      phone: seed.phone,
    },
    product: {
      id: product.id,
      name: product.name,
      unitPrice: product.price,
    },
    quantity: seed.quantity,
    subtotal: product.price * seed.quantity,
    discount: 0,
    shippingFee: 0,
    couponCode: "",
    total: product.price * seed.quantity,
    paymentMethod: "cod",
    address: seed.address,
    note: seed.note,
  };
});
