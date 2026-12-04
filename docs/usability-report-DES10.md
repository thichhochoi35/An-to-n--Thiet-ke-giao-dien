# Kế hoạch & Quy trình Kiểm thử Khả dụng (DES-10 · Đợt D2)

- **Trạng thái thực hiện:** **CHỜ THỰC HIỆN VỚI NGƯỜI DÙNG THẬT** (Không ghi khống số liệu chưa đo).
- **Đối tượng tham gia bắt buộc (tối thiểu 5 người — Hồ sơ 01 §2 DES-10):**
  1. Bảo vệ trực 1 (`R4`) — Điện thoại 1 tay ngoài sân trường
  2. Bảo vệ trực 2 (`R4`) — Màn hình phòng trực 3m (`SCR-02`, `SCR-03`, `SCR-05`)
  3. Giáo viên trực 1 (`R4`) — Điện thoại di động
  4. Giáo viên trực 2 (`R4`) — Máy tính bảng / Điện thoại
  5. Quản lý nhà trường (`R5`) — Máy tính (duyệt loại D, xử lý báo cáo)

## Danh sách tác vụ cần đo & Tiêu chí nghiệm thu (§9.8)
| Mã tác vụ | Nội dung kiểm thử | Tiêu chí đạt bắt buộc | Kết quả hiện tại |
|---|---|---|---|
| **T1** | Nhận cảnh báo Mức 1 trên `SCR-05` & tiếp nhận 1 chạm | Thời gian tiếp nhận trung vị `≤ 5 giây` | Chờ đo thực tế |
| **T2** | Mở `SCR-04`, phát clip & xác minh `CONFIRMED` | Tối đa `≤ 3 thao tác` sau khi mở màn hình | Chờ đo thực tế (UI Shell thiết kế đúng 3 bước) |
| **T3** | Nhận ca (`SCR-06`), gửi thử Web Push (`SCR-37`), bàn giao ca (`SCR-10`) | Tỷ lệ hoàn thành chung `≥ 90%` | Chờ đo thực tế |
| **T4** | Đọc thông tin cảnh báo & camera lỗi trên màn hình phòng trực từ khoảng cách `3m` | Đọc đúng mức cảnh báo, khu vực, hành động mà không cần thao tác | Chờ kiểm chứng thực địa |
