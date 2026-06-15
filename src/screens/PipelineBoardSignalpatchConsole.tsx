// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Pipeline Board - SignalPatch Console
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { BadgeHelp, Bolt, CheckCircle2, CircleHelp, Clock, Ellipsis, Gavel, GitBranch, LayoutDashboard, Menu, Plus, RefreshCw, Search, Terminal, TriangleAlert } from "lucide-react";


export type PipelineBoardSignalpatchConsoleActionId = "quick-recovery-1" | "menu-2" | "new-job-3" | "more-horiz-4" | "more-horiz-5" | "more-horiz-6" | "more-horiz-7" | "dashboard-1" | "jobs-2" | "workflows-3" | "supervision-4" | "help-5" | "logs-6";

export interface PipelineBoardSignalpatchConsoleProps {
  actions?: Partial<Record<PipelineBoardSignalpatchConsoleActionId, () => void>>;

}

export function PipelineBoardSignalpatchConsole({ actions }: PipelineBoardSignalpatchConsoleProps) {
  return (
    <>
      {/* SideNavBar */}
      <nav className="hidden md:flex flex-col fixed left-0 top-0 h-full w-[240px] bg-surface-container-lowest border-r border-outline-variant z-40 py-xl px-md transition-colors duration-150 ease-in-out">
      <div className="flex flex-col gap-xl h-full">
      {/* Header */}
      <div className="flex items-center gap-sm px-sm">
      <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-on-primary">
      <BadgeHelp className="text-[20px]" aria-hidden={true} focusable="false" />
      </div>
      <div>
      <h1 className="font-headline-md text-headline-md font-black text-primary">Console</h1>
      <p className="font-data-mono text-data-mono text-on-surface-variant">v2.4.0-stable</p>
      </div>
      </div>
      {/* Primary Nav */}
      <ul className="flex flex-col gap-xs flex-grow">
      <li>
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant hover:bg-surface-container" href="#" data-action-id="dashboard-1" onClick={(event) => { event.preventDefault(); actions?.["dashboard-1"]?.(); }}>
      <LayoutDashboard aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Dashboard</span>
      </a>
      </li>
      <li>
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-primary border-l-2 border-secondary font-bold bg-surface-container-low" href="#" data-action-id="jobs-2" onClick={(event) => { event.preventDefault(); actions?.["jobs-2"]?.(); }}>
      <BadgeHelp aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Jobs</span>
      </a>
      </li>
      <li>
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant hover:bg-surface-container" href="#" data-action-id="workflows-3" onClick={(event) => { event.preventDefault(); actions?.["workflows-3"]?.(); }}>
      <GitBranch aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Workflows</span>
      </a>
      </li>
      <li>
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant hover:bg-surface-container" href="#" data-action-id="supervision-4" onClick={(event) => { event.preventDefault(); actions?.["supervision-4"]?.(); }}>
      <Gavel aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Supervision</span>
      </a>
      </li>
      </ul>
      {/* CTA & Footer */}
      <div className="flex flex-col gap-md">
      <button className="w-full bg-surface-container border border-outline-variant text-on-surface font-label-caps text-label-caps py-sm px-md rounded-lg hover:bg-surface-variant transition-colors flex items-center justify-center gap-sm" type="button" data-action-id="quick-recovery-1" onClick={actions?.["quick-recovery-1"]}>
      <Bolt className="text-[16px]" aria-hidden={true} focusable="false" />
                          Quick Recovery
                      </button>
      <div className="h-[1px] bg-outline-variant w-full my-sm"></div>
      <ul className="flex flex-col gap-xs">
      <li>
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant hover:bg-surface-container" href="#" data-action-id="help-5" onClick={(event) => { event.preventDefault(); actions?.["help-5"]?.(); }}>
      <CircleHelp className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Help</span>
      </a>
      </li>
      <li>
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant hover:bg-surface-container" href="#" data-action-id="logs-6" onClick={(event) => { event.preventDefault(); actions?.["logs-6"]?.(); }}>
      <Terminal className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Logs</span>
      </a>
      </li>
      </ul>
      </div>
      </div>
      </nav>
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col md:ml-[240px] h-screen bg-background overflow-hidden relative">
      {/* TopNavBar (Mobile Only) */}
      <header className="md:hidden flex justify-between items-center px-lg w-full h-14 bg-surface border-b border-outline-variant sticky top-0 z-50">
      <div className="flex items-center gap-md">
      <button className="text-on-surface-variant" type="button" aria-label="Menu" data-action-id="menu-2" onClick={actions?.["menu-2"]}>
      <Menu aria-hidden={true} focusable="false" />
      </button>
      <h1 className="font-headline-md text-headline-md font-bold text-primary">SignalPatch Console</h1>
      </div>
      <div className="flex items-center gap-md">
      <Search className="text-on-surface-variant" aria-hidden={true} focusable="false" />
      <div className="w-8 h-8 rounded-full bg-surface-container-high border border-outline-variant overflow-hidden">
      <img alt="User profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpyRsZsfvfwuChkzMRSDmBE1Vd8BjwwyXB5Lq6ptvtL3184-AqEWetb-nWqv0RWH-he0-mTLUoqfO-OI9fJrfkc4_oGWmBB_8lhh1RFdrqmK9hI1xdAIfndbpWYlYTeREq378LBATm4uUNTeNTeYhfyL7_eZuNAvqdVeXrVb91_rm_zoxBWE5RBXtF8xgeV9wsIiwfJPQxPzDjNBR05aiPaTSisk03OZNZn5agzjuHLbW4dguhD-c9OYO6sFO7XbmQ5YtalyxpG43K" />
      </div>
      </div>
      </header>
      {/* Board Header / Toolbar */}
      <div className="flex-none px-xl py-lg border-b border-outline-variant bg-surface flex flex-col sm:flex-row justify-between items-start sm:items-center gap-md">
      <div>
      <h2 className="font-headline-lg text-headline-lg text-on-surface flex items-center gap-sm">
                          Pipeline Board
                          <span className="px-2 py-0.5 rounded bg-surface-container-highest text-on-surface-variant font-label-caps text-label-caps border border-outline-variant">SURF_PIPELINE</span>
      </h2>
      <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Manage active delivery pipelines and blockages.</p>
      </div>
      <div className="flex items-center gap-sm w-full sm:w-auto">
      <div className="relative w-full sm:w-64">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]" aria-hidden={true} focusable="false" />
      <input className="w-full pl-9 pr-3 py-1.5 bg-surface-container-lowest border border-outline-variant rounded focus:border-secondary focus:ring-1 focus:ring-secondary font-body-sm text-body-sm text-on-surface placeholder-on-surface-variant h-8" placeholder="Search ID, Owner, Status..." type="text" />
      </div>
      <button className="h-8 px-md bg-primary text-on-primary font-label-caps text-label-caps rounded flex items-center gap-xs hover:bg-on-surface transition-colors whitespace-nowrap" type="button" data-action-id="new-job-3" onClick={actions?.["new-job-3"]}>
      <Plus className="text-[16px]" aria-hidden={true} focusable="false" />
                          New Job
                      </button>
      </div>
      </div>
      {/* Kanban Board Area */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden no-scrollbar bg-surface-container-low p-md sm:p-xl">
      <div className="flex gap-lg h-full pb-xl">
      {/* Backlog Column */}
      <div className="flex flex-col w-[320px] shrink-0 bg-surface-container-lowest border border-outline-variant rounded-lg flex-1">
      <div className="p-sm border-b border-outline-variant bg-surface flex justify-between items-center rounded-t-lg">
      <div className="flex items-center gap-xs">
      <div className="w-2 h-2 rounded-full bg-outline"></div>
      <h3 className="font-label-caps text-label-caps text-on-surface">Backlog</h3>
      <span className="bg-surface-container text-on-surface-variant px-1.5 py-0.5 rounded text-[10px] font-data-mono">2</span>
      </div>
      <button className="text-on-surface-variant hover:text-on-surface" type="button" aria-label="More Horiz" data-action-id="more-horiz-4" onClick={actions?.["more-horiz-4"]}><Ellipsis className="text-[18px]" aria-hidden={true} focusable="false" /></button>
      </div>
      <div className="p-sm flex flex-col gap-sm overflow-y-auto kanban-column">
      {/* Card 1 */}
      <div className="bg-surface border border-outline-variant rounded p-md shadow-[0_2px_4px_rgba(0,0,0,0.02)] hover:border-outline cursor-grab active:cursor-grabbing group relative">
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-outline rounded-l"></div>
      <div className="flex justify-between items-start mb-2">
      <span className="font-data-mono text-data-mono text-on-surface-variant">JOB-8921</span>
      <span className="font-label-caps text-label-caps px-1.5 py-0.5 bg-surface-container rounded text-on-surface-variant">Triage</span>
      </div>
      <p className="font-body-sm text-body-sm text-on-surface mb-3 line-clamp-2">Update dependencies for core-auth service to address CVE-2023-X.</p>
      <div className="flex justify-between items-end mt-auto">
      <div className="flex items-center gap-1 text-on-surface-variant">
      <Clock className="text-[14px]" aria-hidden={true} focusable="false" />
      <span className="font-data-mono text-[10px]">2d ago</span>
      </div>
      <div className="w-6 h-6 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center text-[10px] font-bold text-on-surface-variant" title="Unassigned">
                                          --
                                      </div>
      </div>
      </div>
      {/* Card 2 */}
      <div className="bg-surface border border-outline-variant rounded p-md shadow-[0_2px_4px_rgba(0,0,0,0.02)] hover:border-outline cursor-grab active:cursor-grabbing group relative">
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-outline rounded-l"></div>
      <div className="flex justify-between items-start mb-2">
      <span className="font-data-mono text-data-mono text-on-surface-variant">JOB-8933</span>
      <span className="font-label-caps text-label-caps px-1.5 py-0.5 bg-surface-container rounded text-on-surface-variant">Feature</span>
      </div>
      <p className="font-body-sm text-body-sm text-on-surface mb-3 line-clamp-2">Implement rate limiting on public API endpoints.</p>
      <div className="flex justify-between items-end mt-auto">
      <div className="flex items-center gap-1 text-on-surface-variant">
      <Clock className="text-[14px]" aria-hidden={true} focusable="false" />
      <span className="font-data-mono text-[10px]">4h ago</span>
      </div>
      <div className="w-6 h-6 rounded-full bg-secondary-container border border-outline-variant flex items-center justify-center text-[10px] font-bold text-on-secondary-container" title="Sarah Jenkins">
                                          SJ
                                      </div>
      </div>
      </div>
      </div>
      </div>
      {/* Processing Column */}
      <div className="flex flex-col w-[320px] shrink-0 bg-surface-container-lowest border border-outline-variant rounded-lg flex-1">
      <div className="p-sm border-b border-outline-variant bg-surface flex justify-between items-center rounded-t-lg">
      <div className="flex items-center gap-xs">
      <div className="w-2 h-2 rounded-full bg-secondary"></div>
      <h3 className="font-label-caps text-label-caps text-on-surface">Processing</h3>
      <span className="bg-secondary-fixed text-on-secondary-fixed-variant px-1.5 py-0.5 rounded text-[10px] font-data-mono">1</span>
      </div>
      <button className="text-on-surface-variant hover:text-on-surface" type="button" aria-label="More Horiz" data-action-id="more-horiz-5" onClick={actions?.["more-horiz-5"]}><Ellipsis className="text-[18px]" aria-hidden={true} focusable="false" /></button>
      </div>
      <div className="p-sm flex flex-col gap-sm overflow-y-auto kanban-column bg-surface-container-low/30">
      {/* Card 3 (Active) */}
      <div className="bg-surface border border-secondary rounded p-md shadow-[0_4px_8px_rgba(0,0,0,0.05)] cursor-grab active:cursor-grabbing group relative">
      <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-secondary rounded-l"></div>
      <div className="flex justify-between items-start mb-2">
      <span className="font-data-mono text-data-mono text-secondary">JOB-8940</span>
      <span className="flex items-center gap-1 font-label-caps text-[10px] px-1.5 py-0.5 bg-secondary-fixed-dim/20 text-secondary border border-secondary/30 rounded">
      <RefreshCw className="text-[12px] animate-spin" aria-hidden={true} focusable="false" />
                                          Running
                                      </span>
      </div>
      <p className="font-body-sm text-body-sm text-on-surface mb-3 line-clamp-2">Database migration: user_preferences table sharding.</p>
      {/* Progress Bar Mini */}
      <div className="w-full bg-surface-container-high h-1 rounded-full mb-3 overflow-hidden">
      <div className="bg-secondary h-full w-[65%]"></div>
      </div>
      <div className="flex justify-between items-end mt-auto">
      <div className="flex items-center gap-1 text-on-surface-variant">
      <Clock className="text-[14px]" aria-hidden={true} focusable="false" />
      <span className="font-data-mono text-[10px]">15m ago</span>
      </div>
      <div className="w-6 h-6 rounded-full bg-tertiary-container border border-outline-variant flex items-center justify-center text-[10px] font-bold text-on-tertiary-container" title="Mike Chen">
                                          MC
                                      </div>
      </div>
      </div>
      </div>
      </div>
      {/* PR Review Column */}
      <div className="flex flex-col w-[320px] shrink-0 bg-surface-container-lowest border border-outline-variant rounded-lg flex-1">
      <div className="p-sm border-b border-outline-variant bg-surface flex justify-between items-center rounded-t-lg">
      <div className="flex items-center gap-xs">
      <div className="w-2 h-2 rounded-full bg-tertiary-fixed-dim"></div>
      <h3 className="font-label-caps text-label-caps text-on-surface">PR Review</h3>
      <span className="bg-tertiary-fixed text-on-tertiary-fixed-variant px-1.5 py-0.5 rounded text-[10px] font-data-mono">1</span>
      </div>
      <button className="text-on-surface-variant hover:text-on-surface" type="button" aria-label="More Horiz" data-action-id="more-horiz-6" onClick={actions?.["more-horiz-6"]}><Ellipsis className="text-[18px]" aria-hidden={true} focusable="false" /></button>
      </div>
      <div className="p-sm flex flex-col gap-sm overflow-y-auto kanban-column">
      {/* Card 4 (Blocked/Action Required) */}
      <div className="bg-surface border border-outline-variant rounded p-md shadow-[0_2px_4px_rgba(0,0,0,0.02)] hover:border-outline cursor-grab active:cursor-grabbing group relative">
      <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-tertiary-fixed-dim rounded-l"></div>
      <div className="flex justify-between items-start mb-2">
      <span className="font-data-mono text-data-mono text-on-surface-variant">JOB-8915</span>
      <span className="flex items-center gap-1 font-label-caps text-[10px] px-1.5 py-0.5 bg-error-container/50 text-on-error-container border border-error-container rounded">
      <TriangleAlert className="text-[12px]" aria-hidden={true} focusable="false" />
                                          Changes Req
                                      </span>
      </div>
      <p className="font-body-sm text-body-sm text-on-surface mb-3 line-clamp-2">Fix: Race condition in payment webhook processor.</p>
      <div className="mb-3 px-xs py-1 bg-surface-container-low rounded border border-outline-variant border-dashed flex items-start gap-1">
      <BadgeHelp className="text-[14px] text-on-surface-variant mt-0.5" aria-hidden={true} focusable="false" />
      <span className="font-body-sm text-[11px] text-on-surface-variant leading-tight">Needs unit tests for edge case scenario.</span>
      </div>
      <div className="flex justify-between items-end mt-auto">
      <div className="flex items-center gap-1 text-on-error-container font-medium">
      <Clock className="text-[14px]" aria-hidden={true} focusable="false" />
      <span className="font-data-mono text-[10px]">Stale: 3d</span>
      </div>
      <div className="w-6 h-6 rounded-full bg-primary-container border border-outline-variant flex items-center justify-center text-[10px] font-bold text-on-primary-container" title="Alex Rodriguez">
                                          AR
                                      </div>
      </div>
      </div>
      </div>
      </div>
      {/* Pass/Fail Gate Column */}
      <div className="flex flex-col w-[320px] shrink-0 bg-surface-container-lowest border border-outline-variant rounded-lg flex-1">
      <div className="p-sm border-b border-outline-variant bg-surface flex justify-between items-center rounded-t-lg">
      <div className="flex items-center gap-xs">
      <div className="w-2 h-2 rounded-full bg-outline-variant"></div>
      <h3 className="font-label-caps text-label-caps text-on-surface">Gate</h3>
      <span className="bg-surface-container text-on-surface-variant px-1.5 py-0.5 rounded text-[10px] font-data-mono">1</span>
      </div>
      <button className="text-on-surface-variant hover:text-on-surface" type="button" aria-label="More Horiz" data-action-id="more-horiz-7" onClick={actions?.["more-horiz-7"]}><Ellipsis className="text-[18px]" aria-hidden={true} focusable="false" /></button>
      </div>
      <div className="p-sm flex flex-col gap-sm overflow-y-auto kanban-column">
      {/* Card 5 (Passed) */}
      <div className="bg-surface border border-outline-variant rounded p-md shadow-[0_2px_4px_rgba(0,0,0,0.02)] hover:border-outline cursor-grab active:cursor-grabbing group relative opacity-70 hover:opacity-100 transition-opacity">
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-outline-variant rounded-l"></div>
      <div className="flex justify-between items-start mb-2">
      <span className="font-data-mono text-data-mono text-on-surface-variant line-through">JOB-8910</span>
      <span className="flex items-center gap-1 font-label-caps text-[10px] px-1.5 py-0.5 bg-surface-container-high text-on-surface-variant rounded">
      <CheckCircle2 className="text-[12px]" aria-hidden={true} focusable="false" />
                                          Passed
                                      </span>
      </div>
      <p className="font-body-sm text-body-sm text-on-surface-variant mb-3 line-clamp-2">Refactor navigation layout component logic.</p>
      <div className="flex justify-between items-end mt-auto">
      <div className="flex items-center gap-1 text-on-surface-variant">
      <Clock className="text-[14px]" aria-hidden={true} focusable="false" />
      <span className="font-data-mono text-[10px]">Closed</span>
      </div>
      <div className="w-6 h-6 rounded-full bg-secondary-container border border-outline-variant flex items-center justify-center text-[10px] font-bold text-on-secondary-container" title="Sarah Jenkins">
                                          SJ
                                      </div>
      </div>
      </div>
      </div>
      </div>
      </div>
      </div>
      </main>
    </>
  );
}
