// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Settings and Preferences - SignalPatch Console
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { BadgeHelp, Bell, BellRing, CircleHelp, Columns3, Gavel, GitBranch, GripVertical, Kanban, LayoutDashboard, List, ListFilter, Menu, Pencil, Plus, Rows3, Search, Settings, Terminal, Trash2 } from "lucide-react";


export type SettingsAndPreferencesSignalpatchConsoleActionId = "quick-recovery-1" | "menu-2" | "notifications-3" | "settings-4" | "create-5" | "reset-to-default-6" | "save-preferences-7" | "edit-8" | "delete-9" | "edit-10" | "delete-11" | "add-new-filter-12" | "dashboard-1" | "jobs-2" | "workflows-3" | "supervision-4" | "help-5" | "logs-6";

export interface SettingsAndPreferencesSignalpatchConsoleProps {
  actions?: Partial<Record<SettingsAndPreferencesSignalpatchConsoleActionId, () => void>>;

}

export function SettingsAndPreferencesSignalpatchConsole({ actions }: SettingsAndPreferencesSignalpatchConsoleProps) {
  return (
    <>
      {/* SideNavBar (Web) */}
      <nav className="hidden md:flex bg-surface-container-lowest dark:bg-inverse-surface border-r border-outline-variant dark:border-outline fixed left-0 top-0 h-full w-[240px] flex-col py-xl px-md z-40 transition-colors duration-150 ease-in-out">
      <div className="mb-xl px-sm">
      <h1 className="font-headline-md text-headline-md font-black text-primary">Console</h1>
      <p className="font-data-mono text-data-mono text-on-surface-variant mt-xs">v2.4.0-stable</p>
      </div>
      <button className="w-full bg-primary text-on-primary font-body-md text-body-md font-bold py-sm px-md rounded mb-xl hover:bg-on-primary-fixed-variant transition-colors" type="button" data-action-id="quick-recovery-1" onClick={actions?.["quick-recovery-1"]}>
                  Quick Recovery
              </button>
      <ul className="flex flex-col gap-sm flex-grow">
      <li>
      <a className="flex items-center gap-md px-sm py-sm text-on-surface-variant dark:text-surface-variant hover:bg-surface-container dark:hover:bg-surface-variant rounded transition-colors font-label-caps text-label-caps" href="#" data-action-id="dashboard-1" onClick={(event) => { event.preventDefault(); actions?.["dashboard-1"]?.(); }}>
      <LayoutDashboard  style={{fontVariationSettings: "'FILL' 0"}} aria-hidden={true} focusable="false" />
                          Dashboard
                      </a>
      </li>
      <li>
      <a className="flex items-center gap-md px-sm py-sm text-on-surface-variant dark:text-surface-variant hover:bg-surface-container dark:hover:bg-surface-variant rounded transition-colors font-label-caps text-label-caps" href="#" data-action-id="jobs-2" onClick={(event) => { event.preventDefault(); actions?.["jobs-2"]?.(); }}>
      <BadgeHelp  style={{fontVariationSettings: "'FILL' 0"}} aria-hidden={true} focusable="false" />
                          Jobs
                      </a>
      </li>
      <li>
      <a className="flex items-center gap-md px-sm py-sm text-on-surface-variant dark:text-surface-variant hover:bg-surface-container dark:hover:bg-surface-variant rounded transition-colors font-label-caps text-label-caps" href="#" data-action-id="workflows-3" onClick={(event) => { event.preventDefault(); actions?.["workflows-3"]?.(); }}>
      <GitBranch  style={{fontVariationSettings: "'FILL' 0"}} aria-hidden={true} focusable="false" />
                          Workflows
                      </a>
      </li>
      <li>
      <a className="flex items-center gap-md px-sm py-sm text-on-surface-variant dark:text-surface-variant hover:bg-surface-container dark:hover:bg-surface-variant rounded transition-colors font-label-caps text-label-caps" href="#" data-action-id="supervision-4" onClick={(event) => { event.preventDefault(); actions?.["supervision-4"]?.(); }}>
      <Gavel  style={{fontVariationSettings: "'FILL' 0"}} aria-hidden={true} focusable="false" />
                          Supervision
                      </a>
      </li>
      </ul>
      <div className="mt-auto border-t border-outline-variant pt-md">
      <ul className="flex flex-col gap-sm">
      <li>
      <a className="flex items-center gap-md px-sm py-sm text-on-surface-variant dark:text-surface-variant hover:bg-surface-container dark:hover:bg-surface-variant rounded transition-colors font-label-caps text-label-caps" href="#" data-action-id="help-5" onClick={(event) => { event.preventDefault(); actions?.["help-5"]?.(); }}>
      <CircleHelp  style={{fontVariationSettings: "'FILL' 0"}} aria-hidden={true} focusable="false" />
                              Help
                          </a>
      </li>
      <li>
      <a className="flex items-center gap-md px-sm py-sm text-on-surface-variant dark:text-surface-variant hover:bg-surface-container dark:hover:bg-surface-variant rounded transition-colors font-label-caps text-label-caps" href="#" data-action-id="logs-6" onClick={(event) => { event.preventDefault(); actions?.["logs-6"]?.(); }}>
      <Terminal  style={{fontVariationSettings: "'FILL' 0"}} aria-hidden={true} focusable="false" />
                              Logs
                          </a>
      </li>
      </ul>
      </div>
      </nav>
      {/* Main Content Canvas */}
      <main className="flex-1 md:ml-[240px] flex flex-col min-w-0 bg-background">
      {/* TopNavBar */}
      <header className="bg-surface dark:bg-surface-dim font-body-md text-body-md w-full h-14 border-b border-outline-variant dark:border-outline flex justify-between items-center px-lg sticky top-0 z-50">
      <div className="flex items-center gap-md">
      {/* Mobile Menu Button */}
      <button className="md:hidden text-on-surface-variant p-sm rounded hover:bg-surface-container-low transition-colors" type="button" aria-label="Menu" data-action-id="menu-2" onClick={actions?.["menu-2"]}>
      <Menu aria-hidden={true} focusable="false" />
      </button>
      <span className="font-headline-md text-headline-md font-bold text-primary dark:text-primary-fixed-dim md:hidden">SignalPatch Console</span>
      </div>
      {/* Search Bar placeholder for spacing, though strictly nav right actions requested */}
      <div className="hidden md:flex flex-1 max-w-md mx-xl relative">
      <Search className="absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant" aria-hidden={true} focusable="false" />
      <input className="w-full bg-surface-container-lowest border border-outline-variant rounded pl-10 pr-sm py-xs font-body-sm text-body-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors" placeholder="Search resources..." type="text" />
      </div>
      <div className="flex items-center gap-md">
      <button aria-label="notifications" className="text-on-surface-variant hover:bg-surface-container-low p-xs rounded transition-colors" type="button" data-action-id="notifications-3" onClick={actions?.["notifications-3"]}>
      <Bell aria-hidden={true} focusable="false" />
      </button>
      <button aria-label="settings" className="text-secondary dark:text-secondary-fixed border-b-2 border-secondary p-xs transition-colors" type="button" data-action-id="settings-4" onClick={actions?.["settings-4"]}>
      <Settings aria-hidden={true} focusable="false" />
      </button>
      <div className="h-6 w-px bg-outline-variant mx-xs"></div>
      <button className="bg-primary text-on-primary font-label-caps text-label-caps px-sm py-xs rounded hover:bg-on-primary-fixed-variant transition-colors" type="button" data-action-id="create-5" onClick={actions?.["create-5"]}>
                          Create
                      </button>
      </div>
      </header>
      {/* Page Content */}
      <div className="p-container-margin md:p-xl flex-1 overflow-y-auto">
      <div className="max-w-4xl mx-auto">
      <div className="mb-xl flex flex-col md:flex-row md:items-end justify-between gap-md border-b border-outline-variant pb-md">
      <div>
      <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">Settings &amp; Preferences</h2>
      <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">Manage your console experience, views, and operational notifications.</p>
      </div>
      <div className="flex gap-sm">
      <button className="bg-surface-container-lowest text-on-surface border border-outline-variant font-label-caps text-label-caps px-md py-sm rounded hover:bg-surface-container-low transition-colors" type="button" data-action-id="reset-to-default-6" onClick={actions?.["reset-to-default-6"]}>
                                  Reset to Default
                              </button>
      <button className="bg-primary text-on-primary font-label-caps text-label-caps px-md py-sm rounded hover:bg-on-primary-fixed-variant transition-colors" type="button" data-action-id="save-preferences-7" onClick={actions?.["save-preferences-7"]}>
                                  Save Preferences
                              </button>
      </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl">
      {/* View Configuration */}
      <section className="lg:col-span-8 space-y-xl">
      {/* Saved Filters Management */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-lg">
      <h3 className="font-headline-md text-headline-md text-on-surface mb-sm flex items-center gap-sm">
      <ListFilter className="text-primary" aria-hidden={true} focusable="false" />
                                      Saved Filters
                                  </h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant mb-md">Manage your active filter presets for Workflows and Jobs.</p>
      <div className="space-y-sm">
      {/* Filter Item */}
      <div className="flex items-center justify-between border border-outline-variant rounded p-sm bg-surface">
      <div className="flex items-center gap-md">
      <GripVertical className="text-outline" aria-hidden={true} focusable="false" />
      <div>
      <p className="font-body-md text-body-md text-on-surface font-semibold">Critical Failures (Prod)</p>
      <p className="font-data-mono text-data-mono text-on-surface-variant mt-1">status:failed AND env:production</p>
      </div>
      </div>
      <div className="flex items-center gap-sm">
      <button className="text-on-surface-variant hover:text-primary transition-colors p-xs" type="button" aria-label="Edit" data-action-id="edit-8" onClick={actions?.["edit-8"]}><Pencil className="text-[18px]" aria-hidden={true} focusable="false" /></button>
      <button className="text-on-surface-variant hover:text-error transition-colors p-xs" type="button" aria-label="Delete" data-action-id="delete-9" onClick={actions?.["delete-9"]}><Trash2 className="text-[18px]" aria-hidden={true} focusable="false" /></button>
      </div>
      </div>
      {/* Filter Item */}
      <div className="flex items-center justify-between border border-outline-variant rounded p-sm bg-surface">
      <div className="flex items-center gap-md">
      <GripVertical className="text-outline" aria-hidden={true} focusable="false" />
      <div>
      <p className="font-body-md text-body-md text-on-surface font-semibold">My Active Reviews</p>
      <p className="font-data-mono text-data-mono text-on-surface-variant mt-1">assignee:@me AND state:open</p>
      </div>
      </div>
      <div className="flex items-center gap-sm">
      <button className="text-on-surface-variant hover:text-primary transition-colors p-xs" type="button" aria-label="Edit" data-action-id="edit-10" onClick={actions?.["edit-10"]}><Pencil className="text-[18px]" aria-hidden={true} focusable="false" /></button>
      <button className="text-on-surface-variant hover:text-error transition-colors p-xs" type="button" aria-label="Delete" data-action-id="delete-11" onClick={actions?.["delete-11"]}><Trash2 className="text-[18px]" aria-hidden={true} focusable="false" /></button>
      </div>
      </div>
      <button className="mt-sm flex items-center gap-xs font-label-caps text-label-caps text-secondary hover:text-secondary-container transition-colors" type="button" data-action-id="add-new-filter-12" onClick={actions?.["add-new-filter-12"]}>
      <Plus className="text-[16px]" aria-hidden={true} focusable="false" /> Add New Filter
                                      </button>
      </div>
      </div>
      {/* Default View Selection */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-lg">
      <h3 className="font-headline-md text-headline-md text-on-surface mb-sm flex items-center gap-sm">
      <Kanban className="text-primary" aria-hidden={true} focusable="false" />
                                      Default View Layout
                                  </h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant mb-md">Select the default layout when opening Workflows and Dashboards.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
      <label className="relative flex cursor-pointer rounded-lg border border-outline-variant p-md hover:bg-surface-container-low transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary-fixed/10">
      <input defaultChecked={true} className="mt-0.5" name="view_layout" type="radio" defaultValue="list" />
      <div className="ml-sm flex flex-col">
      <span className="font-body-md text-body-md text-on-surface font-semibold flex items-center gap-xs">
      <List className="text-[18px]" aria-hidden={true} focusable="false" /> Data List
                                              </span>
      <span className="font-body-sm text-body-sm text-on-surface-variant mt-xs">High density table layout optimized for scanning status and timestamps.</span>
      </div>
      </label>
      <label className="relative flex cursor-pointer rounded-lg border border-outline-variant p-md hover:bg-surface-container-low transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary-fixed/10">
      <input className="mt-0.5" name="view_layout" type="radio" defaultValue="board" />
      <div className="ml-sm flex flex-col">
      <span className="font-body-md text-body-md text-on-surface font-semibold flex items-center gap-xs">
      <Columns3 className="text-[18px]" aria-hidden={true} focusable="false" /> Kanban Board
                                              </span>
      <span className="font-body-sm text-body-sm text-on-surface-variant mt-xs">Visual pipeline layout for tracking job progression through stages.</span>
      </div>
      </label>
      </div>
      </div>
      </section>
      {/* Sidebar Configuration */}
      <section className="lg:col-span-4 space-y-xl">
      {/* UI Density */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-lg">
      <h3 className="font-headline-md text-headline-md text-on-surface mb-sm flex items-center gap-sm">
      <Rows3 className="text-primary" aria-hidden={true} focusable="false" />
                                      UI Density
                                  </h3>
      <div className="space-y-sm mt-md">
      <label className="flex items-start gap-sm cursor-pointer group">
      <input defaultChecked={true} className="mt-1" name="density" type="radio" defaultValue="compact" />
      <div>
      <span className="font-body-md text-body-md text-on-surface block group-hover:text-primary transition-colors">Compact (High Density)</span>
      <span className="font-body-sm text-body-sm text-on-surface-variant">Recommended for data tables.</span>
      </div>
      </label>
      <label className="flex items-start gap-sm cursor-pointer group">
      <input className="mt-1" name="density" type="radio" defaultValue="standard" />
      <div>
      <span className="font-body-md text-body-md text-on-surface block group-hover:text-primary transition-colors">Standard (Spacious)</span>
      <span className="font-body-sm text-body-sm text-on-surface-variant">Increased padding for touch devices.</span>
      </div>
      </label>
      </div>
      </div>
      {/* Notification Toggles */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-lg">
      <h3 className="font-headline-md text-headline-md text-on-surface mb-sm flex items-center gap-sm">
      <BellRing className="text-primary" aria-hidden={true} focusable="false" />
                                      Event Alerts
                                  </h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant mb-md pb-md border-b border-outline-variant">Configure in-app toast notifications for operational events.</p>
      <div className="space-y-md">
      <div className="flex items-center justify-between">
      <div>
      <p className="font-body-md text-body-md text-on-surface">Job Failures</p>
      <p className="font-body-sm text-body-sm text-on-surface-variant">Alert on pipeline failure</p>
      </div>
      <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
      <input defaultChecked={true} className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-outline-variant appearance-none cursor-pointer" id="toggle_failures" name="toggle_failures" type="checkbox" />
      <label className="toggle-label block overflow-hidden h-5 rounded-full bg-outline-variant cursor-pointer" htmlFor="toggle_failures"></label>
      </div>
      </div>
      <div className="flex items-center justify-between">
      <div>
      <p className="font-body-md text-body-md text-on-surface">Auto-Retries</p>
      <p className="font-body-sm text-body-sm text-on-surface-variant">Alert when job restarts</p>
      </div>
      <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
      <input className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-outline-variant appearance-none cursor-pointer" id="toggle_retries" name="toggle_retries" type="checkbox" />
      <label className="toggle-label block overflow-hidden h-5 rounded-full bg-outline-variant cursor-pointer" htmlFor="toggle_retries"></label>
      </div>
      </div>
      </div>
      </div>
      </section>
      </div>
      </div>
      </div>
      </main>
    </>
  );
}
