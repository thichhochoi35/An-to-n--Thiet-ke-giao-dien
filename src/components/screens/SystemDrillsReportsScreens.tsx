import React, {useState} from 'react';
import {
  Activity,
  Download,
  FileSpreadsheet,
  HeartPulse,
  Play,
  RefreshCw,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react';
import {DualApprovalHint, FeatureActionButton, FeatureStatusTag} from '../CommonPrimitives';
import {AppShellContext} from './ScreenContext';
import {GATES_TABLE, GROUP_SUMMARY_ORDER, REGISTRY_CATALOG} from '../../data/registry';
import {RegistryPresetId} from '../../hooks/useFeatureRegistry';
import {FeatureStatusDocument} from '../../types/contract';
import {formatVnDateTime, getFeatureStatusLabel} from '../../utils/format';

export const Screen28SystemWatchdog: React.FC<{ctx: AppShellContext}> = ({ctx}) => {
  const fSys = ctx.getFeature('SYS-01');
  const fSiren = ctx.getFeature('NOT-04');
  const isDisconnected = ctx.isSseDisconnected || fSys.status === 'DEVELOPING';
  const components = [
    {name: 'Edge Capture Gateway', status: isDisconnected ? 'Chưa kết nối (UNKNOWN)' : 'Đang giám sát', latency: '42 ms'},
    {name: 'AI Inference Cluster', status: isDisconnected ? 'Chưa kết nối (UNKNOWN)' : 'Giám sát suy giảm (Node #2 tải cao)', latency: '118 ms'},
    {name: 'Risk Engine', status: isDisconnected ? 'Chưa kết nối (UNKNOWN)' : 'Đang giám sát', latency: '19 ms'},
    {name: 'Backend API & SSE Stream', status: isDisconnected ? 'Mất kết nối / Chưa kết nối' : 'Đang giám sát', latency: '24 ms'},
    {name: 'Notification / Web Push Worker', status: isDisconnected ? 'Chưa kết nối (UNKNOWN)' : 'Đang giám sát', latency: '85 ms'},
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-bold flex items-center gap-2">
          <HeartPulse className="w-5 h-5 text-blue-600" aria-hidden="true" />
          Sức khỏe hệ thống, Watchdog & Còi cục bộ (SYS-01..09, NOT-04)
        </h2>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span>Last-Event-ID: {ctx.sseLastEventId}</span>
          <span>· Nhịp cuối: {ctx.sseSecondsSinceHeartbeat}s</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {components.map((comp) => (
          <div key={comp.name} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
            <div className="font-semibold text-sm">{comp.name}</div>
            <div className="text-xs font-medium text-slate-600 dark:text-slate-300">{comp.status}</div>
            <div className="text-xs font-mono text-slate-500 tabular-nums">Độ trễ: {comp.latency}</div>
          </div>
        ))}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="font-semibold text-sm">Còi cục bộ phòng trực (NOT-04)</div>
            <FeatureStatusTag entry={fSiren} />
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-300">
            Rơ-le còi báo động vật lý tại phòng bảo vệ cho cảnh báo Mức 1/Mức 2.
          </div>
          <FeatureActionButton
            feature={fSiren}
            variant="secondary"
            onClick={() => ctx.pushToast('Đã gửi lệnh kiểm tra thử còi cục bộ phòng trực (NOT-04).')}
          >
            Kiểm tra còi cục bộ
          </FeatureActionButton>
        </div>
      </div>
    </div>
  );
};

export const Screen29TechnicalIncidents: React.FC<{ctx: AppShellContext}> = ({ctx}) => {
  const fInc = ctx.getFeature('SYS-03');

  const handleResolve = async (id: string) => {
    await ctx.apiClient.resolveIncident(id);
    await ctx.refreshData();
    ctx.pushToast('Đã xử lý sự cố kỹ thuật và khôi phục camera/khu vực (Luồng F4).');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold flex items-center gap-2">
          <Wrench className="w-5 h-5 text-amber-600" aria-hidden="true" />
          Sự cố kỹ thuật (Tách riêng cảnh báo khẩn cấp — SYS-03)
        </h2>
      </div>

      <div className="space-y-3">
        {ctx.incidents.map((inc) => (
          <div key={inc.id} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold">{inc.code}</span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200">
                  Mức lỗi {inc.severity} · {inc.state}
                </span>
              </div>
              <div className="font-semibold text-sm">{inc.component}</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">{inc.description}</div>
              <div className="text-xs font-mono text-slate-500">Bắt đầu: {formatVnDateTime(inc.started_at)}</div>
            </div>
            {inc.state !== 'RESOLVED' && (
              <FeatureActionButton feature={fInc} onClick={() => void handleResolve(inc.id)}>
                Khôi phục & Đóng sự cố (F4)
              </FeatureActionButton>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export const Screen30Drills: React.FC<{ctx: AppShellContext}> = ({ctx}) => {
  const fDrill = ctx.getFeature('DRL-02');
  const drill = ctx.drills[0];

  if (!drill) return null;

  const startDrill = () => {
    ctx.updateDrills((prev) =>
      prev.map((d) =>
        d.id === drill.id
          ? {...d, state: 'RUNNING', started_at: new Date().toISOString()}
          : d
      )
    );
    ctx.pushToast('Đã khởi chạy kịch bản diễn tập (Luồng F8).');
  };

  const completeStep = (idx: number) => {
    ctx.updateDrills((prev) =>
      prev.map((d) => {
        if (d.id !== drill.id) return d;
        const nextSteps = d.steps.map((st, sIdx) =>
          sIdx === idx ? {...st, completed: true, actual_seconds: st.target_seconds - 1} : st
        );
        const allDone = nextSteps.every((s) => s.completed);
        return {
          ...d,
          steps: nextSteps,
          state: allDone ? 'COMPLETED' : 'RUNNING',
          completed_at: allDone ? new Date().toISOString() : undefined,
        };
      })
    );
  };

  return (
    <div className="max-w-3xl rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono text-xs text-slate-500">{drill.code} · {drill.state}</span>
          <h2 className="text-lg font-bold">{drill.title}</h2>
        </div>
        <FeatureActionButton feature={fDrill} onClick={startDrill}>
          <Play className="w-4 h-4" aria-hidden="true" />
          Chạy diễn tập (F8)
        </FeatureActionButton>
      </div>

      <p className="text-sm text-slate-600 dark:text-slate-300">{drill.scenario}</p>

      <div className="space-y-2.5">
        {drill.steps.map((st, idx) => (
          <div key={idx} className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold">Bước {idx + 1}: {st.label}</div>
              <div className="text-xs font-mono text-slate-500 tabular-nums">
                Mục tiêu: ≤ {st.target_seconds}s · Thực tế: {st.actual_seconds !== null ? `${st.actual_seconds}s` : 'Chưa ghi nhận'}
              </div>
            </div>
            <FeatureActionButton
              feature={fDrill}
              variant={st.completed ? 'secondary' : 'primary'}
              onClick={() => completeStep(idx)}
            >
              {st.completed ? 'Đã hoàn thành' : 'Ghi nhận hoàn thành'}
            </FeatureActionButton>
          </div>
        ))}
      </div>
    </div>
  );
};

export const Screen31Reports: React.FC<{ctx: AppShellContext}> = ({ctx}) => {
  const fRep = ctx.getFeature('REP-01');
  const fCaseStat = ctx.getFeature('CASE-11');
  const fDashAlertStat = ctx.getFeature('DASH-10');
  const fDashHotspot = ctx.getFeature('DASH-11');
  const [dateRange, setDateRange] = useState('01/11/2026 – 03/12/2026 (+07:00)');

  return (
    <div className="space-y-5">
      {/* Mandatory time range & scope header, NO individual/class ranking (Hồ sơ 01 §5.8) */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-semibold text-slate-500">Khoảng thời gian & Phạm vi dữ liệu bắt buộc (Đặc tả 7.7)</div>
          <div className="text-sm font-mono font-bold mt-0.5">{dateRange} · Phạm vi: Toàn bộ 5 khu vực trường học (Tổng hợp ẩn danh, không xếp hạng cá nhân/lớp)</div>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="min-h-[40px] px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-mono"
          >
            <option>01/11/2026 – 03/12/2026 (+07:00)</option>
            <option>25/11/2026 – 03/12/2026 (+07:00)</option>
          </select>
          <FeatureActionButton feature={fRep} variant="secondary" onClick={() => ctx.pushToast('Đã xuất báo cáo tổng hợp mẫu (REP-10, REP-11).')}>
            <Download className="w-4 h-4" aria-hidden="true" />
            Xuất báo cáo
          </FeatureActionButton>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-slate-500">Thống kê cảnh báo (DASH-10, REP-01..02)</span>
            <FeatureStatusTag entry={fDashAlertStat} />
          </div>
          <div className="text-2xl font-bold font-mono mt-1 tabular-nums">18 cảnh báo / 30 ngày</div>
          <div className="text-xs text-slate-500">Mức 1: 2 · Mức 2: 5 · Mức 3: 7 · Mức 4: 4</div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-slate-500">Thống kê vụ việc (CASE-11, REP-05)</span>
            <FeatureStatusTag entry={fCaseStat} />
          </div>
          <div className="text-2xl font-bold font-mono mt-1 tabular-nums">64% xác nhận · 4.2s</div>
          <div className="text-xs text-slate-500">Thời gian tiếp nhận trung vị (REP-06) · 3 vụ việc đã đóng</div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-slate-500">Điểm nóng khu vực (DASH-11, REP-03, REP-07)</span>
            <FeatureStatusTag entry={fDashHotspot} />
          </div>
          <div className="text-2xl font-bold font-mono mt-1 tabular-nums">Cổng chính &amp; Hành lang A</div>
          <div className="text-xs text-slate-500">Tổng hợp ẩn danh theo khu vực, không gắn danh tính</div>
        </div>
      </div>
    </div>
  );
};

export const Screen32UsersAndRoles: React.FC<{ctx: AppShellContext}> = ({ctx}) => {
  const fUser = ctx.getFeature('USER-01');
  const fRevoke = ctx.getFeature('USER-05');
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-bold flex items-center gap-2">
          <Users className="w-5 h-5 text-blue-600" aria-hidden="true" />
          Người dùng, vai trò, phân quyền R1–R7 &amp; Thu hồi phiên (USER-01..03, USER-05)
        </h2>
        <FeatureActionButton feature={fUser} onClick={() => ctx.pushToast('Mở biểu mẫu tạo tài khoản mẫu.')}>
          Thêm tài khoản
        </FeatureActionButton>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 dark:bg-slate-950 text-xs text-slate-500 border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="py-3 px-4">Họ tên</th>
              <th className="py-3 px-4">Tên đăng nhập</th>
              <th className="py-3 px-4">Vai trò</th>
              <th className="py-3 px-4">Đăng nhập gần nhất</th>
              <th className="py-3 px-4">Số phiên</th>
              <th className="py-3 px-4 text-right">Phiên đăng nhập (USER-05)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {ctx.users.map((u) => (
              <tr key={u.id}>
                <td className="py-3 px-4 font-semibold">{u.display_name}</td>
                <td className="py-3 px-4 font-mono text-xs">{u.username}</td>
                <td className="py-3 px-4 text-xs font-semibold">{u.role} · {u.role_title}</td>
                <td className="py-3 px-4 font-mono text-xs tabular-nums">{formatVnDateTime(u.last_login_at)}</td>
                <td className="py-3 px-4 font-mono text-xs tabular-nums">{u.sessions_count}</td>
                <td className="py-3 px-4 text-right">
                  <FeatureActionButton
                    feature={fRevoke}
                    variant="secondary"
                    onClick={() => ctx.pushToast(`Đã thu hồi toàn bộ ${u.sessions_count} phiên của ${u.username} (USER-05).`)}
                  >
                    Thu hồi phiên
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

export const Screen33AuditLogs: React.FC<{ctx: AppShellContext}> = ({ctx}) => {
  return (
    <div className="space-y-4">
      <h2 className="text-base font-bold flex items-center gap-2">
        <ShieldCheck className="w-5 h-5 text-blue-600" aria-hidden="true" />
        Nhật ký kiểm toán và truy cập bằng chứng (SYS-05, EVD-03)
      </h2>
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 dark:bg-slate-950 text-xs text-slate-500 border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="py-3 px-4">Thời gian (+07:00)</th>
              <th className="py-3 px-4">Người thực hiện</th>
              <th className="py-3 px-4">Hành động</th>
              <th className="py-3 px-4">Đối tượng</th>
              <th className="py-3 px-4">Trace ID</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-mono text-xs tabular-nums">
            {ctx.auditLogs.map((log) => (
              <tr key={log.id}>
                <td className="py-3 px-4">{formatVnDateTime(log.at)}</td>
                <td className="py-3 px-4 font-sans font-semibold">{log.actor} ({log.role})</td>
                <td className="py-3 px-4">{log.action}</td>
                <td className="py-3 px-4 font-sans">{log.target}</td>
                <td className="py-3 px-4 text-slate-500">{log.trace_id}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const Screen34EvidenceDownloads: React.FC<{ctx: AppShellContext}> = ({ctx}) => {
  const fEvd = ctx.getFeature('EVD-05');
  const [reason, setReason] = useState('Phục vụ báo cáo nội bộ và rà soát quy trình xử lý sự việc.');

  const handleRequestDownload = async () => {
    await ctx.apiClient.requestEvidenceDownload(
      'evd-001',
      'ALT-20261202-001',
      reason,
      `${ctx.viewerName} (${ctx.role})`
    );
    await ctx.refreshData();
    ctx.pushToast('Đã tạo yêu cầu tải clip (Loại D) — cần người thứ hai duyệt tại SCR-26.');
  };

  return (
    <div className="space-y-5">
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold">Tạo yêu cầu tải clip bằng chứng (EVD-05 · Luồng F7)</h2>
          <DualApprovalHint />
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="flex-1 min-h-[44px] px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
          />
          <FeatureActionButton feature={fEvd} onClick={() => void handleRequestDownload()}>
            Gửi yêu cầu tải (Loại D)
          </FeatureActionButton>
        </div>
      </section>

      <div className="space-y-3">
        {ctx.downloadRequests.map((req) => (
          <div key={req.id} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="font-mono text-xs font-bold">{req.evidence_id} · Tham chiếu {req.case_or_alert_ref}</div>
              <div className="text-sm">{req.reason}</div>
              <div className="text-xs font-mono text-slate-500">Hình mờ đính kèm: {req.watermark_preview}</div>
            </div>
            {req.approval_status === 'APPROVED' ? (
              <FeatureActionButton
                feature={fEvd}
                onClick={() => ctx.pushToast(`Đang tải clip ${req.evidence_id} kèm hình mờ động.`)}
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                Tải clip có hình mờ
              </FeatureActionButton>
            ) : (
              <button
                type="button"
                onClick={() => ctx.navigateScreen('SCR-26')}
                className="min-h-[44px] px-4 py-2 rounded-lg border border-amber-400 text-amber-800 dark:text-amber-300 text-xs font-semibold"
              >
                Chờ người thứ hai duyệt (Mở SCR-26)
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export const Screen35FeatureRegistry: React.FC<{ctx: AppShellContext}> = ({ctx}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [groupFilter, setGroupFilter] = useState<string>('ALL');
  const [phaseFilter, setPhaseFilter] = useState<string>('ALL');
  const [jsonText, setJsonText] = useState('');
  const [jsonError, setJsonError] = useState<string | null>(null);

  const enriched = REGISTRY_CATALOG.map((seed) => ({
    seed,
    entry: ctx.getFeature(seed.code),
  }));

  const items = enriched.filter(({seed, entry}) => {
    const q = search.trim().toLowerCase();
    const matchText =
      !q ||
      seed.code.toLowerCase().includes(q) ||
      seed.name.toLowerCase().includes(q) ||
      seed.wp_dev.toLowerCase().includes(q);
    const matchStatus = statusFilter === 'ALL' ? true : entry.status === statusFilter;
    const matchGroup = groupFilter === 'ALL' ? true : seed.group === groupFilter;
    const matchPhase = phaseFilter === 'ALL' ? true : seed.phase === phaseFilter;
    return matchText && matchStatus && matchGroup && matchPhase;
  });

  const calcStats = (rows: typeof enriched) => {
    const counts = {
      total: rows.length,
      DEVELOPING: 0,
      READY_FOR_TEST: 0,
      ACCEPTED: 0,
      LIVE: 0,
      LOCKED: 0,
    };
    for (const r of rows) {
      counts[r.entry.status] += 1;
    }
    const acceptedOrAbove = counts.ACCEPTED + counts.LIVE;
    const pct = counts.total > 0 ? ((acceptedOrAbove / counts.total) * 100).toFixed(2).replace('.', ',') : '0,00';
    return {...counts, pct};
  };

  const groupRows = GROUP_SUMMARY_ORDER.map((g) => ({
    label: g.group,
    ...calcStats(enriched.filter((x) => x.seed.group === g.group)),
  }));

  const phaseRows = (['GĐ0', 'MVP', 'P1'] as const).map((phase) => ({
    label: phase,
    ...calcStats(enriched.filter((x) => x.seed.phase === phase)),
  }));

  const milestoneRows = (['M1 (tuần 8)', 'M2 (tuần 9–22)', 'M4 (P1)'] as const).map((milestone) => ({
    label: milestone,
    ...calcStats(enriched.filter((x) => x.seed.milestone === milestone)),
  }));

  const totalStats = calcStats(enriched);

  const handleApplyJson = () => {
    try {
      const parsed = JSON.parse(jsonText) as FeatureStatusDocument;
      if (!parsed || !Array.isArray(parsed.features)) {
        throw new Error('JSON phải có mảng features[] hợp lệ.');
      }
      ctx.applyJsonDocument(parsed);
      setJsonError(null);
      ctx.pushToast('Đã nạp feature-status.json mới — toàn bộ giao diện tự cập nhật hành vi không cần sửa mã.');
    } catch (err) {
      setJsonError(err instanceof Error ? err.message : 'Lỗi phân tích JSON.');
    }
  };

  const handleExportJson = () => {
    const payload = {
      version: 1,
      generated_at: new Date().toISOString(),
      build: ctx.featureDoc.build || 'unreleased',
      features: enriched.map(({seed, entry}) => ({
        code: seed.code,
        name: seed.name,
        group: seed.group,
        phase: seed.phase,
        status: entry.status,
        since: entry.since ?? null,
        note: entry.note ?? '',
      })),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {type: 'application/json;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'feature-status.json';
    link.click();
    URL.revokeObjectURL(url);
    ctx.pushToast('Đã xuất tệp feature-status.json theo đúng lược đồ export_feature_status.py.');
  };

  const applyPreset = (preset: RegistryPresetId) => {
    ctx.applyPreset(preset);
    ctx.pushToast(`Đã chuyển Sổ trạng thái bằng JSON sang cấu hình: ${preset}`);
  };

  return (
    <div className="space-y-6">
      {/* Status Distribution Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5">
          <div className="text-xs text-slate-500">Tổng Sổ đăng ký</div>
          <div className="text-2xl font-bold font-mono mt-1 tabular-nums">{totalStats.total}</div>
        </div>
        {(
          [
            ['DEVELOPING', 'Đang phát triển'],
            ['READY_FOR_TEST', 'Sẵn sàng thử'],
            ['ACCEPTED', 'Đã nghiệm thu'],
            ['LIVE', 'Đang vận hành'],
            ['LOCKED', 'Tạm khóa'],
          ] as const
        ).map(([key, label]) => (
          <div key={key} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5">
            <div className="text-xs text-slate-500">{label}</div>
            <div className="text-2xl font-bold font-mono mt-1 tabular-nums">{ctx.featureCounts[key] ?? 0}</div>
          </div>
        ))}
      </div>

      {/* QLDA JSON Switching Controls (Hồ sơ 01 §6 & §9.4) */}
      <section className="rounded-xl border border-blue-300 dark:border-blue-800 bg-blue-50/40 dark:bg-blue-950/20 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-blue-600" aria-hidden="true" />
              Sổ đăng ký &amp; Kiểm thử feature-status.json (182 mã · Không sửa mã nguồn)
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Build: <span className="font-mono">{ctx.featureDoc.build}</span> · Đồng bộ mỗi 60s và qua sự kiện <span className="font-mono">feature.status</span>.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Xuất feature-status.json
            </button>
            <button
              type="button"
              onClick={() => ctx.reloadFromDisk()}
              className="min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              Nạp lại tệp mặc định
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => applyPreset('DEFAULT_DEVELOPING')}
            className="min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold"
          >
            1. Mặc định (182 DEVELOPING)
          </button>
          <button
            type="button"
            onClick={() => applyPreset('GD0_TEST')}
            className="min-h-[40px] px-3 py-1.5 rounded-lg border border-indigo-300 dark:border-indigo-700 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-900 dark:text-indigo-200 text-xs font-semibold"
          >
            2. JSON GĐ0 (95 READY_FOR_TEST)
          </button>
          <button
            type="button"
            onClick={() => applyPreset('MIXED_5_STATES')}
            className="min-h-[40px] px-3 py-1.5 rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200 text-xs font-semibold"
          >
            3. JSON hỗn hợp đủ 5 trạng thái
          </button>
          <button
            type="button"
            onClick={() => applyPreset('ALL_LIVE_DEMO')}
            className="min-h-[40px] px-3 py-1.5 rounded-lg bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800"
          >
            4. JSON LIVE (Chạy thử trọn 8 luồng F1–F8)
          </button>
        </div>

        <details className="text-xs">
          <summary className="cursor-pointer font-semibold text-blue-700 dark:text-blue-400">
            Dán hoặc tải lên tệp feature-status.json tùy chỉnh
          </summary>
          <div className="mt-3 space-y-2">
            <textarea
              rows={5}
              placeholder='{"version":1,"generated_at":"2026-12-03T08:27:59+00:00","build":"unreleased","features":[{"code":"ALT-04","name":"Tiếp nhận","group":"3. Sự kiện, cảnh báo, thông báo","phase":"MVP","status":"LIVE","since":null,"note":""}]}'
              value={jsonText}
              onChange={(e) => setJsonText(e.target.value)}
              className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono text-xs"
            />
            {jsonError && <div className="text-red-600 font-semibold">{jsonError}</div>}
            <button
              type="button"
              onClick={handleApplyJson}
              className="min-h-[40px] px-4 py-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold"
            >
              Áp dụng JSON ngay
            </button>
          </div>
        </details>
      </section>

      {/* Summary Tables matching Registry_Chuc_nang.pdf p.8 */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 font-bold text-sm">
            Tổng hợp 12 nhóm chức năng (182 mã)
          </div>
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 dark:bg-slate-950 text-slate-500 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="py-2 px-3">Nhóm</th>
                <th className="py-2 px-2 text-right">Tổng</th>
                <th className="py-2 px-2 text-right">Đang PT</th>
                <th className="py-2 px-2 text-right">Thử</th>
                <th className="py-2 px-2 text-right">NT</th>
                <th className="py-2 px-2 text-right">VH</th>
                <th className="py-2 px-2 text-right">Khóa</th>
                <th className="py-2 px-3 text-right">Tỷ lệ NT+</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-mono tabular-nums">
              {groupRows.map((row) => (
                <tr key={row.label}>
                  <td className="py-1.5 px-3 font-sans font-medium">{row.label}</td>
                  <td className="py-1.5 px-2 text-right font-bold">{row.total}</td>
                  <td className="py-1.5 px-2 text-right">{row.DEVELOPING}</td>
                  <td className="py-1.5 px-2 text-right">{row.READY_FOR_TEST}</td>
                  <td className="py-1.5 px-2 text-right">{row.ACCEPTED}</td>
                  <td className="py-1.5 px-2 text-right">{row.LIVE}</td>
                  <td className="py-1.5 px-2 text-right">{row.LOCKED}</td>
                  <td className="py-1.5 px-3 text-right">{row.pct}%</td>
                </tr>
              ))}
              <tr className="bg-slate-50 dark:bg-slate-950 font-bold">
                <td className="py-2 px-3 font-sans">Tổng</td>
                <td className="py-2 px-2 text-right">{totalStats.total}</td>
                <td className="py-2 px-2 text-right">{totalStats.DEVELOPING}</td>
                <td className="py-2 px-2 text-right">{totalStats.READY_FOR_TEST}</td>
                <td className="py-2 px-2 text-right">{totalStats.ACCEPTED}</td>
                <td className="py-2 px-2 text-right">{totalStats.LIVE}</td>
                <td className="py-2 px-2 text-right">{totalStats.LOCKED}</td>
                <td className="py-2 px-3 text-right">{totalStats.pct}%</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="space-y-4">
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 font-bold text-sm">
              Phân bổ theo Giai đoạn &amp; Mốc bàn giao lập trình
            </div>
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 dark:bg-slate-950 text-slate-500 border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="py-2 px-3">Phân loại</th>
                  <th className="py-2 px-2 text-right">Tổng</th>
                  <th className="py-2 px-2 text-right">Đang PT</th>
                  <th className="py-2 px-2 text-right">Thử</th>
                  <th className="py-2 px-2 text-right">NT+</th>
                  <th className="py-2 px-3 text-right">Tỷ lệ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-mono tabular-nums">
                {phaseRows.map((row) => (
                  <tr key={row.label}>
                    <td className="py-1.5 px-3 font-sans font-semibold">Giai đoạn: {row.label}</td>
                    <td className="py-1.5 px-2 text-right font-bold">{row.total}</td>
                    <td className="py-1.5 px-2 text-right">{row.DEVELOPING}</td>
                    <td className="py-1.5 px-2 text-right">{row.READY_FOR_TEST}</td>
                    <td className="py-1.5 px-2 text-right">{row.ACCEPTED + row.LIVE}</td>
                    <td className="py-1.5 px-3 text-right">{row.pct}%</td>
                  </tr>
                ))}
                {milestoneRows.map((row) => (
                  <tr key={row.label} className="bg-slate-50/40 dark:bg-slate-950/30">
                    <td className="py-1.5 px-3 font-sans font-semibold">Mốc: {row.label}</td>
                    <td className="py-1.5 px-2 text-right font-bold">{row.total}</td>
                    <td className="py-1.5 px-2 text-right">{row.DEVELOPING}</td>
                    <td className="py-1.5 px-2 text-right">{row.READY_FOR_TEST}</td>
                    <td className="py-1.5 px-2 text-right">{row.ACCEPTED + row.LIVE}</td>
                    <td className="py-1.5 px-3 text-right">{row.pct}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 font-bold text-sm">
              Bảng Cổng nghiệm thu (G-1 đến G3)
            </div>
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 dark:bg-slate-950 text-slate-500 border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="py-2 px-3">Cổng / Mốc</th>
                  <th className="py-2 px-3">Điều kiện qua cổng</th>
                  <th className="py-2 px-3">Người duyệt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {GATES_TABLE.map((gate) => (
                  <tr key={gate.gate}>
                    <td className="py-2 px-3 font-mono font-bold whitespace-nowrap">{gate.gate} · {gate.milestone}</td>
                    <td className="py-2 px-3 text-slate-700 dark:text-slate-300">
                      <div>{gate.criteria}</div>
                      <div className="text-[11px] font-mono text-slate-500 mt-0.5">Bằng chứng: {gate.evidence}</div>
                    </td>
                    <td className="py-2 px-3 font-semibold">{gate.approver}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Search & Feature Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="search"
          placeholder="Tìm mã chức năng, tên hoặc gói WP-DEV..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 min-w-[220px] min-h-[44px] px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
        />
        <select
          value={groupFilter}
          onChange={(e) => setGroupFilter(e.target.value)}
          className="min-h-[44px] px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
        >
          <option value="ALL">Tất cả 12 nhóm (182)</option>
          {GROUP_SUMMARY_ORDER.map((g) => (
            <option key={g.group} value={g.group}>
              {g.group} ({g.expectedCount})
            </option>
          ))}
        </select>
        <select
          value={phaseFilter}
          onChange={(e) => setPhaseFilter(e.target.value)}
          className="min-h-[44px] px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
        >
          <option value="ALL">Tất cả giai đoạn</option>
          <option value="GĐ0">GĐ0 (95)</option>
          <option value="MVP">MVP (60)</option>
          <option value="P1">P1 (27)</option>
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="min-h-[44px] px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
        >
          <option value="ALL">Tất cả trạng thái</option>
          <option value="DEVELOPING">DEVELOPING (Đang phát triển)</option>
          <option value="READY_FOR_TEST">READY_FOR_TEST (Sẵn sàng thử)</option>
          <option value="ACCEPTED">ACCEPTED (Đã nghiệm thu)</option>
          <option value="LIVE">LIVE (Đang vận hành)</option>
          <option value="LOCKED">LOCKED (Tạm khóa)</option>
        </select>
      </div>

      <div className="text-xs font-mono text-slate-500">
        Đang hiển thị {items.length} / {REGISTRY_CATALOG.length} mã chức năng
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 dark:bg-slate-950 text-xs text-slate-500 border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="py-3 px-4">Mã</th>
              <th className="py-3 px-4">Tên chức năng</th>
              <th className="py-3 px-4">Nhóm (1–12)</th>
              <th className="py-3 px-4">Giai đoạn</th>
              <th className="py-3 px-4">Mốc bàn giao</th>
              <th className="py-3 px-4">WP Lập trình</th>
              <th className="py-3 px-4">Màn hình</th>
              <th className="py-3 px-4">Trạng thái (JSON)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {items.map(({seed, entry}) => (
              <tr key={seed.code} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                <td className="py-2.5 px-4 font-mono text-xs font-bold whitespace-nowrap">{seed.code}</td>
                <td className="py-2.5 px-4 text-sm">
                  {seed.name}
                  {seed.typeD && (
                    <span className="ml-2 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                      (Loại D)
                    </span>
                  )}
                </td>
                <td className="py-2.5 px-4 text-xs">{seed.group}</td>
                <td className="py-2.5 px-4 font-mono text-xs whitespace-nowrap">{seed.phase}</td>
                <td className="py-2.5 px-4 font-mono text-xs whitespace-nowrap">{seed.milestone}</td>
                <td className="py-2.5 px-4 font-mono text-xs whitespace-nowrap">{seed.wp_dev}</td>
                <td className="py-2.5 px-4 font-mono text-xs whitespace-nowrap">
                  {seed.screens.map((scr) => (
                    <button
                      key={scr}
                      type="button"
                      onClick={() => ctx.navigateScreen(scr)}
                      className="mr-1.5 underline text-blue-700 dark:text-blue-400"
                    >
                      {scr}
                    </button>
                  ))}
                </td>
                <td className="py-2.5 px-4 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold">{getFeatureStatusLabel(entry.status)}</span>
                    <FeatureStatusTag entry={entry} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const ScreenIconMap = {Activity};
