import type {
  FullConfig,
  FullResult,
  Reporter,
  Suite,
  TestCase,
  TestResult,
} from '@playwright/test/reporter';
import * as fs from 'node:fs';
import * as path from 'node:path';

type FinalStatus = 'passed' | 'failed' | 'flaky' | 'skipped';

interface Attempt {
  retry: number;
  status: TestResult['status'];
  duration: number;
  error?: string;
}

interface TestRecord {
  id: string;
  title: string;
  file: string;
  line: number;
  project: string;
  attempts: Attempt[];
}

interface Summary {
  total: number;
  passed: number;
  failed: number;
  flaky: number;
  skipped: number;
  executed: number;
  passRate: number;
  failRate: number;
}

const REPORTER_DIR = __dirname;
const PROJECT_ROOT = path.resolve(REPORTER_DIR, '..', '..');
const OUTPUT_DIR = path.resolve(REPORTER_DIR, '..', 'reports');

const FAILURE_STATUSES: TestResult['status'][] = [
  'failed',
  'timedOut',
  'interrupted',
];

function finalStatus(attempts: Attempt[]): FinalStatus {
  if (attempts.length === 0) return 'skipped';

  const passed = attempts.some((a) => a.status === 'passed');
  const failed = attempts.some((a) => FAILURE_STATUSES.includes(a.status));

  if (passed) return failed ? 'flaky' : 'passed';
  if (attempts.every((a) => a.status === 'skipped')) return 'skipped';
  return 'failed';
}

function formatDuration(ms: number): string {
  if (ms < 1000) return `${Math.round(ms)} ms`;
  const seconds = ms / 1000;
  if (seconds < 60) return `${seconds.toFixed(2)} s`;
  const minutes = Math.floor(seconds / 60);
  return `${minutes}m ${Math.round(seconds % 60)}s`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export default class CustomExecutionReport implements Reporter {
  private records = new Map<string, TestRecord>();
  private rootDir = process.cwd();
  private startedAt = new Date();
  private outputDir = 'tests/reports';

  onBegin(config: FullConfig, suite: Suite): void {
    this.rootDir = PROJECT_ROOT;
    this.startedAt = new Date();
    this.outputDir = OUTPUT_DIR;

    for (const test of suite.allTests()) {
      this.records.set(test.id, this.toRecord(test));
    }
  }

  onTestEnd(test: TestCase, result: TestResult): void {
    const record = this.records.get(test.id) ?? this.toRecord(test);
    record.attempts.push({
      retry: result.retry,
      status: result.status,
      duration: result.duration,
      error: result.error?.message,
    });
    this.records.set(test.id, record);
  }

  onEnd(result: FullResult): void {
    const records = [...this.records.values()];
    const summary = this.summarize(records);

    fs.mkdirSync(this.outputDir, { recursive: true });

    const htmlPath = path.join(this.outputDir, 'execution-report.html');
    fs.writeFileSync(htmlPath, this.buildHtml(records, summary, result), 'utf8');

    const jsonPath = path.join(this.outputDir, 'execution-report.json');
    const json = {
      generatedAt: new Date().toISOString(),
      startedAt: this.startedAt.toISOString(),
      duration: result.duration,
      overallStatus: result.status,
      summary,
      tests: records.map((r) => ({
        title: r.title,
        file: r.file,
        line: r.line,
        project: r.project,
        status: finalStatus(r.attempts),
        retries: Math.max(0, r.attempts.length - 1),
        duration: r.attempts.reduce((sum, a) => sum + a.duration, 0),
        error: [...r.attempts].reverse().find((a) => a.error)?.error,
      })),
    };
    fs.writeFileSync(jsonPath, JSON.stringify(json, null, 2), 'utf8');

    this.printConsoleSummary(summary, result, htmlPath);
  }

  private toRecord(test: TestCase): TestRecord {
    return {
      id: test.id,
      title: test.title,
      file: path.relative(this.rootDir, test.location.file).split(path.sep).join('/'),
      line: test.location.line,
      project: test.parent.project()?.name ?? 'unknown',
      attempts: [],
    };
  }

  private summarize(records: TestRecord[]): Summary {
    const counts = { passed: 0, failed: 0, flaky: 0, skipped: 0 };
    for (const record of records) {
      counts[finalStatus(record.attempts)]++;
    }
    const total = records.length;
    const executed = total - counts.skipped;
    const passRate = executed > 0 ? ((counts.passed + counts.flaky) / executed) * 100 : 0;
    const failRate = executed > 0 ? (counts.failed / executed) * 100 : 0;

    return {
      total,
      ...counts,
      executed,
      passRate: Math.round(passRate * 100) / 100,
      failRate: Math.round(failRate * 100) / 100,
    };
  }

  private printConsoleSummary(summary: Summary, result: FullResult, htmlPath: string): void {
    const line = '─'.repeat(52);
    console.log(`\n${line}`);
    console.log('  AUTOMATION EXECUTION SUMMARY');
    console.log(line);
    console.log(`  Total    : ${summary.total}`);
    console.log(`  Passed   : ${summary.passed}`);
    console.log(`  Failed   : ${summary.failed}`);
    console.log(`  Flaky    : ${summary.flaky}`);
    console.log(`  Skipped  : ${summary.skipped}`);
    console.log(`  Pass %   : ${summary.passRate}%`);
    console.log(`  Fail %   : ${summary.failRate}%`);
    console.log(`  Duration : ${formatDuration(result.duration)}`);
    console.log(`  Report   : ${path.relative(this.rootDir, htmlPath)}`);
    console.log(`${line}\n`);
  }

  private buildHtml(records: TestRecord[], summary: Summary, result: FullResult): string {
    const rows = records
      .map((record, index) => this.buildRow(record, index))
      .join('\n');

    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Automation Execution Report</title>
<style>
  :root { --pass:#1f9d55; --fail:#e02424; --flaky:#c27803; --skip:#6b7280; --bg:#0f172a; --card:#1e293b; --line:#334155; --text:#e2e8f0; --muted:#94a3b8; }
  * { box-sizing:border-box; }
  body { margin:0; font-family:Segoe UI,Roboto,Helvetica,Arial,sans-serif; background:#0b1220; color:var(--text); }
  .wrap { max-width:1200px; margin:0 auto; padding:28px; }
  h1 { margin:0 0 4px; font-size:24px; }
  .sub { color:var(--muted); font-size:13px; margin-bottom:22px; }
  .cards { display:grid; grid-template-columns:repeat(auto-fit,minmax(130px,1fr)); gap:12px; margin-bottom:22px; }
  .card { background:var(--card); border:1px solid var(--line); border-radius:10px; padding:14px 16px; }
  .card .label { color:var(--muted); font-size:11px; text-transform:uppercase; letter-spacing:.06em; }
  .card .value { font-size:24px; font-weight:700; margin-top:6px; }
  .card.pass .value { color:var(--pass); } .card.fail .value { color:var(--fail); }
  .card.flaky .value { color:var(--flaky); } .card.skip .value { color:var(--skip); }
  .rates { display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:22px; }
  .rate { background:var(--card); border:1px solid var(--line); border-radius:10px; padding:16px; }
  .rate .top { display:flex; justify-content:space-between; align-items:baseline; margin-bottom:10px; }
  .rate .pct { font-size:22px; font-weight:700; }
  .bar { height:10px; border-radius:6px; background:#0b1220; overflow:hidden; }
  .bar > span { display:block; height:100%; }
  .bar.pass > span { background:var(--pass); } .bar.fail > span { background:var(--fail); }
  table { width:100%; border-collapse:collapse; background:var(--card); border:1px solid var(--line); border-radius:10px; overflow:hidden; }
  th, td { text-align:left; padding:10px 12px; border-bottom:1px solid var(--line); font-size:13px; vertical-align:top; }
  th { color:var(--muted); text-transform:uppercase; font-size:10px; letter-spacing:.06em; background:#16223a; }
  tr:last-child td { border-bottom:none; }
  .badge { display:inline-block; padding:2px 9px; border-radius:999px; font-size:11px; font-weight:600; text-transform:capitalize; }
  .badge.passed { background:rgba(31,157,85,.18); color:#4ade80; }
  .badge.failed { background:rgba(224,36,36,.18); color:#f87171; }
  .badge.flaky { background:rgba(194,120,3,.18); color:#fbbf24; }
  .badge.skipped { background:rgba(107,114,128,.2); color:#cbd5e1; }
  .file { color:var(--muted); font-size:12px; }
  .err { color:#fca5a5; font-size:12px; max-width:420px; white-space:pre-wrap; word-break:break-word; }
  .none { color:var(--muted); }
</style>
</head>
<body>
<div class="wrap">
  <h1>Automation Execution Report</h1>
  <div class="sub">
    Generated ${escapeHtml(new Date().toLocaleString())} &nbsp;•&nbsp;
    Started ${escapeHtml(this.startedAt.toLocaleString())} &nbsp;•&nbsp;
    Duration ${escapeHtml(formatDuration(result.duration))} &nbsp;•&nbsp;
    Overall ${escapeHtml(result.status)}
  </div>

  <div class="cards">
    <div class="card"><div class="label">Total</div><div class="value">${summary.total}</div></div>
    <div class="card pass"><div class="label">Passed</div><div class="value">${summary.passed}</div></div>
    <div class="card fail"><div class="label">Failed</div><div class="value">${summary.failed}</div></div>
    <div class="card flaky"><div class="label">Flaky</div><div class="value">${summary.flaky}</div></div>
    <div class="card skip"><div class="label">Skipped</div><div class="value">${summary.skipped}</div></div>
  </div>

  <div class="rates">
    <div class="rate">
      <div class="top"><span>Pass Percentage</span><span class="pct" style="color:var(--pass)">${summary.passRate}%</span></div>
      <div class="bar pass"><span style="width:${summary.passRate}%"></span></div>
    </div>
    <div class="rate">
      <div class="top"><span>Fail Percentage</span><span class="pct" style="color:var(--fail)">${summary.failRate}%</span></div>
      <div class="bar fail"><span style="width:${summary.failRate}%"></span></div>
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th>#</th><th>Test</th><th>File</th><th>Project</th>
        <th>Status</th><th>Retries</th><th>Duration</th><th>Error</th>
      </tr>
    </thead>
    <tbody>
${rows}
    </tbody>
  </table>
  <div class="sub" style="margin-top:14px">
    Pass/Fail percentages are calculated over executed tests (total minus skipped). Flaky tests count toward the pass side but are listed separately.
  </div>
</div>
</body>
</html>`;
  }

  private buildRow(record: TestRecord, index: number): string {
    const status = finalStatus(record.attempts);
    const retries = Math.max(0, record.attempts.length - 1);
    const duration = record.attempts.reduce((sum, a) => sum + a.duration, 0);
    const error = [...record.attempts].reverse().find((a) => a.error)?.error ?? '';
    const errorCell = error
      ? `<td class="err" title="${escapeHtml(error)}">${escapeHtml(error.split('\n')[0])}</td>`
      : '<td class="none">—</td>';

    return `      <tr>
        <td>${index + 1}</td>
        <td>${escapeHtml(record.title)}</td>
        <td class="file">${escapeHtml(record.file)}:${record.line}</td>
        <td>${escapeHtml(record.project)}</td>
        <td><span class="badge ${status}">${status}</span></td>
        <td>${retries}</td>
        <td>${escapeHtml(formatDuration(duration))}</td>
        ${errorCell}
      </tr>`;
  }
}
