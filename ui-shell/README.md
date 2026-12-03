# /ui-shell — Mã nguồn Giao diện & Cấu hình ApiClient (DES-07)

- **Công nghệ:** React 19, TypeScript, Vite PWA (`vite-plugin-pwa`), Tailwind CSS v4.
- **Kiến trúc hợp đồng trước (Contract-first):**
  - Giao diện `ApiClient` tại `/src/api/client.ts`.
  - `MockClient`: mặc định cho toàn bộ mã chức năng khi `feature-status.json` ở trạng thái `DEVELOPING`.
  - `HttpClient`: chỉ kích hoạt theo từng mã chức năng khi QLDA mở dịch vụ và cập nhật `feature-status.json`.
- **Nguồn trạng thái chức năng:** `/public/feature-status.json` (tải lúc khởi động, mỗi 60 giây và qua sự kiện `feature.status`).
