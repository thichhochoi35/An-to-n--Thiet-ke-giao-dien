# DES-03 — Đặc tả Hệ thống Thiết kế (Design System)

- **Phiên bản:** `ui-v1.0.2`
- **Tài liệu nguồn:** Hồ sơ 01 (§2 DES-03, §5 Quy tắc bắt buộc, §6 Hành vi trạng thái chức năng), Đặc tả v3.0.
- **Tệp token máy đọc:** `/design/tokens.json` (tương thích Figma Tokens Studio).
- **Cài đặt mã nguồn:** `/src/index.css`, `/src/utils/format.ts`, `/src/components/CommonPrimitives.tsx`.

## 1. Bảng Token Trạng thái (Bắt buộc — Không dùng "Bình thường" hay "An toàn" chung chung)
- **Camera (`camera_state`):**
  - `ONLINE` → `Đang giám sát` (`#047857`)
  - `RECONNECTING` → `Giám sát suy giảm (Đang nối lại)` (`#B45309`)
  - `DEGRADED` → `Giám sát suy giảm` (`#D97706`)
  - `OFFLINE` → `Mất khả năng giám sát` (`#DC2626`)
  - `MAINTENANCE` → `Đang bảo trì` (`#475569`)
  - `UNKNOWN` → `Chưa có dữ liệu` / `Chưa kết nối` (`#64748B`)
- **Khu vực (`zone_state`):** `MONITORED`, `PARTIAL`, `DEGRADED`, `NOT_MONITORED`, `MAINTENANCE`, `UNKNOWN` (dùng đúng 6 nhãn chuẩn trên).
- **Mức cảnh báo (`alert_level` 1–4):** Kết hợp 4 kênh phân biệt: **Màu sắc + Biểu tượng Lucide + Nhãn chữ + Âm báo WAV/WebAudio**.
  - Mức 1 Khẩn cấp: `#DC2626` + `ShieldAlert` + `"Mức 1 · Khẩn cấp"` + còi 880/660Hz lặp đến khi tiếp nhận.
  - Mức 2 Cao: `#EA580C` + `AlertTriangle` + `"Mức 2 · Cao"` + chuông kép 740/587Hz.
  - Mức 3 Trung bình: `#D97706` + `AlertCircle` + `"Mức 3 · Trung bình"` + âm đơn 587Hz.
  - Mức 4 Thấp: `#0369A1` + `Info` + `"Mức 4 · Thấp"` + âm nhắc 440Hz.
- **Chế độ tín hiệu (`signal_mode`):** `OFF`, `SHADOW`, `ALERT_LOW`, `ALERT_FULL` (chuyển chế độ qua màn hình riêng + duyệt hai người đối với `ALERT_LOW`/`ALERT_FULL`).
- **Trạng thái chức năng (`feature_status`):** `DEVELOPING`, `READY_FOR_TEST`, `ACCEPTED`, `LIVE`, `LOCKED`.

## 2. Chế độ hiển thị & WCAG 2.1 AA
- **Light / Dark Theme:** Cấu hình bằng `.dark` trên `<html>`, giữ tương phản tối thiểu `4.5:1` cho văn bản thường và `3:1` cho chữ lớn / thành phần tương tác.
- **Cỡ chữ & Trợ năng:** 3 mức `--ui-scale` (`0.9375`, `1`, `1.125`), vòng focus `2px solid #2563EB` (`*:focus-visible`), hỗ trợ `@media (prefers-reduced-motion: reduce)`.
- **Vùng chạm tối thiểu:** Nút hành động chuẩn `≥ 44px`; nút tiếp nhận khẩn cấp `SCR-05` `≥ 56px`.
- **Màn hình phòng trực 3m (`SCR-02`, `SCR-03`, `SCR-05`):** Chế độ nền tối mặc định, chữ lớn `≥ 18px`–`36px`, tự động hiển thị cảnh báo mà không yêu cầu thao tác chạm.
- **Phông chữ Zero-CDN:** Dùng system font stacks tiếng Việt đầy đủ dấu, tuyệt đối không tải Google Fonts hay tài nguyên ngoài (đáp ứng CSP chặt).
