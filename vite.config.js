import { readFileSync } from "node:fs";
import { defineConfig } from "vite";
import { build } from "esbuild";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Pre-render both pages so the layout is available before the animation code runs.
async function renderPages() {
  const { outputFiles } = await build({
    entryPoints: ["src/app/page.jsx"],
    jsx: "automatic",
    platform: "node",
    bundle: true,
    format: "esm",
    define: { "process.env.NODE_ENV": '"production"' },
    write: false,
  });
  const source = Buffer.from(outputFiles[0].contents).toString("base64");
  const { default: App } = await import(
    "data:text/javascript;base64," + source
  );
  return renderToStaticMarkup(createElement(App));
}
export default defineConfig({
  plugins: [
    {
      name: "landing-pages",
      async transformIndexHtml(html) {
        const icon = readFileSync(new URL("./public/pair.svg", import.meta.url)).toString("base64");
        return html.replace("/pair.svg", "data:image/svg+xml;base64," + icon).replace("<!--pages-->", await renderPages());
      },
      handleHotUpdate({ file, server }) {
        if (file.endsWith(".jsx")) server.ws.send({ type: "full-reload" });
      },
    },
  ],
});
