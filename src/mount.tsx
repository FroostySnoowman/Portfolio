import "@fontsource-variable/ibm-plex-sans";
import { StrictMode } from "react";
import type { ComponentType } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import type { PageId } from "./content/pages";
import "./styles.css";

export function mountPortfolio(id: PageId, Page: ComponentType) {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App initialId={id} InitialPage={Page} />
    </StrictMode>,
  );
}
