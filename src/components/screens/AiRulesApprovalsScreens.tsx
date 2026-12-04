import React, {useState} from 'react';
import {Check, Cpu, Database, FileCheck2, ShieldAlert, Sliders, X} from 'lucide-react';
import {DualApprovalHint, FeatureActionButton} from '../CommonPrimitives';
import {AppShellContext} from './ScreenContext';
import {makeIdempotencyKey} from '../../api/client';
import {REGISTRY_CATALOG} from '../../data/registry';
import {SignalMode, SignalType} from '../../types/contract';
import {formatVnDateTime, getSignalModeLabel} from '../../utils/format';

export const Screen23ModelsAndSignals: React.FC<{ctx: AppShellContext}> = ({ctx}) => {
  const fLow = ctx.getFeature('AI-06');
  const fFull = ctx.getFeature('AI-07');
  const fDowngrade = ctx.getFeature('AI-08');
  const [selectedSignal, setSelectedSignal] = useState<SignalType>('VID-05');
  const [targetMode, setTargetMode] = useState<SignalMode>('ALERT_LOW');
  const [reason, setReason] = useState('Đạt ngưỡng đánh giá chất lượng GĐ0, đề xuất chuyển sang ALERT_LOW (Luồng F6).');
  const [stepTwoConfirm, setStepTwoConfirm] = useState(false);

  const activeFeature = targetMode === 'ALERT_FULL' ? fFull : targetMode === 'ALERT_LOW' ? fLow : fDowngrade;

  const handleSubmitModeRequest = async () => {
    await ctx.apiClient.requestSignalModeChange(
      selectedSignal,
      targetMode,
      reason,
      `${ctx.viewerName} (${ctx.role})`
    );
    await ctx.refreshData();
    setStepTwoConfirm(false);
    ctx.pushToast(`Đã tạo yêu cầu chuyển ${selectedSignal} sang ${targetMode} — chuyển tới Hộp việc cần duyệt (SCR-26).`);
    ctx.navigateScreen('SCR-26');
  };

  return (
    <div className="space-y-6">
      {/* AI Hardware & Queue Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs text-slate-500">Trạng thái AI Worker (AI-03)</div>
          <div className="text-xl font-bold font-mono mt-1 tabular-nums">GPU 74% · Hàng đợi 4 khung</div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs text-slate-500">Bật tắt loại tín hiệu (AI-04 · AI-01..02)</div>
          <div className="text-xl font-bold font-mono mt-1 tabular-nums">16 (9 Video · 7 Audio)</div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs text-slate-500">Chế độ hiện hành & Hạ cấp (DASH-09, AI-08)</div>
          <div className="text-sm font-semibold text-amber-700 dark:text-amber-400 mt-1">
            Node #2 đề xuất hạ tần suất luồng SHADOW để ưu tiên ALERT_FULL
          </div>
        </div>
      </div>

      {/* Dedicated 2-step Signal Mode Switcher (AI-04..08 & Flow F6) */}
      <section className="rounded-xl border border-blue-300 dark:border-blue-800 bg-blue-50/40 dark:bg-blue-950/20 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold flex items-center gap-2">
            <Cpu className="w-5 h-5 text-blue-600" aria-hidden="true" />
            Chuyển chế độ tín hiệu: SHADOW / ALERT_LOW (AI-06) / ALERT_FULL (AI-07)
          </h2>
          <DualApprovalHint />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold mb-1">Loại tín hiệu</label>
            <select
              value={selectedSignal}
              onChange={(e) => setSelectedSignal(e.target.value as SignalType)}
              className="w-full min-h-[44px] px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono"
            >
              {ctx.signals.map((s) => (
                <option key={s.signal_type} value={s.signal_type}>
                  {s.signal_type} ({s.signal_mode}) — {s.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Chế độ đích</label>
            <select
              value={targetMode}
              onChange={(e) => setTargetMode(e.target.value as SignalMode)}
              className="w-full min-h-[44px] px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
            >
              <option value="OFF">OFF · Tắt (AI-04)</option>
              <option value="SHADOW">SHADOW · Thử nghiệm ngầm (AI-05)</option>
              <option value="ALERT_LOW">ALERT_LOW · Cảnh báo ngưỡng thấp (AI-06)</option>
              <option value="ALERT_FULL">ALERT_FULL · Cảnh báo đầy đủ (AI-07)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Lý do & Căn cứ cổng G2</label>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full min-h-[44px] px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
            />
          </div>
        </div>

        {!stepTwoConfirm ? (
          <FeatureActionButton feature={activeFeature} onClick={() => setStepTwoConfirm(true)}>
            Bước 1/2: Xem trước tác động chuyển chế độ
          </FeatureActionButton>
        ) : (
          <div className="p-4 rounded-lg border border-amber-400 bg-amber-50 dark:bg-amber-950/50 space-y-3">
            <div className="text-sm font-semibold text-amber-950 dark:text-amber-100">
              Bước 2/2 Xác nhận gửi duyệt hai người: Chuyển <span className="font-mono">{selectedSignal}</span> sang <span className="font-mono">{targetMode}</span>?
            </div>
            <div className="flex flex-wrap gap-2">
              <FeatureActionButton feature={activeFeature} onClick={() => void handleSubmitModeRequest()}>
                Xác nhận gửi yêu cầu (cần người thứ hai duyệt)
              </FeatureActionButton>
              <button
                type="button"
                onClick={() => setStepTwoConfirm(false)}
                className="min-h-[44px] px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-semibold"
              >
                Hủy bước 2
              </button>
            </div>
          </div>
        )}
      </section>

      {/* 16 Signals Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 dark:bg-slate-950 text-xs text-slate-500 border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="py-3 px-4">Mã tín hiệu</th>
              <th className="py-3 px-4">Mô tả (Nhóm 11 Sổ đăng ký)</th>
              <th className="py-3 px-4">Mô hình (AI-01/02)</th>
              <th className="py-3 px-4">Ngưỡng KĐ</th>
              <th className="py-3 px-4">Chế độ hiện tại</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {ctx.signals.map((sig) => (
              <tr key={sig.signal_type}>
                <td className="py-2.5 px-4 font-mono text-xs font-bold">{sig.signal_type}</td>
                <td className="py-2.5 px-4 text-sm">{sig.title}</td>
                <td className="py-2.5 px-4 font-mono text-xs">{sig.model_version}</td>
                <td className="py-2.5 px-4 font-mono text-xs tabular-nums">{sig.threshold.toFixed(2)}</td>
                <td className="py-2.5 px-4 text-xs font-semibold">
                  {getSignalModeLabel(sig.signal_mode)}
                  {sig.pending_approval_id && (
                    <span className="ml-2 text-amber-700 dark:text-amber-400">(Đang chờ duyệt)</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const Screen24RulesAndThresholds: React.FC<{ctx: AppShellContext}> = ({ctx}) => {
  const fThreshold = ctx.getFeature('RULE-03');
  const fWindow = ctx.getFeature('RULE-04');
  const fReplay = ctx.getFeature('RULE-06');
  const fContext = ctx.getFeature('RULE-07');
  const riskRules = REGISTRY_CATALOG.filter((r) => r.group === '12. Quy tắc Risk Engine');

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-bold flex items-center gap-2">
            <Sliders className="w-5 h-5 text-blue-600" aria-hidden="true" />
            Quy tắc Risk Engine (R-01..R-15) & Cấu hình ngưỡng KĐ (RULE-01..07)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Theo Hồ sơ 00 §1: Giá trị ghi “KĐ” là ngưỡng khởi điểm; thay đổi ngưỡng (RULE-03) hoặc cửa sổ thời gian (RULE-04) là thao tác loại D.
          </p>
        </div>
        <DualApprovalHint />
      </div>

      {/* RULE-01..07 Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex items-center justify-between gap-2">
          <div>
            <div className="text-xs font-mono font-bold text-slate-500">RULE-02 & RULE-05</div>
            <div className="text-sm font-semibold">Phiên bản v1.0 · Chống lặp cooldown 60s</div>
          </div>
          <FeatureActionButton
            feature={fWindow}
            variant="secondary"
            onClick={() => ctx.pushToast('Đã gửi đề xuất sửa cửa sổ thời gian (RULE-04) tới SCR-26.')}
          >
            Sửa cửa sổ (Loại D)
          </FeatureActionButton>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex items-center justify-between gap-2">
          <div>
            <div className="text-xs font-mono font-bold text-slate-500">RULE-06 (MVP)</div>
            <div className="text-sm font-semibold">Kiểm tra quy tắc bằng Replay</div>
          </div>
          <FeatureActionButton
            feature={fReplay}
            variant="secondary"
            onClick={() => ctx.pushToast('Đã chạy kiểm tra quy tắc trên tập Replay mẫu (RULE-06).')}
          >
            Chạy Replay quy tắc
          </FeatureActionButton>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex items-center justify-between gap-2">
          <div>
            <div className="text-xs font-mono font-bold text-slate-500">RULE-07 & R-15 (P1)</div>
            <div className="text-sm font-semibold">Ngữ cảnh giờ học & khu vực</div>
          </div>
          <FeatureActionButton
            feature={fContext}
            variant="secondary"
            onClick={() => ctx.pushToast('Đã mở cấu hình ngữ cảnh giờ học (RULE-07).')}
          >
            Cấu hình ngữ cảnh
          </FeatureActionButton>
        </div>
      </div>

      {/* 15 Risk Engine Rules R-01..R-15 */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 dark:bg-slate-950 text-xs text-slate-500 border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="py-3 px-4">Mã quy tắc</th>
              <th className="py-3 px-4">Tên quy tắc Risk Engine (Nhóm 12 Sổ đăng ký)</th>
              <th className="py-3 px-4">Giai đoạn</th>
              <th className="py-3 px-4">Màn hình</th>
              <th className="py-3 px-4 text-right">Ngưỡng KĐ (RULE-03)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {riskRules.map((r) => (
              <tr key={r.code}>
                <td className="py-2.5 px-4 font-mono text-xs font-bold">{r.code}</td>
                <td className="py-2.5 px-4 text-sm">{r.name}</td>
                <td className="py-2.5 px-4 font-mono text-xs">{r.phase}</td>
                <td className="py-2.5 px-4 font-mono text-xs text-slate-500">{r.screens.join(', ')}</td>
                <td className="py-2.5 px-4 text-right">
                  <FeatureActionButton
                    feature={fThreshold}
                    variant="secondary"
                    onClick={() => ctx.pushToast(`Đã gửi đề xuất sửa ngưỡng ${r.code} (cần người thứ hai duyệt).`)}
                  >
                    Đề xuất đổi ngưỡng
                  </FeatureActionButton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const Screen25Keywords: React.FC<{ctx: AppShellContext}> = ({ctx}) => {
  const fKw = ctx.getFeature('AI-09');
  const [keywords, setKeywords] = useState([
    {code: 'AUD-06', label: 'Từ khóa nhóm A: kêu cứu (thử nghiệm, chỉ SHADOW)', mode: 'SHADOW'},
    {code: 'AUD-07', label: 'Từ khóa nhóm B: đe dọa nghiêm trọng (thử nghiệm, chỉ SHADOW)', mode: 'SHADOW'},
  ]);
  const [newKw, setNewKw] = useState('');

  return (
    <div className="max-w-3xl rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold">Danh mục từ khóa (AI-09, AUD-06, AUD-07)</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Giai đoạn GĐ0: Chỉ chạy thử nghiệm ở chế độ SHADOW (chưa phát cảnh báo thật).
          </p>
        </div>
        <DualApprovalHint />
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Nhập nhóm từ khóa mới..."
          value={newKw}
          onChange={(e) => setNewKw(e.target.value)}
          className="flex-1 min-h-[44px] px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
        />
        <FeatureActionButton
          feature={fKw}
          onClick={() => {
            if (!newKw.trim()) return;
            setKeywords((prev) => [...prev, {code: `KW-0${prev.length + 1}`, label: newKw.trim(), mode: 'SHADOW'}]);
            setNewKw('');
            ctx.pushToast('Đã gửi đề xuất bổ sung từ khóa (cần người thứ hai duyệt).');
          }}
        >
          Thêm (Loại D)
        </FeatureActionButton>
      </div>
      <div className="divide-y divide-slate-200 dark:divide-slate-800">
        {keywords.map((k) => (
          <div key={k.code} className="py-3 flex items-center justify-between text-sm">
            <span><strong className="font-mono mr-2">{k.code}</strong>{k.label}</span>
            <span className="font-mono text-xs text-amber-700 dark:text-amber-300">{k.mode}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const Screen26DualApprovals: React.FC<{ctx: AppShellContext}> = ({ctx}) => {
  const fAppr = ctx.getFeature('EVD-05');

  const handleDecision = async (approvalId: string, approved: boolean) => {
    await ctx.apiClient.decideApproval(
      approvalId,
      approved,
      `${ctx.viewerName} (${ctx.role})`,
      makeIdempotencyKey('apr')
    );
    await ctx.refreshData();
    ctx.pushToast(approved ? 'Đã duyệt với tư cách người thứ hai (Luồng F6/F7).' : 'Đã từ chối yêu cầu loại D.');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-bold flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-blue-600" aria-hidden="true" />
            Hộp việc cần duyệt hai người (Mọi thao tác loại D)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Nguyên tắc bốn mắt: Người duyệt thứ hai phải khác người đề xuất. Kết hợp kiểm tra vai trò R1, R2, R5.
          </p>
        </div>
        <DualApprovalHint />
      </div>

      <div className="space-y-3">
        {ctx.approvals.map((apr) => (
          <div
            key={apr.id}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-bold text-base">{apr.action_label}</div>
              <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded ${
                apr.status === 'PENDING'
                  ? 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200'
                  : apr.status === 'APPROVED'
                    ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200'
                    : 'bg-rose-100 text-rose-900 dark:bg-rose-950 dark:text-rose-200'
              }`}>
                {apr.status}
              </span>
            </div>

            <div className="text-sm text-slate-700 dark:text-slate-300">
              <strong>Lý do:</strong> {apr.reason}
            </div>
            <div className="text-xs font-mono text-slate-500 tabular-nums">
              Người đề xuất: {apr.requested_by} · Thời điểm: {formatVnDateTime(apr.requested_at)}
              {apr.second_approver && ` · Người duyệt 2: ${apr.second_approver}`}
            </div>

            {apr.status === 'PENDING' && (
              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                <FeatureActionButton
                  feature={fAppr}
                  onClick={() => void handleDecision(apr.id, true)}
                >
                  <Check className="w-4 h-4" aria-hidden="true" />
                  Duyệt (Người thứ hai)
                </FeatureActionButton>
                <FeatureActionButton
                  feature={fAppr}
                  variant="danger"
                  onClick={() => void handleDecision(apr.id, false)}
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                  Từ chối
                </FeatureActionButton>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export const Screen27StoragePolicy: React.FC<{ctx: AppShellContext}> = ({ctx}) => {
  const fStore = ctx.getFeature('STORE-01');
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <h2 className="text-base font-bold flex items-center gap-2">
          <Database className="w-5 h-5 text-blue-600" aria-hidden="true" />
          Chính sách lưu giữ dữ liệu (STORE-01, STORE-03)
        </h2>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between py-2 border-b border-slate-200 dark:border-slate-800">
            <span>Clip sự kiện SHADOW</span>
            <span className="font-mono font-bold">14 ngày</span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-200 dark:border-slate-800">
            <span>Clip cảnh báo đã xác minh (chưa gắn vụ việc)</span>
            <span className="font-mono font-bold">30 ngày</span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-200 dark:border-slate-800">
            <span>Bằng chứng vụ việc đang khóa giữ (Legal Hold)</span>
            <span className="font-mono font-bold">Không xóa tự động</span>
          </div>
        </div>
        <FeatureActionButton
          feature={fStore}
          variant="secondary"
          onClick={() => ctx.pushToast('Đã lưu chính sách lưu giữ dữ liệu mẫu.')}
        >
          Cập nhật chính sách
        </FeatureActionButton>
      </section>

      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <h3 className="text-base font-bold flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-amber-600" aria-hidden="true" />
          Dung lượng lưu trữ máy chủ trường học (STORE-02)
        </h3>
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span>Đã sử dụng: 2.1 TB / 4.0 TB (52.5%)</span>
            <span>Dự kiến còn 24 ngày</span>
          </div>
          <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div className="h-full bg-blue-700 w-[52.5%]" />
          </div>
        </div>
      </section>
    </div>
  );
};
