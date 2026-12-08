# Arquitetura — Portfolio

Stack, estrutura, decisões técnicas e convenções. Para identidade visual, veja [DESIGN.md](DESIGN.md). Para escopo e conteúdo, veja [PLANNING.md](PLANNING.md).

## 1. Visão geral

Site **estático, modular e baseado em componentes**, sem backend nem banco de dados. Todas as páginas são geradas no build (SSG) para cada idioma. A única lógica no servidor é o **proxy** de idioma, que roda antes de cada requisição de página.

```
Visitante (desktop · tablet · mobile)
        │  HTTPS
        ▼
Vercel ── Proxy (next-intl): detecção de idioma, cookie, redirecionamento
        │
        ▼
Next.js App Router ── HTML estático por locale (/pt, /en)
        ├── Pages       Home, Projects, Lab, páginas de projeto
        ├── Components  ui · layout · sections · effects · providers
        ├── Providers   Theme (next-themes) · i18n (next-intl)
        ├── Data        src/data/*.ts (conteúdo tipado)
        ├── Messages    messages/{pt,en}.json (textos de interface)
        └── Assets      public/ (imagens, PDF)
```

## 2. Stack

| Camada | Tecnologia | Versão instalada |
| --- | --- | --- |
| Framework | Next.js (App Router, Turbopack) | 16.5.1 |
| UI | React | 19.3.1 |
| Linguagem | TypeScript (strict) | 5.x |
| Estilo | Tailwind CSS (loader `@tailwindcss/turbopack`) + CSS nativo | 4.3.3 |
| Internacionalização | next-intl | 4.16 |
| Temas | next-themes | 0.4 |
| Animação | Motion (uso pontual) | 15 |
| Ícones | lucide-react | 1.x |
| Fontes | Geist e Geist Mono via `next/font/google` (auto-hospedadas no build) | — |
| Qualidade | ESLint 10 (`eslint-config-next`), Prettier 3 (+ `prettier-plugin-tailwindcss`) | — |
| Testes (Fase 6) | Vitest, Playwright | — |
| CI/CD | GitHub Actions, Vercel | — |
| Ambiente | Node.js 24.14, npm 11.9, Windows e VS Code | — |

O Next.js 16 tem APIs diferentes das versões antigas. A documentação da versão instalada fica em `node_modules/next/dist/docs/`.

## 3. Estrutura de diretórios

Estado atual: o que está marcado com `*` ainda será criado. Diretórios só são criados quando recebem o primeiro arquivo.

```
portfolio/
├── .github/workflows/ci.yml          * Fase 6
├── docs/                             PLANNING · DESIGN · ARCHITECTURE · ROADMAP
├── messages/
│   ├── pt.json                       textos de interface (fonte da tipagem)
│   └── en.json
├── public/
│   ├── demos/little-universe.html    demo isolada do Lab (cópia do repositório ProgramasTedio)
│   ├── images/ projects/ resume/     * conforme houver material
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx            layout raiz (html lang, fontes, providers, metadata)
│   │   │   ├── page.tsx              Home
│   │   │   ├── not-found.tsx         404 localizada
│   │   │   ├── [...rest]/page.tsx    captura rotas inexistentes → notFound()
│   │   │   ├── projects/             catálogo · [slug]/ estudo de caso
│   │   │   └── lab/                  catálogo · [slug]/ experimento
│   │   ├── globals.css               tokens de design e efeitos
│   │   ├── favicon.ico
│   │   ├── sitemap.ts                * Fase 6
│   │   └── robots.ts                 * Fase 6
│   ├── components/                   ui · layout · sections · effects · providers · illustrations · case-study · seo
│   ├── data/                         projects · case-studies · lab-studies · profile · timeline · principles · stack · navigation
│   ├── hooks/                        useScrolled · useActiveSection · useMounted
│   ├── i18n/
│   │   ├── routing.ts                locales, padrão, cookie
│   │   ├── request.ts                carrega as mensagens por requisição
│   │   └── navigation.ts             Link, useRouter etc. com locale
│   ├── lib/site.ts                   URL e nome do site
│   ├── types/next-intl.d.ts          tipagem de Locale e Messages
│   └── proxy.ts                      detecção de idioma (next-intl)
├── tests/                            * unit/ · e2e/
├── CLAUDE.md · AGENTS.md · README.md
└── configs: next.config.ts · tsconfig.json · eslint.config.mjs · .prettierrc · .editorconfig
```

Não há `postcss.config.mjs`: com Turbopack, o Tailwind 4 é processado pelo loader `@tailwindcss/turbopack` configurado em `next.config.ts`.

## 4. Internacionalização

| Aspecto | Implementação |
| --- | --- |
| Locales | `pt` (padrão e fallback) e `en`, sempre com prefixo (`localePrefix: "always"`) |
| Detecção | Na primeira visita, o cabeçalho `Accept-Language`. Idiomas não suportados caem em `pt` |
| Persistência | Cookie `NEXT_LOCALE`, válido por 1 ano. A escolha salva vale mais que o idioma do navegador |
| Tags BCP 47 | `pt` → `pt-BR`, `en` → `en` (`localeTags` em `routing.ts`). Usadas em `<html lang>`, hreflang e Open Graph |
| Textos de interface | `messages/{pt,en}.json`. O tipo das mensagens vem de `pt.json`, então uma chave inexistente vira erro de compilação |
| Conteúdo (projetos, perfil) | Arquivos TypeScript em `src/data/` com campos localizados `{ pt, en }` |
| SEO | `generateMetadata` por locale, com `canonical` e `alternates.languages` (`pt-BR`, `en`, `x-default`) |
| Estático | `generateStaticParams` + `setRequestLocale` em todo layout e página |
| Slugs | Iguais nos dois idiomas (`/pt/projects/nutria` ↔ `/en/projects/nutria`) |

## 5. Temas

`next-themes` com `attribute="class"`, `defaultTheme="system"` e `disableTransitionOnChange`. O `<html>` recebe `suppressHydrationWarning`, e o script do next-themes aplica a classe antes da primeira pintura, então não há flash de tema. Os tokens trocam de valor por variáveis CSS em `:root` e `.dark`. O `ThemeToggle` mostra um placeholder do mesmo tamanho até montar, para não divergir na hidratação.

## 6. Modelo de dados (planejado)

```ts
type Localized<T = string> = Record<Locale, T>;

interface Project {
  slug: string;
  kind: "project" | "lab";
  featured: boolean;
  status: "active" | "in-development" | "completed";
  title: string;
  category: Localized;
  summary: Localized;
  stack: string[];
  repository?: { url: string; note?: Localized }; // ex.: "repositório da equipe"
  caseStudy?: Partial<Record<CaseStudySection, Localized>>; // seções sem conteúdo são omitidas
  media?: { src: string; alt: Localized; isIllustration: boolean }[];
}
```

A tipagem forte garante que todo projeto tenha conteúdo nos dois idiomas, que seções vazias não sejam renderizadas e que ilustrações sejam sempre identificadas como tal.

## 7. Diretrizes

- **Server Components por padrão.** Client Components só em: tema, idioma, navbar (scroll e seção ativa), menu mobile, spotlight e animações de entrada.
- **Separação:** dados em `data/`, apresentação em `components/`, lógica pura em `lib/`.
- **Componentes pequenos e compostos.** Sem `any` e sem abstrações prematuras.
- **Efeitos em CSS nativo.** Motion só onde agrega valor (menu mobile).
- **Dependências:** cada nova dependência precisa de justificativa registrada aqui.
- **Imagens:** `next/image`, com dimensões explícitas para não causar CLS.
- **Alias:** `@/*` → `src/*`.

## 8. Qualidade e testes

| Ferramenta | Comando | Finalidade |
| --- | --- | --- |
| TypeScript | `npm run typecheck` | `next typegen` + `tsc --noEmit` (gera os tipos `PageProps` e `LayoutProps` antes da checagem) |
| ESLint | `npm run lint` | Qualidade (core-web-vitals + typescript + prettier) |
| Prettier | `npm run format:check` | Formatação (`docs/` fica de fora) |
| Build | `npm run build` | Validação final |
| Vitest | `npm test` | Dados e utilitários: todo campo localizado existe nos dois idiomas, mensagens PT/EN com as mesmas chaves e placeholders, slugs únicos, estudo de caso para cada projeto, links de repositório válidos, perfil sem telefone, canonical e hreflang |
| Playwright | `npm run test:e2e` | Roda contra o build de produção (`npm run build` antes). Desktop e mobile: rotas, redirecionamento por idioma, 404, troca de idioma com cookie, tema persistido, skip link, menu mobile com Esc, nenhuma rolagem lateral, console sem erros, canonical/hreflang, imagens Open Graph, robots, sitemap e JSON-LD |
| axe-core | `npm run test:e2e` | Auditoria WCAG 2.2 AA de todas as páginas, nos temas claro e escuro (o iframe do Little Universe fica de fora) |
| Lighthouse | Manual (Chrome DevTools) | Performance, SEO e acessibilidade |
| GitHub Actions | `.github/workflows/ci.yml` | Em cada push e PR para `develop` e `main`: format, lint, typecheck, testes unitários, build e testes Playwright |

## 9. Registro de decisões (ADR)

| # | Decisão | Motivo |
| --- | --- | --- |
| 001 | **`cacheComponents` e `partialPrefetching` desligados** (o template os ativa) | O site é 100% estático e não precisa de cache por componente. Desligar reduz a complexidade e evita incompatibilidades com o next-intl |
| 002 | **Layout raiz em `app/[locale]/layout.tsx`**, sem `app/layout.tsx` | Permite `<html lang>` dinâmico por idioma |
| 003 | **Matcher do proxy exclui arquivos estáticos pela extensão** | O padrão `.*\..*` recomendado pelo next-intl impedia o proxy de rodar em `/en` e `/projects` no Next.js 16.5 (verificado em dev e produção), e a escolha de idioma não era salva. Ao servir um novo tipo de arquivo estático, incluir a extensão em `src/proxy.ts` |
| 004 | **Conteúdo dos projetos em TypeScript, não em MDX** | Tipagem forte e localização obrigatória, sem dependências novas |
| 005 | **Efeitos visuais em CSS nativo** | Performance (sem JS para luz estática). O spotlight usa variáveis CSS e não causa re-render no React |
| 006 | **Slugs iguais nos dois idiomas** | Simplifica hreflang, links e manutenção |
| 007 | **Ilustrações SVG rotuladas no lugar de imagens ausentes** | Regra de veracidade: nada de screenshots falsas |
| 008 | **`AGENTS.md` mantido e importado pelo `CLAUDE.md`** | Ele é gerado e recriado pelo `next dev`, então apagar não adianta |
| 009 | **Estudos de caso em `src/data/case-studies.ts`, com todas as afirmações vindas do README e do código de cada repositório** | Regra de veracidade. As seções sem conteúdo real são omitidas automaticamente |
| 010 | **Little Universe em `<iframe sandbox="allow-scripts">`, sem `allow-same-origin`** | O experimento roda isolado do site (origem opaca), sem acesso a cookies nem ao DOM do portfólio. O arquivo foi revisado antes de ser publicado. Ele carrega a fonte Pixelify Sans do Google Fonts, a única requisição externa. Ao atualizar o experimento, é preciso copiar o arquivo de novo |
| 011 | **`tailwindStylesheet` no `.prettierrc`** | Sem ele, o plugin do Prettier não conhece os tokens personalizados e ordena as classes errado |
| 012 | **Vitest em ambiente `node`, sem jsdom nem Testing Library; `@types/node` 24** | Os testes unitários cobrem dados e funções puras. A interface é testada no navegador real pelo Playwright. O jsdom 31 exigiria Node 24.15+ |
| 013 | **Imagens Open Graph geradas com `next/og` (`opengraph-image.tsx`) em cada segmento** | Imagem monocromática no estilo do site, sem screenshots. O Next substitui o objeto `openGraph` por segmento em vez de mesclar, então cada página usa `pageOpenGraph()` e cada segmento com metadata própria tem sua imagem. O `alt` vem direto dos JSON de mensagens, porque `generateImageMetadata` roda no build sem requisição. Exceção: a imagem da home (`[locale]/opengraph-image.tsx`) usa exports estáticos (`alt`, `size`), porque no Next 16.5 o `generateImageMetadata` nesse nível registra a rota sem o segmento do id e a URL caía no `[...rest]` (404 na Vercel). Um teste confere cada `og:image` contra o `routes-manifest.json` |
| 014 | **Texto visível dentro do nome acessível (logo e troca de idioma)** | WCAG 2.5.3 (Label in Name): o texto extra vai em `sr-only` em vez de `aria-label`, e o `lang` fica só no código do idioma |
| 015 | **Troca de idioma com navegação completa (`<a>`) e script do next-themes como `text/plain` no cliente** | `[locale]/layout.tsx` é o layout raiz. Trocar de layout raiz no cliente (idioma, boundary de 404) remontava o next-themes, que recriava seu `<script>` e o React acusava erro em dev. No HTML do servidor o script continua executável, para evitar flash de tema |
| 016 | **Cabeçalhos de segurança básicos em `next.config.ts`, sem CSP por enquanto** | `nosniff`, `Referrer-Policy`, `X-Frame-Options: SAMEORIGIN` (o Lab embute a própria demo) e `Permissions-Policy`. Uma CSP exigiria nonces e renderização dinâmica por causa dos scripts inline |
| 017 | **`data-scroll-behavior="smooth"` no `<html>`** | No Next 16, sem esse atributo a rolagem suave do CSS também valeria nas trocas de página. Com ele, a navegação vai direto ao topo e as âncoras continuam suaves |

## 10. Publicação

```
VS Code → GitHub (feature/* → develop → main) → GitHub Actions (validação) → Vercel (build e deploy) → lailsonroodrigues.dev
```

| Recurso | Custo |
| --- | --- |
| GitHub, GitHub Actions, Vercel Hobby, HTTPS, bibliotecas | Gratuito (dentro dos limites dos planos) |
| Domínio | Já adquirido, com renovação periódica |

O plano Hobby da Vercel é para uso não comercial. Se o site passar a ter uso comercial, os custos precisam ser reavaliados.

## 11. Git

- **Branches:** `main` (estável), `develop` (integração), `feature/*`, `fix/*` e `docs/*`.
- **Commits:** Conventional Commits, com mensagens em inglês.
- **Versões:** SemVer, com uma versão por fase (ver [ROADMAP.md](ROADMAP.md)).
- **Autorização:** commit, merge, push e troca de branch só com autorização do autor.
