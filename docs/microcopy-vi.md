# Microcopy Tiếng Việt Chuẩn (DES-09)

- **Phiên bản:** `ui-v1.0.2`
- **Nguồn:** Hồ sơ giao việc 01 (§5, §6, §9.5), Đặc tả v3.0.

## 1. Quy tắc Từ vựng Cấm & Bắt buộc
- **TUYỆT ĐỐI KHÔNG DÙNG:** `"An toàn"` (trạng thái chung), `"Bình thường"`, `"thủ phạm"`, `"nạn nhân"`.
- **NHÃN TRẠNG THÁI HỆ THỐNG BẮT BUỘC:**
  - `ONLINE` / `MONITORED` → `Đang giám sát`
  - `DEGRADED` / `PARTIAL` / `RECONNECTING` → `Giám sát suy giảm`
  - `OFFLINE` / `NOT_MONITORED` → `Mất khả năng giám sát`
  - `MAINTENANCE` → `Đang bảo trì`
  - `UNKNOWN` → `Chưa có dữ liệu` / `Chưa kết nối`
  - Khi SSE mất nhịp > 30 giây → `Không rõ (Mất kết nối thời gian thực)`

## 2. Câu Banner Bắt buộc
- **Chưa có tính năng cảnh báo LIVE (`SCR-02..05`):** `"Chức năng cảnh báo chưa hoạt động: hệ thống chưa bảo vệ khu vực này."`
- **Tín hiệu ở chế độ SHADOW:** `"Chế độ thử nghiệm: loại tín hiệu này chưa gửi cảnh báo thật."`
- **Thao tác Loại D:** `"Thao tác loại D: cần người thứ hai duyệt"`
- **Dữ liệu mẫu:** `"DỮ LIỆU MẪU"`
- **Chức năng chưa bàn giao (`DEVELOPING`):** `"Đang phát triển"` (kèm giai đoạn `GĐ0` / `MVP` / `P1`).

## 3. Ngôn ngữ Trung tính & Không Danh tính
- Khi chưa xác minh (`ALERT` / `EVENT`): Luôn dùng cụm `"Nghi ngờ..."` hoặc `"Tín hiệu cho thấy..."` lấy từ Risk Engine (`R-01`–`R-15`).
- Nhắc nhập liệu trên `SCR-04`, `SCR-08`, `SCR-09`: `"Ghi chú trung tính — tuyệt đối không ghi họ tên học sinh, lớp hay danh tính cá nhân."`
- Nhãn trạng thái rỗng/lỗi (`SCR-36`, `DES-05`): Luôn gồm 2 phần rõ ràng: **Nguyên nhân** + **Hành động tiếp theo**.
