// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Status Editor - SignalPatch Console
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { BadgeHelp, Bell, ChevronRight, CircleAlert, CircleHelp, Gavel, GitBranch, LayoutDashboard, Plus, Save, Settings, Terminal } from "lucide-react";


export type StatusEditorSignalpatchConsoleActionId = "quick-recovery-1" | "cancel-2" | "save-changes-3" | "dashboard-1" | "jobs-2" | "workflows-3" | "supervision-4" | "help-5" | "logs-6" | "jobs-7";

export interface StatusEditorSignalpatchConsoleProps {
  actions?: Partial<Record<StatusEditorSignalpatchConsoleActionId, () => void>>;

}

export function StatusEditorSignalpatchConsole({ actions }: StatusEditorSignalpatchConsoleProps) {
  return (
    <>
      {/* Top Navigation (Mobile Only) */}
      <header className="md:hidden flex justify-between items-center px-lg w-full sticky top-0 z-50 h-14 bg-surface border-b border-outline-variant">
      <div className="flex items-center gap-2">
      <span className="font-headline-md text-headline-md font-bold text-primary">SignalPatch Console</span>
      </div>
      <div className="flex items-center gap-4 text-primary">
      <Bell className="cursor-pointer hover:bg-surface-container-low rounded p-1 transition-colors" aria-hidden={true} focusable="false" />
      <Settings className="cursor-pointer hover:bg-surface-container-low rounded p-1 transition-colors" aria-hidden={true} focusable="false" />
      </div>
      </header>
      {/* Side Navigation (Web) */}
      <nav className="hidden md:flex flex-col fixed left-0 top-0 h-full w-[240px] bg-surface-container-lowest border-r border-outline-variant py-xl px-md transition-colors duration-150 ease-in-out z-40">
      <div className="mb-8 px-2">
      <div className="flex items-center gap-2 mb-1">
      <BadgeHelp className="text-primary" aria-hidden={true} focusable="false" />
      <span className="font-headline-md text-headline-md font-black text-primary">Console</span>
      </div>
      <span className="font-data-mono text-data-mono text-on-surface-variant block mt-1">v2.4.0-stable</span>
      </div>
      <button className="w-full bg-primary text-on-primary font-body-md text-body-md py-2 rounded mb-6 hover:opacity-90 transition-opacity flex justify-center items-center gap-2" type="button" data-action-id="quick-recovery-1" onClick={actions?.["quick-recovery-1"]}>
      <Plus  style={{fontVariationSettings: "'FILL' 1"}} aria-hidden={true} focusable="false" />
                  Quick Recovery
              </button>
      <div className="flex-1 flex flex-col gap-1">
      <a className="flex items-center gap-3 px-3 py-2 rounded text-on-surface-variant hover:bg-surface-container transition-colors" href="#" data-action-id="dashboard-1" onClick={(event) => { event.preventDefault(); actions?.["dashboard-1"]?.(); }}>
      <LayoutDashboard aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Dashboard</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded text-primary border-l-2 border-secondary font-bold bg-surface-container-low" href="#" data-action-id="jobs-2" onClick={(event) => { event.preventDefault(); actions?.["jobs-2"]?.(); }}>
      <BadgeHelp aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Jobs</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded text-on-surface-variant hover:bg-surface-container transition-colors" href="#" data-action-id="workflows-3" onClick={(event) => { event.preventDefault(); actions?.["workflows-3"]?.(); }}>
      <GitBranch aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Workflows</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded text-on-surface-variant hover:bg-surface-container transition-colors" href="#" data-action-id="supervision-4" onClick={(event) => { event.preventDefault(); actions?.["supervision-4"]?.(); }}>
      <Gavel aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Supervision</span>
      </a>
      </div>
      <div className="mt-auto flex flex-col gap-1 border-t border-outline-variant pt-4">
      <a className="flex items-center gap-3 px-3 py-2 rounded text-on-surface-variant hover:bg-surface-container transition-colors" href="#" data-action-id="help-5" onClick={(event) => { event.preventDefault(); actions?.["help-5"]?.(); }}>
      <CircleHelp aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Help</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded text-on-surface-variant hover:bg-surface-container transition-colors" href="#" data-action-id="logs-6" onClick={(event) => { event.preventDefault(); actions?.["logs-6"]?.(); }}>
      <Terminal aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Logs</span>
      </a>
      </div>
      </nav>
      {/* Main Content Canvas */}
      <main className="flex-1 flex flex-col md:ml-[240px] h-full overflow-y-auto bg-background">
      {/* Header / Context */}
      <div className="px-xl py-lg border-b border-outline-variant bg-surface-container-lowest sticky top-0 z-30 flex justify-between items-center">
      <div>
      <div className="flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm mb-1">
      <a className="hover:text-primary transition-colors" href="#" data-action-id="jobs-7" onClick={(event) => { event.preventDefault(); actions?.["jobs-7"]?.(); }}>Jobs</a>
      <ChevronRight className="text-[16px]" aria-hidden={true} focusable="false" />
      <span>Edit Status</span>
      </div>
      <h1 className="font-headline-lg text-headline-lg text-primary">Status Editor</h1>
      </div>
      <div className="flex items-center gap-2 bg-surface-container-low px-3 py-1.5 rounded border border-outline-variant">
      <span className="w-2 h-2 rounded-full bg-error animate-pulse"></span>
      <span className="font-label-caps text-label-caps text-on-surface-variant">Unsaved changes</span>
      </div>
      </div>
      {/* Form Container */}
      <div className="p-xl max-w-4xl mx-auto w-full">
      <form className="space-y-6">
      {/* Bento Grid Layout for Form */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Main Form Area (Spans 2 cols on Desktop) */}
      <div className="md:col-span-2 space-y-6">
      {/* Core Details Card */}
      <div className="bg-surface-container-lowest border border-[#E2E8F0] rounded p-6 shadow-sm">
      <h2 className="font-headline-md text-headline-md text-primary mb-4 border-b border-outline-variant pb-2">Core Details</h2>
      <div className="space-y-4">
      {/* Job Title */}
      <div>
      <label className="block font-label-caps text-label-caps text-on-surface-variant mb-1" htmlFor="jobTitle">Job Title <span className="text-error">*</span></label>
      <input className="form-input w-full bg-surface border border-outline-variant rounded px-3 py-2 font-body-md text-body-md text-on-surface focus:border-secondary transition-colors" id="jobTitle" placeholder="Enter job title" type="text" defaultValue="PR-4092 Sync Validation" />
      </div>
      {/* PR Link */}
      <div>
      <label className="block font-label-caps text-label-caps text-on-surface-variant mb-1" htmlFor="prLink">PR Link</label>
      <div className="flex">
      <span className="inline-flex items-center px-3 rounded-l border border-r-0 border-outline-variant bg-surface-container-low text-on-surface-variant font-data-mono text-data-mono">
                                                  https://
                                              </span>
      <input className="form-input flex-1 bg-surface border border-outline-variant rounded-r px-3 py-2 font-data-mono text-data-mono text-on-surface focus:border-secondary transition-colors" id="prLink" type="text" defaultValue="github.com/org/repo/pull/4092" />
      </div>
      <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">Associated pull request URL for context tracking.</p>
      </div>
      {/* Supervisor Notes */}
      <div>
      <label className="block font-label-caps text-label-caps text-on-surface-variant mb-1" htmlFor="supervisorNotes">Supervisor Notes</label>
      <textarea className="form-input w-full bg-surface border border-outline-variant rounded px-3 py-2 font-body-md text-body-md text-on-surface focus:border-secondary transition-colors resize-y" id="supervisorNotes" rows={4}>Validation failed due to timeout in the auth-service integration tests. Needs manual review before retry.</textarea>
      </div>
      </div>
      </div>
      </div>
      {/* Sidebar Config Area */}
      <div className="space-y-6">
      {/* State Management Card */}
      <div className="bg-surface-container-lowest border border-[#E2E8F0] rounded p-6 shadow-sm border-l-2 border-l-error">
      <h2 className="font-headline-md text-headline-md text-primary mb-4 border-b border-outline-variant pb-2">State Management</h2>
      {/* Status Selector */}
      <div>
      <label className="block font-label-caps text-label-caps text-on-surface-variant mb-1" htmlFor="statusSelect">Current Status <span className="text-error">*</span></label>
      <select className="form-input w-full bg-surface border border-error rounded px-3 py-2 font-body-md text-body-md text-on-surface focus:border-secondary transition-colors appearance-none" id="statusSelect">
      <option value="draft">Draft</option>
      <option value="pending">Pending</option>
      <option value="active">Active</option>
      <option selected={true} value="failed">Failed</option>
      </select>
      <div className="mt-1 flex items-start gap-1 text-error">
      <CircleAlert className="text-[14px]" aria-hidden={true} focusable="false" />
      <span className="font-body-sm text-body-sm">Status set to failed on last execution.</span>
      </div>
      </div>
      </div>
      {/* Retry Configuration Card */}
      <div className="bg-surface-container-lowest border border-[#E2E8F0] rounded p-6 shadow-sm">
      <h2 className="font-headline-md text-headline-md text-primary mb-4 border-b border-outline-variant pb-2 flex items-center justify-between">
                                      Retry Config
                                      <BadgeHelp className="text-on-surface-variant text-[18px]" aria-hidden={true} focusable="false" />
      </h2>
      <div className="space-y-4">
      <div>
      <label className="block font-label-caps text-label-caps text-on-surface-variant mb-1" htmlFor="maxRetries">Max Retries</label>
      <input className="form-input w-full bg-surface border border-outline-variant rounded px-3 py-2 font-data-mono text-data-mono text-on-surface focus:border-secondary transition-colors" id="maxRetries" max="10" min="0" type="number" defaultValue="3" />
      </div>
      <div>
      <label className="flex items-center gap-2 cursor-pointer">
      <input defaultChecked={true} className="form-checkbox h-4 w-4 text-primary rounded border-outline-variant focus:ring-primary focus:ring-offset-0" type="checkbox" />
      <span className="font-body-md text-body-md text-on-surface">Exponential Backoff</span>
      </label>
      </div>
      </div>
      </div>
      </div>
      </div>
      {/* Form Actions Sticky Footer */}
      <div className="mt-8 flex justify-end gap-3 pt-4 border-t border-outline-variant bg-background sticky bottom-0 pb-xl">
      <button className="px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded font-body-md text-body-md text-on-surface hover:bg-surface-container-low transition-colors" type="button" data-action-id="cancel-2" onClick={actions?.["cancel-2"]}>
                              Cancel
                          </button>
      <button className="px-4 py-2 bg-primary text-on-primary rounded font-body-md text-body-md hover:opacity-90 transition-opacity flex items-center gap-2" type="submit" data-action-id="save-changes-3" onClick={actions?.["save-changes-3"]}>
      <Save className="text-[18px]" aria-hidden={true} focusable="false" />
                              Save Changes
                          </button>
      </div>
      </form>
      </div>
      </main>
      
    </>
  );
}
