// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Empty and Error Recovery - SignalPatch Console
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { BadgeHelp, Bell, CircleHelp, CirclePlus, Gavel, GitBranch, LayoutDashboard, Menu, RefreshCw, Search, Settings, Terminal, WifiOff, Wrench } from "lucide-react";


export type EmptyAndErrorRecoverySignalpatchConsoleActionId = "search-1" | "create-2" | "quick-recovery-3" | "notifications-4" | "settings-5" | "create-6" | "retry-connection-7" | "create-new-record-8" | "dashboard-1" | "jobs-2" | "workflows-3" | "supervision-4" | "help-5" | "logs-6" | "clear-active-filters-to-view-cached-data-7";

export interface EmptyAndErrorRecoverySignalpatchConsoleProps {
  actions?: Partial<Record<EmptyAndErrorRecoverySignalpatchConsoleActionId, () => void>>;

}

export function EmptyAndErrorRecoverySignalpatchConsole({ actions }: EmptyAndErrorRecoverySignalpatchConsoleProps) {
  return (
    <>
      {/* TopNavBar (Mobile Only) */}
      <header className="flex md:hidden justify-between items-center px-lg w-full sticky top-0 z-50 h-14 bg-surface border-b border-outline-variant">
      <div className="flex items-center gap-sm">
      <Menu className="text-primary" aria-hidden={true} focusable="false" />
      <span className="font-headline-md text-headline-md font-bold text-primary">SignalPatch Console</span>
      </div>
      <div className="flex items-center gap-sm">
      <button className="p-unit hover:bg-surface-container-low transition-colors rounded-full active:opacity-80" type="button" aria-label="Search" data-action-id="search-1" onClick={actions?.["search-1"]}>
      <Search className="text-on-surface-variant" aria-hidden={true} focusable="false" />
      </button>
      <button className="bg-primary text-on-primary px-sm py-xs rounded hover:opacity-90 transition-opacity font-body-sm text-body-sm" type="button" data-action-id="create-2" onClick={actions?.["create-2"]}>
                      Create
                  </button>
      </div>
      </header>
      {/* SideNavBar (Desktop Only) */}
      <nav className="hidden md:flex flex-col h-screen py-xl px-md fixed left-0 top-0 w-[240px] bg-surface-container-lowest border-r border-outline-variant z-40 transition-colors duration-150 ease-in-out">
      <div className="mb-xl flex flex-col gap-xs px-sm">
      <div className="flex items-center gap-sm">
      <div className="w-8 h-8 rounded bg-primary-container text-on-primary-container flex items-center justify-center font-bold">SP</div>
      <div>
      <h1 className="font-headline-md text-headline-md font-black text-primary">Console</h1>
      <span className="font-data-mono text-data-mono text-on-surface-variant text-[10px]">v2.4.0-stable</span>
      </div>
      </div>
      </div>
      <button className="mb-lg bg-surface-container-high hover:bg-surface-variant text-on-surface w-full py-sm px-md rounded border border-outline-variant font-label-caps text-label-caps flex items-center justify-center gap-sm transition-colors" type="button" data-action-id="quick-recovery-3" onClick={actions?.["quick-recovery-3"]}>
      <Wrench className="text-[16px]" aria-hidden={true} focusable="false" />
                  Quick Recovery
              </button>
      <div className="flex-1 flex flex-col gap-xs">
      <a className="flex items-center gap-sm py-sm px-sm rounded hover:bg-surface-container text-on-surface-variant font-label-caps text-label-caps transition-colors" href="#" data-action-id="dashboard-1" onClick={(event) => { event.preventDefault(); actions?.["dashboard-1"]?.(); }}>
      <LayoutDashboard className="text-[18px]" aria-hidden={true} focusable="false" />
                      Dashboard
                  </a>
      <a className="flex items-center gap-sm py-sm px-sm rounded hover:bg-surface-container text-on-surface-variant font-label-caps text-label-caps transition-colors" href="#" data-action-id="jobs-2" onClick={(event) => { event.preventDefault(); actions?.["jobs-2"]?.(); }}>
      <BadgeHelp className="text-[18px]" aria-hidden={true} focusable="false" />
                      Jobs
                  </a>
      <a className="flex items-center gap-sm py-sm px-sm rounded hover:bg-surface-container text-on-surface-variant font-label-caps text-label-caps transition-colors" href="#" data-action-id="workflows-3" onClick={(event) => { event.preventDefault(); actions?.["workflows-3"]?.(); }}>
      <GitBranch className="text-[18px]" aria-hidden={true} focusable="false" />
                      Workflows
                  </a>
      <a className="flex items-center gap-sm py-sm px-sm rounded hover:bg-surface-container text-on-surface-variant font-label-caps text-label-caps transition-colors" href="#" data-action-id="supervision-4" onClick={(event) => { event.preventDefault(); actions?.["supervision-4"]?.(); }}>
      <Gavel className="text-[18px]" aria-hidden={true} focusable="false" />
                      Supervision
                  </a>
      </div>
      <div className="mt-auto flex flex-col gap-xs pt-lg border-t border-outline-variant">
      <a className="flex items-center gap-sm py-sm px-sm rounded hover:bg-surface-container text-on-surface-variant font-label-caps text-label-caps transition-colors" href="#" data-action-id="help-5" onClick={(event) => { event.preventDefault(); actions?.["help-5"]?.(); }}>
      <CircleHelp className="text-[18px]" aria-hidden={true} focusable="false" />
                      Help
                  </a>
      <a className="flex items-center gap-sm py-sm px-sm rounded hover:bg-surface-container text-on-surface-variant font-label-caps text-label-caps transition-colors" href="#" data-action-id="logs-6" onClick={(event) => { event.preventDefault(); actions?.["logs-6"]?.(); }}>
      <Terminal className="text-[18px]" aria-hidden={true} focusable="false" />
                      Logs
                  </a>
      </div>
      </nav>
      {/* Main Content Area */}
      <main className="flex-1 md:ml-[240px] flex flex-col h-[calc(100vh-56px)] md:h-screen overflow-auto bg-surface-container-low p-md md:p-xl">
      {/* Top App Bar (Desktop Context inside main area) */}
      <div className="hidden md:flex justify-between items-center mb-xl w-full h-14 border-b border-outline-variant pb-md">
      <div className="flex items-center gap-sm bg-surface rounded border border-outline-variant px-sm py-xs w-64">
      <Search className="text-on-surface-variant text-[18px]" aria-hidden={true} focusable="false" />
      <input className="bg-transparent border-none focus:ring-0 text-body-sm font-body-sm w-full p-0 text-on-surface placeholder:text-on-surface-variant" placeholder="Search resources..." type="text" />
      </div>
      <div className="flex items-center gap-md">
      <button className="p-unit text-on-surface-variant hover:text-primary transition-colors" type="button" aria-label="Notifications" data-action-id="notifications-4" onClick={actions?.["notifications-4"]}>
      <Bell aria-hidden={true} focusable="false" />
      </button>
      <button className="p-unit text-on-surface-variant hover:text-primary transition-colors" type="button" aria-label="Settings" data-action-id="settings-5" onClick={actions?.["settings-5"]}>
      <Settings aria-hidden={true} focusable="false" />
      </button>
      <div className="w-8 h-8 rounded-full bg-surface-variant border border-outline-variant overflow-hidden">
      <img alt="User profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBYASPIhuFtlZzv5WzxFwWhWIw2EJwvi3rXqWgpM63OGRL-Cx07aTYWY6qmJOozk_VWirvs_cJzGWrNV26MBr2BbyxPWWL6__rWEt92vNiYfzHTgStlEPjJ3vAxk-w-8IBor8mcs3d6v80aQV9CQ_b3yVsuZX84DbykFtDPaM2-CWpJb1fWNEaVSb3IZaA-C0N3bHb8ttbIcIEFRzryAdP0Yho_aXDdZezYoCYzCmjR9uxcu6h37cSiqi37SgDfEmVkLfTCCR1NBMM" />
      </div>
      <button className="bg-primary text-on-primary px-md py-sm rounded hover:bg-surface-tint transition-colors font-body-sm text-body-sm ml-sm" type="button" data-action-id="create-6" onClick={actions?.["create-6"]}>
                          Create
                      </button>
      </div>
      </div>
      {/* Recovery State Canvas */}
      <div className="flex-1 flex items-center justify-center">
      <div className="bg-surface border border-error-container rounded-xl p-xl max-w-2xl w-full shadow-sm flex flex-col md:flex-row gap-xl items-start relative overflow-hidden">
      {/* Decorative Error Accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-error"></div>
      {/* Error Icon Container */}
      <div className="shrink-0 w-16 h-16 rounded-full bg-error-container flex items-center justify-center text-error">
      <WifiOff  style={{fontVariationSettings: "'FILL' 1"}} className="text-[32px]" aria-hidden={true} focusable="false" />
      </div>
      {/* Error Content */}
      <div className="flex-1 flex flex-col gap-md w-full">
      <div>
      <div className="flex items-center gap-sm mb-xs">
      <span className="font-label-caps text-label-caps bg-error-container text-error px-sm py-unit rounded">CRITICAL FAILURE</span>
      <span className="font-data-mono text-data-mono text-on-surface-variant">ERR_CONN_TIMEOUT_0x8F</span>
      </div>
      <h2 className="font-headline-lg text-headline-lg md:font-headline-lg text-on-surface mb-xs">Telemetry Connection Lost</h2>
      <p className="font-body-md text-body-md text-on-surface-variant">
                                  The console has lost its secure websocket connection to the primary delivery pipeline. Live job statuses and workflow data cannot be retrieved. This may be due to a network interruption or a backend service deployment.
                              </p>
      </div>
      {/* Diagnostic Details */}
      <div className="bg-surface-container-low rounded p-md border border-outline-variant mt-sm">
      <div className="flex justify-between items-center mb-sm">
      <span className="font-label-caps text-label-caps text-on-surface">Diagnostic Info</span>
      <span className="font-data-mono text-data-mono text-on-surface-variant">10:42:15 UTC</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-sm font-data-mono text-data-mono">
      <div className="flex flex-col">
      <span className="text-on-surface-variant">Endpoint:</span>
      <span className="text-on-surface truncate">wss://api.signalpatch.io/v1/stream</span>
      </div>
      <div className="flex flex-col">
      <span className="text-on-surface-variant">Last Ping:</span>
      <span className="text-on-surface">45 seconds ago</span>
      </div>
      <div className="flex flex-col">
      <span className="text-on-surface-variant">Region:</span>
      <span className="text-on-surface">us-east-1a</span>
      </div>
      <div className="flex flex-col">
      <span className="text-on-surface-variant">Retries:</span>
      <span className="text-on-surface">3/5</span>
      </div>
      </div>
      </div>
      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-sm mt-lg pt-md border-t border-outline-variant">
      <button className="bg-primary text-on-primary px-lg py-sm rounded font-body-sm text-body-sm hover:bg-surface-tint transition-colors flex items-center justify-center gap-xs" type="button" data-action-id="retry-connection-7" onClick={actions?.["retry-connection-7"]}>
      <RefreshCw className="text-[18px]" aria-hidden={true} focusable="false" />
                                  Retry Connection
                              </button>
      <button className="bg-surface text-on-surface border border-outline-variant px-lg py-sm rounded font-body-sm text-body-sm hover:bg-surface-container-low transition-colors flex items-center justify-center gap-xs" type="button" data-action-id="create-new-record-8" onClick={actions?.["create-new-record-8"]}>
      <CirclePlus className="text-[18px]" aria-hidden={true} focusable="false" />
                                  Create New Record
                              </button>
      </div>
      <div className="mt-sm">
      <a className="text-secondary hover:text-secondary-container font-body-sm text-body-sm flex items-center gap-xs transition-colors w-fit" href="#" data-action-id="clear-active-filters-to-view-cached-data-7" onClick={(event) => { event.preventDefault(); actions?.["clear-active-filters-to-view-cached-data-7"]?.(); }}>
      <BadgeHelp className="text-[16px]" aria-hidden={true} focusable="false" />
                                  Clear active filters to view cached data
                              </a>
      </div>
      </div>
      </div>
      </div>
      </main>
    </>
  );
}
