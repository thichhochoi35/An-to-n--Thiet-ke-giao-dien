# /ui-shell — Mã nguồn Giao diện & Cấu hình MockClient / HttpClient (DES-07)

- **Phiên bản:** `ui-v1.0.2`
- **Lưu ý cấu trúc Vite:** Để Vite build SPA hoạt động ổn định trong môi trường phát triển/CI mà không lỗi đường dẫn root, toàn bộ mã nguồn TypeScript/React đặt tại `/src` (cùng `/index.html`, `/public`, `/vite.config.ts`). Thư mục `/ui-shell` chứa cấu hình hợp đồng `api-client-config.json` và bản đồ mã nguồn theo quy ước bàn giao mục 11 Hồ sơ 01.
- **Công nghệ:** React 19, TypeScript, Vite PWA (`vite-plugin-pwa`), Tailwind CSS v4 (Zero-CDN fonts, CSP chặt).
- **Lớp hợp đồng API (`/src/api/client.ts`):**
  - `MockClient`: Mặc định cho toàn bộ 182/182 mã chức năng (`DEVELOPING`), đọc dữ liệu mẫu `is_mock: true`.
  - `HttpClient`: Chỉ kích hoạt theo từng mã chức năng khi QLDA cấu hình mở backend (`qldaBackendOpen`) và `feature-status.json` chuyển sang `READY_FOR_TEST` / `ACCEPTED` / `LIVE`.
- **Lệnh kiểm tra & build:**
  - `npm test`: Chạy bộ kiểm thử thành phần, hợp đồng dữ liệu mẫu và trực quan trạng thái (`/tests/verify-handover.test.ts`).
  - `npm run lint`: Kiểm tra TypeScript (`tsc --noEmit`).
  - `npm run build`: Đóng gói bản tĩnh PWA trong `/dist`.
