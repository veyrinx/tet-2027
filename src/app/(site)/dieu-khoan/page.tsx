import type { Metadata } from "next";
import { PolicyPage } from "@/components/site/PolicyPage";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: `Điều khoản sử dụng — ${siteConfig.brand} Quà Tết 2027`,
  description:
    "Điều khoản đặt hàng, thanh toán và sử dụng dịch vụ quà Tết của VieTure.",
  alternates: { canonical: "/dieu-khoan" },
};

export default function TermsPage() {
  return (
    <PolicyPage
      eyebrow="Điều khoản"
      title="Điều khoản sử dụng"
      intro="Khi đặt quà Tết trên website VieTure, bạn đồng ý với các điều khoản dưới đây."
      updatedAt="17/12/2026"
      sections={[
        {
          heading: "1. Đặt hàng",
          body: (
            <>
              <p>
                Đơn hàng được xác lập khi bạn gửi biểu mẫu đặt quà thành công
                và nhận được mã đơn hàng. VieTure sẽ liên hệ qua số điện thoại
                bạn cung cấp để xác nhận đơn trước khi giao.
              </p>
              <p>
                Bạn có trách nhiệm cung cấp thông tin chính xác về người nhận,
                địa chỉ và số điện thoại. VieTure không chịu trách nhiệm cho
                việc giao chậm hoặc thất lạc do thông tin sai lệch.
              </p>
            </>
          ),
        },
        {
          heading: "2. Giá bán và thanh toán",
          body: (
            <>
              <p>
                Giá sản phẩm niêm yết bằng Việt Nam Đồng (VND). Tổng tiền đơn
                hàng bao gồm tạm tính, trừ giảm giá (nếu có) và cộng phí giao
                hàng (nếu có), được hiển thị rõ trước khi bạn gửi đơn.
              </p>
              <p>
                VieTure hỗ trợ thanh toán khi nhận hàng (COD) và chuyển khoản
                ngân hàng. Với đơn chuyển khoản, đơn hàng được giao sau khi
                VieTure xác nhận thanh toán.
              </p>
            </>
          ),
        },
        {
          heading: "3. Huỷ và hoàn tiền",
          body: (
            <p>
              Bạn có thể huỷ đơn trước khi đơn được bàn giao cho đơn vị vận
              chuyển. Với đơn đã thanh toán trước và huỷ hợp lệ, VieTure hoàn
              tiền trong vòng 7 ngày làm việc qua tài khoản bạn cung cấp. Quà
              Tết là sản phẩm theo mùa, việc đổi trả được xử lý theo từng
              trường hợp cụ thể.
            </p>
          ),
        },
        {
          heading: "4. Quyền sở hữu nội dung",
          body: (
            <p>
              Nội dung, hình ảnh, thiết kế và thương hiệu trên website thuộc
              quyền sở hữu của {siteConfig.brand}. Bạn không được sao chép, sử
              dụng lại cho mục đích thương mại khi chưa có sự đồng ý bằng văn
              bản.
            </p>
          ),
        },
        {
          heading: "5. Giới hạn trách nhiệm",
          body: (
            <p>
              VieTure nỗ lực cập nhật thông tin sản phẩm và giá bán chính xác.
              Trong trường hợp có sai sót, VieTure sẽ liên hệ để thoả thuận
              phương án phù hợp trước khi thực hiện đơn hàng.
            </p>
          ),
        },
        {
          heading: "6. Luật áp dụng",
          body: (
            <p>
              Các điều khoản này được điều chỉnh bởi pháp luật Việt Nam. Mọi
              tranh chấp sẽ được ưu tiên giải quyết thông qua thương lượng thiện
              chí.
            </p>
          ),
        },
      ]}
    />
  );
}
