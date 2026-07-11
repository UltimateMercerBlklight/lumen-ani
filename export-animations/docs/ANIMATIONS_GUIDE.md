# Guia de Animações Reutilizáveis

Este guia documenta as animações criadas neste projeto e como exportá-las/reutilizá-las
em outros projetos de forma rápida.

## Índice de Componentes

| Componente | Arquivo | O que faz |
|-----------|---------|-----------|
| `FileLoading` | `components/file-loading.tsx` | Loading estilo terminal/hacker ao abrir um arquivo (barra de progresso, log de sistema, scanline, descriptografia). |
| `ClassifiedUnlockAnimation` | `components/classified-unlock-animation.tsx` | Animação de desbloqueio de documento lacrado (selos quebrando, "ACESSO AUTORIZADO"). |
| `DocumentBatchNavigator` | `components/document-batch-navigator.tsx` | Navegação horizontal entre documentos + vertical entre partes (batch/table of contents). |

---

## Pré-requisitos (dependências)

Todas as animações usam:

- **React 18+** (`useState`, `useEffect`, `useRef`)
- **Tailwind CSS** (classes utilitárias + tokens `foreground`, `background`, `muted`, etc.)
- **lucide-react** (ícones) — usado em `ClassifiedUnlockAnimation` e `DocumentBatchNavigator`
- **framer-motion** — usado em `FileLoading`

Instale o que faltar no projeto de destino:

\`\`\`bash
npm install framer-motion lucide-react
# ou
pnpm add framer-motion lucide-react
\`\`\`

> **Tokens de tema:** os componentes usam classes como `text-foreground`, `bg-background`,
> `text-muted-foreground`, `border-foreground`. Se o projeto de destino não tiver esses tokens
> (padrão shadcn/ui), troque por cores diretas (ex.: `text-black`, `bg-white`) ou adicione os
> tokens ao seu `globals.css` / `tailwind.config`.

---

## Como usar cada animação

### 1. FileLoading — Loading de terminal

\`\`\`tsx
import { FileLoading } from "@/components/file-loading";

function Example() {
  const [loading, setLoading] = useState(true);

  if (loading) {
    return (
      <FileLoading
        fileName="RELATORIO_CONFIDENCIAL.pdf"
        onComplete={() => setLoading(false)}
      />
    );
  }

  return <div>Conteúdo liberado</div>;
}
\`\`\`

**Props:**
- `fileName: string` — nome exibido do arquivo.
- `onComplete?: () => void` — chamado quando o loading chega a 100%.

---

### 2. ClassifiedUnlockAnimation — Desbloqueio de documento lacrado

\`\`\`tsx
import { ClassifiedUnlockAnimation } from "@/components/classified-unlock-animation";

<ClassifiedUnlockAnimation
  fileName="PROJETO_SIGMA.doc"
  classification="ULTRA-SECRETO" // ULTRA-SECRETO | SECRETO | CONFIDENCIAL
  onComplete={() => console.log("desbloqueado")}
/>
\`\`\`

**Props:**
- `fileName: string`
- `classification?: string` — muda a cor (vermelho/laranja/amarelo).
- `onComplete?: () => void`

**Fluxo recomendado:** mostre `FileLoading` primeiro, depois `ClassifiedUnlockAnimation`,
e só então o conteúdo real. Veja `components/government/classified-section.tsx`.

---

### 3. DocumentBatchNavigator — Navegação horizontal + vertical

\`\`\`tsx
import { DocumentBatchNavigator } from "@/components/document-batch-navigator";

const documents = [
  { title: "Perfil", classification: "PÚBLICO", department: "RH", date: "2026", signedBy: "Admin", content: <p>...</p> },
  {
    title: "Avaliação",
    classification: "CONFIDENCIAL",
    department: "Educação",
    date: "2026",
    signedBy: "Diretor",
    content: <p>Resumo</p>,
    parts: [ // <- batch: habilita navegação vertical (índice)
      { id: "p1", title: "Semestre 1", content: <p>...</p> },
      { id: "p2", title: "Semestre 2", content: <p>...</p> },
    ],
  },
];

<DocumentBatchNavigator documents={documents} onBack={() => {}} />
\`\`\`

**Props:**
- `documents: Document[]` — cada documento pode ter `parts` opcional para o batch.
- `onBack: () => void`
- `initialIndex?`, `initialPartIndex?`

> Depende de `components/document-viewer.tsx`. Copie-o junto se for reutilizar.

---

## Como exportar para outro projeto (passo a passo)

### Opção A — Copiar arquivos manualmente

1. Copie os arquivos desejados para o novo projeto (mantendo a pasta `components/`):
   - `components/file-loading.tsx`
   - `components/classified-unlock-animation.tsx`
   - `components/document-batch-navigator.tsx` (+ `components/document-viewer.tsx`)
2. Instale as dependências: `npm install framer-motion lucide-react`
3. Garanta que o alias `@/` aponta para a raiz (ver `tsconfig.json` → `paths`).
4. Ajuste os tokens de tema se necessário (ver seção Pré-requisitos).

### Opção B — Barrel file (recomendado para reutilizar sempre)

Já existe um arquivo `components/animations/index.ts` que re-exporta tudo.
Basta copiar a pasta `components/animations/` + os componentes referenciados e importar assim:

\`\`\`tsx
import { FileLoading, ClassifiedUnlockAnimation, DocumentBatchNavigator } from "@/components/animations";
\`\`\`

### Opção C — Script de cópia rápida

Rode o script utilitário na raiz para empacotar os arquivos de animação numa pasta `export-animations/`:

\`\`\`bash
node scripts/export-animations.mjs
\`\`\`

Isso gera uma pasta pronta para arrastar para outro projeto.

---

## Checklist de portabilidade

- [ ] `framer-motion` e `lucide-react` instalados
- [ ] Alias `@/` configurado no `tsconfig.json`
- [ ] Tokens de tema (`foreground`, `background`, `muted`) presentes ou substituídos
- [ ] `document-viewer.tsx` copiado (se usar `DocumentBatchNavigator`)
