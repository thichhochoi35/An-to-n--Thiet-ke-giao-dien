# Đặc tả Hành vi Thành phần & Trạng thái (DES-05 & DES-09)

## 1. Ma trận 5 Trạng thái `feature-status.json`
| Trạng thái | Nhãn hiển thị | Hành vi thao tác | Dữ liệu hiển thị |
|---|---|---|---|
| `DEVELOPING` (Mặc định) | `Đang phát triển · <Giai đoạn>` | `aria-disabled="true"`, chặn mọi gửi lệnh | Chỉ `DỮ LIỆU MẪU` (`MockClient`); trạng thái hệ thống hiển thị `Chưa kết nối` |
| `READY_FOR_TEST` | `Thử nghiệm` | Kích hoạt tương tác ở môi trường thử/staging | Dữ liệu môi trường thử khi QLDA bật `HttpClient` |
| `ACCEPTED` | Không nhãn (chỉ xem ở `SCR-35`) | Cho phép chạy trên môi trường staging | Dữ liệu hợp đồng |
| `LIVE` | Không nhãn | Hoạt động đầy đủ theo vai trò | Dữ liệu vận hành |
| `LOCKED` | `Tạm khóa` kèm lý do | `aria-disabled="true"` | Chỉ đọc nếu phù hợp, không cho sửa |

## 2. Bộ 10 Trạng thái `DES-05`
1. **Đang tải (`LOADING`):** Skeleton giữ khung, `aria-busy="true"`.
2. **Rỗng (`EMPTY`):** Thông báo nguyên nhân + nút khôi phục lọc.
3. **Lỗi (`ERROR`):** Nêu HTTP status, `trace_id`, nút tải lại / mở `SCR-28`.
4. **Mất kết nối thời gian thực (>30s):** Banner cam cố định + ép trạng thái trực tiếp về `UNKNOWN`.
5. **Giám sát suy giảm (`DEGRADED`):** Banner cảnh báo suy giảm + camera lỗi xếp nổi bật lên đầu.
6. **Chế độ SHADOW (`SHADOW_MODE`):** Banner tím cố định `"Chế độ thử nghiệm: loại tín hiệu này chưa gửi cảnh báo thật."`
7. **Đang phát triển (`DEVELOPING`):** Banner 2 cấp (đầu màn hình + từng nút hành động).
8. **Không đủ quyền (`FORBIDDEN` / HTTP 403):** Nêu rõ ma trận quyền 9.2 + gợi ý chuyển vai trò.
9. **Quá hạn (`OVERDUE`):** Hiển thị `ESCALATION_EXHAUSTED` + đồng hồ quá hạn đỏ.
10. **Đang bảo trì (`MAINTENANCE`):** Banner bảo trì + khóa thay đổi cấu hình.

## 3. Hành vi Bảo mật & Ngoại tuyến
- **Mất mạng (Offline):** `OfflineBlockingOverlay` chặn toàn màn hình, không hiển thị dữ liệu cũ như trực tiếp.
- **Hình mờ động (`SyntheticVideoCanvas`):** Luôn hiển thị `Họ tên (Vai trò) · dd/MM/yyyy HH:mm:ss +07:00 · DỮ LIỆU MẪU` di chuyển trên khung hình.
- **Không lộ mật khẩu camera:** Chỉ hiển thị `credential_ref` và `rtsp_ref`.
- **Thao tác loại D (`ZONE-05, EVD-05, AI-06, AI-07, AI-09, RULE-03, RULE-04`):** Luôn hiển thị `"Thao tác loại D: cần người thứ hai duyệt"` và điều hướng về `SCR-26`.
