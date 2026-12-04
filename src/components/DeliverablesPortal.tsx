import React, {useState} from 'react';
import {CheckCircle2, FileText, Layers, Palette, Route, Users} from 'lucide-react';
import {REGISTRY_CATALOG} from '../data/registry';
import {ROLE_METADATA, SCREENS} from '../data/screens';
import {playAlertTone} from '../utils/format';

type DesTab = 'DES-01' | 'DES-02' | 'DES-03' | 'DES-09' | 'DES-10' | 'DES-11';

export const DeliverablesPortal: React.FC<{onOpenScreen: (id: string) => void}> = ({
  onOpenScreen,
}) => {
  const [tab, setTab] = useState<DesTab>('DES-01');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Hồ sơ Đầu ra Đội Thiết kế (DES-01 đến DES-11)
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Tổng hợp đầy đủ tài liệu nghiên cứu, kiến trúc thông tin, hệ thống thiết kế, bảng truy vết 100% và báo cáo kiểm thử khả dụng theo Hồ sơ giao việc số 01.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ['DES-01', 'DES-01 · Persona & Hành trình'],
            ['DES-02', 'DES-02 · Kiến trúc thông tin'],
            ['DES-03', 'DES-03 · Hệ thống thiết kế'],
            ['DES-09', 'DES-09 · Bảng truy vết & Microcopy'],
            ['DES-10', 'DES-10 · Kiểm thử khả dụng'],
            ['DES-11', 'DES-11 · Tài sản PWA'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`min-h-[44px] px-4 py-2 rounded-lg text-xs font-semibold border transition-colors ${
              tab === id
                ? 'bg-blue-700 text-white border-transparent'
                : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'DES-01' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                name: '1. Người trực (Bảo vệ / Giáo viên trực — R4)',
                context: 'Di chuyển ngoài sân trường, dùng điện thoại 1 tay hoặc xem màn hình phòng trực cách 3m.',
                goal: 'Nhận cảnh báo tức thì, tiếp nhận 1 chạm ≤5s, mở clip và xác minh trong ≤3 thao tác.',
                pain: 'Dễ bấm nhầm nút nhỏ dưới trời nắng; bỏ sót cảnh báo nếu âm thanh bị tắt hoặc hết phiên.',
              },
              {
                name: '2. Người quản lý (Điều phối R2, Ban giám hiệu R5, Lãnh đạo R6)',
                context: 'Theo dõi tổng quan đa khu vực trên máy tính hoặc điện thoại, duyệt thao tác loại D.',
                goal: 'Nắm ngay khu vực suy giảm, duyệt chuyển chế độ tín hiệu & tải clip qua quy trình hai người.',
                pain: 'Bị che khuất camera lỗi bởi số liệu camera tốt; nhầm dữ liệu SHADOW với cảnh báo thật.',
              },
              {
                name: '3. Người đánh giá & Kiểm toán (R3, R7)',
                context: 'Làm việc tập trung trên máy tính với hàng đợi gán nhãn độc lập và nhật ký kiểm toán.',
                goal: 'Gán nhãn SHADOW, báo AI bỏ sót, chạy Replay và kiểm tra truy vết bất biến.',
                pain: 'Thiếu thông tin phạm vi dữ liệu hoặc không phân biệt rõ chế độ SHADOW với ALERT.',
              },
              {
                name: '4. Quản trị kỹ thuật (IT — R1)',
                context: 'Cấu hình camera, vùng ROI, vùng che riêng tư, Watchdog, ngưỡng KĐ và Sổ trạng thái.',
                goal: 'Khắc phục nhanh camera OFFLINE, kiểm định chất lượng hình ảnh và bật/tắt tính năng theo JSON.',
                pain: 'Lộ mật khẩu camera trên UI hoặc mất đồng bộ giờ NTP làm lệch bằng chứng.',
              },
            ].map((p) => (
              <div key={p.name} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
                <h2 className="font-bold text-base flex items-center gap-2">
                  <Users className="w-4 h-4 text-blue-600" aria-hidden="true" />
                  {p.name}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400"><strong>Bối cảnh:</strong> {p.context}</p>
                <p className="text-xs text-slate-700 dark:text-slate-300"><strong>Mục tiêu:</strong> {p.goal}</p>
                <p className="text-xs text-amber-800 dark:text-amber-300"><strong>Điểm dễ sai:</strong> {p.pain}</p>
              </div>
            ))}
          </div>

          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <h3 className="font-bold text-base flex items-center gap-2">
              <Route className="w-4 h-4 text-blue-600" aria-hidden="true" />
              Hành trình xử lý cảnh báo Mức 1 (Từ nhận thông báo đến đóng — chỉ rõ điểm dễ sai)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 text-xs">
              {[
                {step: '1. Nhận thông báo', detail: 'Web Push + Còi lặp Mức 1 trên SCR-05', risk: 'Điểm dễ sai: Quên xin quyền âm thanh đầu ca → Khắc phục tại SCR-06.'},
                {step: '2. Tiếp nhận 1 chạm', detail: 'Nút lớn ≥56px dưới vùng ngón cái (SCR-05)', risk: 'Điểm dễ sai: Quá hạn leo thang S1–S4 → Đồng hồ đếm ngược rõ ràng.'},
                {step: '3. Phát clip ≤3s', detail: 'Mở SCR-04 kèm hình mờ động và Risk Engine', risk: 'Điểm dễ sai: Ngôn ngữ quy kết → Dùng câu trung tính "nghi ngờ / tín hiệu cho thấy".'},
                {step: '4. Xác minh ≤3 thao tác', detail: 'Chọn CONFIRMED & tự động tạo vụ việc', risk: 'Điểm dễ sai: Xác minh nhầm → Có hộp chọn xác nhận rõ.'},
                {step: '5. Xử lý & Đóng', detail: 'Ghi nhật ký hiện trường tại SCR-08 → CLOSED', risk: 'Điểm dễ sai: Nhập danh tính cá nhân → Microcopy nhắc không ghi tên cá nhân.'},
              ].map((s) => (
                <div key={s.step} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5">
                  <div className="font-bold text-slate-900 dark:text-white">{s.step}</div>
                  <div className="text-slate-600 dark:text-slate-300">{s.detail}</div>
                  <div className="text-rose-700 dark:text-rose-300 font-medium">{s.risk}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {tab === 'DES-02' && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Layers className="w-5 h-5 text-blue-600" aria-hidden="true" />
            Sơ đồ điều hướng theo từng vai trò R1 đến R7 (Điện thoại & Máy tính)
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="py-2.5 px-3">Vai trò</th>
                  <th className="py-2.5 px-3">Màn hình khởi điểm</th>
                  <th className="py-2.5 px-3">Điều hướng Điện thoại (Thanh đáy)</th>
                  <th className="py-2.5 px-3">Điều hướng Máy tính (Sidebar)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                {(['R1', 'R2', 'R3', 'R4', 'R5', 'R6', 'R7'] as const).map((r) => {
                  const roleScreens = SCREENS.filter((s) => s.roles === 'ALL' || s.roles.includes(r));
                  return (
                    <tr key={r}>
                      <td className="py-3 px-3 font-bold">{r} · {ROLE_METADATA[r].title}</td>
                      <td className="py-3 px-3 font-mono">{ROLE_METADATA[r].defaultScreen}</td>
                      <td className="py-3 px-3">SCR-02, SCR-03, SCR-06, SCR-09, SCR-37</td>
                      <td className="py-3 px-3 font-mono">
                        {roleScreens.map((s) => s.id).join(', ')}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'DES-03' && (
        <div className="space-y-5">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <Palette className="w-5 h-5 text-blue-600" aria-hidden="true" />
              Hệ thống Thiết kế (Tokens, Màu, Chữ, Âm báo, WCAG 2.1 AA)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-red-600 text-white space-y-1">
                <div className="font-bold">Mức 1 · Khẩn cấp</div>
                <div>#DC2626 · Còi 880/660Hz lặp</div>
              </div>
              <div className="p-3 rounded-lg bg-orange-600 text-white space-y-1">
                <div className="font-bold">Mức 2 · Cao</div>
                <div>#EA580C · Chuông kép 740/587Hz</div>
              </div>
              <div className="p-3 rounded-lg bg-amber-600 text-white space-y-1">
                <div className="font-bold">Mức 3 · Trung bình</div>
                <div>#D97706 · Âm báo đơn 587Hz</div>
              </div>
              <div className="p-3 rounded-lg bg-sky-700 text-white space-y-1">
                <div className="font-bold">Mức 4 · Thấp</div>
                <div>#0284C7 · Âm nhắc nhẹ 440Hz</div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              {([1, 2, 3, 4] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => playAlertTone(lvl, false)}
                  className="min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold"
                >
                  Nghe thử âm báo Mức {lvl}
                </button>
              ))}
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div><strong>Phông chữ tiếng Việt nội bộ (Zero-CDN):</strong> System UI / Segoe UI / Roboto / Noto Sans (Body &amp; Display) và Monospace hệ thống (<span className="font-mono">tabular-nums</span> cho dấu thời gian), không tải Google Fonts ngoài để tuân thủ CSP chặt.</div>
              <div><strong>Nhãn trạng thái hệ thống bắt buộc:</strong> Đang giám sát · Giám sát suy giảm · Mất khả năng giám sát · Đang bảo trì · Chưa có dữ liệu · Chưa kết nối.</div>
            </div>
          </div>
        </div>
      )}

      {tab === 'DES-09' && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" aria-hidden="true" />
                Bảng truy vết Mã chức năng &rarr; Màn hình ({REGISTRY_CATALOG.length}/{REGISTRY_CATALOG.length} mã · 12 nhóm)
              </h2>
              <p className="text-xs font-mono text-slate-500 mt-1">
                GĐ0: 95 · MVP: 60 · P1: 27 | Mốc bàn giao: M1 (tuần 8): 97 · M2 (tuần 9–22): 58 · M4 (P1): 27
              </p>
            </div>
          </div>
          <div className="overflow-x-auto max-h-[480px] overflow-y-auto">
            <table className="w-full text-xs text-left">
              <thead className="sticky top-0 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="py-2.5 px-3">Mã</th>
                  <th className="py-2.5 px-3">Tên chức năng</th>
                  <th className="py-2.5 px-3">Nhóm (1–12)</th>
                  <th className="py-2.5 px-3">Giai đoạn</th>
                  <th className="py-2.5 px-3">Mốc bàn giao</th>
                  <th className="py-2.5 px-3">WP Lập trình</th>
                  <th className="py-2.5 px-3">Màn hình ánh xạ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {REGISTRY_CATALOG.map((item) => (
                  <tr key={item.code}>
                    <td className="py-2 px-3 font-mono font-bold whitespace-nowrap">{item.code}</td>
                    <td className="py-2 px-3">
                      {item.name}
                      {item.typeD && (
                        <span className="ml-1.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                          (Loại D)
                        </span>
                      )}
                    </td>
                    <td className="py-2 px-3">{item.group}</td>
                    <td className="py-2 px-3 font-mono whitespace-nowrap">{item.phase}</td>
                    <td className="py-2 px-3 font-mono whitespace-nowrap">{item.milestone}</td>
                    <td className="py-2 px-3 font-mono whitespace-nowrap">{item.wp_dev}</td>
                    <td className="py-2 px-3 font-mono whitespace-nowrap">
                      {item.screens.map((scr) => (
                        <button
                          key={scr}
                          type="button"
                          onClick={() => onOpenScreen(scr)}
                          className="mr-2 underline text-blue-700 dark:text-blue-400"
                        >
                          {scr}
                        </button>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'DES-10' && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-amber-600" aria-hidden="true" />
              Kế hoạch &amp; Phiếu ghi Kiểm thử Khả dụng (DES-10 · Đợt D2)
            </h2>
            <span className="px-2.5 py-1 rounded text-xs font-semibold bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200 border border-amber-300 dark:border-amber-800">
              CHỜ THỰC HIỆN VỚI 5 NGƯỜI DÙNG THẬT
            </span>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Theo nguyên tắc kiểm thử trung thực, chưa có buổi đo người dùng thật tại trường nên hệ thống không ghi khống số liệu kết quả. Dưới đây là <strong>ngưỡng mục tiêu bắt buộc (Hồ sơ 01 §9.8)</strong> và danh sách 5 vai trò cần kiểm thử trong đợt D2:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="text-xs text-slate-500">Mục tiêu hoàn thành tác vụ chính</div>
              <div className="text-xl font-bold font-mono mt-1">Yêu cầu ≥ 90%</div>
              <div className="text-xs text-amber-700 dark:text-amber-300 mt-1">Trạng thái: Chưa đo thực tế</div>
            </div>
            <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="text-xs text-slate-500">Thời gian tiếp nhận trung vị</div>
              <div className="text-xl font-bold font-mono mt-1">Yêu cầu ≤ 5 giây</div>
              <div className="text-xs text-amber-700 dark:text-amber-300 mt-1">Trạng thái: Chưa đo thực tế</div>
            </div>
            <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="text-xs text-slate-500">Số thao tác xác minh sau mở MH</div>
              <div className="text-xl font-bold font-mono mt-1">Yêu cầu ≤ 3 thao tác</div>
              <div className="text-xs text-emerald-700 dark:text-emerald-300 mt-1">UI Shell đã thiết kế đúng 3 bước</div>
            </div>
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 pt-3">
            <strong>Mẫu người dùng cần huy động (5 người):</strong> 2 Bảo vệ trực (R4) trên điện thoại 1 tay &amp; phòng trực 3m, 2 Giáo viên trực (R4), 1 Quản lý nhà trường (R5). Chi tiết kịch bản nằm tại <span className="font-mono">/docs/usability-report-DES10.md</span>.
          </div>
        </div>
      )}

      {tab === 'DES-11' && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3 text-sm">
          <h2 className="text-lg font-bold">Bộ tài sản PWA hoàn chỉnh (DES-11)</h2>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-700 dark:text-slate-300">
            <li><strong>Manifest & Service Worker:</strong> Cấu hình qua <span className="font-mono">vite-plugin-pwa</span> với <span className="font-mono">display: standalone</span>, <span className="font-mono">short_name: AnToanTH</span>.</li>
            <li><strong>Biểu tượng chuẩn:</strong> <span className="font-mono">/icon.svg</span>, <span className="font-mono">/pwa-192x192.png</span>, <span className="font-mono">/pwa-512x512.png</span>, <span className="font-mono">/pwa-maskable-512x512.png</span>, <span className="font-mono">/apple-touch-icon.png</span> (180x180).</li>
            <li><strong>Tệp âm báo:</strong> 4 tệp WAV trong <span className="font-mono">/audio/alert-level-1..4.wav</span> kết hợp Web Audio API phân biệt 4 mức.</li>
            <li><strong>Thông báo đẩy & iOS 16.4+:</strong> Cài đặt trực tiếp tại <button type="button" onClick={() => onOpenScreen('SCR-37')} className="underline text-blue-700 dark:text-blue-400 font-semibold">SCR-37</button>.</li>
          </ul>
        </div>
      )}
    </div>
  );
};
