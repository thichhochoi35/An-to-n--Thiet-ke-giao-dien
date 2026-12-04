# Tài liệu Bàn giao Thiết kế (DES-01 đến DES-11)

- **Phiên bản bàn giao hiện tại:** `ui-v1.0.2` (`03/12/2026`)
- **Báo cáo kiểm thử trung thực đầy đủ:** Xem `/docs/QA_AUDIT_REPORT.md`

## 1. DES-01: 4 Persona & Hành trình Cảnh báo Mức 1
- **Người trực (R4 - Bảo vệ / Giáo viên trực):** Tối ưu thao tác một tay, nút `>= 44px`, tiếp nhận 1 chạm, xác minh `<= 3` thao tác.
- **Người quản lý (R2, R5, R6):** Giám sát tổng quan, tách biệt sự cố kỹ thuật và cảnh báo khẩn cấp, duyệt thao tác loại D (`SCR-26`).
- **Người đánh giá / Kiểm toán (R3, R7):** Gán nhãn độc lập hàng đợi SHADOW, báo AI bỏ sót, tra cứu nhật ký kiểm toán bất biến.
- **Quản trị kỹ thuật (R1):** Quản lý camera (không lộ mật khẩu), ROI, vùng che riêng tư, chất lượng hình ảnh/NTP, Watchdog và `feature-status.json`.

## 2. DES-02: Kiến trúc Thông tin
- Ánh xạ điều hướng theo vai trò `R1`–`R7` trên Điện thoại và Máy tính (`37` màn hình `SCR-01`–`SCR-37`), sơ đồ vector xuất tại `/design/exports/des-02-ia-diagram.svg`.

## 3. DES-03, DES-04, DES-05, DES-06: Hệ thống Thiết kế, Màn hình Hi-Fi, Trạng thái & Prototype
- Token thiết kế tại `/design/tokens.json` và đặc tả `/design/design-system-spec.md` (Zero-CDN fonts, CSP chặt).
- Bản xuất vector SVG cho toàn bộ `37/37` màn hình tại `/design/exports/screens/SCR-01.svg` đến `SCR-37.svg`, bộ 10 trạng thái tại `/design/exports/des-05-states-sheet.svg` và bản đồ 8 luồng `F1–F8` tại `/design/exports/des-06-flows-map.svg`.
- **Tình trạng Figma Cloud (`figma.com`):** Chưa xuất bản URL Figma Cloud (xem `/design/README.md`).

## 4. DES-07, DES-08, DES-09, DES-11: UI Shell, Fixtures, Tài liệu & PWA
- Truy vết 100% **182/182 mã chức năng** across **12 nhóm** (`GĐ0: 95, MVP: 60, P1: 27` | `M1: 97, M2: 58, M4: 27`) trong `/docs/traceability-matrix.md` khớp `Registry_Chuc_nang.pdf` và `/public/feature-status.json` (`DEVELOPING`).
- Bộ dữ liệu mẫu OpenAPI đầy đủ điểm cuối trong `/fixtures/mock-data.json` và `/fixtures/endpoints/*.json`.
- Tài liệu chi tiết: `/docs/microcopy-vi.md`, `/docs/audio-spec.md`, `/docs/component-behaviors.md`, `/docs/accessibility-wcag.md`.

## 5. DES-10: Kiểm thử Khả dụng (Đợt D2)
- Kịch bản & phiếu ghi cho 5 người dùng đại diện nằm tại `/docs/usability-report-DES10.md`. **Chưa thực hiện buổi đo thực địa trên người dùng thật (trạng thái: Chờ thực hiện).**
