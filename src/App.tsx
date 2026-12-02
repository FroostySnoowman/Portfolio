import { useEffect, useLayoutEffect, useRef } from "react";
import type { ComponentType, MouseEvent } from "react";
import { Footer } from "./components/Footer";
import { Nav } from "./components/Nav";
import { pageMetadata, pages } from "./content/pages";
import type { PageId } from "./content/pages";
import { portfolioDestination, preloadPage, usePortfolioNavigation } from "./navigation";

function anchorTarget(hash: string) {
  if (!hash) return null;
  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)));
  } catch {
    return null;
  }
}

function focusContent(element: HTMLElement) {
  if (!element.hasAttribute("tabindex")) element.tabIndex = -1;
  element.focus({ preventScroll: true });
}

export default function App({ initialId, InitialPage }: { initialId: PageId; InitialPage: ComponentType }) {
  const mainRef = useRef<HTMLElement>(null);
  const { visit, open } = usePortfolioNavigation(initialId, InitialPage);
  const { id, Component } = visit;
  const isHome = id === "home";

  useLayoutEffect(() => {
    const metadata = pageMetadata(pages[id]);
    document.title = metadata.title;
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", metadata.canonical);

    for (const [attribute, key, content] of metadata.tags) {
      document.querySelector(`meta[${attribute}="${key}"]`)?.setAttribute("content", content);
    }
  }, [id]);

  useLayoutEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    const target = anchorTarget(visit.url.hash);
    if (visit.action === "link" || visit.changedPage) {
      focusContent(target ?? main.querySelector("h1") ?? main);
    }

    if (visit.scroll !== undefined) {
      window.scrollTo({ top: visit.scroll, behavior: "instant" });
      return;
    }
    if (!target) {
      if (visit.action !== "initial") window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    const smooth = visit.action === "link" && !visit.changedPage
      && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: smooth ? "smooth" : "instant" });
    if (smooth || document.fonts.status === "loaded") return;

    const initialTop = window.scrollY;
    let active = true;
    // A font swap can shift the sections above a directly linked anchor.
    void document.fonts.ready.then(() => {
      if (active && window.location.href === visit.url.href && window.scrollY === initialTop) {
        target.scrollIntoView({ behavior: "instant" });
      }
    });

    return () => { active = false; };
  }, [visit]);

  useEffect(() => {
    const main = mainRef.current;
    if (!main || typeof IntersectionObserver === "undefined") return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (!reducedMotion.matches) target.classList.add("reveal-in");
      }
    }, { rootMargin: "0px 0px 16px 0px" });

    for (const element of main.querySelectorAll("[data-reveal]")) {
      if (element.getBoundingClientRect().top > window.innerHeight) observer.observe(element);
    }

    return () => observer.disconnect();
  }, [id]);

  const followLink = (event: MouseEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const url = portfolioDestination(event.target);
    if (!url) return;

    event.preventDefault();
    open(url);
  };

  const preloadLink = (event: { target: EventTarget | null }) => {
    const url = portfolioDestination(event.target);
    if (url && url.pathname !== visit.url.pathname) preloadPage(url);
  };

  const classes = [
    isHome ? "" : "page-shell case-study",
    visit.changedPage && visit.action === "link" ? "page-enter" : "",
  ].filter(Boolean).join(" ");

  return (
    <div onClick={followLink} onPointerOver={preloadLink} onFocus={preloadLink}>
      <a href="#main" className="skip-link">Skip to content</a>
      <Nav home={isHome ? "" : pages.home.path} />
      <main key={id} id="main" className={classes} ref={mainRef} tabIndex={-1}>
        <Component />
      </main>
      <Footer />
    </div>
  );
}
