import type { Metadata } from "next";
import { PolicyPage } from "@/components/site/PolicyPage";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: `Chính sách bảo mật — ${siteConfig.brand} Quà Tết 2027`,
  description:
    "Cách VieTure thu thập, sử dụng và bảo vệ thông tin khách hàng khi đặt quà Tết.",
  alternates: { canonical: "/chinh-sach-bao-mat" },
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage
      eyebrow="Chính sách"
      title="Chính sách bảo mật"
      intro="VieTure tôn trọng quyền riêng tư của bạn và chỉ sử dụng thông tin cần thiết để xử lý và giao đơn quà Tết."
      updatedAt="17/12/2026"
      sections={[
        {
          heading: "Thông tin chúng tôi thu thập",
          body: (
            <>
              <p>
                Khi bạn đặt quà hoặc tra cứu đơn hàng, chúng tôi thu thập: họ
                tên, số điện thoại, địa chỉ nhận quà, ghi chú đơn hàng và thông
                tin đơn hàng (sản phẩm, số lượng, mã giảm giá, phương thức thanh
                toán).
              </p>
              <p>
                Chúng tôi không lưu trữ thông tin thẻ ngân hàng hay mật khẩu
                thanh toán. Với đơn chuyển khoản, chúng tôi chỉ đối chiếu số
                tiền và nội dung chuyển khoản để xác nhận đơn.
              </p>
            </>
          ),
        },
        {
          heading: "Mục đích sử dụng thông tin",
          body: (
            <>
              <p>
                Thông tin được sử dụng để: xác nhận và xử lý đơn hàng; giao quà
                đến đúng người nhận; hỗ trợ tra cứu đơn hàng; liên hệ khi cần
                thiết về đơn hàng; và cải thiện chất lượng dịch vụ.
              </p>
              <p>
                Chúng tôi không bán, trao đổi hoặc cho thuê thông tin cá nhân
                của bạn cho bên thứ ba vì mục đích thương mại.
              </p>
            </>
          ),
        },
        {
          heading: "Lưu trữ và bảo mật",
          body: (
            <>
              <p>
                Dữ liệu đơn hàng được lưu trữ trên hạ tầng máy chủ được bảo mật
                và chỉ những người được phân quyền (quản trị viên của VieTure)
                mới có thể truy cập.
              </p>
              <p>
                Trang tra cứu đơn hàng yêu cầu cả mã đơn hàng và số điện thoại
                đặt hàng để hạn chế truy cập trái phép. Chúng tôi cũng áp dụng
                giới hạn tần suất tra cứu để bảo vệ dữ liệu.
              </p>
            </>
          ),
        },
        {
          heading: "Quyền của bạn",
          body: (
            <p>
              Bạn có quyền yêu cầu xem, chỉnh sửa hoặc xoá thông tin cá nhân
              liên quan đến đơn hàng của mình. Vui lòng liên hệ hotline{" "}
              {siteConfig.contact.hotlineLabel} hoặc email{" "}
              {siteConfig.contact.email} để được hỗ trợ.
            </p>
          ),
        },
      ]}
    />
  );
}
