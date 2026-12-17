// ============================================================================
// DỮ LIỆU MẪU (SAMPLE DATA)
// ----------------------------------------------------------------------------
// Sản phẩm, giá bán, ưu đãi và thông tin liên hệ bên dưới là dữ liệu mẫu dùng
// cho mục đích trình diễn giao diện. Hãy thay thế bằng thông tin chính thức của
// VieTure (danh mục, giá bán, chương trình ưu đãi, hotline, email, fanpage...)
// trước khi đưa landing page vào vận hành thực tế.
// ============================================================================

import type { Product } from "@/lib/store/types";

export type { Product } from "@/lib/store/types";

export const products: Product[] = [
  {
    id: "mam-qua-thinh-vuong",
    name: "Mâm Quà Thịnh Vượng",
    description:
      "Mâm quà truyền thống với bánh chưng, hoa mai, phong bao lì xì đỏ và lời chúc an khang.",
    price: 1850000,
    originalPrice: 2150000,
    image: "/images/product-mam-qua-thinh-vuong.jpg",
    imageAlt:
      "Mâm quà Tết truyền thống với bánh chưng, hoa mai vàng và phong bao lì xì đỏ",
    tag: "Nổi bật",
    inStock: true,
    sortOrder: 1,
  },
  {
    id: "hop-qua-an-khang",
    name: "Hộp Quà An Khang",
    description:
      "Giỏ quà sum vầy với bánh chưng, mứt sen, trà ướp hương và phong bao đỏ thắm.",
    price: 1280000,
    originalPrice: 1480000,
    image: "/images/product-hop-qua-an-khang.jpg",
    imageAlt:
      "Giỏ quà Tết đan mây với các hộp quà xanh thắt nơ và hoa tươi",
    tag: "Ưu đãi Tết",
    inStock: true,
    sortOrder: 2,
  },
  {
    id: "bo-qua-doan-vien",
    name: "Bộ Quà Đoàn Viên",
    description:
      "Những hộp quà xanh – đỏ thắt nơ chỉn chu, kèm hoa tươi và thiệp chúc Tết.",
    price: 1590000,
    originalPrice: 1890000,
    image: "/images/product-bo-qua-doan-vien.jpg",
    imageAlt:
      "Bộ hộp quà Tết màu xanh đỏ thắt nơ kèm hoa tươi rực rỡ",
    tag: "Mới",
    inStock: true,
    sortOrder: 3,
  },
  {
    id: "tuyen-tap-li-xi",
    name: "Tuyển Tập Lì Xì Tết",
    description:
      "Bộ lì xì đỏ in lời chúc “Tết ngập tràn yêu thương” — món quà nhỏ mà trọn vẹn.",
    price: 320000,
    originalPrice: 390000,
    image: "/images/product-lixi-yeu-thuong.jpg",
    imageAlt:
      "Những phong bao lì xì đỏ in dòng chữ Tết ngập tràn yêu thương trên tay",
    tag: "Giới hạn",
    inStock: true,
    sortOrder: 4,
  },
];

export const promotion = {
  eyebrow: "Ưu đãi Tết 2027",
  titleLines: ["Đón xuân sang —", "Ưu đãi ngập tràn"],
  description:
    "Chọn món quà ưng ý cho người thương và tận hưởng những ưu đãi được VieTure chuẩn bị riêng cho mùa Tết sum vầy.",
  perks: [
    {
      title: "Ưu đãi giá",
      detail: "Giảm 10% cho đơn hàng từ 2.000.000₫",
    },
    {
      title: "Quà tặng kèm",
      detail: "Thiệp chúc Tết thư pháp cho mỗi đơn hàng",
    },
    {
      title: "Giao hàng",
      detail: "Miễn phí giao hàng nội thành Hà Nội & TP.HCM",
    },
  ],
  validUntil: "Áp dụng đến hết 28 tháng Chạp Âm lịch",
  disclaimer:
    "Nội dung ưu đãi minh hoạ theo dữ liệu mẫu — cập nhật theo chương trình chính thức trước khi triển khai.",
};

export const stats = [
  { value: "1.200+", label: "Món quà đã trao tay" },
  { value: "4.9/5", label: "Điểm hài lòng của khách" },
  { value: "63", label: "Tỉnh thành giao quà" },
  { value: "24h", label: "Giao nhanh nội thành" },
];

export const testimonials = [
  {
    quote:
      "Mâm quà được gói rất chỉn chu, thiệp thư pháp viết tay khiến bố mẹ mình xúc động. Giao đúng sáng 29 Tết.",
    name: "Chị Thu Hà",
    detail: "Hà Nội",
    product: "Mâm Quà Thịnh Vượng",
    initials: "TH",
  },
  {
    quote:
      "Đặt giỏ quà cho cả phòng ban chỉ một buổi sáng, VieTure gọi xác nhận rất nhanh và giao đủ trước hẹn.",
    name: "Anh Minh Quân",
    detail: "TP.HCM",
    product: "Hộp Quà An Khang",
    initials: "MQ",
  },
  {
    quote:
      "Bộ lì xì in chữ “Tết ngập tràn yêu thương” quá xinh, khách đến chơi ai cũng khen.",
    name: "Chị Ngọc Mai",
    detail: "Đà Nẵng",
    product: "Tuyển Tập Lì Xì Tết",
    initials: "NM",
  },
];

export const faqs = [
  {
    question: "VieTure giao quà trong bao lâu?",
    answer:
      "Đơn nội thành Hà Nội và TP.HCM được giao trong 24 giờ sau khi xác nhận; các tỉnh thành khác từ 2–4 ngày làm việc.",
  },
  {
    question: "Tôi có thể đặt giao đúng ngày mong muốn không?",
    answer:
      "Có. Bạn ghi rõ thời gian nhận quà ở phần Ghi chú khi đặt hàng, VieTure sẽ liên hệ xác nhận khung giờ giao phù hợp.",
  },
  {
    question: "Thiệp thư pháp có được cá nhân hoá không?",
    answer:
      "Mỗi đơn đều kèm thiệp chúc thư pháp. Bạn để lại lời nhắn trong ô Ghi chú, VieTure sẽ viết tay đúng lời chúc dành cho người nhận.",
  },
  {
    question: "Tôi muốn đặt số lượng lớn cho công ty thì sao?",
    answer:
      "VieTure hỗ trợ đơn hàng doanh nghiệp từ 10 phần quà với thiệp theo mẫu riêng. Vui lòng gọi hotline để được tư vấn.",
  },
  {
    question: "Có thể thanh toán khi nhận quà không?",
    answer:
      "Có. VieTure xác nhận đơn qua điện thoại trước khi giao; quý khách kiểm tra tình trạng quà trước khi thanh toán cho đơn vị vận chuyển.",
  },
];

export const brandStory = {
  eyebrow: "Câu chuyện VieTure",
  titleLines: ["Món quà nhỏ,", "tình cảm lớn"],
  paragraphs: [
    "Mỗi dịp Tết đến, món quà trao đi không chỉ là hộp bánh hay phong bao đỏ, mà là lời chúc bình an và sự quan tâm gửi gắm đến những người mình thương yêu.",
    "VieTure tuyển chọn từng món quà cho mùa Tết 2027 với sự chỉn chu từ nguyên liệu đến cách gói ghém, để mỗi món quà trao đi đều trọn vẹn tấm lòng.",
  ],
  quote: "“Trao đi một món quà, gửi lại cả một mùa xuân.”",
  signature: "VieTure — Tuyển chọn quà Tết",
};

export const siteConfig = {
  brand: "VieTure",
  copyrightHolder: "Veyrinx (Bùi Văn Quân)",
  campaign: "Tết 2027",
  title: "VieTure — Quà Tết 2027 | Trao gửi yêu thương",
  description:
    "Bộ sưu tập quà Tết 2027 của VieTure: những món quà được tuyển chọn dành cho mùa sum vầy, gửi trao lời chúc an khang và thịnh vượng.",
  keywords: [
    "quà Tết 2027",
    "quà Tết VieTure",
    "bộ sưu tập quà Tết",
    "Tết Đinh Mùi 2027",
    "hộp quà Tết",
    "đặt quà Tết",
  ],
  nav: [
    { label: "Bộ sưu tập", href: "#bo-suu-tap" },
    { label: "Ưu đãi", href: "#uu-dai" },
    { label: "Câu chuyện", href: "#cau-chuyen" },
    { label: "Hỏi đáp", href: "#hoi-dap" },
    { label: "Liên hệ", href: "#lien-he" },
    { label: "Tra cứu đơn", href: "/tra-cuu-don" },
  ],
  contact: {
    hotlineLabel: "1900 0000",
    hotlineHref: "tel:19000000",
    email: "hello@vieture.vn",
    facebook: "https://www.facebook.com/vieture",
    serviceArea: "Phục vụ giao quà toàn quốc",
  },
  shippingPolicy: {
    title: "Chính sách giao hàng",
    items: [
      "Giao hàng toàn quốc, đóng gói cẩn thận để món quà đến tay người nhận luôn chỉn chu.",
      "Đơn hàng được xác nhận qua điện thoại trước khi giao.",
      "Quý khách kiểm tra tình trạng quà trước khi thanh toán cho đơn vị vận chuyển.",
    ],
  },
  footerBlurb:
    "Quà Tết tuyển chọn cho mùa sum vầy — trao gửi tâm tình người Việt.",
  sampleNotice:
    "Thông tin sản phẩm, giá bán, ưu đãi và kênh liên hệ trên trang là dữ liệu mẫu — vui lòng cập nhật trước khi vận hành.",
} as const;
