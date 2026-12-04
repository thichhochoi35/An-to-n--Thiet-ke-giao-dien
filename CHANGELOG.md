# Lịch sử phiên bản Giao diện (CHANGELOG)

## ui-v1.0.2 — 03/12/2026
- **Rà soát kiểm thử trung thực (QA Audit — xem `/docs/QA_AUDIT_REPORT.md`):**
  - Bổ sung đầy đủ `/design/tokens.json`, `/design/design-system-spec.md`, `/design/screens-spec.json` và 40 tệp xuất vector SVG (`/design/exports/screens/SCR-01.svg`..`SCR-37.svg`, sơ đồ `DES-02`, `DES-05`, `DES-06`) sẵn sàng nhập Figma; ghi nhận minh bạch việc **chưa có URL Figma Cloud** trong `/design/README.md`.
  - Loại bỏ liên kết Google Fonts ngoài khỏi `index.html` và `vite.config.ts`, bổ sung CSP chặt (`default-src 'self'`), dùng font hệ thống Zero-CDN.
  - Sửa `ScreenBanners` để hiển thị rõ đủ 10 trạng thái `DES-05` (gồm cả `DEGRADED` và `OVERDUE`), sửa `refreshData()` dùng đúng `apiClient` (`MockClient`/`HttpClient`).
  - Gỡ bỏ số liệu kiểm thử khả dụng `DES-10` chưa đo thực tế (`95% / 3.4s`) khỏi giao diện và tài liệu; chuyển thành kế hoạch & phiếu ghi trung thực (`Chờ thực hiện đợt D2`).
  - Bổ sung bộ JSON mẫu cho từng điểm cuối OpenAPI (`/fixtures/endpoints/*.json`, `/fixtures/mock-data.json`), `/ui-shell/api-client-config.json`, trọn bộ `/docs/*` (`traceability-matrix.md`, `microcopy-vi.md`, `audio-spec.md`, `component-behaviors.md`, `accessibility-wcag.md`) và bộ test tự động `/tests/verify-handover.test.ts` (`npm test`).

## ui-v1.0.1 — 03/12/2026
- Đối chiếu và đồng bộ 100% với bộ tài liệu bàn giao chính thức (`Registry_Chuc_nang.pdf`, `feature-status.json`, `export_feature_status.py`).
- Chuẩn hóa đủ 182/182 mã chức năng thuộc 12 nhóm (`GĐ0: 95, MVP: 60, P1: 27` | `M1: 97, M2: 58, M4: 27`), ánh xạ đúng từng màn hình (`SCR-01`–`SCR-37`) và gói `WP-DEV`.
- Nâng cấp `SCR-35` và `DES-09` với bảng tổng hợp 12 nhóm, phân bổ Giai đoạn/Mốc bàn giao, bảng Cổng nghiệm thu `G-1`–`G3` và tính năng xuất `feature-status.json`.
- Hoàn thiện đối chiếu các màn hình `SCR-01` (`USER-06`), `SCR-04` (`EVD-02`), `SCR-08` (`CASE-05,08,09,10`), `SCR-13` (`CAM-09,10`), `SCR-18` (`VID-01..09`, `AUD-01..07`, `R-01..14`), `SCR-24` (`R-01..15`), `SCR-25` (`AI-09`, `AUD-06,07`), `SCR-28` (`NOT-04`), `SCR-31` (`CASE-11`, `DASH-10,11`), `SCR-32` (`USER-05`), `SCR-37` (`NOT-01,03,08`).

## ui-v1.0.0 — 02/12/2026
- Hoàn thiện Hệ thống thiết kế (DES-03), 4 Persona & hành trình Mức 1 (DES-01), Kiến trúc thông tin R1–R7 (DES-02).
- Hoàn thiện toàn bộ 37 màn hình (`SCR-01` đến `SCR-37`) cho Điện thoại, Máy tính bảng, Máy tính và Phòng trực 3m (`SCR-02`, `SCR-03`, `SCR-05`).
- Tích hợp đủ 10 trạng thái DES-05, 8 luồng Prototype `F1` đến `F8`, dữ liệu mẫu OpenAPI (`is_mock: true`).
- Tích hợp `feature-status.json` mặc định `DEVELOPING` cho toàn bộ mã chức năng; đổi trạng thái chỉ bằng JSON không cần sửa mã.
- Đóng gói đầy đủ bộ tài sản PWA (DES-11): `manifest`, service worker (`vite-plugin-pwa`), biểu tượng PNG/SVG, hướng dẫn iOS 16.4+, tệp âm báo WAV 4 mức.
