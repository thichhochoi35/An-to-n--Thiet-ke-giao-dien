# Báo cáo Kiểm thử Bàn giao Trung thực (QA Audit — `ui-v1.0.2`)

- **Ngày rà soát:** `03/12/2026`
- **Tài liệu đối chiếu:** `00 – Kế hoạch tổng thể và hợp đồng giao diện giữa các đội.pdf`, `01 – Hồ sơ giao việc Đội Thiết kế.pdf` (mục 7, 9.1–9.11, 11), `Registry_Chuc_nang.pdf` (182 mã chức năng).
- **Nguyên tắc kiểm thử:** Kiểm chứng trực tiếp trên tệp thực tế trong kho lưu trữ, kết quả lệnh chạy thực, không suy diễn và không báo cáo sai sự thật đối với các hạng mục phụ thuộc môi trường bên ngoài.

---

## 1. Tóm tắt Kết luận Trung thực

| Nhóm kiểm tra | Kết quả | Chi tiết trung thực |
|---|---|---|
| **Hồ sơ trong kho lưu trữ (Code, Token, SVG Export, Fixtures, Docs, PWA)** | **ĐẠT** | Đủ 37/37 màn hình trong UI Shell, 182/182 mã trong `feature-status.json`, 40 SVG export + `tokens.json` trong `/design`, 19 tệp endpoint mẫu `/fixtures/endpoints/*.json`, đầy đủ `/docs`, Zero-CDN + CSP, kiểm thử tự động `npm test` và build `< 300 KB` gzip. |
| **Liên kết Figma Cloud (`figma.com` / tệp `.fig`)** | **CHƯA ĐẠT (NGOÀI REPO)** | Hiện **chưa có tệp `.fig` hay URL `figma.com`** do môi trường phát triển không kết nối tới tài khoản Figma Cloud. Đã chuẩn bị sẵn `/design/tokens.json` (Figma Tokens Studio) và 40 tệp SVG vector trong `/design/exports/` để nhập trực tiếp lên Figma. |
| **Kiểm thử khả dụng 5 người dùng thật (`DES-10`)** | **CHƯA THỰC HIỆN (NGOÀI REPO)** | Đã gỡ bỏ các số liệu giả định trước đây. Chỉ mới có kịch bản và mẫu phiếu đo tại `/docs/usability-report-DES10.md`; **chưa tổ chức buổi đo thực tế với 5 người dùng**. |
| **Đo kiểm trình duyệt thật (`axe-core`, iOS 16.4+ PWA Push, SSE live)** | **CHỜ MÔI TRƯỜNG STAGING** | Quy tắc tương phản, ARIA, nhãn focus, manifest/SW và 4 WAV đã có trong mã nguồn; việc chạy trình duyệt thật với `axe-core` và Push API trên thiết bị thật chưa thực hiện trong sandbox này. |

---

## 2. Đối chiếu Chi tiết 11 Tiêu chí Nghiệm thu (`Hồ sơ 01 · Mục 9.1 – 9.11`)

### §9.1 Truy vết 100% Sổ đăng ký (182/182 mã) & 37 Màn hình (`SCR-01`..`SCR-37`)
- **Trạng thái:** **ĐẠT (Đã kiểm chứng tự động qua `npm test`).**
- **Bằng chứng trong repo:**
  - `/public/feature-status.json` và `/fixtures/feature-status.json`: đúng **182 mã** across 12 nhóm (`GĐ0: 95, MVP: 60, P1: 27`; `M1: 97, M2: 58, M4: 27`), toàn bộ ở trạng thái `DEVELOPING`, `since: null`.
  - `/src/data/screens.ts` và `/docs/traceability-matrix.md`: ánh xạ đủ 182/182 mã vào `SCR-01`..`SCR-37` (mỗi mã ít nhất 1 màn hình và không có mã mồ côi).

### §9.2 Bốn điểm dễ sai khi thiết kế
1. **Không hiện mật khẩu camera:** `CameraRecord` trong `/src/types/contract.ts`, `/src/data/fixtures.ts` và `/fixtures/endpoints/get-cameras.json` chỉ dùng `credential_ref` và `rtsp_ref`; màn hình `SCR-12`, `SCR-13` không render trường mật khẩu thô.
2. **Tách Sự cố kỹ thuật khỏi Cảnh báo an toàn học đường:** `SCR-29` (`TechnicalIncidents`) tách riêng khỏi `SCR-03`/`SCR-05` (`AlertCenter`/`FullScreenAlarm`); sự cố `OFFLINE` hiển thị cảnh báo mất khả năng giám sát trên camera/zone tương ứng.
3. **Thao tác loại D cần duyệt hai người:** `SCR-23`, `SCR-24`, `SCR-25`, `SCR-26`, `SCR-34` đều hiển thị nhãn loại D và khóa thực thi trực tiếp; chuyển chế độ `SHADOW → ALERT_LOW` hoặc tải clip chỉ có hiệu lực sau `decideApproval(approved=true)` ở `SCR-26`.
4. **Hành vi `DEVELOPING` / `LOCKED` & Cờ an toàn:** `FeatureActionButton` vô hiệu hóa khi `DEVELOPING`/`LOCKED`; `ScreenBanners` hiện banner `Đang phát triển`, `Tạm khóa` và câu cảnh báo bắt buộc *"Chức năng cảnh báo chưa hoạt động: hệ thống chưa bảo vệ khu vực này."* trên `SCR-02..SCR-06, SCR-09, SCR-14`.

### §9.3 Chế độ SHADOW & Chống nhầm lẫn Trạng thái thật
- **Trạng thái:** **ĐẠT.**
- `SCR-02..SCR-05, SCR-17, SCR-18` gắn `hasShadowBanner: true`, hiển thị banner tím rõ ràng *"Chế độ thử nghiệm: loại tín hiệu này chưa gửi cảnh báo thật."* và badge `DỮ LIỆU MẪU`.

### §9.4 Bắt buộc cho PWA & Thông báo đẩy
- **Trạng thái:** **ĐẠT trong mã nguồn; Chờ kiểm chứng thiết bị thật.**
- `/vite.config.ts` (`VitePWA` manifest + Workbox runtime cache offline), `/public/icon.svg`, `pwa-192x192.png`, `pwa-512x512.png`, `pwa-maskable-512x512.png`, `apple-touch-icon.png`, và `SCR-06` / `SCR-37` / `OfflineBlockingOverlay` đã hoàn chỉnh.

### §9.5 Thuật ngữ & Ngày giờ Tiếng Việt (`+07:00`)
- **Trạng thái:** **ĐẠT.**
- `formatVnDateTime` dùng múi giờ `Asia/Ho_Chi_Minh` (`dd/MM/yyyy HH:mm:ss +07:00`).
- Grep toàn bộ `/src`, `/fixtures`, `/public/feature-status.json` và SSR render 37 màn hình đều cho **0 kết quả** đối với các từ cấm làm nhãn trạng thái.

### §9.6 Đủ 10 Trạng thái Màn hình (`DES-05`)
- **Trạng thái:** **ĐẠT.**
- Gồm đủ 10 trạng thái trong `Des05StateWrapper` + `ScreenBanners` + SSE overlay: `LOADING`, `EMPTY`, `ERROR`, `SSE_DISCONNECTED`, `DEGRADED`, `SHADOW_MODE`, `DEVELOPING`, `FORBIDDEN`, `OVERDUE` (`ESCALATION_EXHAUSTED`), `MAINTENANCE`, và tài liệu minh họa `/design/exports/des-05-states-sheet.svg`.
- **Lỗi đã phát hiện & sửa trong đợt kiểm thử này:** Ban đầu `DEGRADED` và `OVERDUE` trong bộ chuyển đổi `DES-05` chưa có banner toàn cục rõ ràng trong `ScreenBanners`; đã bổ sung đầy đủ cả hai banner trên `SCR-01..SCR-37`.

### §9.7 Độ phân giải & Môi trường phòng trực
- **Trạng thái:** **ĐẠT.**
- Bộ chuyển thiết bị (`390×844` Mobile, `768×1024` Tablet, `1440×900` Desktop, Phòng trực 3m nền tối tự động) hoạt động trên UI Shell và vùng chạm nút tối thiểu `min-h-[44px]`.

### §9.8 Trợ năng WCAG AA (Code-level Đạt / Live Browser Audit Chờ Staging)
- **Trạng thái:** **ĐẠT mức mã nguồn; Chờ đo `axe-core` trình duyệt thật.**
- Phông hệ thống không dùng CDN ngoài, CSS hỗ trợ `font-scale-sm/md/lg`, `focus-visible`, skip link, `role="alert"` / `aria-live`, phân biệt 4 mức cảnh báo bằng cả màu sắc + biểu tượng + text + tần số âm thanh.

### §9.9 Tải nhẹ & Thời gian hiển thị (Mạng LAN yếu)
- **Trạng thái:** **ĐẠT (< 300 KB gzipped).**
- Kết quả build Vite thực tế được ghi nhận từ `npm run build` (xem mục 4).

### §9.10 Thiết kế trung thực (`Figma Cloud` vs `/design` exports)
- **Trạng thái:** **ĐẠT 1/2 (Trong repo) · CHƯA ĐẠT 1/2 (Figma Cloud).**
- `/design` trước đây chỉ có `README.md`. Đã bổ sung `tokens.json`, `design-system-spec.md`, `screens-spec.json` và **40 tệp SVG vector** (`des-02-ia-diagram.svg`, `des-05-states-sheet.svg`, `des-06-flows-map.svg`, `screens/SCR-01.svg..SCR-37.svg`).
- Tuy nhiên vẫn ghi nhận trung thực trong `/design/README.md`: **Chưa có URL Figma Cloud (`figma.com`) và chưa có tệp `.fig` gốc**.

### §9.11 An toàn thông tin & Zero-CDN (`Hồ sơ 01 · Mục 7`)
- **Trạng thái:** **ĐẠT.**
- **Lỗi đã phát hiện & sửa trong đợt kiểm thử này:**
  - `/index.html` và `/vite.config.ts` trước đây còn tham chiếu `fonts.googleapis.com` / `fonts.gstatic.com`. Đã gỡ bỏ hoàn toàn khỏi HTML, CSS và Workbox.
  - Đã thêm thẻ `<meta http-equiv="Content-Security-Policy" ...>` chặt chẽ (`default-src 'self'`, chặn domain ngoài) trong `/index.html`.
  - Đã sửa `refreshData()` trong `/src/App.tsx` để gọi đúng `apiClient` đang hoạt động (`MockClient` hoặc `HttpClient`) thay vì cố định `mockClientSingleton`.

---

## 3. Kiểm tra Cấu trúc Thư mục Bàn giao (`Hồ sơ 01 · Mục 11`)

| Thư mục / Tệp yêu cầu | Thực tế tại repo | Tình trạng |
|---|---|---|
| `/design` | `README.md`, `tokens.json`, `design-system-spec.md`, `screens-spec.json`, `exports/` (40 SVG) | Có đủ bản xuất vector & token; **chờ nhập lên Figma Cloud** |
| `/ui-shell` & `/src` | `/ui-shell/README.md`, `/ui-shell/api-client-config.json`, toàn bộ mã React/TS tại `/src` | **Đạt** |
| `/fixtures` | `mock-data.json`, `feature-status.json`, `export_feature_status.py`, `endpoints/` (19 tệp JSON) | **Đạt** (`is_mock: true`, `+07:00`) |
| `/docs` | `DES_HANDOVER.md`, `traceability-matrix.md`, `microcopy-vi.md`, `audio-spec.md`, `component-behaviors.md`, `accessibility-wcag.md`, `usability-report-DES10.md`, `QA_AUDIT_REPORT.md` | **Đạt** (trung thực `DES-10` chưa đo thực địa) |
| `/tests` & `CHANGELOG.md` | `/tests/verify-handover.test.ts` + `/CHANGELOG.md` (`ui-v1.0.2`) | **Đạt** |

---

## 4. Kết quả Chạy Kiểm thử & Đóng gói Thực tế

Các kiểm tra được xác nhận bằng lệnh chạy trực tiếp trong repo:
1. `npm test` (`tsx --test tests/verify-handover.test.ts`): **5/5 đạt** (`182/182` registry & `feature-status.json`, 19 tệp endpoint fixture, luồng `MockClient` F1–F8, render SSR đủ 37 màn hình `ScreenRouter` × 10 trạng thái `DES-05`, 0 từ cấm, kiểm tra đủ 40 SVG trong `/design/exports/` và Zero-CDN + CSP).
2. `npm run lint` (`tsc --noEmit`): Đạt, không lỗi TypeScript.
3. `npm run build` (`vite build`): Đạt — `dist/assets/*.js` gzip `198.59 kB` + `dist/assets/*.css` gzip `8.87 kB` = **207.46 kB gzipped** (đạt giới hạn `< 300 KB` theo Hồ sơ 01 mục 7); sinh thành công `dist/sw.js` + `manifest.webmanifest`.
