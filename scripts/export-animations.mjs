#!/usr/bin/env node
/**
 * Empacota os componentes de animação numa pasta `export-animations/`
 * pronta para copiar/arrastar para outro projeto.
 *
 * Uso:
 *   node scripts/export-animations.mjs
 *
 * Consulte docs/ANIMATIONS_GUIDE.md para detalhes.
 */

import { mkdir, copyFile, writeFile, access } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const OUT_DIR = join(ROOT, "export-animations");

// Arquivos que compõem as animações (+ dependências internas)
const FILES = [
  "components/file-loading.tsx",
  "components/classified-unlock-animation.tsx",
  "components/document-batch-navigator.tsx",
  "components/document-viewer.tsx",
  "components/animations/index.ts",
  "docs/ANIMATIONS_GUIDE.md",
];

const DEPENDENCIES = {
  "framer-motion": "^11.0.0",
  "lucide-react": "latest",
};

async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

async function run() {
  console.log("[export-animations] Empacotando animações...");

  const copied = [];
  const skipped = [];

  for (const rel of FILES) {
    const src = join(ROOT, rel);
    if (!(await exists(src))) {
      skipped.push(rel);
      continue;
    }
    const dest = join(OUT_DIR, rel);
    await mkdir(dirname(dest), { recursive: true });
    await copyFile(src, dest);
    copied.push(rel);
  }

  // Gera um package.json parcial com as dependências necessárias
  const pkgHint = {
    _comment:
      "Instale estas dependências no projeto de destino: npm install framer-motion lucide-react",
    dependencies: DEPENDENCIES,
  };
  await writeFile(
    join(OUT_DIR, "REQUIRED_DEPENDENCIES.json"),
    JSON.stringify(pkgHint, null, 2),
    "utf8",
  );

  console.log(`[export-animations] ${copied.length} arquivo(s) copiado(s) para: ${OUT_DIR}`);
  copied.forEach((f) => console.log(`  ✓ ${f}`));
  if (skipped.length) {
    console.log("[export-animations] Ignorados (não encontrados):");
    skipped.forEach((f) => console.log(`  - ${f}`));
  }
  console.log("\n[export-animations] Pronto! Copie a pasta 'export-animations/' para o outro projeto.");
  console.log("Depois rode: npm install framer-motion lucide-react");
}

run().catch((err) => {
  console.error("[export-animations] Erro:", err);
  process.exit(1);
});
