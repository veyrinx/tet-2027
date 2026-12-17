import type { Metadata } from "next";
import { PolicyPage } from "@/components/site/PolicyPage";
import { siteConfig } from "@/data/site";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from "@/lib/pricing";
import { formatVnd } from "@/lib/format";

export const metadata: Metadata = {
  title: `Chính sách giao hàng — ${siteConfig.brand} Quà Tết 2027`,
  description:
    "Chính sách giao hàng, phí vận chuyển và thời gian nhận quà Tết của VieTure.",
  alternates: { canonical: "/chinh-sach-giao-hang" },
};

export default function ShippingPolicyPage() {
  return (
    <PolicyPage
      eyebrow="Chính sách"
      title="Chính sách giao hàng"
      intro="VieTure giao quà Tết tận nơi, đóng gói chỉn chu và xác nhận với người nhận trước khi trao quà."
      updatedAt="17/12/2026"
      sections={[
        {
          heading: "Phạm vi và thời gian giao hàng",
          body: (
            <>
              {siteConfig.shippingPolicy.items.map((item) => (
                <p key={item}>{item}</p>
              ))}
              <p>
                Đơn hàng nội thành Hà Nội và TP.HCM thường được giao trong
                24 giờ sau khi xác nhận. Các tỉnh thành khác từ 2–4 ngày làm
                việc, tuỳ đơn vị vận chuyển. Trong cao điểm cận Tết, thời gian
                giao có thể kéo dài hơn; VieTure sẽ thông báo cụ thể khi xác
                nhận đơn.
              </p>
            </>
          ),
        },
        {
          heading: "Phí giao hàng",
          body: (
            <>
              <p>
                Phí giao hàng tiêu chuẩn là {formatVnd(SHIPPING_FEE)} cho mỗi
                đơn. Miễn phí giao hàng cho đơn hàng từ{" "}
                {formatVnd(FREE_SHIPPING_THRESHOLD)} sau giảm giá.
              </p>
              <p>
                Với đơn hàng số lượng lớn hoặc giao nhiều địa chỉ, VieTure sẽ
                liên hệ để báo phí và phương án vận chuyển phù hợp.
              </p>
            </>
          ),
        },
        {
          heading: "Kiểm tra và nhận quà",
          body: (
            <>
              <p>
                Quý khách vui lòng kiểm tra tình trạng quà trước khi thanh toán
                cho đơn vị vận chuyển. Nếu kiện hàng bị móp méo, rách hoặc sai
                sản phẩm, hãy từ chối nhận và liên hệ ngay hotline để được hỗ
                trợ.
              </p>
              <p>
                Với đơn thanh toán chuyển khoản, VieTure xác nhận thanh toán
                trước khi giao hàng.
              </p>
            </>
          ),
        },
        {
          heading: "Thay đổi hoặc huỷ đơn",
          body: (
            <p>
              Quý khách có thể thay đổi địa chỉ, thời gian nhận hoặc huỷ đơn
              trước khi đơn được bàn giao cho đơn vị vận chuyển. Vui lòng liên
              hệ hotline {siteConfig.contact.hotlineLabel} càng sớm càng tốt.
            </p>
          ),
        },
      ]}
    />
  );
}
