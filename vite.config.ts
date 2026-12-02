import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import type { Plugin } from "vite";
import { pageMetadata, pages } from "./src/content/pages.ts";

const htmlPages = new Map(
  Object.values(pages).map((page) => [resolve(import.meta.dirname, `.${page.path}index.html`), page]),
);

const staticPageMetadata: Plugin = {
  name: "portfolio-page-metadata",
  transformIndexHtml(_html, { filename }) {
    const page = htmlPages.get(resolve(filename));
    if (!page) return;

    const metadata = pageMetadata(page);
    return [
      { tag: "title", children: metadata.title, injectTo: "head" },
      { tag: "link", attrs: { rel: "canonical", href: metadata.canonical }, injectTo: "head" },
      ...metadata.tags.map(([attribute, key, content]) => ({
        tag: "meta",
        attrs: { [attribute]: key, content },
        injectTo: "head" as const,
      })),
    ];
  },
};

export default defineConfig({
  plugins: [react(), tailwindcss(), staticPageMetadata],
  input: [...htmlPages.keys()],
  build: { target: "es2022", assetsInlineLimit: 0 },
});
