# CLAUDE.md — Portfolio (lailsonroodrigues.dev)

Instruções persistentes para o Claude Code neste repositório. Leia este arquivo e os documentos de `docs/` antes de propor ou alterar qualquer coisa.

@AGENTS.md

## Projeto

Portfólio pessoal e profissional de **Lailson Rodrigues**. O site é bilíngue (PT-BR e EN), estático, com tema claro e escuro.

- Domínio: `lailsonroodrigues.dev`. Repositório: `Galegorio/portifolio`. Meta de lançamento: `v1.0.0`.
- Conceito visual: **Minimalismo Interativo**. Filosofia: _"Minimalista na aparência, sofisticado na execução."_
- O próprio portfólio é um projeto de engenharia e deve refletir boas práticas de arquitetura, acessibilidade e performance.

## Documentação de referência

| Documento                                    | Conteúdo                                                     |
| -------------------------------------------- | ------------------------------------------------------------ |
| [docs/PLANNING.md](docs/PLANNING.md)         | Objetivos, público, requisitos (RF/RNF), escopo e pendências |
| [docs/DESIGN.md](docs/DESIGN.md)             | Identidade visual, paleta, tokens, efeitos, componentes      |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Stack, estrutura de diretórios, i18n, temas, decisões        |
| [docs/ROADMAP.md](docs/ROADMAP.md)           | Fases, versões e tarefas                                     |

Quando uma decisão relevante mudar, atualize o documento correspondente no mesmo trabalho.

## Forma de trabalho (obrigatório)

1. **Antes de modificar arquivos:** analise o estado real do repositório, leia a documentação, aponte inconsistências, apresente um plano com os arquivos que serão criados ou alterados e **aguarde aprovação**.
2. **Depois de cada etapa:** explique o que foi feito, liste os arquivos alterados, rode as validações, informe erros e limitações, sugira o próximo passo e uma mensagem de commit, e **aguarde autorização** para avançar.
3. **Git:** nunca faça commit, merge, push, rebase ou troca de branch sem autorização explícita do Lailson.
4. **Não avance de fase** sem autorização.

## Conteúdo: regra de veracidade

- **Não invente** experiências, certificações, clientes, métricas, resultados, funcionalidades, imagens, depoimentos ou links.
- NutrIA **não tem repositório público**. Não crie link de código para ele.
- TaskMind Logistics: não atribua resultados comerciais ou operacionais não comprovados.
- Quando faltar material real, use **placeholders claramente identificados**, como `[PLACEHOLDER: …]` no conteúdo ou ilustrações abstratas rotuladas como tal. Nunca use screenshots falsas.
- Na Tech Stack, diferencie **"usado em projetos"** de **"estudando"**. Não use barras de progresso nem porcentagens.

## Tom de voz (todo conteúdo do site)

| Característica  | Definição                                                                                                      |
| --------------- | -------------------------------------------------------------------------------------------------------------- |
| Tom             | Profissional, natural e pessoal                                                                                |
| Pessoa          | Primeira pessoa                                                                                                |
| Formalidade     | Moderada                                                                                                       |
| Linguagem       | Clara e objetiva, com frases curtas                                                                            |
| Personalidade   | Curiosa, analítica e criativa                                                                                  |
| Autopromoção    | Moderada. Afirmações sustentadas por evidências (código, testes, repositórios)                                 |
| Termos técnicos | Só quando relevantes                                                                                           |
| Inglês          | Natural e idiomático, não tradução literal                                                                     |
| Evitar          | Exageros profissionais, frases motivacionais genéricas, clichês ("soluções inovadoras", "transformar o mundo") |

Assinatura pessoal: **"Compreender antes de construir."** / **"Understand before building."**

## Stack

Next.js 16 (App Router, `src/`), React 19, TypeScript (strict), Tailwind CSS 4, CSS nativo, Motion (só quando agregar valor), Lucide React, next-intl, next-themes, Geist e Geist Mono (`next/font`), ESLint, Prettier, Vitest, Playwright, GitHub Actions e Vercel.

**Fora de escopo por enquanto:** banco de dados, backend próprio, microsserviços, Docker, Kubernetes, Three.js e WebGL. Não instale dependências sem justificativa.

Esta versão do Next.js tem APIs diferentes das versões antigas, por exemplo `proxy.ts` no lugar de `middleware.ts`. Consulte `node_modules/next/dist/docs/` antes de escrever código do framework.

## Arquitetura e convenções

- **Server Components por padrão.** Use `"use client"` só para interatividade: tema, idioma, menu mobile, spotlight e animações.
- **Separação:** dados em `src/data/` (TypeScript tipado), textos de interface em `messages/{pt,en}.json`, tipos em `src/types/`, utilitários em `src/lib/`.
- **Tokens de design** ficam em variáveis CSS em `src/app/globals.css`, expostos ao Tailwind via `@theme`. Não use cores hex soltas nos componentes.
- **Componentes:** pequenos, compostos e reutilizáveis, organizados em `components/{layout,sections,ui,effects,providers,seo}`. Não use `any`. Evite abstrações prematuras.
- **Geração estática:** use `generateStaticParams` para locales e slugs.
- **i18n:** rotas `/pt` e `/en`, com português como fallback. Todo texto visível passa pelo next-intl e precisa existir nos dois idiomas.
- **Diretórios:** não crie diretórios vazios. Crie cada um quando receber o primeiro arquivo.
- **Imports:** use o alias `@/*` para `src/*`.

## Design (resumo; detalhes em docs/DESIGN.md)

- **Paleta:** monocromática (preto, branco, cinza). As cores aparecem só em imagens reais de projetos.
- **Evite:** neon, gradientes coloridos, excesso de glassmorphism, partículas, emojis como elementos de UI, excesso de badges, cards idênticos repetidos, cara de dashboard ou landing page genérica, e textos promocionais.
- **Efeitos:**
  - Feitos em CSS nativo: ambient glow, cursor spotlight, border glow, grid e grain.
  - Efeitos de cursor só em `(hover: hover) and (pointer: fine)`.
  - Tudo respeita `prefers-reduced-motion`.
  - No tema claro, os efeitos viram sombra difusa e variação de cinza.
- **Movimento:** microinterações de 150–250 ms e entradas de 300–600 ms. Nada pisca e nada se move sem motivo.

## Qualidade

- **Acessibilidade:** WCAG 2.2 AA. Inclui HTML semântico, teclado, foco visível, contraste, `alt` e leitores de tela.
- **Metas Lighthouse:** Performance ≥ 90, SEO ≥ 95, Accessibility ≥ 95. Também LCP ≤ 2,5 s, CLS ≤ 0,1 e INP ≤ 200 ms.
- **SEO:** Metadata API, Open Graph, sitemap, robots, canonical, hreflang e dados estruturados quando fizer sentido.
- **Segurança:** nenhum segredo no código, nenhum rastreamento desnecessário e nenhum dado pessoal sensível publicado.

## Comandos

```bash
npm run dev           # servidor local (http://localhost:3000)
npm run build         # build de produção
npm run lint          # ESLint
npm run typecheck     # next typegen + tsc --noEmit
npm run format        # Prettier (escreve)
npm run format:check  # Prettier (verifica)
npm test              # Vitest (dados, mensagens, metadata)
npm run test:e2e      # Playwright + axe (depois de npm run build)
```

Antes de dar uma etapa como concluída, rode `typecheck`, `lint`, `format:check`, `test`, `build` e `test:e2e`.

## Git

- **Branches:** `main` (estável), `develop` (integração), `feature/*`, `fix/*` e `docs/*`.
- **Commits:** Conventional Commits (`feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `test:`, `chore:`, `perf:`, `ci:`, `build:`), com a mensagem em inglês.
- **Versões:** SemVer (`MAJOR.MINOR.PATCH`).
