# VieTure — Landing Page Quà Tết 2027

Landing page giới thiệu và nhận đặt hàng bộ sưu tập quà Tết 2027 của **VieTure** — thiết kế theo phong cách premium Vietnamese Tết (burgundy, champagne gold, ivory), tối ưu chuyển đổi trên desktop lẫn mobile, kèm khu vực quản trị `/admin` để quản lý sản phẩm và đơn hàng.

> **Lưu ý dữ liệu mẫu:** Tên sản phẩm, giá bán, chương trình ưu đãi, hotline, email, fanpage và chính sách giao hàng trong dự án là **dữ liệu mẫu** (khai báo tại `src/data/site.ts`). Giao diện có ghi chú rõ ở cuối mỗi khu vực liên quan và footer. Hãy thay bằng thông tin chính thức trước khi đưa vào vận hành thực tế.

## Tính năng

- **9 khu vực theo mạch kể chuyện bán hàng:** Hero → Bộ sưu tập sản phẩm → Ưu đãi → Câu chuyện thương hiệu → Đánh giá khách hàng & số liệu → Quy trình đặt quà → Hỏi đáp (FAQ) → CTA cuối trang → Footer.
- **Tối ưu chuyển đổi trên mobile:** thanh CTA nổi (pill) bám đáy màn hình sau khi cuộn khỏi Hero, tự ẩn khi tới cuối trang; bo góc đồng bộ (pill cho nút, card/ảnh bo mềm) trên toàn bộ giao diện.
- **Đặt hàng thật (không phải nút giả):** mọi CTA mở biểu mẫu đặt hàng; dữ liệu được kiểm tra và lưu phía server qua `POST /api/orders`, trả mã đơn và hiển thị màn hình xác nhận.
- **Biểu mẫu chuyên nghiệp:** validate hai lớp (client + server) bằng cùng một schema Zod, thông báo lỗi tiếng Việt theo từng trường, focus vào trường lỗi đầu tiên, chống gửi trùng, timeout 15 giây, trạng thái đang gửi, honeypot và rate limiting.
- **Khu vực quản trị `/admin`:** đăng nhập bằng tài khoản (vai trò `owner` / `staff`), dashboard thống kê, CRUD sản phẩm (tạo/sửa/xoá, bật/tắt trạng thái đang bán, xem trước ảnh, tải ảnh lên Vercel Blob), danh sách đơn hàng với cập nhật trạng thái, xoá đơn và xuất CSV, trang mã giảm giá, nhật ký thao tác (audit log) và quản lý tài khoản quản trị. Thay đổi sản phẩm phản ánh ngay ra trang chủ và biểu mẫu đặt hàng.
- **Giảm giá & thanh toán:** mã giảm giá (phần trăm / số tiền cố định, điều kiện đơn tối thiểu, bật/tắt trong admin; seed sẵn `TET2027` giảm 10% cho đơn từ 2.000.000₫), phí giao hàng 30.000₫ và miễn phí từ 2.000.000₫, thanh toán COD hoặc chuyển khoản kèm mã VietQR và cú pháp nội dung chuyển khoản.
- **Tra cứu đơn hàng:** trang `/tra-cuu-don` cho khách tra cứu bằng mã đơn + số điện thoại (rate limit), hiển thị trạng thái và chi tiết thanh toán; API `GET /api/orders/lookup`.
- **Thông báo đơn mới:** gửi Telegram (`TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`) và/hoặc webhook JSON (`ORDER_WEBHOOK_URL`) khi có đơn mới (không chặn phản hồi nếu lỗi).
- **Trang chính sách:** `/chinh-sach-giao-hang`, `/chinh-sach-bao-mat`, `/dieu-khoan`; liên kết ở footer.
- **SEO nâng cao:** JSON-LD (Organization, Product/ItemList, FAQPage), `sitemap.xml`, `robots.txt` (chặn `/admin`, `/api`), metadata canonical cho từng trang.
- **Vận hành & bảo mật:** security headers trong `next.config.ts` (nosniff, frame, referrer, permissions, HSTS), analytics tuỳ chọn (GA4 / Plausible), bộ test Vitest cho pricing, coupon, schema đơn hàng và CSV.
- **Hai chế độ dữ liệu:** có `DATABASE_URL` → lưu trên **Neon PostgreSQL** (tự tạo bảng và seed dữ liệu mẫu); không có `DATABASE_URL` → dùng **dữ liệu ảo** trong `data/mock-db.json` (tự sinh từ `src/data/site.ts` + `src/data/mock-orders.ts`), tiện cho việc test cục bộ.
- **Thiết kế có bản sắc:** hệ thống màu/spacing nhất quán; hoa mai & hoa đào vẽ SVG (cánh hoa, nhị, nụ) kết hợp cành hoa nét mảnh `FloralSpray` ở các mảng nền, lớp cánh hoa rơi có gradient và xoay lật 3D, hiệu ứng hoa trôi lên/xuống kết hợp parallax theo cuộn trang; bố cục phi đối xứng, ảnh chụp Tết Việt Nam, micro-interaction mượt mà bằng Motion.
- **Typography Tết Việt:** tiêu đề lớn dùng font thư pháp Việt `UTM ThuPhap Thien An` (Unicode, đủ dấu, lưu cục bộ tại `src/app/fonts/`); tiêu đề phụ, trích dẫn và nhấn in nghiêng dùng `Playfair Display`; nội dung, menu và nút bấm dùng `Manrope`. `Playfair Display` và `Manrope` tải qua `next/font/google` với subset `vietnamese`; `UTM ThuPhap Thien An` nạp bằng `next/font/local`.
- **Responsive thực sự:** bố cục riêng cho mobile/tablet/desktop, menu mobile toàn màn hình, biểu mẫu dạng bottom-sheet trên mobile; khu vực admin có sidebar trên desktop và thanh điều hướng gọn trên mobile.
- **Accessibility:** skip link, focus-visible rõ ràng, focus trap + Esc trong dialog, `aria-*`, hỗ trợ `prefers-reduced-motion`, fallback `<noscript>` cho nội dung reveal.
- **SEO & chia sẻ:** metadata đầy đủ, canonical, Open Graph (`vi_VN`), Twitter Card, ảnh OG 1200×630, favicon SVG, JSON-LD, sitemap, robots; khu vực admin được đặt `noindex`.
- **Ảnh local:** toàn bộ ảnh nằm trong `public/images/`, dùng `next/image` tối ưu kích thước và định dạng.

## Công nghệ

| Thành phần | Lựa chọn |
| --- | --- |
| Framework | Next.js 16.5.2 (App Router, Turbopack, Cache Components) |
| UI | React 19.3.1, Tailwind CSS 4.3.3 |
| Ngôn ngữ | TypeScript 5 (strict) |
| Animation | Motion 15 (`motion/react`) |
| Icons | lucide-react |
| Validation | Zod 4 (dùng chung client/server) |
| Lưu trữ | PostgreSQL (Neon) qua `@neondatabase/serverless`, fallback dữ liệu ảo JSON |

## Chạy nhanh

Yêu cầu Node.js ≥ 20.9.

```bash
npm install
npm run dev        # http://localhost:3000 — admin: http://localhost:3000/admin
```

- Chưa cấu hình `DATABASE_URL` → chạy bằng dữ liệu ảo (`data/mock-db.json`, tự tạo lần đầu).
- Đã cấu hình `DATABASE_URL` → chạy trên Neon (bảng `products`, `orders`, `admins` tự tạo và seed lần đầu).
- Tài khoản owner mặc định (`ADMIN_USERNAME`/`ADMIN_PASSWORD`, dev chưa đặt thì là `admin`/`vieture2027`) được băm mật khẩu và seed vào bảng `admins` khi bảng đang trống. Ở production, thiếu `ADMIN_PASSWORD` thì không seed và trang đăng nhập sẽ báo thiếu cấu hình.

Chạy production:

```bash
npm run build
npm start          # hoặc: npm start -- -p 3100
```

Kiểm tra chất lượng:

```bash
npm test           # Vitest (pricing, coupon, schema, CSV)
npx next typegen   # sinh lại type route khi thêm/xoá route
npx tsc --noEmit   # typecheck
npm run lint       # ESLint
npm run build      # build production
```

### Biến môi trường

Sao chép `.env.example` thành `.env.local` rồi điền giá trị thật (`.env.local` đã được gitignore):

| Biến | Mặc định | Ý nghĩa |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://tet.vieturestudio.com` | URL gốc dùng cho `metadataBase`, canonical, sitemap và Open Graph |
| `DATABASE_URL` | (trống) | Chuỗi kết nối PostgreSQL (Neon). Có giá trị → chế độ Neon; trống → chế độ dữ liệu ảo |
| `NEXT_PUBLIC_ADMIN_PATH` | `admin` | Đường dẫn bí mật của khu vực quản trị (chỉ chữ, số, `-`, `_`; vd `quan-tri-7f3k9x2m`). Khi khác `admin`, mọi URL `/admin/*` trả về 404 và khu quản trị chỉ truy cập qua `/<NEXT_PUBLIC_ADMIN_PATH>/...`. Giá trị được nhúng lúc build nên cần đặt trước khi build/deploy |
| `ADMIN_USERNAME` | `admin` | Tên đăng nhập của tài khoản owner mặc định được seed vào bảng `admins` |
| `ADMIN_PASSWORD` | (bắt buộc ở production; dev: `vieture2027`) | Mật khẩu của tài khoản owner mặc định được băm (scrypt) vào bảng `admins` |
| `ADMIN_SESSION_SECRET` | dùng `ADMIN_PASSWORD` | Bí mật ký cookie phiên admin (nên đặt riêng khi production) |
| `SEED_FAKE_ORDERS` | `true` | Đặt `false` để không tự seed đơn hàng ảo khi bảng `orders` đang trống |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | (trống) | Gửi thông báo đơn mới qua Telegram bot (tuỳ chọn) |
| `ORDER_WEBHOOK_URL` | (trống) | POST JSON đơn mới tới webhook tuỳ chỉnh (tuỳ chọn) |
| `BLOB_READ_WRITE_TOKEN` | (trống) | Token Vercel Blob để upload ảnh sản phẩm; thiếu thì vẫn nhập URL ảnh thủ công |
| `BANK_NAME`, `BANK_ACCOUNT_NO`, `BANK_ACCOUNT_NAME`, `BANK_BIN` | (trống) | Thông tin chuyển khoản và mã VietQR ở bước xác nhận đơn |
| `NEXT_PUBLIC_GA_ID` | (trống) | Google Analytics 4 Measurement ID |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | (trống) | Domain Plausible Analytics (tuỳ chọn) |

> Không commit chuỗi kết nối Neon hay mật khẩu thật vào `.env.example` / README.

## Cấu trúc thư mục

```text
src/
├─ app/
│  ├─ (site)/
│  │  ├─ layout.tsx            # Header/Footer, OrderProvider (nhận sản phẩm từ store), petals
│  │  └─ page.tsx              # Ghép các section trang chủ
│  ├─ admin/
│  │  ├─ layout.tsx            # Metadata quản trị (noindex)
│  │  ├─ actions.ts            # Server Actions: đăng nhập/xoá phiên, CRUD sản phẩm, cập nhật/xoá đơn
│  │  ├─ login/page.tsx        # Trang đăng nhập
│  │  └─ (panel)/
│  │     ├─ layout.tsx         # Kiểm tra phiên + AdminShell (instant = false)
│  │     ├─ page.tsx           # Dashboard
│  │     ├─ san-pham/…         # Danh sách, thêm mới, sửa sản phẩm
│  │     └─ don-hang/page.tsx  # Danh sách & xử lý đơn hàng
│  ├─ api/orders/route.ts      # API nhận đơn (POST)
│  ├─ globals.css              # Tailwind v4, theme tokens, keyframes
│  ├─ icon.svg                 # Favicon hoa mai
│  └─ layout.tsx               # Fonts, metadata/OG gốc
├─ components/
│  ├─ admin/                   # AdminShell, AdminNav, ProductForm, OrderCard, OrderStatusControl…
│  ├─ layout/                  # Header (nav + mobile menu), Footer
│  ├─ order/                   # OrderProvider, OrderButton, OrderDialog, MobileCta
│  ├─ sections/                # Hero, FeaturedProducts, Promotion, BrandStory, Testimonials, OrderSteps, Faq, FinalCta
│  └─ ui/                      # Blossom, FloralDecor, FallingPetals, Parallax, Reveal, Logo, Eyebrow...
├─ data/
│  ├─ site.ts                  # Dữ liệu mẫu landing page + seed sản phẩm
│  └─ mock-orders.ts           # 12 đơn hàng ảo cho chế độ mock / seed Neon
├─ lib/
│  ├─ store/                   # Tầng dữ liệu: types, neon, mock-db, products, orders
│  ├─ admin-auth.ts            # Kiểm tra/khởi tạo/xoá phiên admin (cookies)
│  ├─ admin-session.ts         # HMAC-SHA256 token, so sánh mật khẩu constant-time
│  ├─ admin-action-state.ts    # State type cho useActionState
│  ├─ product-schema.ts        # Schema Zod + parser FormData cho sản phẩm
│  ├─ order-schema.ts          # Schema Zod cho đơn hàng
│  ├─ rate-limit.ts            # Rate limit trong bộ nhớ (6 yêu cầu / 10 phút / IP)
│  ├─ slug.ts                  # Sinh slug tiếng Việt
│  └─ format.ts                # Định dạng tiền VND, ngày giờ (Asia/Ho_Chi_Minh)
├─ proxy.ts                    # Chặn /admin/* chưa đăng nhập (Next 16 Proxy)
└─ …
```

- **Server Components mặc định** cho nội dung tĩnh; chỉ các "đảo" tương tác (`Header`, `Reveal`, `Parallax`, `OrderButton`, `OrderProvider`, `OrderDialog`, form admin) là Client Components.
- **Tách lớp:** dữ liệu (`src/data`, `src/lib/store`), nghiệp vụ/validate (`src/lib`), API (`src/app/api`), trình bày (`src/components`).
- **Nguồn giá duy nhất:** giá và tên sản phẩm được tra lại phía server từ store; client không thể gửi giá tuỳ ý. Sản phẩm hết hàng bị chặn ở cả giao diện lẫn API.
- **Cache:** `getProducts()` dùng `"use cache"` + `cacheTag("products")` + `cacheLife("hours")`; Server Actions sau khi sửa sản phẩm gọi `updateTag("products")` để trang chủ cập nhật ngay.

## Khu vực quản trị (`/admin`)

### Đăng nhập & phân quyền

- Địa chỉ đăng nhập mặc định là `/admin/login` (`robots.txt` chặn `/admin`, metadata admin `noindex`). Nếu muốn ẩn thêm, có thể đặt `NEXT_PUBLIC_ADMIN_PATH` thành chuỗi ngẫu nhiên khó đoán: khi đó `/admin/*` trả về 404 và chỉ truy cập được qua `/<NEXT_PUBLIC_ADMIN_PATH>/...` (giá trị nhúng lúc build).
- Tài khoản owner mặc định lấy từ `ADMIN_USERNAME` (mặc định `admin`) + `ADMIN_PASSWORD` (dev chưa đặt → `vieture2027`; production thiếu biến này sẽ từ chối đăng nhập và báo lỗi cấu hình), được seed vào bảng `admins` (mật khẩu băm scrypt) khi bảng đang trống; môi trường không có `DATABASE_URL` seed vào `data/mock-db.json`.
- Có thể tạo thêm tài khoản trong `/admin/tai-khoan` (bảng `admins`, mật khẩu băm scrypt bằng `src/lib/password.ts`). Vai trò: `owner` (toàn quyền) và `staff` (không được xoá sản phẩm/đơn, không quản lý mã giảm giá hay tài khoản).
- Phiên lưu trong cookie `vt_admin_session` (`httpOnly`, `sameSite=lax`, `secure` ở production, sống 7 ngày). Token v2 dạng `base64url("v2|<username>|<role>|<expires>").<HMAC>`; vẫn chấp nhận token legacy `${expires}.${sig}` như owner. Secret là `ADMIN_SESSION_SECRET` hoặc fallback `ADMIN_PASSWORD`.
- `src/proxy.ts` kiểm tra token để chuyển hướng sớm; layout `(panel)` và **mọi Server Action** đều xác thực lại phía server và ghi audit log.
- Chống dò mật khẩu nhiều lớp: rate limit trong bộ nhớ 6 lần / 10 phút / IP; ghi nhận thất bại bền vững trong bảng `admin_login_attempts` (Neon) / `loginAttempts` (mock) — khoá tạm tài khoản 15 phút sau 5 lần sai và khoá IP 15 phút sau 10 lần sai; mọi lần đăng nhập thất bại/bị chặn đều ghi audit log (`auth.login_failed`, `auth.login_blocked`). Đăng nhập thành công xoá lịch sử thất bại của IP/tài khoản đó. Mật khẩu DB so sánh constant-time, mật khẩu env băm SHA-256 constant-time.

### Các trang quản trị khác

- `/admin/ma-giam-gia` — danh sách, tạo mới, bật/tắt, xoá mã giảm giá (owner).
- `/admin/nhat-ky` — audit log các thao tác quản trị (đăng nhập, sản phẩm, đơn hàng, mã giảm giá, tài khoản).
- `/admin/tai-khoan` — quản lý tài khoản quản trị và vai trò (owner).
- `/admin/don-hang` — có nút **Xuất CSV** (`GET /api/admin/orders/export`, yêu cầu phiên admin).
- Upload ảnh sản phẩm qua `POST /api/admin/upload` (Vercel Blob, tối đa 5MB, JPG/PNG/WEBP/GIF/AVIF); ảnh `https://` cũng được chấp nhận trong trường `image`.

### Sản phẩm

- Route: `/admin/san-pham` (danh sách), `/admin/san-pham/moi` (thêm), `/admin/san-pham/[id]` (sửa).
- Trường dữ liệu: `id` (slug `^[a-z0-9]+(?:-[a-z0-9]+)*$`, tự sinh từ tên khi thêm mới, không đổi được khi sửa), `name`, `description`, `price` (số nguyên ≥ 0), `originalPrice` (tuỳ chọn, phải lớn hơn `price`), `image` (đường dẫn bắt đầu bằng `/`), `imageAlt`, `tag`, `inStock`, `sortOrder`.
- Validate bằng Zod ở server (`parseProductFormData`), trả lỗi theo từng trường; mã trùng báo lỗi riêng. Thêm nhanh trạng thái đang bán/tạm hết hàng ngay trên danh sách; xoá có hộp thoại xác nhận.
- Sản phẩm hết hàng vẫn hiển thị trên trang chủ với nhãn **Tạm hết hàng**, ẩn nút đặt mua và không xuất hiện trong ô chọn sản phẩm của biểu mẫu đặt hàng.
- Thứ tự hiển thị: `sortOrder` tăng dần (trùng thì theo tên). Sản phẩm mới bỏ trống thứ tự sẽ được xếp cuối danh sách.

### Đơn hàng

- Route: `/admin/don-hang`; dashboard hiển thị thống kê nhanh và 2 đơn gần nhất.
- Trạng thái: `new` (Mới) → `confirmed` (Đã xác nhận) → `shipping` (Đang giao) → `completed` (Hoàn tất), hoặc `cancelled` (Đã huỷ). Cập nhật bằng select + nút Cập nhật trên từng thẻ đơn; xoá đơn có xác nhận.
- Thông tin hiển thị: mã đơn, thời gian (giờ Việt Nam), khách (tên, SĐT bấm gọi được, địa chỉ, ghi chú), sản phẩm × số lượng, đơn giá, tổng tiền.

### Chế độ dữ liệu Neon / dữ liệu ảo

| | Neon (`DATABASE_URL` có giá trị) | Dữ liệu ảo (`DATABASE_URL` trống) |
| --- | --- | --- |
| Lưu trữ | PostgreSQL Neon, bảng `products` + `orders` | `data/mock-db.json` (gitignore) |
| Khởi tạo | Tự `CREATE TABLE IF NOT EXISTS`, seed 4 sản phẩm khi bảng trống, seed 12 đơn ảo khi bảng `orders` trống | Tự tạo file từ `src/data/site.ts` + `src/data/mock-orders.ts` nếu chưa có |
| Ghi đồng thời | Transaction/query phía Postgres | Hàng đợi ghi tuần tự trong tiến trình + ghi file tạm rồi rename |
| Badge trong admin | `Neon Postgres` | `Dữ liệu ảo (mock)` |

- **Tương thích schema cũ:** nếu bảng `orders` từ phiên bản trước còn cột `customer_full_name`, bước khởi tạo sẽ thêm cột `customer_name`, copy dữ liệu sang, bỏ ràng buộc NOT NULL trên cột cũ và đặt NOT NULL cho cột mới — dữ liệu đơn cũ được giữ nguyên.
- **Reset dữ liệu ảo:** xoá `data/mock-db.json` rồi tải lại trang (file sẽ được seed lại). **Reset dữ liệu Neon:** xoá dữ liệu trong bảng `products` / `orders` tương ứng rồi khởi động lại server để seed lại (hoặc đặt `SEED_FAKE_ORDERS=false` để không seed đơn ảo).
- **Khi triển khai production thật:** nên chạy migration có kiểm soát thay vì tự tạo bảng, đặt `SEED_FAKE_ORDERS=false`, và xoá các đơn/sản phẩm mẫu.
- Lưu ý: ở chế độ Neon, nếu bảng `orders` trống hoàn toàn thì lần khởi tạo đầu tiên sẽ tự thêm 12 đơn ảo (trừ khi tắt `SEED_FAKE_ORDERS`) — hãy tắt biến này trước khi vận hành thật.

## Luồng đặt hàng & API

Người dùng chọn **Đặt hàng ngay / Đặt mua / Mua ngay** → mở `OrderDialog` (chọn sẵn sản phẩm tương ứng nếu bấm từ thẻ sản phẩm; chỉ liệt kê sản phẩm đang bán) → gửi `POST /api/orders`. Nếu không còn sản phẩm nào đang bán, dialog hiển thị trạng thái "Tạm hết hàng".

### `POST /api/orders`

- Header bắt buộc: `Content-Type: application/json`
- Kích thước body tối đa: 8.000 ký tự
- Trường dữ liệu:

| Trường | Kiểu | Ràng buộc |
| --- | --- | --- |
| `fullName` | string | 2–80 ký tự chữ cái/khoảng trắng, `'`, `.`, `-` |
| `phone` | string | Số di động Việt Nam (`0` hoặc `+84` + đầu số 3/5/7/8/9 + 8 số) |
| `productId` | string | Phải tồn tại trong store và đang ở trạng thái `inStock` |
| `quantity` | number | Số nguyên 1–50 |
| `address` | string | 10–300 ký tự |
| `note` | string? | Tối đa 500 ký tự (mặc định rỗng) |
| `website` | string? | Honeypot — nếu có giá trị sẽ bị từ chối |

Phản hồi:

| Mã | Khi nào | Dạng |
| --- | --- | --- |
| `201` | Tạo đơn thành công | `{ ok: true, order: { id, productName, quantity, total } }` |
| `400` | JSON lỗi, validate thất bại, sản phẩm không tồn tại/hết hàng, honeypot | `{ ok: false, error, fieldErrors? }` |
| `413` | Body vượt 8.000 ký tự | `{ ok: false, error }` |
| `415` | Không phải `application/json` | `{ ok: false, error }` |
| `429` | Vượt rate limit (kèm header `Retry-After`) | `{ ok: false, error }` |
| `500` | Không đọc được sản phẩm hoặc không ghi được đơn | `{ ok: false, error }` |

Ví dụ:

```bash
curl -X POST http://localhost:3000/api/orders \
  -H 'Content-Type: application/json' \
  -d '{
    "fullName": "Nguyễn Thu Hà",
    "phone": "0912 345 678",
    "productId": "mam-qua-thinh-vuong",
    "quantity": 2,
    "address": "18 Hàng Trống, Hoàn Kiếm, Hà Nội",
    "note": "Giao buổi sáng"
  }'
```

### Lưu trữ & bảo mật

- Đơn được ghi vào bảng `orders` (Neon) hoặc `data/mock-db.json` (mock). Mã đơn dạng `VT-YYMMDD-XXXXXX` (6 ký tự hex từ `randomUUID`).
- **Rate limit:** 6 yêu cầu / 10 phút / IP (đọc `x-forwarded-for` / `x-real-ip`), lưu trong bộ nhớ tiến trình; có giới hạn kích thước Map để tránh rò rỉ bộ nhớ. Key bucket đơn hàng và đăng nhập admin tách biệt.
- Không lưu thông tin thanh toán; không log PII — log chỉ gồm mã đơn, sản phẩm, số lượng.
- Xác nhận trên giao diện chỉ khẳng định **đơn đã được ghi nhận**, không khẳng định đã thanh toán hay giao hàng.
- `total` bằng `đơn giá × số lượng`; chương trình giảm giá đang là nội dung mẫu nên **chưa tự động trừ ưu đãi** khi tính tổng. Khi vận hành thật cần cài đặt quy tắc khuyến mãi trong tầng nghiệp vụ/server.
- Không có upload ảnh: ảnh sản phẩm nhập bằng đường dẫn nội bộ `/images/...` có sẵn trong `public/`.

## Giới hạn & lưu ý trước khi vận hành

- **Xác thực admin dùng một mật khẩu chung** (chưa có tài khoản/phân quyền nhiều người). Phù hợp cho nhóm nhỏ; nếu cần nhiều nhân sự, nên nâng cấp lên tài khoản riêng + nhật ký thao tác.
- **Kho dữ liệu Neon** dùng HTTP driver serverless, phù hợp môi trường serverless và nhiều replica; khi mở rộng nên bổ sung migration có kiểm soát và hàng đợi thông báo (email/Zalo/SMS/CRM).
- **Rate limit trong bộ nhớ** reset khi khởi động lại và không dùng chung giữa nhiều instance; dùng Redis hoặc store tập trung khi scale ngang. Tương tự với hàng đợi ghi của chế độ mock (chỉ dùng cho một tiến trình cục bộ).
- **Chưa tích hợp thanh toán/cổng vận chuyển** — đơn mới ở trạng thái `new`, chờ nhân viên liên hệ xác nhận qua số điện thoại.
- **Dữ liệu mẫu & hình ảnh:** thay thông tin sản phẩm, giá, ưu đãi, hotline `1900 0000`, email `hello@vieture.vn`, Facebook, chính sách giao hàng trong `src/data/site.ts` (và sửa/xoá trong admin nếu đã seed vào DB). Ảnh hiện tại lấy từ Pexels và lưu local; khi thương mại hóa nên thay bằng ảnh sản phẩm chính thức và kiểm tra lại điều kiện sử dụng hình ảnh.
- Luôn đặt sau HTTPS/reverse proxy và cấu hình `NEXT_PUBLIC_SITE_URL` đúng domain trước khi deploy.

## Kiểm thử đã thực hiện

- `npx next typegen`, `npx tsc --noEmit`, `npm run lint`, `npm run build`: đều đạt. Build sinh `/` tĩnh (cache `getProducts` 1h), các trang admin và `/api/orders` động; có `proxy.ts` bảo vệ `/admin/*`.
- **Kiểm thử E2E bằng Chromium (Playwright) trên dev server với Neon thật** (desktop 1440×900 + mobile 390×844, không lỗi console/page error):
  - Chưa đăng nhập vào `/admin` bị chuyển về `/admin/login`; sai mật khẩu bị từ chối; đúng mật khẩu (mật khẩu dev mặc định) vào dashboard, badge hiển thị `Neon Postgres`.
  - Form thêm sản phẩm: báo lỗi từng trường khi rỗng, tự sinh slug từ tên, chặn mã trùng (`mam-qua-thinh-vuong`), tạo thành công sản phẩm mới.
  - Trang chủ cập nhật ngay sản phẩm mới; đặt đơn qua `OrderDialog` (chọn sẵn sản phẩm, tính đúng tạm tính), đơn xuất hiện trong `/admin/don-hang` với đúng khách/sản phẩm/tổng tiền.
  - Cập nhật trạng thái đơn sang "Đã xác nhận" (badge và select đồng bộ); xoá đơn có xác nhận và biến mất khỏi danh sách.
  - Tắt trạng thái đang bán → trang chủ hiện "Tạm hết hàng" và ẩn nút đặt mua; mở bán lại; sửa tên/giá sản phẩm → trang chủ cập nhật; xoá sản phẩm → biến mất khỏi cả admin lẫn trang chủ.
  - Đăng xuất → quay lại `/admin` bị chặn; các trang admin trên mobile (dashboard, sản phẩm, đơn hàng, thêm sản phẩm) không tràn ngang (`scrollWidth = innerWidth = 390`).
  - Đã chụp và rà lại giao diện admin desktop/mobile (login, dashboard, danh sách sản phẩm, form thêm sản phẩm, đơn hàng).
- **Kiểm thử production (`next start`) ở cả hai chế độ:**
  - Có `DATABASE_URL` + `ADMIN_PASSWORD`: ẩn gợi ý mật khẩu dev, sai mật khẩu bị từ chối, đúng mật khẩu vào dashboard badge `Neon Postgres`, danh sách đơn đọc từ Neon.
  - Không có `DATABASE_URL` (dữ liệu ảo): badge `Dữ liệu ảo (mock)`, `data/mock-db.json` được tạo và hiển thị đủ 12 đơn ảo; đã xoá file mock sau khi test.
- **Tương thích dữ liệu cũ:** xác nhận bảng `orders` legacy (cột `customer_full_name`, 5 đơn cũ) được migrate tự động sang `customer_name` và đọc được trong admin.
- Dữ liệu test (sản phẩm `hop-qua-kiem-thu`, đơn kiểm thử) đã được dọn khỏi DB; Neon còn 4 sản phẩm mẫu và 5 đơn cũ.
- Kiểm thử API bằng `curl` (từ giai đoạn trước): tạo đơn hợp lệ (`201`), thiếu/sai trường (`400` + `fieldErrors`), JSON hỏng (`400`), sai `Content-Type` (`415`), honeypot (`400`), body quá lớn (`413`), vượt rate limit (`429` + `Retry-After`).

## Bản quyền & Giấy phép

Bản quyền thuộc về **Veyrinx (Bùi Văn Quân)**. Xem chi tiết điều khoản sử dụng tại file [`LICENSE`](./LICENSE).

- Được phép sử dụng, triển khai và vận hành cho website VieTure theo phạm vi nêu trong `LICENSE`.
- Không được sao chép, phân phối lại, bán, cấp phép lại hoặc dùng cho dự án khác khi chưa có sự đồng ý bằng văn bản của tác giả.
- Tài nguyên bên thứ ba (thư viện, phông chữ, hình ảnh) tuân theo giấy phép riêng của chúng.

© 2027 Veyrinx (Bùi Văn Quân). Bảo lưu mọi quyền.
