import { copyFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = new URL("../", import.meta.url);
const out = new URL("dist/", root);
const assets = ["index.html", "studio.css", "studio.js", "planner.html", "app.js", "styles.css"];

await mkdir(out, { recursive: true });
await Promise.all([
  ...assets.map((name) => copyFile(new URL(name, root), new URL(name, out))),
  copyFile(new URL("src/react-bits/LICENSE.md", root), new URL("react-bits-license.txt", out)),
  build({
    entryPoints: [fileURLToPath(new URL("src/AuditMotion.jsx", root))],
    outfile: fileURLToPath(new URL("audit-motion.js", out)),
    bundle: true,
    format: "esm",
    jsx: "automatic",
    minify: true,
    legalComments: "inline",
    banner: { js: "/*! Contains React Bits Tilted Card, Copyright (c) 2026 David Haz. See react-bits-license.txt. */" },
    define: { "process.env.NODE_ENV": '"production"' },
  }),
]);
