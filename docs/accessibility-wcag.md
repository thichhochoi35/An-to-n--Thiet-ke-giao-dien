# Lưu ý Truy cập WCAG 2.1 AA (DES-03 & DES-09)

- **Tương phản màu:** Mọi chữ thường đạt tỷ lệ `≥ 4.5:1`, văn bản lớn và biểu tượng tương tác đạt `≥ 3:1` trên cả chế độ Sáng và Tối.
- **Không phụ thuộc màu sắc:** Cảnh báo Mức 1–4 luôn đi kèm Biểu tượng (`ShieldAlert`, `AlertTriangle`, `AlertCircle`, `Info`) + Nhãn chữ (`Mức 1..4`) + Âm báo riêng.
- **Kích thước vùng chạm:** Nút hành động chính đạt `min-h-[44px]`; nút tiếp nhận khẩn cấp đạt `min-h-[56px]`.
- **Điều chỉnh cỡ chữ:** Hỗ trợ 3 nấc `--ui-scale` (`0.9375`, `1`, `1.125`) qua thanh công cụ, đồng thời tuân thủ `@media (prefers-reduced-motion: reduce)`.
- **Trạng thái vô hiệu hóa:** Các chức năng `DEVELOPING` và `LOCKED` dùng `aria-disabled="true"` (giữ khả năng đọc tiêu điểm cho trình đọc màn hình thay vì xóa khỏi DOM), kèm vùng thông báo `aria-live="polite"` và `role="alert"`.
- **Phạm vi kiểm tra:** Đã kiểm tra cấu trúc ARIA/label và tương phản thiết kế trên mã nguồn; kiểm tra bằng công cụ quét trình duyệt thực tế (`axe-core`/`Lighthouse`) sẽ chạy tiếp ở bước tích hợp trên môi trường TEST.
