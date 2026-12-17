import { cpSync, mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import process from "node:process";
import products from "../content/products.json" with { type: "json" };

// A separate project keeps the normal Next build, API handlers and dynamic
// demonstrations intact. Only the project's exported out/ is ever published.
const repo =
  process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "GFG-Codex-Hackathon-";
if (!/^[a-z0-9_-][a-z0-9._-]*$/i.test(repo))
  throw Error("Unexpected project name");
const root = join(".next", "pages-project");
const basePath = "/" + repo;
mkdirSync(root, { recursive: true });
for (const target of [
  "app/page.tsx",
  "app/layout.tsx",
  "app/style.css",
  "app/orbit/static",
  "app/orbit/Cart.tsx",
  "app/orbit/Snapshot.tsx",
  "app/orbit/read.ts",
  "content",
  "engines",
  "components",
  "public",
  "tsconfig.json",
  "package.json",
  "postcss.config.mjs",
])
  cpSync(target, join(root, target), { recursive: true });
const config = {
  output: "export",
  basePath,
  trailingSlash: true,
  devIndicators: false,
  agentRules: false,
  experimental: { agentUpgrade: false },
  env: { NEXT_PUBLIC_PAGES_BASE: basePath },
};
writeFileSync(
  join(root, "next.config.mjs"),
  "export default " + JSON.stringify(config),
);
const prefixDir = join(root, "public", "prefix");
mkdirSync(prefixDir, { recursive: true });
for (const prefix of ["o", "or", "orb", "orbi", "orbit"]) {
  writeFileSync(
    join(prefixDir, prefix + ".json"),
    JSON.stringify({
      products: products.filter((p) => p.toLowerCase().startsWith(prefix)),
    }),
  );
}
const require = createRequire(import.meta.url);
const notices = ["next", "react", "react-dom", "lucide-react", "zod"].map(
  (name) =>
    name +
    "\n" +
    readFileSync(
      join("node_modules", name, name === "next" ? "license.md" : "LICENSE"),
      "utf8",
    ),
);
writeFileSync(join(root, "public", "notices.txt"), notices.join("\n\n"));
execFileSync(
  process.execPath,
  [require.resolve("next/dist/bin/next"), "build", "--webpack"],
  { cwd: root, stdio: "inherit" },
);
