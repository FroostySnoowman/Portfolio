import { useCallback, useLayoutEffect, useRef, useState } from "react";
import type { ComponentType } from "react";
import { pages } from "./content/pages";
import type { PageId } from "./content/pages";

const pagePaths = new Map<string, PageId>(
  (Object.keys(pages) as PageId[]).map((id) => [pages[id].path, id]),
);

const pageLoaders: Record<PageId, () => Promise<ComponentType>> = {
  home: () => import("./components/HomePage").then((module) => module.HomePage),
  mybreakpoint: () => import("./components/work/CaseStudy").then((module) => module.MyBreakPointCase),
  "craft-down-under": () => import("./components/work/CaseStudy").then((module) => module.CraftDownUnderCase),
};

const loadedPages = new Map<PageId, Promise<ComponentType>>();

function findPage(pathname: string) {
  const directory = pathname.replace(/\/index\.html$/, "/");
  return pagePaths.get(directory.endsWith("/") ? directory : directory + "/");
}

function loadPage(id: PageId) {
  const existing = loadedPages.get(id);
  if (existing) return existing;

  const pending = pageLoaders[id]().catch((error) => {
    loadedPages.delete(id);
    throw error;
  });
  loadedPages.set(id, pending);
  return pending;
}

export function portfolioDestination(target: EventTarget | null) {
  if (!(target instanceof Element)) return;

  const link = target.closest<HTMLAnchorElement>("a[href]");
  if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;

  const url = new URL(link.href);
  if (url.origin !== window.location.origin || !findPage(url.pathname)) return;
  return url;
}

export function preloadPage(url: URL) {
  const id = findPage(url.pathname);
  if (id) void loadPage(id).catch(() => undefined);
}

type Visit = {
  id: PageId;
  Component: ComponentType;
  url: URL;
  entry: number;
  action: "initial" | "link" | "history";
  changedPage: boolean;
  scroll?: number;
};

function historyEntry(): number | undefined {
  const entry: unknown = window.history.state?.portfolioEntry;
  return typeof entry === "number" ? entry : undefined;
}

export function usePortfolioNavigation(initialId: PageId, InitialPage: ComponentType) {
  const [visit, setVisit] = useState<Visit>(() => ({
    id: initialId,
    Component: InitialPage,
    url: new URL(window.location.href),
    entry: historyEntry() ?? 0,
    action: "initial",
    changedPage: false,
  }));
  const current = useRef(visit);
  const nextEntry = useRef(visit.entry);
  const request = useRef(0);
  const scrollPositions = useRef(new Map<number, number>());

  const navigate = useCallback(async (url: URL, action: "link" | "history", restoredEntry?: number) => {
    const pendingRequest = ++request.current;
    const previous = current.current;
    const id = findPage(url.pathname) ?? "home";
    const changedPage = previous.id !== id;
    let Component: ComponentType;

    try {
      Component = changedPage ? await loadPage(id) : previous.Component;
    } catch {
      if (pendingRequest !== request.current) return;
      if (action === "history") window.location.reload();
      else window.location.assign(url.href);
      return;
    }

    if (pendingRequest !== request.current) return;
    scrollPositions.current.set(previous.entry, window.scrollY);

    let entry = previous.entry;
    if (action === "history") {
      entry = restoredEntry ?? ++nextEntry.current;
      nextEntry.current = Math.max(nextEntry.current, entry);
      if (restoredEntry === undefined) {
        window.history.replaceState({ ...window.history.state, portfolioEntry: entry }, "");
      }
    } else if (url.href !== window.location.href || historyEntry() !== previous.entry) {
      entry = ++nextEntry.current;
      window.history.pushState({ portfolioEntry: entry }, "", url.href);
    }

    const nextVisit: Visit = {
      id,
      Component,
      url,
      entry,
      action,
      changedPage,
      scroll: action === "history" ? scrollPositions.current.get(entry) : undefined,
    };
    current.current = nextVisit;
    setVisit(nextVisit);
  }, []);

  useLayoutEffect(() => {
    loadedPages.set(initialId, Promise.resolve(InitialPage));
    const restoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    window.history.replaceState({ ...window.history.state, portfolioEntry: current.current.entry }, "");

    const onPopState = () => void navigate(new URL(window.location.href), "history", historyEntry());
    window.addEventListener("popstate", onPopState);
    return () => {
      ++request.current;
      window.removeEventListener("popstate", onPopState);
      window.history.scrollRestoration = restoration;
    };
  }, [initialId, InitialPage, navigate]);

  return { visit, open: (url: URL) => void navigate(url, "link") };
}
