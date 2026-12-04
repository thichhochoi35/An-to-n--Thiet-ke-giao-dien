import {FeatureEntry, FeaturePhase, FeatureStatusDocument} from '../types/contract';

export type FeatureMilestone = 'M1 (tuần 8)' | 'M2 (tuần 9–22)' | 'M4 (P1)';

export interface RegistrySeed {
  code: string;
  name: string;
  group: string;
  phase: FeaturePhase;
  milestone: FeatureMilestone;
  screens: string[];
  wp_dev: string;
  test_group: string;
  ops_group: string;
  typeD?: boolean;
}

export const GROUP_SUMMARY_ORDER: Array<{group: string; expectedCount: number}> = [
  {group: '1. Tổng quan', expectedCount: 11},
  {group: '2. Giám sát', expectedCount: 24},
  {group: '3. Sự kiện, cảnh báo, thông báo', expectedCount: 21},
  {group: '4. Xác minh và bằng chứng', expectedCount: 17},
  {group: '5. Vụ việc', expectedCount: 12},
  {group: '6. Gán nhãn và đánh giá AI', expectedCount: 9},
  {group: '7. Thống kê và báo cáo', expectedCount: 11},
  {group: '8. Người dùng và lịch trực', expectedCount: 12},
  {group: '9. Cấu hình và hệ thống', expectedCount: 29},
  {group: '10. Diễn tập', expectedCount: 5},
  {group: '11. Tín hiệu AI', expectedCount: 16},
  {group: '12. Quy tắc Risk Engine', expectedCount: 15},
];

export interface GateReadinessRow {
  gate: string;
  milestone: string;
  criteria: string;
  evidence: string;
  approver: string;
}

export const GATES_TABLE: GateReadinessRow[] = [
  {
    gate: 'G-1',
    milestone: 'M0 (tuần 2)',
    criteria: 'Hợp đồng OpenAPI v1.0 chốt; quyết định công nghệ duyệt; môi trường dựng xong; Sổ đăng ký phát hành; điều kiện tiên quyết đã khởi động',
    evidence: 'OpenAPI v1.0, ADR, biên bản',
    approver: 'QLDA, nhà trường',
  },
  {
    gate: 'G0',
    milestone: 'M1 (tuần 8)',
    criteria: 'Đạt ngưỡng Go/No-Go ở Đặc tả 2.6 (Go, Go có điều kiện hoặc No-Go); WP-DEV-01 đến 15 bàn giao; D1 và D2 của Thiết kế xong',
    evidence: 'Báo cáo Go/No-Go (TST-06), Gói bàn giao v0.4',
    approver: 'Nhà trường quyết định; QLDA tổng hợp',
  },
  {
    gate: 'G1',
    milestone: 'M2 (tuần 9–22)',
    criteria: 'Nghiệm thu từng nhóm mục 7 và chỉ tiêu mục 10 đạt; chaos, bảo mật, riêng tư, tải đạt; không còn S1, không còn S2 mở; WP-DEV-16 đến 24 bàn giao; D3 xong',
    evidence: 'Báo cáo cổng G1, Gói bàn giao v1.0-rc',
    approver: 'QLDA, nhà trường',
  },
  {
    gate: 'G2',
    milestone: 'M3',
    criteria: 'Điều kiện chuyển chế độ Đặc tả 5.5 cho từng loại tín hiệu; Drill ít nhất 3 lần liên tiếp đạt; tập huấn đủ; văn bản phạm vi cam kết đã ký',
    evidence: 'Biên bản Drill, biên bản tập huấn, biên bản hai người duyệt',
    approver: 'Hai người duyệt (quản trị dữ liệu và người quản lý)',
  },
  {
    gate: 'G3',
    milestone: 'M4',
    criteria: 'P1 bàn giao và nghiệm thu',
    evidence: 'Báo cáo cổng G3',
    approver: 'QLDA, nhà trường',
  },
];

export const REGISTRY_CATALOG: RegistrySeed[] = [
  // 1. Tổng quan (11)
  {code: 'DASH-01', name: 'Trạng thái giám sát', group: '1. Tổng quan', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-02'], wp_dev: 'WP-DEV-12', test_group: 'TST-03, 12, 15', ops_group: 'OPS-05'},
  {code: 'DASH-02', name: 'Cảnh báo cần xử lý', group: '1. Tổng quan', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-02'], wp_dev: 'WP-DEV-16', test_group: 'TST-03, 12, 15', ops_group: 'OPS-05'},
  {code: 'DASH-03', name: 'Vụ việc đang xử lý', group: '1. Tổng quan', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-02'], wp_dev: 'WP-DEV-19', test_group: 'TST-03, 12, 15', ops_group: 'OPS-05'},
  {code: 'DASH-04', name: 'Trạng thái AI', group: '1. Tổng quan', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-02', 'SCR-28'], wp_dev: 'WP-DEV-13', test_group: 'TST-03, 12, 15', ops_group: 'OPS-05'},
  {code: 'DASH-05', name: 'Trạng thái hệ thống', group: '1. Tổng quan', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-02', 'SCR-28'], wp_dev: 'WP-DEV-13', test_group: 'TST-03, 12, 15', ops_group: 'OPS-05'},
  {code: 'DASH-06', name: 'Hoạt động gần đây', group: '1. Tổng quan', phase: 'MVP', milestone: 'M1 (tuần 8)', screens: ['SCR-02'], wp_dev: 'WP-DEV-12', test_group: 'TST-03, 12, 15', ops_group: 'OPS-05'},
  {code: 'DASH-07', name: 'Tình trạng khu vực', group: '1. Tổng quan', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-02'], wp_dev: 'WP-DEV-12', test_group: 'TST-03, 12, 15', ops_group: 'OPS-05'},
  {code: 'DASH-08', name: 'Người trực hiện tại', group: '1. Tổng quan', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-02'], wp_dev: 'WP-DEV-20', test_group: 'TST-03, 12, 15', ops_group: 'OPS-05'},
  {code: 'DASH-09', name: 'Chế độ tín hiệu hiện hành', group: '1. Tổng quan', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-02', 'SCR-23'], wp_dev: 'WP-DEV-12', test_group: 'TST-03, 12, 15', ops_group: 'OPS-05'},
  {code: 'DASH-10', name: 'Thống kê cảnh báo', group: '1. Tổng quan', phase: 'P1', milestone: 'M4 (P1)', screens: ['SCR-31'], wp_dev: 'WP-DEV-25', test_group: 'TST-03, 12, 15', ops_group: 'OPS-05'},
  {code: 'DASH-11', name: 'Điểm nóng', group: '1. Tổng quan', phase: 'P1', milestone: 'M4 (P1)', screens: ['SCR-31'], wp_dev: 'WP-DEV-25', test_group: 'TST-03, 12, 15', ops_group: 'OPS-05'},

  // 2. Giám sát (24): CAM (10), ZONE (7), QLT (7)
  {code: 'CAM-01', name: 'Danh sách camera', group: '2. Giám sát', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-12'], wp_dev: 'WP-DEV-02', test_group: 'TST-03, 10', ops_group: 'OPS-01, 04'},
  {code: 'CAM-02', name: 'Thêm camera', group: '2. Giám sát', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-13'], wp_dev: 'WP-DEV-02', test_group: 'TST-03, 10', ops_group: 'OPS-01, 04'},
  {code: 'CAM-03', name: 'Sửa camera', group: '2. Giám sát', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-13'], wp_dev: 'WP-DEV-02', test_group: 'TST-03, 10', ops_group: 'OPS-01, 04'},
  {code: 'CAM-04', name: 'Kích hoạt hoặc vô hiệu hóa camera', group: '2. Giám sát', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-13'], wp_dev: 'WP-DEV-02', test_group: 'TST-03, 10', ops_group: 'OPS-01, 04'},
  {code: 'CAM-05', name: 'Kiểm tra kết nối', group: '2. Giám sát', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-13'], wp_dev: 'WP-DEV-02', test_group: 'TST-03, 10', ops_group: 'OPS-01, 04'},
  {code: 'CAM-06', name: 'Xem trực tiếp', group: '2. Giám sát', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-14'], wp_dev: 'WP-DEV-03', test_group: 'TST-03, 10', ops_group: 'OPS-01, 04'},
  {code: 'CAM-07', name: 'Lịch sử trạng thái camera', group: '2. Giám sát', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-12'], wp_dev: 'WP-DEV-02', test_group: 'TST-03, 10', ops_group: 'OPS-01, 04'},
  {code: 'CAM-08', name: 'Giới hạn kết nối', group: '2. Giám sát', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-12'], wp_dev: 'WP-DEV-02', test_group: 'TST-03, 10', ops_group: 'OPS-01, 04'},
  {code: 'CAM-09', name: 'Bảo trì có thời hạn', group: '2. Giám sát', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-13'], wp_dev: 'WP-DEV-22', test_group: 'TST-03, 10', ops_group: 'OPS-01, 04'},
  {code: 'CAM-10', name: 'Kiểm định camera', group: '2. Giám sát', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-13'], wp_dev: 'WP-DEV-02', test_group: 'TST-03, 10', ops_group: 'OPS-01, 04'},

  {code: 'ZONE-01', name: 'Danh sách khu vực', group: '2. Giám sát', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-15'], wp_dev: 'WP-DEV-12', test_group: 'TST-03, 10', ops_group: 'OPS-04'},
  {code: 'ZONE-02', name: 'Thêm hoặc sửa khu vực', group: '2. Giám sát', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-15'], wp_dev: 'WP-DEV-12', test_group: 'TST-03, 10', ops_group: 'OPS-04'},
  {code: 'ZONE-03', name: 'Gán camera vào khu vực', group: '2. Giám sát', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-15'], wp_dev: 'WP-DEV-12', test_group: 'TST-03, 10', ops_group: 'OPS-04'},
  {code: 'ZONE-04', name: 'Vùng quan sát', group: '2. Giám sát', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-15'], wp_dev: 'WP-DEV-02', test_group: 'TST-03, 10', ops_group: 'OPS-04'},
  {code: 'ZONE-05', name: 'Vùng che riêng tư', group: '2. Giám sát', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-15'], wp_dev: 'WP-DEV-02', test_group: 'TST-03, 10', ops_group: 'OPS-04', typeD: true},
  {code: 'ZONE-06', name: 'Trạng thái khu vực', group: '2. Giám sát', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-15'], wp_dev: 'WP-DEV-12', test_group: 'TST-03, 10', ops_group: 'OPS-04'},
  {code: 'ZONE-07', name: 'Ngưỡng theo khu vực', group: '2. Giám sát', phase: 'P1', milestone: 'M4 (P1)', screens: ['SCR-15'], wp_dev: 'WP-DEV-26', test_group: 'TST-03, 10', ops_group: 'OPS-04'},

  {code: 'QLT-01', name: 'Độ sáng', group: '2. Giám sát', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-16'], wp_dev: 'WP-DEV-04', test_group: 'TST-03, 10', ops_group: 'OPS-04'},
  {code: 'QLT-02', name: 'Độ rõ', group: '2. Giám sát', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-16'], wp_dev: 'WP-DEV-04', test_group: 'TST-03, 10', ops_group: 'OPS-04'},
  {code: 'QLT-03', name: 'Hình đứng', group: '2. Giám sát', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-16'], wp_dev: 'WP-DEV-04', test_group: 'TST-03, 10', ops_group: 'OPS-04'},
  {code: 'QLT-04', name: 'Camera bị che', group: '2. Giám sát', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-16'], wp_dev: 'WP-DEV-04', test_group: 'TST-03, 10', ops_group: 'OPS-04'},
  {code: 'QLT-05', name: 'Thay đổi góc nhìn', group: '2. Giám sát', phase: 'P1', milestone: 'M4 (P1)', screens: ['SCR-16'], wp_dev: 'WP-DEV-26', test_group: 'TST-03, 10', ops_group: 'OPS-04'},
  {code: 'QLT-06', name: 'Đánh giá khả năng quan sát', group: '2. Giám sát', phase: 'P1', milestone: 'M4 (P1)', screens: ['SCR-16'], wp_dev: 'WP-DEV-26', test_group: 'TST-03, 10', ops_group: 'OPS-04'},
  {code: 'QLT-07', name: 'Đồng bộ giờ', group: '2. Giám sát', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-16'], wp_dev: 'WP-DEV-04', test_group: 'TST-03, 10', ops_group: 'OPS-04'},

  // 3. Sự kiện, cảnh báo, thông báo (21): EVT (2), ALT (11), NOT (8)
  {code: 'EVT-01', name: 'Danh sách sự kiện', group: '3. Sự kiện, cảnh báo, thông báo', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-17'], wp_dev: 'WP-DEV-10', test_group: 'TST-03, 14', ops_group: 'OPS-05'},
  {code: 'EVT-02', name: 'Chi tiết sự kiện', group: '3. Sự kiện, cảnh báo, thông báo', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18'], wp_dev: 'WP-DEV-10', test_group: 'TST-03, 14', ops_group: 'OPS-05'},

  {code: 'ALT-01', name: 'Danh sách cảnh báo', group: '3. Sự kiện, cảnh báo, thông báo', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-03'], wp_dev: 'WP-DEV-16', test_group: 'TST-03, 07, 08', ops_group: 'OPS-05'},
  {code: 'ALT-02', name: 'Chi tiết cảnh báo', group: '3. Sự kiện, cảnh báo, thông báo', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-04'], wp_dev: 'WP-DEV-16', test_group: 'TST-03, 07, 08', ops_group: 'OPS-05'},
  {code: 'ALT-03', name: 'Phân loại mức 1–4 và nhóm', group: '3. Sự kiện, cảnh báo, thông báo', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-03'], wp_dev: 'WP-DEV-16', test_group: 'TST-03, 07, 08', ops_group: 'OPS-05'},
  {code: 'ALT-04', name: 'Tiếp nhận', group: '3. Sự kiện, cảnh báo, thông báo', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-04', 'SCR-05'], wp_dev: 'WP-DEV-16', test_group: 'TST-03, 07, 08', ops_group: 'OPS-05'},
  {code: 'ALT-05', name: 'Theo dõi hạn', group: '3. Sự kiện, cảnh báo, thông báo', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-03', 'SCR-05'], wp_dev: 'WP-DEV-17', test_group: 'TST-03, 07, 08', ops_group: 'OPS-05'},
  {code: 'ALT-06', name: 'Leo thang', group: '3. Sự kiện, cảnh báo, thông báo', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-05'], wp_dev: 'WP-DEV-17', test_group: 'TST-03, 07, 08', ops_group: 'OPS-05'},
  {code: 'ALT-07', name: 'Gộp cảnh báo trùng', group: '3. Sự kiện, cảnh báo, thông báo', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-03'], wp_dev: 'WP-DEV-16', test_group: 'TST-03, 07, 08', ops_group: 'OPS-05'},
  {code: 'ALT-08', name: 'Nâng mức', group: '3. Sự kiện, cảnh báo, thông báo', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-04'], wp_dev: 'WP-DEV-16', test_group: 'TST-03, 07, 08', ops_group: 'OPS-05'},
  {code: 'ALT-09', name: 'Tạm hoãn', group: '3. Sự kiện, cảnh báo, thông báo', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-03'], wp_dev: 'WP-DEV-16', test_group: 'TST-03, 07, 08', ops_group: 'OPS-05'},
  {code: 'ALT-10', name: 'Lịch sử thông báo', group: '3. Sự kiện, cảnh báo, thông báo', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-04'], wp_dev: 'WP-DEV-16', test_group: 'TST-03, 07, 08', ops_group: 'OPS-05'},
  {code: 'ALT-11', name: 'Gộp thông báo theo giờ', group: '3. Sự kiện, cảnh báo, thông báo', phase: 'P1', milestone: 'M4 (P1)', screens: ['SCR-03'], wp_dev: 'WP-DEV-26', test_group: 'TST-03, 07, 08', ops_group: 'OPS-05'},

  {code: 'NOT-01', name: 'Web Push', group: '3. Sự kiện, cảnh báo, thông báo', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-37'], wp_dev: 'WP-DEV-17', test_group: 'TST-03, 07, 08', ops_group: 'OPS-05'},
  {code: 'NOT-02', name: 'Người nhận theo lịch trực', group: '3. Sự kiện, cảnh báo, thông báo', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-11'], wp_dev: 'WP-DEV-17', test_group: 'TST-03, 07, 08', ops_group: 'OPS-05'},
  {code: 'NOT-03', name: 'Kênh thông báo thứ hai', group: '3. Sự kiện, cảnh báo, thông báo', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-37'], wp_dev: 'WP-DEV-17', test_group: 'TST-03, 07, 08', ops_group: 'OPS-07'},
  {code: 'NOT-04', name: 'Còi cục bộ', group: '3. Sự kiện, cảnh báo, thông báo', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-28'], wp_dev: 'WP-DEV-17', test_group: 'TST-03, 07, 08', ops_group: 'OPS-07'},
  {code: 'NOT-05', name: 'Kiểm tra sẵn sàng', group: '3. Sự kiện, cảnh báo, thông báo', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-06'], wp_dev: 'WP-DEV-17', test_group: 'TST-03, 07, 08', ops_group: 'OPS-05'},
  {code: 'NOT-06', name: 'Chính sách leo thang', group: '3. Sự kiện, cảnh báo, thông báo', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-11'], wp_dev: 'WP-DEV-17', test_group: 'TST-03, 07, 08', ops_group: 'OPS-05'},
  {code: 'NOT-07', name: 'Kênh thử nghiệm', group: '3. Sự kiện, cảnh báo, thông báo', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-30'], wp_dev: 'WP-DEV-14', test_group: 'TST-03, 07, 08', ops_group: 'OPS-05'},
  {code: 'NOT-08', name: 'Email và kênh bổ sung', group: '3. Sự kiện, cảnh báo, thông báo', phase: 'P1', milestone: 'M4 (P1)', screens: ['SCR-37'], wp_dev: 'WP-DEV-26', test_group: 'TST-03, 07, 08', ops_group: 'OPS-05'},

  // 4. Xác minh và bằng chứng (17): VER (12), EVD (5)
  {code: 'VER-01', name: 'Xem chi tiết sự kiện', group: '4. Xác minh và bằng chứng', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-04'], wp_dev: 'WP-DEV-18', test_group: 'TST-03, 09, 10', ops_group: 'OPS-05'},
  {code: 'VER-02', name: 'Xem clip bằng chứng', group: '4. Xác minh và bằng chứng', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-04'], wp_dev: 'WP-DEV-18', test_group: 'TST-03, 09, 10', ops_group: 'OPS-05'},
  {code: 'VER-03', name: 'Xem ảnh bằng chứng', group: '4. Xác minh và bằng chứng', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-04'], wp_dev: 'WP-DEV-18', test_group: 'TST-03, 09, 10', ops_group: 'OPS-05'},
  {code: 'VER-04', name: 'Dòng thời gian', group: '4. Xác minh và bằng chứng', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-04'], wp_dev: 'WP-DEV-18', test_group: 'TST-03, 09, 10', ops_group: 'OPS-05'},
  {code: 'VER-05', name: 'Kết quả xác minh', group: '4. Xác minh và bằng chứng', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-04'], wp_dev: 'WP-DEV-18', test_group: 'TST-03, 09, 10', ops_group: 'OPS-05'},
  {code: 'VER-06', name: 'Mã lý do', group: '4. Xác minh và bằng chứng', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-04'], wp_dev: 'WP-DEV-18', test_group: 'TST-03, 09, 10', ops_group: 'OPS-05'},
  {code: 'VER-07', name: 'Ghi nhận hành động', group: '4. Xác minh và bằng chứng', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-04'], wp_dev: 'WP-DEV-18', test_group: 'TST-03, 09, 10', ops_group: 'OPS-05'},
  {code: 'VER-08', name: 'Chuyển người xử lý', group: '4. Xác minh và bằng chứng', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-04'], wp_dev: 'WP-DEV-18', test_group: 'TST-03, 09, 10', ops_group: 'OPS-05'},
  {code: 'VER-09', name: 'Theo dõi xử lý', group: '4. Xác minh và bằng chứng', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-04'], wp_dev: 'WP-DEV-18', test_group: 'TST-03, 09, 10', ops_group: 'OPS-05'},
  {code: 'VER-10', name: 'Yêu cầu bổ sung thông tin', group: '4. Xác minh và bằng chứng', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-04'], wp_dev: 'WP-DEV-18', test_group: 'TST-03, 09, 10', ops_group: 'OPS-05'},
  {code: 'VER-11', name: 'Biên bản xác minh', group: '4. Xác minh và bằng chứng', phase: 'P1', milestone: 'M4 (P1)', screens: ['SCR-04'], wp_dev: 'WP-DEV-26', test_group: 'TST-03, 09, 10', ops_group: 'OPS-05'},
  {code: 'VER-12', name: 'Đính kèm tài liệu', group: '4. Xác minh và bằng chứng', phase: 'P1', milestone: 'M4 (P1)', screens: ['SCR-04'], wp_dev: 'WP-DEV-26', test_group: 'TST-03, 09, 10', ops_group: 'OPS-05'},

  {code: 'EVD-01', name: 'Cắt clip bằng chứng', group: '4. Xác minh và bằng chứng', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-04', 'SCR-18'], wp_dev: 'WP-DEV-10', test_group: 'TST-03, 09, 10', ops_group: 'OPS-05'},
  {code: 'EVD-02', name: 'Siêu dữ liệu và mã băm', group: '4. Xác minh và bằng chứng', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-04'], wp_dev: 'WP-DEV-10', test_group: 'TST-03, 09, 10', ops_group: 'OPS-05'},
  {code: 'EVD-03', name: 'Nhật ký truy cập bằng chứng', group: '4. Xác minh và bằng chứng', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-33'], wp_dev: 'WP-DEV-10', test_group: 'TST-03, 09, 10', ops_group: 'OPS-05'},
  {code: 'EVD-04', name: 'Hình mờ động', group: '4. Xác minh và bằng chứng', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-04', 'SCR-14'], wp_dev: 'WP-DEV-03', test_group: 'TST-03, 09, 10', ops_group: 'OPS-05'},
  {code: 'EVD-05', name: 'Duyệt tải clip (hai người)', group: '4. Xác minh và bằng chứng', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-34'], wp_dev: 'WP-DEV-18', test_group: 'TST-03, 09, 10', ops_group: 'OPS-05', typeD: true},

  // 5. Vụ việc (12)
  {code: 'CASE-01', name: 'Tạo hồ sơ vụ việc', group: '5. Vụ việc', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-08'], wp_dev: 'WP-DEV-19', test_group: 'TST-03, 09', ops_group: 'OPS-05'},
  {code: 'CASE-02', name: 'Danh sách vụ việc', group: '5. Vụ việc', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-07'], wp_dev: 'WP-DEV-19', test_group: 'TST-03, 09', ops_group: 'OPS-05'},
  {code: 'CASE-03', name: 'Chi tiết vụ việc', group: '5. Vụ việc', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-08'], wp_dev: 'WP-DEV-19', test_group: 'TST-03, 09', ops_group: 'OPS-05'},
  {code: 'CASE-04', name: 'Liên kết sự kiện', group: '5. Vụ việc', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-08'], wp_dev: 'WP-DEV-19', test_group: 'TST-03, 09', ops_group: 'OPS-05'},
  {code: 'CASE-05', name: 'Ghi diễn biến', group: '5. Vụ việc', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-08'], wp_dev: 'WP-DEV-19', test_group: 'TST-03, 09', ops_group: 'OPS-05'},
  {code: 'CASE-06', name: 'Giao người phụ trách', group: '5. Vụ việc', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-08'], wp_dev: 'WP-DEV-19', test_group: 'TST-03, 09', ops_group: 'OPS-05'},
  {code: 'CASE-07', name: 'Theo dõi tiến độ', group: '5. Vụ việc', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-08'], wp_dev: 'WP-DEV-19', test_group: 'TST-03, 09', ops_group: 'OPS-05'},
  {code: 'CASE-08', name: 'Đóng vụ việc', group: '5. Vụ việc', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-08'], wp_dev: 'WP-DEV-19', test_group: 'TST-03, 09', ops_group: 'OPS-05'},
  {code: 'CASE-09', name: 'Mở lại vụ việc', group: '5. Vụ việc', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-08'], wp_dev: 'WP-DEV-19', test_group: 'TST-03, 09', ops_group: 'OPS-05'},
  {code: 'CASE-10', name: 'Xuất báo cáo vụ việc', group: '5. Vụ việc', phase: 'P1', milestone: 'M4 (P1)', screens: ['SCR-08'], wp_dev: 'WP-DEV-26', test_group: 'TST-03, 09', ops_group: 'OPS-05'},
  {code: 'CASE-11', name: 'Thống kê vụ việc', group: '5. Vụ việc', phase: 'P1', milestone: 'M4 (P1)', screens: ['SCR-31'], wp_dev: 'WP-DEV-26', test_group: 'TST-03, 09', ops_group: 'OPS-05'},
  {code: 'CASE-12', name: 'Báo sự việc thủ công', group: '5. Vụ việc', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-09'], wp_dev: 'WP-DEV-19', test_group: 'TST-03, 09', ops_group: 'OPS-05'},

  // 6. Gán nhãn và đánh giá AI (9)
  {code: 'LBL-01', name: 'Hàng đợi gán nhãn', group: '6. Gán nhãn và đánh giá AI', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-19'], wp_dev: 'WP-DEV-11', test_group: 'TST-03, 06', ops_group: 'OPS-05'},
  {code: 'LBL-02', name: 'Gán nhãn', group: '6. Gán nhãn và đánh giá AI', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-19'], wp_dev: 'WP-DEV-11', test_group: 'TST-03, 06', ops_group: 'OPS-05'},
  {code: 'LBL-03', name: 'Nhãn thời điểm', group: '6. Gán nhãn và đánh giá AI', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-19'], wp_dev: 'WP-DEV-11', test_group: 'TST-03, 06', ops_group: 'OPS-05'},
  {code: 'LBL-04', name: 'Gán nhãn kép', group: '6. Gán nhãn và đánh giá AI', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-19'], wp_dev: 'WP-DEV-11', test_group: 'TST-03, 06', ops_group: 'OPS-05'},
  {code: 'LBL-05', name: 'Quản lý bộ dữ liệu', group: '6. Gán nhãn và đánh giá AI', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-21'], wp_dev: 'WP-DEV-11', test_group: 'TST-03, 06', ops_group: 'OPS-05'},
  {code: 'LBL-06', name: 'Báo sự việc AI bỏ sót', group: '6. Gán nhãn và đánh giá AI', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-20'], wp_dev: 'WP-DEV-11', test_group: 'TST-03, 06', ops_group: 'OPS-05'},
  {code: 'LBL-07', name: 'Tính chỉ số chất lượng', group: '6. Gán nhãn và đánh giá AI', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-21'], wp_dev: 'WP-DEV-11', test_group: 'TST-03, 06', ops_group: 'OPS-05'},
  {code: 'LBL-08', name: 'Replay thủ công', group: '6. Gán nhãn và đánh giá AI', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-22'], wp_dev: 'WP-DEV-11', test_group: 'TST-03, 06', ops_group: 'OPS-05'},
  {code: 'LBL-09', name: 'Replay tự động', group: '6. Gán nhãn và đánh giá AI', phase: 'P1', milestone: 'M4 (P1)', screens: ['SCR-22'], wp_dev: 'WP-DEV-26', test_group: 'TST-03, 06', ops_group: 'OPS-05'},

  // 7. Thống kê và báo cáo (11)
  {code: 'REP-01', name: 'Thống kê cảnh báo', group: '7. Thống kê và báo cáo', phase: 'P1', milestone: 'M4 (P1)', screens: ['SCR-31'], wp_dev: 'WP-DEV-25', test_group: 'TST-03, 06', ops_group: 'OPS-05'},
  {code: 'REP-02', name: 'Thống kê theo mức', group: '7. Thống kê và báo cáo', phase: 'P1', milestone: 'M4 (P1)', screens: ['SCR-31'], wp_dev: 'WP-DEV-25', test_group: 'TST-03, 06', ops_group: 'OPS-05'},
  {code: 'REP-03', name: 'Thống kê theo khu vực', group: '7. Thống kê và báo cáo', phase: 'P1', milestone: 'M4 (P1)', screens: ['SCR-31'], wp_dev: 'WP-DEV-25', test_group: 'TST-03, 06', ops_group: 'OPS-05'},
  {code: 'REP-04', name: 'Thống kê xác minh', group: '7. Thống kê và báo cáo', phase: 'P1', milestone: 'M4 (P1)', screens: ['SCR-31'], wp_dev: 'WP-DEV-25', test_group: 'TST-03, 06', ops_group: 'OPS-05'},
  {code: 'REP-05', name: 'Thống kê vụ việc', group: '7. Thống kê và báo cáo', phase: 'P1', milestone: 'M4 (P1)', screens: ['SCR-31'], wp_dev: 'WP-DEV-25', test_group: 'TST-03, 06', ops_group: 'OPS-05'},
  {code: 'REP-06', name: 'Thời gian xử lý', group: '7. Thống kê và báo cáo', phase: 'P1', milestone: 'M4 (P1)', screens: ['SCR-31'], wp_dev: 'WP-DEV-25', test_group: 'TST-03, 06', ops_group: 'OPS-05'},
  {code: 'REP-07', name: 'Điểm nóng', group: '7. Thống kê và báo cáo', phase: 'P1', milestone: 'M4 (P1)', screens: ['SCR-31'], wp_dev: 'WP-DEV-25', test_group: 'TST-03, 06', ops_group: 'OPS-05'},
  {code: 'REP-08', name: 'Chất lượng AI', group: '7. Thống kê và báo cáo', phase: 'MVP', milestone: 'M1 (tuần 8)', screens: ['SCR-21'], wp_dev: 'WP-DEV-11', test_group: 'TST-03, 06', ops_group: 'OPS-05'},
  {code: 'REP-09', name: 'Báo cáo vận hành', group: '7. Thống kê và báo cáo', phase: 'P1', milestone: 'M4 (P1)', screens: ['SCR-31'], wp_dev: 'WP-DEV-25', test_group: 'TST-03, 06', ops_group: 'OPS-05'},
  {code: 'REP-10', name: 'Xuất báo cáo', group: '7. Thống kê và báo cáo', phase: 'P1', milestone: 'M4 (P1)', screens: ['SCR-31'], wp_dev: 'WP-DEV-25', test_group: 'TST-03, 06', ops_group: 'OPS-05'},
  {code: 'REP-11', name: 'Truy vấn dữ liệu nền', group: '7. Thống kê và báo cáo', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-31'], wp_dev: 'WP-DEV-23', test_group: 'TST-03, 06', ops_group: 'OPS-05'},

  // 8. Người dùng và lịch trực (12): USER (6), DUTY (6)
  {code: 'USER-01', name: 'Quản lý tài khoản', group: '8. Người dùng và lịch trực', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-32'], wp_dev: 'WP-DEV-12', test_group: 'TST-03, 09', ops_group: 'OPS-10'},
  {code: 'USER-02', name: 'Quản lý vai trò', group: '8. Người dùng và lịch trực', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-32'], wp_dev: 'WP-DEV-12', test_group: 'TST-03, 09', ops_group: 'OPS-10'},
  {code: 'USER-03', name: 'Phân quyền', group: '8. Người dùng và lịch trực', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-32'], wp_dev: 'WP-DEV-12', test_group: 'TST-03, 09', ops_group: 'OPS-10'},
  {code: 'USER-04', name: 'Đổi mật khẩu', group: '8. Người dùng và lịch trực', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-01'], wp_dev: 'WP-DEV-20', test_group: 'TST-03, 09', ops_group: 'OPS-10'},
  {code: 'USER-05', name: 'Thu hồi phiên', group: '8. Người dùng và lịch trực', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-01', 'SCR-32'], wp_dev: 'WP-DEV-20', test_group: 'TST-03, 09', ops_group: 'OPS-10'},
  {code: 'USER-06', name: 'MFA', group: '8. Người dùng và lịch trực', phase: 'P1', milestone: 'M4 (P1)', screens: ['SCR-01'], wp_dev: 'WP-DEV-26', test_group: 'TST-03, 09', ops_group: 'OPS-10'},

  {code: 'DUTY-01', name: 'Lịch trực', group: '8. Người dùng và lịch trực', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-11'], wp_dev: 'WP-DEV-20', test_group: 'TST-03, 09', ops_group: 'OPS-05'},
  {code: 'DUTY-02', name: 'Thứ tự leo thang', group: '8. Người dùng và lịch trực', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-11'], wp_dev: 'WP-DEV-20', test_group: 'TST-03, 09', ops_group: 'OPS-05'},
  {code: 'DUTY-03', name: 'Bàn giao ca', group: '8. Người dùng và lịch trực', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-10'], wp_dev: 'WP-DEV-20', test_group: 'TST-03, 09', ops_group: 'OPS-05'},
  {code: 'DUTY-04', name: 'Người trực dự phòng', group: '8. Người dùng và lịch trực', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-11'], wp_dev: 'WP-DEV-20', test_group: 'TST-03, 09', ops_group: 'OPS-05'},
  {code: 'DUTY-05', name: 'Lịch sử trực', group: '8. Người dùng và lịch trực', phase: 'P1', milestone: 'M4 (P1)', screens: ['SCR-11'], wp_dev: 'WP-DEV-26', test_group: 'TST-03, 09', ops_group: 'OPS-05'},
  {code: 'DUTY-06', name: 'Nhận ca', group: '8. Người dùng và lịch trực', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-06'], wp_dev: 'WP-DEV-20', test_group: 'TST-03, 09', ops_group: 'OPS-05'},

  // 9. Cấu hình và hệ thống (29): AI (9), RULE (7), STORE (4), SYS (9)
  {code: 'AI-01', name: 'Danh sách mô hình', group: '9. Cấu hình và hệ thống', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-23'], wp_dev: 'WP-DEV-05', test_group: 'TST-05, 06', ops_group: 'OPS-05'},
  {code: 'AI-02', name: 'Phiên bản mô hình', group: '9. Cấu hình và hệ thống', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-23'], wp_dev: 'WP-DEV-05', test_group: 'TST-05, 06', ops_group: 'OPS-05'},
  {code: 'AI-03', name: 'Trạng thái AI Worker', group: '9. Cấu hình và hệ thống', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-23'], wp_dev: 'WP-DEV-05', test_group: 'TST-05, 06', ops_group: 'OPS-05'},
  {code: 'AI-04', name: 'Bật tắt loại tín hiệu', group: '9. Cấu hình và hệ thống', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-23'], wp_dev: 'WP-DEV-09', test_group: 'TST-05, 06', ops_group: 'OPS-05'},
  {code: 'AI-05', name: 'Chế độ SHADOW', group: '9. Cấu hình và hệ thống', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-23'], wp_dev: 'WP-DEV-09', test_group: 'TST-05, 06', ops_group: 'OPS-05'},
  {code: 'AI-06', name: 'Chế độ ALERT_LOW', group: '9. Cấu hình và hệ thống', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-23'], wp_dev: 'WP-DEV-21', test_group: 'TST-05, 06', ops_group: 'OPS-05', typeD: true},
  {code: 'AI-07', name: 'Chế độ ALERT_FULL', group: '9. Cấu hình và hệ thống', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-23'], wp_dev: 'WP-DEV-21', test_group: 'TST-05, 06', ops_group: 'OPS-05', typeD: true},
  {code: 'AI-08', name: 'Đề xuất hạ chế độ', group: '9. Cấu hình và hệ thống', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-23'], wp_dev: 'WP-DEV-21', test_group: 'TST-05, 06', ops_group: 'OPS-05'},
  {code: 'AI-09', name: 'Danh mục từ khóa', group: '9. Cấu hình và hệ thống', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-25'], wp_dev: 'WP-DEV-08', test_group: 'TST-05, 06', ops_group: 'OPS-05', typeD: true},

  {code: 'RULE-01', name: 'Danh sách quy tắc', group: '9. Cấu hình và hệ thống', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-24'], wp_dev: 'WP-DEV-09', test_group: 'TST-05, 06', ops_group: 'OPS-05'},
  {code: 'RULE-02', name: 'Phiên bản quy tắc', group: '9. Cấu hình và hệ thống', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-24'], wp_dev: 'WP-DEV-09', test_group: 'TST-05, 06', ops_group: 'OPS-05'},
  {code: 'RULE-03', name: 'Ngưỡng tín hiệu', group: '9. Cấu hình và hệ thống', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-24'], wp_dev: 'WP-DEV-09', test_group: 'TST-05, 06', ops_group: 'OPS-05', typeD: true},
  {code: 'RULE-04', name: 'Cửa sổ thời gian', group: '9. Cấu hình và hệ thống', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-24'], wp_dev: 'WP-DEV-09', test_group: 'TST-05, 06', ops_group: 'OPS-05', typeD: true},
  {code: 'RULE-05', name: 'Chống lặp', group: '9. Cấu hình và hệ thống', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-24'], wp_dev: 'WP-DEV-09', test_group: 'TST-05, 06', ops_group: 'OPS-05'},
  {code: 'RULE-06', name: 'Kiểm tra quy tắc bằng Replay', group: '9. Cấu hình và hệ thống', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-24'], wp_dev: 'WP-DEV-21', test_group: 'TST-05, 06', ops_group: 'OPS-05'},
  {code: 'RULE-07', name: 'Ngữ cảnh giờ học', group: '9. Cấu hình và hệ thống', phase: 'P1', milestone: 'M4 (P1)', screens: ['SCR-24'], wp_dev: 'WP-DEV-26', test_group: 'TST-05, 06', ops_group: 'OPS-05'},

  {code: 'STORE-01', name: 'Thư mục bằng chứng', group: '9. Cấu hình và hệ thống', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-27'], wp_dev: 'WP-DEV-10', test_group: 'TST-07, 10, 16', ops_group: 'OPS-03, 08'},
  {code: 'STORE-02', name: 'Dung lượng', group: '9. Cấu hình và hệ thống', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-27'], wp_dev: 'WP-DEV-10', test_group: 'TST-07, 10, 16', ops_group: 'OPS-03, 08'},
  {code: 'STORE-03', name: 'Chính sách lưu', group: '9. Cấu hình và hệ thống', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-27'], wp_dev: 'WP-DEV-10', test_group: 'TST-07, 10, 16', ops_group: 'OPS-03, 08'},
  {code: 'STORE-04', name: 'Tự động xóa', group: '9. Cấu hình và hệ thống', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-27'], wp_dev: 'WP-DEV-10', test_group: 'TST-07, 10, 16', ops_group: 'OPS-03, 08'},

  {code: 'SYS-01', name: 'Theo dõi thành phần', group: '9. Cấu hình và hệ thống', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-28'], wp_dev: 'WP-DEV-13', test_group: 'TST-07, 10, 16', ops_group: 'OPS-05'},
  {code: 'SYS-02', name: 'Watchdog độc lập', group: '9. Cấu hình và hệ thống', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-28'], wp_dev: 'WP-DEV-13', test_group: 'TST-07, 10, 16', ops_group: 'OPS-05'},
  {code: 'SYS-03', name: 'Cảnh báo kỹ thuật', group: '9. Cấu hình và hệ thống', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-29'], wp_dev: 'WP-DEV-13', test_group: 'TST-07, 10, 16', ops_group: 'OPS-05'},
  {code: 'SYS-04', name: 'Heartbeat ngoài trường', group: '9. Cấu hình và hệ thống', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-28'], wp_dev: 'WP-DEV-22', test_group: 'TST-07, 10, 16', ops_group: 'OPS-06'},
  {code: 'SYS-05', name: 'Nhật ký kiểm toán chuỗi băm', group: '9. Cấu hình và hệ thống', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-33'], wp_dev: 'WP-DEV-10', test_group: 'TST-07, 10, 16', ops_group: 'OPS-05'},
  {code: 'SYS-06', name: 'Sao lưu và khôi phục', group: '9. Cấu hình và hệ thống', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-28'], wp_dev: 'WP-DEV-22', test_group: 'TST-07, 10, 16', ops_group: 'OPS-08'},
  {code: 'SYS-07', name: 'Truy cập từ xa', group: '9. Cấu hình và hệ thống', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-28'], wp_dev: 'WP-DEV-22', test_group: 'TST-07, 10, 16', ops_group: 'OPS-02'},
  {code: 'SYS-08', name: 'Giám sát UPS và NTP', group: '9. Cấu hình và hệ thống', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-28'], wp_dev: 'WP-DEV-22', test_group: 'TST-07, 10, 16', ops_group: 'OPS-02'},
  {code: 'SYS-09', name: 'Giám sát tải và hạ cấp', group: '9. Cấu hình và hệ thống', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-28'], wp_dev: 'WP-DEV-13', test_group: 'TST-07, 10, 16', ops_group: 'OPS-05'},

  // 10. Diễn tập (5)
  {code: 'DRL-01', name: 'Tạo cảnh báo mô phỏng', group: '10. Diễn tập', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-30'], wp_dev: 'WP-DEV-14', test_group: 'TST-13', ops_group: 'OPS-11'},
  {code: 'DRL-02', name: 'Gắn nhãn diễn tập', group: '10. Diễn tập', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-30'], wp_dev: 'WP-DEV-14', test_group: 'TST-13', ops_group: 'OPS-11'},
  {code: 'DRL-03', name: 'Chạy trọn chuỗi diễn tập', group: '10. Diễn tập', phase: 'MVP', milestone: 'M2 (tuần 9–22)', screens: ['SCR-30'], wp_dev: 'WP-DEV-23', test_group: 'TST-13', ops_group: 'OPS-11'},
  {code: 'DRL-04', name: 'Báo cáo diễn tập', group: '10. Diễn tập', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-30'], wp_dev: 'WP-DEV-14', test_group: 'TST-13', ops_group: 'OPS-11'},
  {code: 'DRL-05', name: 'Lịch diễn tập định kỳ', group: '10. Diễn tập', phase: 'P1', milestone: 'M4 (P1)', screens: ['SCR-30'], wp_dev: 'WP-DEV-26', test_group: 'TST-13', ops_group: 'OPS-11'},

  // 11. Tín hiệu AI (16): VID (9), AUD (7)
  {code: 'VID-01', name: 'Người và theo dõi', group: '11. Tín hiệu AI', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18'], wp_dev: 'WP-DEV-05', test_group: 'TST-05, 06', ops_group: 'OPS-05'},
  {code: 'VID-02', name: 'Tiếp xúc, va chạm', group: '11. Tín hiệu AI', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18'], wp_dev: 'WP-DEV-05', test_group: 'TST-05, 06', ops_group: 'OPS-05'},
  {code: 'VID-03', name: 'Xô đẩy, giằng co', group: '11. Tín hiệu AI', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18'], wp_dev: 'WP-DEV-06', test_group: 'TST-05, 06', ops_group: 'OPS-05'},
  {code: 'VID-04', name: 'Đấm, đá, vung tay chân nhanh', group: '11. Tín hiệu AI', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18'], wp_dev: 'WP-DEV-06', test_group: 'TST-05, 06', ops_group: 'OPS-05'},
  {code: 'VID-05', name: 'Ngã đột ngột', group: '11. Tín hiệu AI', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18'], wp_dev: 'WP-DEV-05', test_group: 'TST-05, 06', ops_group: 'OPS-05'},
  {code: 'VID-06', name: 'Ngã quỵ', group: '11. Tín hiệu AI', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18'], wp_dev: 'WP-DEV-06', test_group: 'TST-05, 06', ops_group: 'OPS-05'},
  {code: 'VID-07', name: 'Nằm hoặc bất động kéo dài', group: '11. Tín hiệu AI', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18'], wp_dev: 'WP-DEV-06', test_group: 'TST-05, 06', ops_group: 'OPS-05'},
  {code: 'VID-08', name: 'Vây quanh (thử nghiệm)', group: '11. Tín hiệu AI', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18'], wp_dev: 'WP-DEV-06', test_group: 'TST-05, 06', ops_group: 'OPS-05'},
  {code: 'VID-09', name: 'Chạy tán loạn', group: '11. Tín hiệu AI', phase: 'P1', milestone: 'M4 (P1)', screens: ['SCR-18'], wp_dev: 'WP-DEV-26', test_group: 'TST-05, 06', ops_group: 'OPS-05'},

  {code: 'AUD-01', name: 'Hét, la lớn', group: '11. Tín hiệu AI', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18'], wp_dev: 'WP-DEV-07', test_group: 'TST-05, 06', ops_group: 'OPS-05'},
  {code: 'AUD-02', name: 'Khóc, kêu cứu', group: '11. Tín hiệu AI', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18'], wp_dev: 'WP-DEV-07', test_group: 'TST-05, 06', ops_group: 'OPS-05'},
  {code: 'AUD-03', name: 'Va đập mạnh', group: '11. Tín hiệu AI', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18'], wp_dev: 'WP-DEV-07', test_group: 'TST-05, 06', ops_group: 'OPS-05'},
  {code: 'AUD-04', name: 'Tiếng động lớn đột ngột', group: '11. Tín hiệu AI', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18'], wp_dev: 'WP-DEV-07', test_group: 'TST-05, 06', ops_group: 'OPS-05'},
  {code: 'AUD-05', name: 'To tiếng kéo dài', group: '11. Tín hiệu AI', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18'], wp_dev: 'WP-DEV-07', test_group: 'TST-05, 06', ops_group: 'OPS-05'},
  {code: 'AUD-06', name: 'Từ khóa nhóm A: kêu cứu (thử nghiệm, chỉ SHADOW)', group: '11. Tín hiệu AI', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18', 'SCR-25'], wp_dev: 'WP-DEV-08', test_group: 'TST-05, 06', ops_group: 'OPS-05'},
  {code: 'AUD-07', name: 'Từ khóa nhóm B: đe dọa nghiêm trọng (thử nghiệm, chỉ SHADOW)', group: '11. Tín hiệu AI', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18', 'SCR-25'], wp_dev: 'WP-DEV-08', test_group: 'TST-05, 06', ops_group: 'OPS-05'},

  // 12. Quy tắc Risk Engine (15)
  {code: 'R-01', name: 'S3 và âm thanh hoặc từ khóa kêu cứu: Mức 1', group: '12. Quy tắc Risk Engine', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18', 'SCR-24'], wp_dev: 'WP-DEV-09', test_group: 'TST-05', ops_group: 'OPS-05'},
  {code: 'R-02', name: 'S3 rồi S4 (ngã quỵ, nằm bất động): Mức 1', group: '12. Quy tắc Risk Engine', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18', 'SCR-24'], wp_dev: 'WP-DEV-09', test_group: 'TST-05', ops_group: 'OPS-05'},
  {code: 'R-03', name: 'Ngã kèm tiếng kêu cứu: Mức 1', group: '12. Quy tắc Risk Engine', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18', 'SCR-24'], wp_dev: 'WP-DEV-09', test_group: 'TST-05', ops_group: 'OPS-05'},
  {code: 'R-04', name: 'S3 một mình: Mức 2', group: '12. Quy tắc Risk Engine', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18', 'SCR-24'], wp_dev: 'WP-DEV-09', test_group: 'TST-05', ops_group: 'OPS-05'},
  {code: 'R-05', name: 'Nằm bất động từ 20 giây sau ngã: Mức 2', group: '12. Quy tắc Risk Engine', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18', 'SCR-24'], wp_dev: 'WP-DEV-09', test_group: 'TST-05', ops_group: 'OPS-05'},
  {code: 'R-06', name: 'S2 và vây quanh: Mức 2', group: '12. Quy tắc Risk Engine', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18', 'SCR-24'], wp_dev: 'WP-DEV-09', test_group: 'TST-05', ops_group: 'OPS-05'},
  {code: 'R-07', name: 'S2 một mình: Mức 3', group: '12. Quy tắc Risk Engine', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18', 'SCR-24'], wp_dev: 'WP-DEV-09', test_group: 'TST-05', ops_group: 'OPS-05'},
  {code: 'R-08', name: 'Âm thanh hoặc từ khóa đơn lẻ: tối đa Mức 3', group: '12. Quy tắc Risk Engine', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18', 'SCR-24'], wp_dev: 'WP-DEV-09', test_group: 'TST-05', ops_group: 'OPS-05'},
  {code: 'R-09', name: 'S1 hoặc va đập đơn lẻ: Mức 4', group: '12. Quy tắc Risk Engine', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18', 'SCR-24'], wp_dev: 'WP-DEV-09', test_group: 'TST-05', ops_group: 'OPS-05'},
  {code: 'R-10', name: 'Ngã ngắn tự đứng dậy: Mức 4', group: '12. Quy tắc Risk Engine', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18', 'SCR-24'], wp_dev: 'WP-DEV-09', test_group: 'TST-05', ops_group: 'OPS-05'},
  {code: 'R-11', name: 'Nâng mức trong cửa sổ gộp', group: '12. Quy tắc Risk Engine', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18', 'SCR-24'], wp_dev: 'WP-DEV-09', test_group: 'TST-05', ops_group: 'OPS-05'},
  {code: 'R-12', name: 'Chống lặp, cooldown', group: '12. Quy tắc Risk Engine', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18', 'SCR-24'], wp_dev: 'WP-DEV-09', test_group: 'TST-05', ops_group: 'OPS-05'},
  {code: 'R-13', name: 'Trần mức', group: '12. Quy tắc Risk Engine', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18', 'SCR-24'], wp_dev: 'WP-DEV-09', test_group: 'TST-05', ops_group: 'OPS-05'},
  {code: 'R-14', name: 'Chất lượng hình thấp', group: '12. Quy tắc Risk Engine', phase: 'GĐ0', milestone: 'M1 (tuần 8)', screens: ['SCR-18', 'SCR-24'], wp_dev: 'WP-DEV-09', test_group: 'TST-05', ops_group: 'OPS-05'},
  {code: 'R-15', name: 'Ngữ cảnh giờ học, khu vực', group: '12. Quy tắc Risk Engine', phase: 'P1', milestone: 'M4 (P1)', screens: ['SCR-24'], wp_dev: 'WP-DEV-26', test_group: 'TST-05', ops_group: 'OPS-05'},
];

export const DEFAULT_FEATURE_STATUS_DOC: FeatureStatusDocument = {
  version: 1,
  generated_at: '2026-12-03T08:27:59+00:00',
  build: 'unreleased',
  features: REGISTRY_CATALOG.map(
    (item): FeatureEntry => ({
      code: item.code,
      name: item.name,
      group: item.group,
      phase: item.phase,
      status: 'DEVELOPING',
      since: null,
      note: '',
    })
  ),
};
