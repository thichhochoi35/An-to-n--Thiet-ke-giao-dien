import {FeatureEntry, FeaturePhase, FeatureStatusDocument} from '../types/contract';

interface RegistrySeed {
  code: string;
  name: string;
  group: string;
  phase: FeaturePhase;
  screens: string[];
  typeD?: boolean;
}

export const REGISTRY_CATALOG: RegistrySeed[] = [
  // USER (6)
  {code: 'USER-01', name: 'Danh sách và tạo tài khoản người dùng', group: 'USER', phase: 'GĐ0', screens: ['SCR-32']},
  {code: 'USER-02', name: 'Cập nhật vai trò và trạng thái tài khoản', group: 'USER', phase: 'GĐ0', screens: ['SCR-32']},
  {code: 'USER-03', name: 'Xem ma trận phân quyền R1–R7 và hồ sơ cá nhân', group: 'USER', phase: 'GĐ0', screens: ['SCR-32']},
  {code: 'USER-04', name: 'Đăng nhập, đăng xuất và đổi mật khẩu phiên', group: 'USER', phase: 'GĐ0', screens: ['SCR-01']},
  {code: 'USER-05', name: 'Thu hồi phiên đăng nhập từ xa', group: 'USER', phase: 'GĐ0', screens: ['SCR-01']},
  {code: 'USER-06', name: 'Cảnh báo hết phiên và khóa tự động', group: 'USER', phase: 'GĐ0', screens: ['SCR-01']},

  // DASH (11)
  {code: 'DASH-01', name: 'Tổng quan trạng thái giám sát theo khu vực', group: 'DASH', phase: 'GĐ0', screens: ['SCR-02']},
  {code: 'DASH-02', name: 'Bộ đếm cảnh báo an toàn đang mở theo mức 1–4', group: 'DASH', phase: 'MVP', screens: ['SCR-02']},
  {code: 'DASH-03', name: 'Danh sách cảnh báo ưu tiên cao nhất', group: 'DASH', phase: 'MVP', screens: ['SCR-02']},
  {code: 'DASH-04', name: 'Tình trạng sức khỏe camera và hạ tầng nổi bật', group: 'DASH', phase: 'GĐ0', screens: ['SCR-02', 'SCR-28']},
  {code: 'DASH-05', name: 'Tình trạng mô hình AI và Watchdog', group: 'DASH', phase: 'GĐ0', screens: ['SCR-02', 'SCR-28']},
  {code: 'DASH-06', name: 'Thông tin ca trực hiện hành và người phụ trách', group: 'DASH', phase: 'MVP', screens: ['SCR-02']},
  {code: 'DASH-07', name: 'Tóm tắt vụ việc đang xử lý', group: 'DASH', phase: 'MVP', screens: ['SCR-02']},
  {code: 'DASH-08', name: 'Lối tắt thao tác khẩn cấp cho phòng trực', group: 'DASH', phase: 'MVP', screens: ['SCR-02']},
  {code: 'DASH-09', name: 'Chỉ báo chế độ tín hiệu (OFF/SHADOW/ALERT)', group: 'DASH', phase: 'GĐ0', screens: ['SCR-02', 'SCR-23']},
  {code: 'DASH-10', name: 'Thống kê thời gian phản hồi trung vị', group: 'DASH', phase: 'P1', screens: ['SCR-02', 'SCR-31']},
  {code: 'DASH-11', name: 'Xu hướng sự cố kỹ thuật và cảnh báo theo kỳ', group: 'DASH', phase: 'P1', screens: ['SCR-02', 'SCR-31']},

  // ALT (11)
  {code: 'ALT-01', name: 'Danh sách cảnh báo trực tiếp và lọc theo mức/trạng thái', group: 'ALT', phase: 'MVP', screens: ['SCR-03']},
  {code: 'ALT-02', name: 'Chi tiết cảnh báo và giải thích từ Risk Engine', group: 'ALT', phase: 'MVP', screens: ['SCR-04']},
  {code: 'ALT-03', name: 'Phân loại tách biệt cảnh báo an toàn và sự cố kỹ thuật', group: 'ALT', phase: 'MVP', screens: ['SCR-03']},
  {code: 'ALT-04', name: 'Tiếp nhận cảnh báo một chạm (Acknowledge)', group: 'ALT', phase: 'MVP', screens: ['SCR-04', 'SCR-05']},
  {code: 'ALT-05', name: 'Âm báo phân biệt theo 4 mức và lặp đến khi tiếp nhận', group: 'ALT', phase: 'MVP', screens: ['SCR-03', 'SCR-05']},
  {code: 'ALT-06', name: 'Màn hình báo động toàn màn hình Mức 1 / ESCALATION_EXHAUSTED', group: 'ALT', phase: 'MVP', screens: ['SCR-05']},
  {code: 'ALT-07', name: 'Đồng hồ đếm ngược hạn tiếp nhận', group: 'ALT', phase: 'MVP', screens: ['SCR-03']},
  {code: 'ALT-08', name: 'Lịch sử chuyển trạng thái và bước leo thang S0–S4', group: 'ALT', phase: 'MVP', screens: ['SCR-04']},
  {code: 'ALT-09', name: 'Tạm hoãn cảnh báo có lý do (Snooze)', group: 'ALT', phase: 'MVP', screens: ['SCR-03']},
  {code: 'ALT-10', name: 'Nhật ký gửi thông báo của từng cảnh báo', group: 'ALT', phase: 'MVP', screens: ['SCR-04']},
  {code: 'ALT-11', name: 'Chế độ hiển thị phòng trực 3 mét cho cảnh báo', group: 'ALT', phase: 'MVP', screens: ['SCR-03']},

  // VER (12)
  {code: 'VER-01', name: 'Quy trình xác minh nhanh tối đa 3 thao tác', group: 'VER', phase: 'MVP', screens: ['SCR-04']},
  {code: 'VER-02', name: 'Phát clip bằng chứng tại chỗ trong ≤3 giây', group: 'VER', phase: 'MVP', screens: ['SCR-04']},
  {code: 'VER-03', name: 'Đối chiếu góc nhìn đa camera cùng khu vực', group: 'VER', phase: 'MVP', screens: ['SCR-04']},
  {code: 'VER-04', name: 'Hiển thị ngưỡng kích hoạt và tín hiệu đóng góp', group: 'VER', phase: 'MVP', screens: ['SCR-04']},
  {code: 'VER-05', name: 'Ghi nhận kết quả CONFIRMED', group: 'VER', phase: 'MVP', screens: ['SCR-04']},
  {code: 'VER-06', name: 'Ghi nhận kết quả FALSE_POSITIVE kèm lý do', group: 'VER', phase: 'MVP', screens: ['SCR-04']},
  {code: 'VER-07', name: 'Ghi nhận kết quả INCONCLUSIVE / NEED_ONSITE_CHECK / DUPLICATE', group: 'VER', phase: 'MVP', screens: ['SCR-04']},
  {code: 'VER-08', name: 'Ghi hành động xử lý tại hiện trường', group: 'VER', phase: 'MVP', screens: ['SCR-04']},
  {code: 'VER-09', name: 'Liên kết cảnh báo vào vụ việc mới hoặc hiện có', group: 'VER', phase: 'MVP', screens: ['SCR-04']},
  {code: 'VER-10', name: 'Đính kèm ghi chú trung tính không gán danh tính', group: 'VER', phase: 'MVP', screens: ['SCR-04']},
  {code: 'VER-11', name: 'Yêu cầu kiểm tra thực địa cho tổ bảo vệ', group: 'VER', phase: 'MVP', screens: ['SCR-04']},
  {code: 'VER-12', name: 'Đóng cảnh báo sau xác minh và lưu vết', group: 'VER', phase: 'MVP', screens: ['SCR-04']},

  // EVD (5)
  {code: 'EVD-01', name: 'Phát luồng bằng chứng lưu trữ an toàn', group: 'EVD', phase: 'GĐ0', screens: ['SCR-04', 'SCR-18']},
  {code: 'EVD-02', name: 'Kiểm tra mã băm toàn vẹn bằng chứng', group: 'EVD', phase: 'GĐ0', screens: ['SCR-18']},
  {code: 'EVD-03', name: 'Nhật ký truy cập và xem bằng chứng', group: 'EVD', phase: 'GĐ0', screens: ['SCR-33']},
  {code: 'EVD-04', name: 'Lớp hình mờ động (tên người xem + thời gian)', group: 'EVD', phase: 'GĐ0', screens: ['SCR-04', 'SCR-14']},
  {code: 'EVD-05', name: 'Yêu cầu tải bằng chứng và duyệt hai người (Loại D)', group: 'EVD', phase: 'MVP', screens: ['SCR-34', 'SCR-26'], typeD: true},

  // DUTY (6)
  {code: 'DUTY-01', name: 'Lập và xem lịch trực theo ca', group: 'DUTY', phase: 'MVP', screens: ['SCR-11']},
  {code: 'DUTY-02', name: 'Cấu hình chuỗi leo thang S0–S4 theo ca', group: 'DUTY', phase: 'MVP', screens: ['SCR-11']},
  {code: 'DUTY-03', name: 'Bàn giao ca trực và ghi chú tồn đọng', group: 'DUTY', phase: 'MVP', screens: ['SCR-10']},
  {code: 'DUTY-04', name: 'Phân công khu vực phụ trách theo người trực', group: 'DUTY', phase: 'MVP', screens: ['SCR-11']},
  {code: 'DUTY-05', name: 'Theo dõi trạng thái điểm danh nhận ca', group: 'DUTY', phase: 'MVP', screens: ['SCR-11']},
  {code: 'DUTY-06', name: 'Nhận ca và kiểm tra sẵn sàng thiết bị trực', group: 'DUTY', phase: 'MVP', screens: ['SCR-06']},

  // NOT (8)
  {code: 'NOT-01', name: 'Đăng ký Web Push VAPID trên trình duyệt/PWA', group: 'NOT', phase: 'MVP', screens: ['SCR-37']},
  {code: 'NOT-02', name: 'Cấu hình quy tắc gửi thông báo theo mức cảnh báo', group: 'NOT', phase: 'MVP', screens: ['SCR-11']},
  {code: 'NOT-03', name: 'Hướng dẫn cài đặt PWA iOS 16.4+ và xử lý từ chối quyền', group: 'NOT', phase: 'MVP', screens: ['SCR-37']},
  {code: 'NOT-04', name: 'Cảnh báo lỗi kênh thông báo trên Watchdog', group: 'NOT', phase: 'GĐ0', screens: ['SCR-28']},
  {code: 'NOT-05', name: 'Xin quyền âm thanh và kiểm tra chuông khi nhận ca', group: 'NOT', phase: 'MVP', screens: ['SCR-06']},
  {code: 'NOT-06', name: 'Chính sách thời gian chờ leo thang giữa các cấp', group: 'NOT', phase: 'MVP', screens: ['SCR-11']},
  {code: 'NOT-07', name: 'Thông báo kênh diễn tập tách biệt cảnh báo thật', group: 'NOT', phase: 'GĐ0', screens: ['SCR-30']},
  {code: 'NOT-08', name: 'Gửi thử thông báo Web Push và kiểm tra độ trễ', group: 'NOT', phase: 'MVP', screens: ['SCR-37']},

  // CASE (12)
  {code: 'CASE-01', name: 'Tạo và xem hồ sơ chi tiết vụ việc', group: 'CASE', phase: 'MVP', screens: ['SCR-08']},
  {code: 'CASE-02', name: 'Danh sách vụ việc kèm bộ lọc trạng thái và mức độ', group: 'CASE', phase: 'MVP', screens: ['SCR-07']},
  {code: 'CASE-03', name: 'Cập nhật thông tin và phân công xử lý vụ việc', group: 'CASE', phase: 'MVP', screens: ['SCR-08']},
  {code: 'CASE-04', name: 'Ghi nhật ký diễn biến xử lý vụ việc', group: 'CASE', phase: 'MVP', screens: ['SCR-08']},
  {code: 'CASE-05', name: 'Chuyển trạng thái vụ việc OPEN/IN_PROGRESS/WAITING/CLOSED', group: 'CASE', phase: 'MVP', screens: ['SCR-08']},
  {code: 'CASE-06', name: 'Gắn kết nhiều cảnh báo vào cùng vụ việc', group: 'CASE', phase: 'MVP', screens: ['SCR-08']},
  {code: 'CASE-07', name: 'Mở lại vụ việc đã đóng (REOPENED)', group: 'CASE', phase: 'MVP', screens: ['SCR-08']},
  {code: 'CASE-08', name: 'Hủy vụ việc ghi nhận nhầm (CANCELLED)', group: 'CASE', phase: 'MVP', screens: ['SCR-08']},
  {code: 'CASE-09', name: 'Đính kèm tham chiếu bằng chứng vào vụ việc', group: 'CASE', phase: 'MVP', screens: ['SCR-08']},
  {code: 'CASE-10', name: 'Tìm kiếm vụ việc theo thời gian và khu vực', group: 'CASE', phase: 'MVP', screens: ['SCR-08']},
  {code: 'CASE-11', name: 'Tổng hợp kết luận xử lý không nêu danh tính', group: 'CASE', phase: 'MVP', screens: ['SCR-08']},
  {code: 'CASE-12', name: 'Báo sự việc thủ công từ điện thoại hiện trường', group: 'CASE', phase: 'MVP', screens: ['SCR-09']},

  // CAM (10)
  {code: 'CAM-01', name: 'Danh sách camera và trạng thái kết nối nổi bật lỗi', group: 'CAM', phase: 'GĐ0', screens: ['SCR-12']},
  {code: 'CAM-02', name: 'Chi tiết thông số camera (không lộ mật khẩu)', group: 'CAM', phase: 'GĐ0', screens: ['SCR-13']},
  {code: 'CAM-03', name: 'Thêm mới camera với tham chiếu bảo mật', group: 'CAM', phase: 'GĐ0', screens: ['SCR-13']},
  {code: 'CAM-04', name: 'Cập nhật cấu hình camera và gán khu vực', group: 'CAM', phase: 'GĐ0', screens: ['SCR-13']},
  {code: 'CAM-05', name: 'Kiểm tra kết nối luồng camera (Test stream)', group: 'CAM', phase: 'GĐ0', screens: ['SCR-13']},
  {code: 'CAM-06', name: 'Xem luồng trực tiếp có hình mờ động', group: 'CAM', phase: 'GĐ0', screens: ['SCR-14']},
  {code: 'CAM-07', name: 'Theo dõi camera mất kết nối và tự động nối lại', group: 'CAM', phase: 'GĐ0', screens: ['SCR-12']},
  {code: 'CAM-08', name: 'Thống kê nhanh tỷ lệ camera hoạt động/suy giảm', group: 'CAM', phase: 'GĐ0', screens: ['SCR-12']},
  {code: 'CAM-09', name: 'Kiểm định góc nhìn và độ phủ camera (Qualification)', group: 'CAM', phase: 'GĐ0', screens: ['SCR-13']},
  {code: 'CAM-10', name: 'Bật/tắt chế độ bảo trì và lịch sử trạng thái camera', group: 'CAM', phase: 'GĐ0', screens: ['SCR-13']},

  // ZONE (7)
  {code: 'ZONE-01', name: 'Danh sách khu vực giám sát và trạng thái phủ', group: 'ZONE', phase: 'GĐ0', screens: ['SCR-15']},
  {code: 'ZONE-02', name: 'Tạo mới khu vực trường học', group: 'ZONE', phase: 'GĐ0', screens: ['SCR-15']},
  {code: 'ZONE-03', name: 'Cập nhật khu vực và trạng thái DEGRADED/PARTIAL', group: 'ZONE', phase: 'GĐ0', screens: ['SCR-15']},
  {code: 'ZONE-04', name: 'Vẽ và chỉnh sửa vùng quan sát (ROI)', group: 'ZONE', phase: 'GĐ0', screens: ['SCR-15']},
  {code: 'ZONE-05', name: 'Thiết lập vùng che riêng tư (Loại D)', group: 'ZONE', phase: 'GĐ0', screens: ['SCR-15', 'SCR-26'], typeD: true},
  {code: 'ZONE-06', name: 'Liên kết camera vào từng khu vực', group: 'ZONE', phase: 'GĐ0', screens: ['SCR-15']},
  {code: 'ZONE-07', name: 'Hiển thị bản đồ trạng thái phủ khu vực', group: 'ZONE', phase: 'GĐ0', screens: ['SCR-15']},

  // QLT (7)
  {code: 'QLT-01', name: 'Theo dõi độ sáng và độ tương phản khung hình', group: 'QLT', phase: 'GĐ0', screens: ['SCR-16']},
  {code: 'QLT-02', name: 'Phát hiện mờ nhòe hoặc che khuất ống kính', group: 'QLT', phase: 'GĐ0', screens: ['SCR-16']},
  {code: 'QLT-03', name: 'Giám sát tốc độ khung hình (FPS) và mất gói', group: 'QLT', phase: 'GĐ0', screens: ['SCR-16']},
  {code: 'QLT-04', name: 'Kiểm tra sai lệch đồng bộ giờ NTP (+07:00)', group: 'QLT', phase: 'GĐ0', screens: ['SCR-16']},
  {code: 'QLT-05', name: 'Cảnh báo suy giảm chất lượng đầu vào cho AI', group: 'QLT', phase: 'GĐ0', screens: ['SCR-16']},
  {code: 'QLT-06', name: 'Biểu đồ chất lượng hình ảnh theo thời gian', group: 'QLT', phase: 'GĐ0', screens: ['SCR-16']},
  {code: 'QLT-07', name: 'Chẩn đoán và khuyến nghị hiệu chỉnh camera', group: 'QLT', phase: 'GĐ0', screens: ['SCR-16']},

  // EVT (2)
  {code: 'EVT-01', name: 'Danh sách sự kiện phát hiện theo trạng thái và chế độ', group: 'EVT', phase: 'GĐ0', screens: ['SCR-17']},
  {code: 'EVT-02', name: 'Chi tiết sự kiện và dòng thời gian leo thang', group: 'EVT', phase: 'GĐ0', screens: ['SCR-18']},

  // LBL (9)
  {code: 'LBL-01', name: 'Hàng đợi sự kiện chờ gán nhãn độc lập', group: 'LBL', phase: 'GĐ0', screens: ['SCR-19']},
  {code: 'LBL-02', name: 'Giao diện xem clip SHADOW và gán nhãn chuẩn', group: 'LBL', phase: 'GĐ0', screens: ['SCR-19']},
  {code: 'LBL-03', name: 'Đánh dấu nhiễu hoặc ngoại lệ môi trường', group: 'LBL', phase: 'GĐ0', screens: ['SCR-19']},
  {code: 'LBL-04', name: 'Kiểm tra chéo độ đồng thuận giữa người gán nhãn', group: 'LBL', phase: 'GĐ0', screens: ['SCR-19']},
  {code: 'LBL-05', name: 'Quản lý tập dữ liệu đánh giá (tập giữ kín)', group: 'LBL', phase: 'GĐ0', screens: ['SCR-21']},
  {code: 'LBL-06', name: 'Báo sự việc AI bỏ sót để bổ sung mẫu', group: 'LBL', phase: 'GĐ0', screens: ['SCR-20']},
  {code: 'LBL-07', name: 'Chỉ số chất lượng AI (Precision/Recall/F1)', group: 'LBL', phase: 'GĐ0', screens: ['SCR-21']},
  {code: 'LBL-08', name: 'Chạy phát lại (Replay) mô hình trên tập giữ kín', group: 'LBL', phase: 'GĐ0', screens: ['SCR-22']},
  {code: 'LBL-09', name: 'So sánh kết quả Replay giữa các phiên bản mô hình', group: 'LBL', phase: 'GĐ0', screens: ['SCR-22']},

  // REP (11)
  {code: 'REP-01', name: 'Báo cáo tổng hợp tình hình an toàn theo tuần/tháng', group: 'REP', phase: 'P1', screens: ['SCR-31']},
  {code: 'REP-02', name: 'Báo cáo SLA tiếp nhận và xác minh cảnh báo', group: 'REP', phase: 'P1', screens: ['SCR-31']},
  {code: 'REP-03', name: 'Báo cáo tỷ lệ xác minh CONFIRMED vs FALSE_POSITIVE', group: 'REP', phase: 'P1', screens: ['SCR-31']},
  {code: 'REP-04', name: 'Báo cáo tổng hợp vụ việc theo khu vực (không xếp hạng cá nhân)', group: 'REP', phase: 'P1', screens: ['SCR-31']},
  {code: 'REP-05', name: 'Báo cáo độ sẵn sàng và thời gian uptime camera', group: 'REP', phase: 'P1', screens: ['SCR-31']},
  {code: 'REP-06', name: 'Báo cáo chất lượng hình ảnh và suy giảm khu vực', group: 'REP', phase: 'P1', screens: ['SCR-31']},
  {code: 'REP-07', name: 'Báo cáo hiệu quả ca trực và bàn giao', group: 'REP', phase: 'P1', screens: ['SCR-31']},
  {code: 'REP-08', name: 'Báo cáo chất lượng mô hình AI Go/No-Go', group: 'REP', phase: 'GĐ0', screens: ['SCR-21', 'SCR-31']},
  {code: 'REP-09', name: 'Báo cáo diễn tập ứng phó khẩn cấp', group: 'REP', phase: 'P1', screens: ['SCR-31']},
  {code: 'REP-10', name: 'Báo cáo sử dụng dung lượng lưu trữ bằng chứng', group: 'REP', phase: 'P1', screens: ['SCR-31']},
  {code: 'REP-11', name: 'Xuất báo cáo có hiển thị khoảng thời gian và phạm vi dữ liệu', group: 'REP', phase: 'P1', screens: ['SCR-31']},

  // AI (9)
  {code: 'AI-01', name: 'Danh sách mô hình AI và trạng thái chạy', group: 'AI', phase: 'GĐ0', screens: ['SCR-23']},
  {code: 'AI-02', name: 'Quản lý phiên bản mô hình đang triển khai', group: 'AI', phase: 'GĐ0', screens: ['SCR-23']},
  {code: 'AI-03', name: 'Theo dõi tải CPU/GPU và hàng đợi suy luận AI', group: 'AI', phase: 'GĐ0', screens: ['SCR-23']},
  {code: 'AI-04', name: 'Hiển thị danh mục 16 loại tín hiệu VID-01..09, AUD-01..07', group: 'AI', phase: 'GĐ0', screens: ['SCR-23']},
  {code: 'AI-05', name: 'Trạng thái chế độ từng loại tín hiệu (OFF/SHADOW/ALERT)', group: 'AI', phase: 'GĐ0', screens: ['SCR-23']},
  {code: 'AI-06', name: 'Cảnh báo quá tải mô hình AI và suy giảm suy luận', group: 'AI', phase: 'GĐ0', screens: ['SCR-23']},
  {code: 'AI-07', name: 'Chuyển chế độ tín hiệu xác nhận 2 bước + Duyệt 2 người (Loại D)', group: 'AI', phase: 'GĐ0', screens: ['SCR-23', 'SCR-26'], typeD: true},
  {code: 'AI-08', name: 'Lịch sử thay đổi phiên bản và chế độ tín hiệu', group: 'AI', phase: 'GĐ0', screens: ['SCR-23']},
  {code: 'AI-09', name: 'Quản lý danh mục từ khóa âm thanh (Loại D)', group: 'AI', phase: 'P2', screens: ['SCR-25', 'SCR-26'], typeD: true},

  // RULE (7)
  {code: 'RULE-01', name: 'Danh sách quy tắc Risk Engine và mức khởi điểm KĐ', group: 'RULE', phase: 'GĐ0', screens: ['SCR-24']},
  {code: 'RULE-02', name: 'Cấu hình ngưỡng độ tin cậy theo loại tín hiệu', group: 'RULE', phase: 'GĐ0', screens: ['SCR-24']},
  {code: 'RULE-03', name: 'Quy tắc kết hợp đa tín hiệu thành cảnh báo', group: 'RULE', phase: 'GĐ0', screens: ['SCR-24']},
  {code: 'RULE-04', name: 'Đề xuất điều chỉnh ngưỡng hoặc mức cảnh báo (Loại D)', group: 'RULE', phase: 'GĐ0', screens: ['SCR-24', 'SCR-26'], typeD: true},
  {code: 'RULE-05', name: 'Thiết lập khung giờ áp dụng quy tắc (trong/ngoài giờ học)', group: 'RULE', phase: 'GĐ0', screens: ['SCR-24']},
  {code: 'RULE-06', name: 'Kiểm thử giả lập quy tắc trên sự kiện mẫu', group: 'RULE', phase: 'GĐ0', screens: ['SCR-24']},
  {code: 'RULE-07', name: 'Truy vết Sổ thay đổi (CR) cho ngưỡng KĐ', group: 'RULE', phase: 'GĐ0', screens: ['SCR-24']},

  // STORE (4)
  {code: 'STORE-01', name: 'Chính sách thời gian lưu giữ clip sự kiện và SHADOW', group: 'STORE', phase: 'GĐ0', screens: ['SCR-27']},
  {code: 'STORE-02', name: 'Theo dõi dung lượng ổ đĩa và cảnh báo đầy kho', group: 'STORE', phase: 'GĐ0', screens: ['SCR-27']},
  {code: 'STORE-03', name: 'Khóa giữ bằng chứng vụ việc không bị xóa tự động', group: 'STORE', phase: 'GĐ0', screens: ['SCR-27']},
  {code: 'STORE-04', name: 'Lịch sử dọn dẹp dữ liệu hết hạn theo quy định', group: 'STORE', phase: 'GĐ0', screens: ['SCR-27']},

  // SYS (9)
  {code: 'SYS-01', name: 'Giám sát sức khỏe dịch vụ Edge, AI, Risk Engine, Backend', group: 'SYS', phase: 'GĐ0', screens: ['SCR-28']},
  {code: 'SYS-02', name: 'Watchdog tự động phát hiện treo dịch vụ', group: 'SYS', phase: 'GĐ0', screens: ['SCR-28']},
  {code: 'SYS-03', name: 'Quản lý sự cố kỹ thuật tách biệt cảnh báo an toàn', group: 'SYS', phase: 'GĐ0', screens: ['SCR-29']},
  {code: 'SYS-04', name: 'Theo dõi kết nối luồng SSE và nhịp heartbeat 15s', group: 'SYS', phase: 'GĐ0', screens: ['SCR-28']},
  {code: 'SYS-05', name: 'Nhật ký kiểm toán toàn hệ thống bất biến', group: 'SYS', phase: 'GĐ0', screens: ['SCR-33']},
  {code: 'SYS-06', name: 'Giám sát hàng đợi thông báo và tỷ lệ chuyển phát', group: 'SYS', phase: 'GĐ0', screens: ['SCR-28']},
  {code: 'SYS-07', name: 'Theo dõi độ trễ xử lý từ Edge đến giao diện', group: 'SYS', phase: 'GĐ0', screens: ['SCR-28']},
  {code: 'SYS-08', name: 'Kiểm tra đồng bộ thời gian máy chủ (+07:00)', group: 'SYS', phase: 'GĐ0', screens: ['SCR-28']},
  {code: 'SYS-09', name: 'Chế độ bảo trì có kiểm soát và nhật ký khôi phục', group: 'SYS', phase: 'GĐ0', screens: ['SCR-28']},

  // DRL (5)
  {code: 'DRL-01', name: 'Tạo kịch bản diễn tập ứng phó', group: 'DRL', phase: 'GĐ0', screens: ['SCR-30']},
  {code: 'DRL-02', name: 'Khởi chạy phiên diễn tập có nhãn tách biệt', group: 'DRL', phase: 'GĐ0', screens: ['SCR-30']},
  {code: 'DRL-03', name: 'Ghi nhận thời gian phản hồi từng bước diễn tập', group: 'DRL', phase: 'GĐ0', screens: ['SCR-30']},
  {code: 'DRL-04', name: 'Báo cáo tổng kết diễn tập và điểm nghẽn', group: 'DRL', phase: 'GĐ0', screens: ['SCR-30']},
  {code: 'DRL-05', name: 'Lịch sử các đợt diễn tập đã thực hiện', group: 'DRL', phase: 'GĐ0', screens: ['SCR-30']},
];

export const DEFAULT_FEATURE_STATUS_DOC: FeatureStatusDocument = {
  version: '1.0',
  generated_at: '2026-12-02T09:00:00+07:00',
  build: 'ui-v1.0.0-shell',
  features: REGISTRY_CATALOG.map(
    (item): FeatureEntry => ({
      code: item.code,
      name: item.name,
      group: item.group,
      phase: item.phase,
      status: 'DEVELOPING',
      since: '2026-12-02',
      note: 'Mặc định theo Hồ sơ 00 & 01 — chờ Đội Lập trình bàn giao',
    })
  ),
};
