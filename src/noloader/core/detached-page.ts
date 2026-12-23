import type { ModPageDescriptor } from "./ui-extension";

/** Main window -> page window: the page to show, or null when it is gone. */
export const DETACHED_PAGE_STATE_EVENT = "noloader:page-state";
/** Page window -> main window: the window can receive its page. */
export const DETACHED_PAGE_READY_EVENT = "noloader:page-ready";
/** Page window -> main window: the user used a control. */
export const DETACHED_PAGE_ACTION_EVENT = "noloader:page-action";

export interface DetachedPageState {
  modName: string;
  page: ModPageDescriptor;
  styles?: string;
}

export interface DetachedPageReady {
  label: string;
}

export interface DetachedPageAction {
  modId: string;
  pageId: string;
  action: string;
  value?: string | number | boolean;
}
