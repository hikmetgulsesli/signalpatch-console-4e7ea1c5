// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Status Operations - SignalPatch Console
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { BadgeHelp, Bell, CircleHelp, Gavel, GitBranch, LayoutDashboard, ListFilter, Plus, RefreshCw, Search, Settings, Terminal, TrendingUp, TriangleAlert, X } from "lucide-react";


export type StatusOperationsSignalpatchConsoleActionId = "quick-recovery-1" | "create-2" | "notifications-3" | "settings-4" | "filter-5" | "retry-load-6" | "close-7" | "retry-step-8" | "view-logs-9" | "dashboard-1" | "jobs-2" | "workflows-3" | "supervision-4" | "help-5" | "logs-6" | "github-com-org-repo-pull-402-7";

export interface StatusOperationsSignalpatchConsoleProps {
  actions?: Partial<Record<StatusOperationsSignalpatchConsoleActionId, () => void>>;

}

export function StatusOperationsSignalpatchConsole({ actions }: StatusOperationsSignalpatchConsoleProps) {
  return (
    <>
      {/* SideNavBar */}
      <nav className="hidden md:flex flex-col h-screen py-xl px-md fixed left-0 top-0 w-[240px] border-r border-outline-variant bg-surface-container-lowest z-40 transition-colors duration-150 ease-in-out">
      <div className="mb-xl flex items-center gap-md">
      <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary">
      <BadgeHelp className="text-[20px]" aria-hidden={true} focusable="false" />
      </div>
      <div>
      <h1 className="font-headline-md text-headline-md font-black text-primary">Console</h1>
      <p className="font-label-caps text-label-caps text-on-surface-variant">v2.4.0-stable</p>
      </div>
      </div>
      <button className="mb-xl w-full bg-surface-container-highest text-on-surface hover:bg-surface-variant px-md py-sm rounded flex items-center justify-center gap-sm transition-colors border border-outline-variant" type="button" data-action-id="quick-recovery-1" onClick={actions?.["quick-recovery-1"]}>
      <BadgeHelp className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-body-md text-body-md font-600">Quick Recovery</span>
      </button>
      <div className="flex-1 flex flex-col gap-sm">
      {/* Active Tab: Dashboard (Closest fit for Operations/Status) */}
      <a className="flex items-center gap-md px-md py-sm rounded bg-surface-container text-primary border-l-2 border-secondary font-bold transition-colors" href="#" data-action-id="dashboard-1" onClick={(event) => { event.preventDefault(); actions?.["dashboard-1"]?.(); }}>
      <LayoutDashboard data-weight="fill" className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Dashboard</span>
      </a>
      <a className="flex items-center gap-md px-md py-sm rounded text-on-surface-variant hover:bg-surface-container transition-colors" href="#" data-action-id="jobs-2" onClick={(event) => { event.preventDefault(); actions?.["jobs-2"]?.(); }}>
      <BadgeHelp className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Jobs</span>
      </a>
      <a className="flex items-center gap-md px-md py-sm rounded text-on-surface-variant hover:bg-surface-container transition-colors" href="#" data-action-id="workflows-3" onClick={(event) => { event.preventDefault(); actions?.["workflows-3"]?.(); }}>
      <GitBranch className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Workflows</span>
      </a>
      <a className="flex items-center gap-md px-md py-sm rounded text-on-surface-variant hover:bg-surface-container transition-colors" href="#" data-action-id="supervision-4" onClick={(event) => { event.preventDefault(); actions?.["supervision-4"]?.(); }}>
      <Gavel className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Supervision</span>
      </a>
      </div>
      <div className="mt-auto flex flex-col gap-sm pt-md border-t border-outline-variant">
      <a className="flex items-center gap-md px-md py-sm rounded text-on-surface-variant hover:bg-surface-container transition-colors" href="#" data-action-id="help-5" onClick={(event) => { event.preventDefault(); actions?.["help-5"]?.(); }}>
      <CircleHelp className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Help</span>
      </a>
      <a className="flex items-center gap-md px-md py-sm rounded text-on-surface-variant hover:bg-surface-container transition-colors" href="#" data-action-id="logs-6" onClick={(event) => { event.preventDefault(); actions?.["logs-6"]?.(); }}>
      <Terminal className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Logs</span>
      </a>
      </div>
      </nav>
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col md:ml-[240px] w-full h-full">
      {/* TopNavBar */}
      <header className="flex justify-between items-center px-lg w-full h-14 sticky top-0 z-50 bg-surface border-b border-outline-variant">
      <div className="flex items-center gap-lg flex-1">
      <div className="md:hidden font-headline-md text-headline-md font-bold text-primary">SignalPatch Console</div>
      {/* Search Bar (on_left as per JSON) */}
      <div className="hidden md:flex items-center bg-surface-container-low border border-outline-variant rounded px-sm py-xs w-64 focus-within:border-secondary focus-within:ring-1 focus-within:ring-secondary transition-colors">
      <Search className="text-on-surface-variant text-[18px]" aria-hidden={true} focusable="false" />
      <input className="bg-transparent border-none focus:ring-0 text-body-sm w-full py-0 px-sm placeholder-on-surface-variant text-on-surface" placeholder="Search operations..." type="text" />
      </div>
      </div>
      <div className="flex items-center gap-md">
      <button className="bg-primary text-on-primary px-md py-sm rounded font-body-sm hover:opacity-80 transition-opacity flex items-center gap-xs" type="button" data-action-id="create-2" onClick={actions?.["create-2"]}>
      <Plus className="text-[18px]" aria-hidden={true} focusable="false" />
                          Create
                      </button>
      <div className="flex items-center gap-xs text-on-surface-variant">
      <button aria-label="notifications" className="p-xs rounded hover:bg-surface-container-low transition-colors" type="button" data-action-id="notifications-3" onClick={actions?.["notifications-3"]}>
      <Bell aria-hidden={true} focusable="false" />
      </button>
      <button aria-label="settings" className="p-xs rounded hover:bg-surface-container-low transition-colors" type="button" data-action-id="settings-4" onClick={actions?.["settings-4"]}>
      <Settings aria-hidden={true} focusable="false" />
      </button>
      </div>
      <div className="w-8 h-8 rounded bg-surface-variant ml-sm overflow-hidden border border-outline-variant">
      <img alt="User profile" className="w-full h-full object-cover" data-alt="A close-up headshot of a male professional with short hair, wearing a dark blue shirt. The background is a slightly out of focus, brightly lit modern office space. The lighting is soft and natural, emphasizing a clinical and reliable functional aesthetic consistent with a technical workspace." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEFiPEwdXhsrbLl6-MuMdncfuI8PdhVTno1ZxmvKy9057IfvCbx7ylQT1Zj5SFH9hChDrjcydGAIpgvKgc6-NmjHV3jvOEhwmcgimE2Q7154g-7NkM0MKuyEVtlODMZEK7ioYbYy2BGzrhUkBQ0GLJrezy_q3aqi-ye-rKgXfJaWW1uip4tjIxo0JmsunMC2S_J_TtxQi4tvF8cyVj2JLkHeuBYx3SrELPCKBw64g2jXQGgWUsHl5OAiJgIly7lM7XXedBO8Hd1zHq" />
      </div>
      </div>
      </header>
      {/* Canvas */}
      <main className="flex-1 overflow-y-auto p-lg lg:p-xl bg-background flex flex-col gap-lg">
      {/* Page Header & Metrics Bento */}
      <section className="flex flex-col gap-md">
      <div className="flex justify-between items-end">
      <div>
      <h2 className="font-headline-lg text-headline-lg text-primary">Status Operations</h2>
      <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">Monitoring delivery pipelines and current job statuses.</p>
      </div>
      <div className="flex gap-sm">
      <button className="px-md py-sm border border-outline-variant bg-surface-container-lowest rounded font-body-sm text-on-surface hover:bg-surface-container transition-colors flex items-center gap-xs" type="button" data-action-id="filter-5" onClick={actions?.["filter-5"]}>
      <ListFilter className="text-[16px]" aria-hidden={true} focusable="false" />
                                  Filter
                              </button>
      <button className="px-md py-sm border border-outline-variant bg-surface-container-lowest rounded font-body-sm text-on-surface hover:bg-surface-container transition-colors flex items-center gap-xs" type="button" data-action-id="retry-load-6" onClick={actions?.["retry-load-6"]}>
      <RefreshCw className="text-[16px]" aria-hidden={true} focusable="false" />
                                  Retry Load
                              </button>
      </div>
      </div>
      {/* Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-md">
      {/* Metric Card 1 */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded p-md flex flex-col gap-xs">
      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Total Jobs</span>
      <div className="flex items-baseline gap-sm">
      <span className="font-headline-lg text-headline-lg text-primary">24,592</span>
      <span className="font-body-sm text-body-sm text-secondary flex items-center">
      <TrendingUp className="text-[14px]" aria-hidden={true} focusable="false" /> 12%
                                  </span>
      </div>
      </div>
      {/* Metric Card 2 */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded p-md flex flex-col gap-xs">
      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Active Retries</span>
      <div className="flex items-baseline gap-sm">
      <span className="font-headline-lg text-headline-lg text-primary">143</span>
      <span className="font-body-sm text-body-sm text-on-surface-variant">in queue</span>
      </div>
      </div>
      {/* Metric Card 3 */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded p-md flex flex-col gap-xs border-l-4 border-l-error">
      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Failed Gates</span>
      <div className="flex items-baseline gap-sm">
      <span className="font-headline-lg text-headline-lg text-error">12</span>
      <span className="font-body-sm text-body-sm text-error flex items-center">
      <TriangleAlert className="text-[14px]" aria-hidden={true} focusable="false" /> Action Req.
                                  </span>
      </div>
      </div>
      {/* Metric Card 4 */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded p-md flex flex-col gap-xs">
      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Success Rate</span>
      <div className="flex items-baseline gap-sm">
      <span className="font-headline-lg text-headline-lg text-primary">99.2%</span>
      <span className="font-body-sm text-body-sm text-on-surface-variant">Last 24h</span>
      </div>
      </div>
      </div>
      </section>
      {/* Data Layout (Table + Preview) */}
      <section className="flex-1 flex flex-col lg:flex-row gap-lg min-h-0">
      {/* Main Data Table */}
      <div className="flex-1 bg-surface-container-lowest border border-outline-variant rounded flex flex-col overflow-hidden">
      <div className="p-sm border-b border-outline-variant flex items-center justify-between bg-surface">
      <div className="flex items-center gap-sm">
      <span className="font-label-caps text-label-caps text-on-surface px-sm">Records (143)</span>
      </div>
      <div className="flex gap-sm">
      <div className="flex items-center border border-outline-variant rounded px-sm py-xs bg-surface-container-lowest">
      <Search className="text-on-surface-variant text-[16px]" aria-hidden={true} focusable="false" />
      <input className="bg-transparent border-none focus:ring-0 text-body-sm w-32 py-0 px-sm placeholder-on-surface-variant text-on-surface" placeholder="Filter ID..." type="text" />
      </div>
      </div>
      </div>
      <div className="flex-1 overflow-auto">
      <table className="w-full text-left border-collapse whitespace-nowrap">
      <thead className="sticky top-0 bg-surface-container-lowest border-b border-outline-variant z-10">
      <tr>
      <th className="px-md py-sm font-label-caps text-label-caps text-on-surface-variant font-normal w-12 text-center"></th>
      <th className="px-md py-sm font-label-caps text-label-caps text-on-surface-variant font-normal">Job ID</th>
      <th className="px-md py-sm font-label-caps text-label-caps text-on-surface-variant font-normal">Status</th>
      <th className="px-md py-sm font-label-caps text-label-caps text-on-surface-variant font-normal">PR Review</th>
      <th className="px-md py-sm font-label-caps text-label-caps text-on-surface-variant font-normal text-right">Last Event</th>
      </tr>
      </thead>
      <tbody className="font-body-sm text-body-sm text-on-surface divide-y divide-outline-variant">
      {/* Row 1 (Selected) */}
      <tr className="hover:bg-surface-container-low transition-colors bg-primary-fixed/20 border-l-2 border-l-secondary cursor-pointer">
      <td className="px-md py-xs text-center"><input defaultChecked={true} className="rounded border-outline-variant text-secondary focus:ring-secondary" type="checkbox" /></td>
      <td className="px-md py-xs font-data-mono text-data-mono text-primary">SP-9021A</td>
      <td className="px-md py-xs">
      <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-error-container text-on-error-container">FAILED</span>
      </td>
      <td className="px-md py-xs text-on-surface-variant">#402 - Auth Module</td>
      <td className="px-md py-xs font-data-mono text-data-mono text-on-surface-variant text-right">2m ago</td>
      </tr>
      {/* Row 2 */}
      <tr className="hover:bg-surface-container-low transition-colors border-l-2 border-l-transparent cursor-pointer">
      <td className="px-md py-xs text-center"><input className="rounded border-outline-variant text-secondary focus:ring-secondary" type="checkbox" /></td>
      <td className="px-md py-xs font-data-mono text-data-mono">SP-9020B</td>
      <td className="px-md py-xs">
      <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-secondary-container/20 text-on-secondary-container">RUNNING</span>
      </td>
      <td className="px-md py-xs text-on-surface-variant">#401 - DB Migrations</td>
      <td className="px-md py-xs font-data-mono text-data-mono text-on-surface-variant text-right">15m ago</td>
      </tr>
      {/* Row 3 */}
      <tr className="hover:bg-surface-container-low transition-colors border-l-2 border-l-transparent cursor-pointer">
      <td className="px-md py-xs text-center"><input className="rounded border-outline-variant text-secondary focus:ring-secondary" type="checkbox" /></td>
      <td className="px-md py-xs font-data-mono text-data-mono">SP-9019A</td>
      <td className="px-md py-xs">
      <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-surface-variant text-on-surface-variant">QUEUED</span>
      </td>
      <td className="px-md py-xs text-on-surface-variant">#400 - API Gateway</td>
      <td className="px-md py-xs font-data-mono text-data-mono text-on-surface-variant text-right">1h ago</td>
      </tr>
      {/* Row 4 */}
      <tr className="hover:bg-surface-container-low transition-colors border-l-2 border-l-transparent cursor-pointer">
      <td className="px-md py-xs text-center"><input className="rounded border-outline-variant text-secondary focus:ring-secondary" type="checkbox" /></td>
      <td className="px-md py-xs font-data-mono text-data-mono">SP-9018C</td>
      <td className="px-md py-xs">
      <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-[#e6f4ea] text-[#137333]">SUCCESS</span>
      </td>
      <td className="px-md py-xs text-on-surface-variant">#399 - UI Hotfix</td>
      <td className="px-md py-xs font-data-mono text-data-mono text-on-surface-variant text-right">3h ago</td>
      </tr>
      {/* Row 5 */}
      <tr className="hover:bg-surface-container-low transition-colors border-l-2 border-l-transparent cursor-pointer">
      <td className="px-md py-xs text-center"><input className="rounded border-outline-variant text-secondary focus:ring-secondary" type="checkbox" /></td>
      <td className="px-md py-xs font-data-mono text-data-mono">SP-9017A</td>
      <td className="px-md py-xs">
      <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-[#e6f4ea] text-[#137333]">SUCCESS</span>
      </td>
      <td className="px-md py-xs text-on-surface-variant">#398 - Payload Update</td>
      <td className="px-md py-xs font-data-mono text-data-mono text-on-surface-variant text-right">4h ago</td>
      </tr>
      </tbody>
      </table>
      </div>
      </div>
      {/* Preview Panel (Side) */}
      <aside className="w-full lg:w-[320px] bg-surface-container-lowest border border-outline-variant rounded flex flex-col shrink-0">
      <div className="p-md border-b border-outline-variant flex justify-between items-center bg-surface">
      <h3 className="font-headline-md text-headline-md text-primary">Job Details</h3>
      <button className="text-on-surface-variant hover:text-primary transition-colors" type="button" aria-label="Close" data-action-id="close-7" onClick={actions?.["close-7"]}>
      <X className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      <div className="p-md flex-1 overflow-y-auto flex flex-col gap-md">
      {/* Header Status */}
      <div className="flex items-start justify-between">
      <div>
      <div className="font-data-mono text-data-mono text-primary text-[14px]">SP-9021A</div>
      <div className="font-body-sm text-body-sm text-on-surface-variant mt-xs">Auth Module Pipeline</div>
      </div>
      <span className="inline-flex items-center px-2 py-1 rounded text-[11px] font-bold bg-error-container text-on-error-container">FAILED</span>
      </div>
      {/* Info Grid */}
      <div className="grid grid-cols-2 gap-sm border-t border-b border-outline-variant py-sm">
      <div>
      <div className="font-label-caps text-label-caps text-on-surface-variant">Triggered By</div>
      <div className="font-body-sm text-body-sm text-on-surface mt-xs flex items-center gap-xs">
      <div className="w-4 h-4 rounded-full bg-surface-variant overflow-hidden">
      <img alt="User" className="w-full h-full object-cover" data-alt="A small avatar headshot of a young professional woman with light hair. The background is a plain, clinical light gray to maintain visual focus on the data interface." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDeNG5XGFDHM1G_BeRqG4Kia3f34vY0N5eJaayVngtv2Sl-BExVuM3kd23YZWiKVl_L88FE6bgqZkGk3QYikHW5ATmDRH_wgvKYZkJC0nfXIacVzRJeigEhJhRrnn5rZz26T4_uqg6u8GLl19hqNd52kgLWHZqrgskrxXRlGyGUhJFNEfq0oPVog_IX0lIUO3OWW-0rgy3PgBfUWdZCvNJ9D6o7fuGfW62ESh7fk_OmOW5Gli9F1R03VnMuz9SbuPzKlKczA9poFIL6" />
      </div>
                                          Sarah J.
                                      </div>
      </div>
      <div>
      <div className="font-label-caps text-label-caps text-on-surface-variant">Duration</div>
      <div className="font-data-mono text-data-mono text-on-surface mt-xs">00:14:22</div>
      </div>
      <div className="col-span-2">
      <div className="font-label-caps text-label-caps text-on-surface-variant">PR Link</div>
      <a className="font-body-sm text-body-sm text-secondary hover:underline mt-xs block flex items-center gap-xs" href="#" data-action-id="github-com-org-repo-pull-402-7" onClick={(event) => { event.preventDefault(); actions?.["github-com-org-repo-pull-402-7"]?.(); }}>
      <BadgeHelp className="text-[14px]" aria-hidden={true} focusable="false" />
                                          github.com/org/repo/pull/402
                                      </a>
      </div>
      </div>
      {/* Logs/Error Preview */}
      <div className="flex flex-col gap-xs">
      <div className="font-label-caps text-label-caps text-on-surface-variant">Gate Failure Reason</div>
      <div className="bg-surface-variant p-sm rounded font-data-mono text-data-mono text-on-surface text-[11px] leading-relaxed overflow-x-auto whitespace-pre">
      [ERROR] Security scan failed.
      Vulnerability found in dependency:
      - package: jsonwebtoken
      - severity: HIGH
      - action: Requires manual override or patch.
      Pipeline halted at step: 'security_check'.
                                  </div>
      </div>
      {/* Actions */}
      <div className="mt-auto pt-md flex gap-sm">
      <button className="flex-1 bg-primary text-on-primary py-sm rounded font-body-sm hover:opacity-80 transition-opacity" type="button" data-action-id="retry-step-8" onClick={actions?.["retry-step-8"]}>
                                      Retry Step
                                  </button>
      <button className="flex-1 border border-outline-variant bg-surface-container-lowest text-on-surface py-sm rounded font-body-sm hover:bg-surface-container transition-colors" type="button" data-action-id="view-logs-9" onClick={actions?.["view-logs-9"]}>
                                      View Logs
                                  </button>
      </div>
      </div>
      </aside>
      </section>
      </main>
      </div>
    </>
  );
}
