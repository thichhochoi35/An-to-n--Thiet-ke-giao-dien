# /design — Hồ sơ Thiết kế Hi-Fi, Token & Bản xuất Vector (DES-02, DES-03, DES-04, DES-05, DES-06)

- **Phiên bản:** `ui-v1.0.2`
- **Ngày cập nhật:** `03/12/2026`
- **Nguồn chuẩn:** Đặc tả v3.0, Hồ sơ giao việc số 00, Hồ sơ giao việc số 01, `Registry_Chuc_nang.pdf` (182 mã).

## 1. Tình trạng bàn giao trung thực (Audit QA)
| Hạng mục | Thực tế có trong repo (`/design`) | Trạng thái với Figma Cloud (`figma.com`) |
|---|---|---|
| **DES-02 · Sơ đồ kiến trúc thông tin (R1–R7)** | `/design/exports/des-02-ia-diagram.svg` | Chưa có link Figma Cloud — SVG nhập thẳng vào Figma được |
| **DES-03 · Hệ thống thiết kế & Token** | `/design/tokens.json` + `/design/design-system-spec.md` | Chưa có link Figma Cloud — `tokens.json` tương thích plugin Figma Tokens Studio |
| **DES-04 · 37 màn hình Hi-Fi (SCR-01..37)** | `/design/exports/screens/SCR-01.svg` .. `SCR-37.svg` + `/design/screens-spec.json` + bản chạy thực trong UI Shell | **CHƯA CÓ FILE `.fig` / URL `figma.com`** trong repo (do môi trường phát triển không kết nối Figma Cloud; đã xuất đủ 37 khung SVG vector để kéo-thả vào Figma) |
| **DES-05 · Bộ 10 trạng thái** | `/design/exports/des-05-states-sheet.svg` + `Des05StateWrapper` & `ScreenBanners` trong UI Shell | Đủ 10 trạng thái trên SVG sheet & UI Shell; chờ đồng bộ vào Figma Cloud |
| **DES-06 · 8 luồng Prototype F1–F8** | `/design/exports/des-06-flows-map.svg` + Luồng tương tác thật trong tab `Luồng F1–F8` | Chạy tương tác được trong UI Shell; bản nối dây Figma Prototype chờ tạo trên `figma.com` |

> **Lưu ý kiểm thử minh bạch:** URL Figma Cloud (`https://www.figma.com/file/...`) **KHÔNG TỒN TẠI** tại thời điểm kiểm tra này và không được bịa đặt. Khi Đội Thiết kế / Chủ dự án tạo tệp trên Figma Cloud bằng cách nhập `/design/tokens.json` và 40 tệp SVG trong `/design/exports/`, hãy điền đường dẫn chính thức vào mục dưới đây.

- **Liên kết Figma Cloud:** `[CHỜ XUẤT BẢN LÊN FIGMA CLOUD — CHƯA CÓ URL]`

## 2. Cấu trúc thư mục `/design`
- `/design/tokens.json`: Toàn bộ design tokens (`alert`, `camera_state`, `zone_state`, `ai_state`, `signal_mode`, `feature_status`, `light/dark`, `spacing`, `audio`).
- `/design/design-system-spec.md`: Đặc tả chi tiết Hệ thống Thiết kế DES-03.
- `/design/screens-spec.json`: Đặc tả cấu trúc 37 màn hình (`SCR-01`..`SCR-37`), 4 thiết bị, 10 trạng thái DES-05 và 8 luồng F1–F8 khớp 182 mã chức năng.
- `/design/exports/des-02-ia-diagram.svg`: Sơ đồ kiến trúc thông tin R1–R7 (Điện thoại & Máy tính).
- `/design/exports/des-05-states-sheet.svg`: Bảng mẫu 10 trạng thái bắt buộc DES-05.
- `/design/exports/des-06-flows-map.svg`: Sơ đồ 8 luồng Prototype F1–F8.
- `/design/exports/screens/SCR-01.svg` đến `SCR-37.svg`: 37 bản xuất khung hình vector (SVG artboards) mô tả bố cục Desktop + Mobile/Phòng trực 3m, trạng thái mặc định `DEVELOPING`, nhãn `DỮ LIỆU MẪU` và mã chức năng của từng màn hình.
