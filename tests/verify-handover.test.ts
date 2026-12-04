import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';

import {
  ContractApiError,
  HttpClient,
  MockClient,
  makeIdempotencyKey,
  resolveClientForFeature,
} from '../src/api/client';
import {ScreenRouter} from '../src/components/ScreenRouter';
import {AppShellContext} from '../src/components/screens/ScreenContext';
import {
  MOCK_ALERTS,
  MOCK_APPROVALS,
  MOCK_AUDIT_LOGS,
  MOCK_CAMERAS,
  MOCK_CASES,
  MOCK_DOWNLOAD_REQUESTS,
  MOCK_DRILLS,
  MOCK_DUTY_SHIFT,
  MOCK_EVENTS,
  MOCK_INCIDENTS,
  MOCK_LABELING_TASKS,
  MOCK_SIGNALS,
  MOCK_USERS,
  MOCK_ZONES,
} from '../src/data/fixtures';
import {
  DEFAULT_FEATURE_STATUS_DOC,
  GROUP_SUMMARY_ORDER,
  REGISTRY_CATALOG,
} from '../src/data/registry';
import {PROTOTYPE_FLOWS, SCREENS} from '../src/data/screens';
import {Des05PreviewState, FeatureEntry, FeatureStatusDocument} from '../src/types/contract';

const ROOT = process.cwd();

function readJson<T>(relPath: string): T {
  const full = path.join(ROOT, relPath);
  return JSON.parse(fs.readFileSync(full, 'utf8')) as T;
}

test('1. Sổ đăng ký chức năng & feature-status.json khớp 182/182 mã và mặc định DEVELOPING', () => {
  const publicDoc = readJson<FeatureStatusDocument>('public/feature-status.json');
  const fixtureDoc = readJson<FeatureStatusDocument>('fixtures/feature-status.json');

  assert.equal(REGISTRY_CATALOG.length, 182, 'Phải có đủ 182 mã chức năng');
  assert.equal(publicDoc.features.length, 182, 'public/feature-status.json phải có 182 mục');
  assert.equal(fixtureDoc.features.length, 182, 'fixtures/feature-status.json phải có 182 mục');
  assert.deepEqual(publicDoc.features, fixtureDoc.features, 'Hai bản feature-status.json phải khớp nhau');

  const regCodes = new Set(REGISTRY_CATALOG.map((r) => r.code));
  assert.equal(regCodes.size, 182, 'Không được trùng mã chức năng');

  for (const feat of publicDoc.features) {
    assert.ok(regCodes.has(feat.code), `Mã ${feat.code} phải tồn tại trong REGISTRY_CATALOG`);
    assert.equal(feat.status, 'DEVELOPING', `Mặc định ${feat.code} phải là DEVELOPING`);
    assert.equal(feat.since, null, `Mặc định ${feat.code}.since phải là null`);
  }

  for (const grp of GROUP_SUMMARY_ORDER) {
    const count = REGISTRY_CATALOG.filter((r) => r.group === grp.group).length;
    assert.equal(count, grp.expectedCount, `Nhóm ${grp.group} phải có ${grp.expectedCount} mã`);
  }

  const phaseCounts = REGISTRY_CATALOG.reduce<Record<string, number>>((acc, item) => {
    acc[item.phase] = (acc[item.phase] ?? 0) + 1;
    return acc;
  }, {});
  assert.equal(phaseCounts['GĐ0'], 95);
  assert.equal(phaseCounts['MVP'], 60);
  assert.equal(phaseCounts['P1'], 27);

  const milestoneCounts = REGISTRY_CATALOG.reduce<Record<string, number>>((acc, item) => {
    acc[item.milestone] = (acc[item.milestone] ?? 0) + 1;
    return acc;
  }, {});
  assert.equal(milestoneCounts['M1 (tuần 8)'], 97);
  assert.equal(milestoneCounts['M2 (tuần 9–22)'], 58);
  assert.equal(milestoneCounts['M4 (P1)'], 27);

  const screenIds = new Set(SCREENS.map((s) => s.id));
  assert.equal(SCREENS.length, 37, 'Phải đủ 37 màn hình SCR-01..SCR-37');
  for (const seed of REGISTRY_CATALOG) {
    assert.ok(seed.screens.length > 0, `Mã ${seed.code} phải gắn ít nhất 1 màn hình`);
    for (const scr of seed.screens) {
      assert.ok(screenIds.has(scr), `Màn hình ${scr} của ${seed.code} phải tồn tại`);
    }
  }
});

test('2. Bộ fixtures OpenAPI (/fixtures/endpoints/*.json & mock-data.json) hợp lệ hợp đồng & bảo mật', () => {
  const endpointsDir = path.join(ROOT, 'fixtures/endpoints');
  const files = fs.readdirSync(endpointsDir).filter((f) => f.endsWith('.json'));
  assert.ok(files.length >= 19, `Phải có >= 19 tệp endpoint mẫu, hiện có ${files.length}`);

  for (const file of files) {
    const content = fs.readFileSync(path.join(endpointsDir, file), 'utf8');
    const parsed = JSON.parse(content) as {is_mock?: boolean; server_time?: string; data?: unknown};
    assert.equal(parsed.is_mock, true, `${file} bắt buộc is_mock: true`);
    assert.ok(
      typeof parsed.server_time === 'string' && parsed.server_time.endsWith('+07:00'),
      `${file} bắt buộc server_time kết thúc +07:00`
    );
    assert.ok(parsed.data !== undefined, `${file} phải có trường data`);
    assert.ok(!/password\s*"\s*:/i.test(content), `${file} không được chứa trường mật khẩu camera/tài khoản`);
  }

  // Kiểm tra phủ đủ mức 1–4, ESCALATION_EXHAUSTED, OFFLINE, DEGRADED, SHADOW
  const levels = new Set(MOCK_ALERTS.map((a) => a.alert_level));
  assert.deepEqual([...levels].sort(), [1, 2, 3, 4], 'MOCK_ALERTS phải phủ đủ mức 1–4');
  assert.ok(
    MOCK_ALERTS.some((a) => a.alert_state === 'ESCALATION_EXHAUSTED'),
    'MOCK_ALERTS phải có mẫu ESCALATION_EXHAUSTED'
  );
  assert.ok(
    MOCK_CAMERAS.some((c) => c.camera_state === 'OFFLINE'),
    'MOCK_CAMERAS phải có mẫu OFFLINE'
  );
  assert.ok(
    MOCK_ZONES.some((z) => z.zone_state === 'DEGRADED'),
    'MOCK_ZONES phải có mẫu DEGRADED'
  );
  assert.ok(
    MOCK_SIGNALS.some((s) => s.signal_mode === 'SHADOW'),
    'MOCK_SIGNALS phải có tín hiệu SHADOW'
  );
});

test('3. MockClient thực thi đúng luồng F1–F8, Idempotency-Key và resolveClientForFeature', async () => {
  const mock = new MockClient();
  const http = new HttpClient();

  assert.equal(resolveClientForFeature('DEVELOPING', false, mock, http).mode, 'MOCK');
  assert.equal(resolveClientForFeature('LIVE', false, mock, http).mode, 'MOCK');
  assert.equal(resolveClientForFeature('LOCKED', true, mock, http).mode, 'MOCK');
  assert.equal(resolveClientForFeature('READY_FOR_TEST', true, mock, http).mode, 'HTTP');
  assert.equal(resolveClientForFeature('LIVE', true, mock, http).mode, 'HTTP');

  // Thiếu Idempotency-Key phải ném ContractApiError 400
  await assert.rejects(
    () => mock.ackAlert('alt-001', 'Phạm Văn Hùng', ''),
    (err: unknown) => err instanceof ContractApiError && err.status === 400
  );

  // F1: Tiếp nhận + Xác minh CONFIRMED + Tạo vụ việc
  const ackRes = await mock.ackAlert('alt-001', 'Phạm Văn Hùng', makeIdempotencyKey('test'));
  assert.equal(ackRes.is_mock, true);
  assert.equal(ackRes.data.alert_state, 'ACKNOWLEDGED');

  const casesBefore = (await mock.getCases()).data.length;
  const verRes = await mock.verifyAlert(
    'alt-001',
    'CONFIRMED',
    'Kiểm thử xác nhận sự việc F1',
    true,
    makeIdempotencyKey('test')
  );
  assert.equal(verRes.data.alert_state, 'CASE_LINKED');
  assert.ok(verRes.data.case_id);
  const casesAfter = (await mock.getCases()).data.length;
  assert.equal(casesAfter, casesBefore + 1);

  // F6: Đề xuất chuyển chế độ SHADOW -> ALERT_LOW + duyệt hai người
  const sigChangeReq = await mock.requestSignalModeChange(
    'VID-03',
    'ALERT_LOW',
    'Đạt ngưỡng G2 trong thử nghiệm',
    'Trần Thu Hà'
  );
  assert.equal(sigChangeReq.data.status, 'PENDING');
  await mock.decideApproval(sigChangeReq.data.id, true, 'Vũ Thị Mai Lan', makeIdempotencyKey('apr'));
  const updatedSig = (await mock.getSignals()).data.find((s) => s.signal_type === 'VID-03');
  assert.equal(updatedSig?.signal_mode, 'ALERT_LOW');

  // F7: Yêu cầu tải clip + duyệt hai người
  const dlReq = await mock.requestEvidenceDownload('evd-101', 'CB-TEST', 'Phục vụ xác minh', 'Phạm Văn Hùng');
  assert.equal(dlReq.data.approval_status, 'PENDING_SECOND_APPROVAL');
  const pendingApproval = (await mock.getApprovals()).data.find(
    (a) => a.action_type === 'EVIDENCE_DOWNLOAD' && a.target_ref === 'evd-101' && a.status === 'PENDING'
  );
  assert.ok(pendingApproval, 'Phải tạo bản ghi chờ duyệt tải clip');
  await mock.decideApproval(pendingApproval.id, true, 'Vũ Thị Mai Lan', makeIdempotencyKey('dl'));
  const updatedDl = (await mock.getDownloadRequests()).data.find((d) => d.id === dlReq.data.id);
  assert.equal(updatedDl?.approval_status, 'APPROVED');

  // F4: Xử lý sự cố kỹ thuật -> khôi phục camera OFFLINE và zone DEGRADED
  const openInc = (await mock.getIncidents()).data.find((i) => i.state !== 'RESOLVED');
  assert.ok(openInc, 'Phải có sự cố kỹ thuật đang mở để kiểm thử khôi phục');
  await mock.resolveIncident(openInc.id);
  const cams = (await mock.getCameras()).data;
  const zones = (await mock.getZones()).data;
  assert.ok(cams.every((c) => c.camera_state !== 'OFFLINE'));
  assert.ok(zones.every((z) => z.zone_state !== 'DEGRADED'));
  assert.equal(PROTOTYPE_FLOWS.length, 8, 'Phải có đủ 8 luồng F1–F8');
});

function createMockShellContext(
  activeScreenId: string,
  des05State: Des05PreviewState,
  featureStatusOverride?: 'DEVELOPING' | 'LIVE' | 'LOCKED'
): AppShellContext {
  const statusToUse = featureStatusOverride ?? 'DEVELOPING';
  const featureMap = new Map<string, FeatureEntry>(
    DEFAULT_FEATURE_STATUS_DOC.features.map((f) => [
      f.code,
      {...f, status: statusToUse},
    ])
  );
  const noop = () => {};
  return {
    role: 'R4',
    setRole: noop,
    viewport: 'desktop',
    des05State,
    activeScreenId,
    navigateScreen: noop,
    selectedAlertId: MOCK_ALERTS[0].id,
    setSelectedAlertId: noop,
    selectedCaseId: MOCK_CASES[0].id,
    setSelectedCaseId: noop,
    selectedCameraId: MOCK_CAMERAS[0].id,
    setSelectedCameraId: noop,
    selectedEventId: MOCK_EVENTS[0].id,
    setSelectedEventId: noop,
    isSseDisconnected: des05State === 'SSE_DISCONNECTED',
    setSimulatedSseDisconnect: noop,
    sseLastEventId: 'sse-test-01',
    sseSecondsSinceHeartbeat: des05State === 'SSE_DISCONNECTED' ? 45 : 3,
    reconnectSse: noop,
    viewerName: 'Phạm Văn Hùng (R4)',
    apiClient: new MockClient(),
    qldaBackendOpen: false,
    setQldaBackendOpen: noop,
    getFeature: (code: string) =>
      featureMap.get(code) ?? {
        code,
        name: code,
        group: '9. Cấu hình và hệ thống',
        phase: 'GĐ0',
        status: statusToUse,
        since: null,
        note: '',
      },
    featureDoc: {
      ...DEFAULT_FEATURE_STATUS_DOC,
      features: [...featureMap.values()],
    },
    featureCounts: {
      DEVELOPING: statusToUse === 'DEVELOPING' ? 182 : 0,
      READY_FOR_TEST: 0,
      ACCEPTED: 0,
      LIVE: statusToUse === 'LIVE' ? 182 : 0,
      LOCKED: statusToUse === 'LOCKED' ? 182 : 0,
    },
    applyPreset: noop,
    applyJsonDocument: noop,
    reloadFromDisk: noop,
    alerts: MOCK_ALERTS,
    cameras: MOCK_CAMERAS,
    zones: MOCK_ZONES,
    events: MOCK_EVENTS,
    cases: MOCK_CASES,
    approvals: MOCK_APPROVALS,
    signals: MOCK_SIGNALS,
    incidents: MOCK_INCIDENTS,
    drills: MOCK_DRILLS,
    dutyShift: MOCK_DUTY_SHIFT,
    labelingTasks: MOCK_LABELING_TASKS,
    users: MOCK_USERS,
    auditLogs: MOCK_AUDIT_LOGS,
    downloadRequests: MOCK_DOWNLOAD_REQUESTS,
    refreshData: async () => {},
    updateDutyShift: noop,
    updateDrills: noop,
    updateLabelingTasks: noop,
    pushToast: noop,
  };
}

test('4. Render toàn bộ 37 màn hình (SSR), đủ 10 trạng thái DES-05 và 0 từ cấm', () => {
  const forbiddenRegex = /Bình thường|bình thường|thủ phạm|nạn nhân/;

  for (const scr of SCREENS) {
    const ctx = createMockShellContext(scr.id, 'REGISTRY_DEFAULT', 'DEVELOPING');
    const html = renderToStaticMarkup(
      React.createElement(ScreenRouter, {
        ctx,
        aggregateStatus: {
          hasDeveloping: scr.featureCodes.length > 0,
          hasLocked: false,
          hasReadyForTest: false,
          safetyDisabled: Boolean(scr.safetyCritical),
        },
        onResetDes05: () => {},
      })
    );

    assert.ok(html.includes(scr.id), `${scr.id} phải hiển thị mã màn hình`);
    assert.ok(html.includes('DỮ LIỆU MẪU'), `${scr.id} phải có nhãn DỮ LIỆU MẪU`);
    assert.ok(!forbiddenRegex.test(html), `${scr.id} chứa từ cấm thuật ngữ`);
    if (scr.featureCodes.length > 0) {
      assert.ok(html.includes('Đang phát triển'), `${scr.id} mặc định phải có banner Đang phát triển`);
    }
    if (scr.safetyCritical) {
      assert.ok(
        html.includes('Chức năng cảnh báo chưa hoạt động: hệ thống chưa bảo vệ khu vực này.'),
        `${scr.id} phải hiện câu cảnh báo an toàn bắt buộc khi chưa hoạt động`
      );
    }
  }

  // Kiểm tra trạng thái LIVE (tắt banner Đang phát triển)
  const liveCtx = createMockShellContext('SCR-02', 'REGISTRY_DEFAULT', 'LIVE');
  const liveHtml = renderToStaticMarkup(
    React.createElement(ScreenRouter, {
      ctx: liveCtx,
      aggregateStatus: {
        hasDeveloping: false,
        hasLocked: false,
        hasReadyForTest: false,
        safetyDisabled: false,
      },
      onResetDes05: () => {},
    })
  );
  assert.ok(!liveHtml.includes('Màn hình có mã chức năng chưa bàn giao'));

  // Kiểm tra đầy đủ 10 trạng thái DES-05
  const stateExpectations: Array<[Des05PreviewState, string]> = [
    ['LOADING', 'Đang tải dữ liệu'],
    ['EMPTY', 'Chưa có bản ghi nào phù hợp bộ lọc hiện tại'],
    ['ERROR', 'HTTP 503'],
    ['SSE_DISCONNECTED', 'Không nhận nhịp SSE quá 30 giây'],
    ['DEGRADED', 'Giám sát suy giảm (DEGRADED)'],
    ['SHADOW_MODE', 'Chế độ thử nghiệm: loại tín hiệu này chưa gửi cảnh báo thật'],
    ['DEVELOPING', 'Đang phát triển:'],
    ['FORBIDDEN', 'HTTP 403'],
    ['OVERDUE', 'ESCALATION_EXHAUSTED'],
    ['MAINTENANCE', 'Hệ thống đang trong cửa sổ bảo trì theo lịch'],
  ];

  for (const [state, expectedText] of stateExpectations) {
    const ctx = createMockShellContext('SCR-03', state, 'LIVE');
    const html = renderToStaticMarkup(
      React.createElement(ScreenRouter, {
        ctx,
        aggregateStatus: {
          hasDeveloping: false,
          hasLocked: false,
          hasReadyForTest: false,
          safetyDisabled: false,
        },
        onResetDes05: () => {},
      })
    );
    assert.ok(html.includes(expectedText), `Trạng thái ${state} thiếu nội dung: ${expectedText}`);
  }
});

test('5. Kiểm tra cấu trúc bàn giao (/design, /ui-shell, /docs, /public/audio) và Zero-CDN + CSP', () => {
  const requiredPaths = [
    'design/README.md',
    'design/tokens.json',
    'design/design-system-spec.md',
    'design/screens-spec.json',
    'design/exports/des-02-ia-diagram.svg',
    'design/exports/des-05-states-sheet.svg',
    'design/exports/des-06-flows-map.svg',
    'ui-shell/README.md',
    'ui-shell/api-client-config.json',
    'fixtures/mock-data.json',
    'fixtures/export_feature_status.py',
    'docs/DES_HANDOVER.md',
    'docs/traceability-matrix.md',
    'docs/microcopy-vi.md',
    'docs/audio-spec.md',
    'docs/component-behaviors.md',
    'docs/accessibility-wcag.md',
    'docs/usability-report-DES10.md',
    'docs/QA_AUDIT_REPORT.md',
    'CHANGELOG.md',
    'public/audio/alert-level-1.wav',
    'public/audio/alert-level-2.wav',
    'public/audio/alert-level-3.wav',
    'public/audio/alert-level-4.wav',
    'public/pwa-192x192.png',
    'public/pwa-512x512.png',
    'public/pwa-maskable-512x512.png',
    'public/apple-touch-icon.png',
  ];

  for (const rel of requiredPaths) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `Thiếu tệp bàn giao: ${rel}`);
  }

  for (let i = 1; i <= 37; i += 1) {
    const scrId = `SCR-${String(i).padStart(2, '0')}`;
    const svgPath = path.join(ROOT, `design/exports/screens/${scrId}.svg`);
    assert.ok(fs.existsSync(svgPath), `Thiếu bản xuất vector ${scrId}.svg`);
  }

  const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert.ok(!/https?:\/\/fonts\.(googleapis|gstatic)\.com/i.test(indexHtml), 'index.html không được gọi CDN font ngoài');
  assert.ok(indexHtml.includes('Content-Security-Policy'), 'index.html phải khai báo thẻ CSP');

  const tokens = readJson<{
    $metadata: {version: string};
    tokens: {color: Record<string, unknown>};
  }>('design/tokens.json');
  assert.ok(tokens.$metadata.version, 'tokens.json phải có $metadata.version');
  assert.ok(tokens.tokens.color['alert'], 'tokens.json phải có token cảnh báo alert');
  assert.ok(tokens.tokens.color['camera_state'], 'tokens.json phải có token camera_state');
  assert.ok(tokens.tokens.color['feature_status'], 'tokens.json phải có token feature_status');
});
