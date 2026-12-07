# Roadmap — Portfolio

Fases, versões e tarefas até a `v1.0.0`. A porcentagem de cada fase conta tarefas concluídas; ela não estima o esforço total.

Regra: cada fase só começa com autorização, e cada etapa termina com validação (`typecheck`, `lint`, `format:check`, `build`).

## Fase 0 — Planejamento · `v0.1.0` · ✅ concluída

- [x] Criar o repositório no GitHub
- [x] Adquirir o domínio
- [x] Definir objetivos
- [x] Definir a identidade visual
- [x] Definir layout e navegação
- [x] Confirmar os requisitos da versão 1.0

## Fase 1 — Documentação e inicialização · `v0.2.0` · em andamento

- [x] Criar os quatro documentos oficiais
- [x] Preencher e revisar a documentação
- [x] Criar as branches de desenvolvimento
- [x] Verificar Node.js e npm
- [x] Inicializar o Next.js (App Router, `src/`)
- [x] Configurar TypeScript e Tailwind CSS
- [x] Configurar ESLint e Prettier
- [x] Instalar as dependências iniciais (next-intl, next-themes, motion, lucide-react)
- [x] Preparar a internacionalização (rotas `/pt` e `/en`, detecção, cookie, hreflang)
- [x] Organizar a arquitetura e criar o `CLAUDE.md`
- [x] Validar a execução local (dev e produção)
- [ ] Integrar `feature/initial-setup` à `develop` (aguarda autorização)

## Fase 2 — Design System · `v0.3.0`

- [ ] Tokens de design (cores, tipografia, espaçamento, raios, movimento) em `globals.css`
- [ ] Tema claro e escuro com next-themes, sem flash
- [ ] Componentes base: `Container`, `SectionHeading`, `Button`, `Card`, `Badge`
- [ ] `Navbar` (fixa, estado de scroll, seção ativa)
- [ ] `MobileMenu` (foco preso, Esc, retorno de foco)
- [ ] `ThemeToggle` e `LanguageSwitcher`
- [ ] Iluminação ambiente: `AmbientGlow`, `GridBackground`, grain

## Fase 3 — Página inicial · `v0.4.0`

- [ ] Hero
- [ ] Sobre, com formação e experiência
- [ ] Stack (Principal · Complementares · Estudando · Práticas)
- [ ] Bento Grid de projetos
- [ ] Lab
- [ ] Contato e rodapé

## Fase 4 — Páginas internas · `v0.5.0`

- [ ] Modelo de dados tipado (`src/data/`)
- [ ] Catálogo de projetos e páginas de estudo de caso
- [ ] Catálogo do Lab e páginas individuais
- [ ] Ilustrações dos projetos (até chegarem as imagens reais)
- [ ] Decidir sobre a demo ao vivo do Little Universe

## Fase 5 — Internacionalização e refinamento · `v0.6.0`

- [ ] Traduções completas (revisão humana do inglês antes do lançamento)
- [ ] Animações de entrada
- [ ] Cursor Spotlight e Border Glow
- [ ] Currículo público (sem telefone) e links profissionais
- [ ] Revisão de responsividade

## Fase 6 — Qualidade · `v0.9.0`

- [ ] Vitest
- [ ] Playwright
- [ ] Auditoria de acessibilidade (WCAG 2.2 AA)
- [ ] Otimização de performance (metas Lighthouse)
- [ ] SEO: `sitemap.ts`, `robots.ts`, Open Graph por página, JSON-LD `Person`
- [ ] GitHub Actions (lint, typecheck, testes, build)
- [ ] Validar o build de produção

## Fase 7 — Publicação · `v1.0.0`

- [ ] Publicar na Vercel
- [ ] Vincular o domínio e validar o HTTPS
- [ ] Testar em produção
- [ ] Publicar a release `v1.0.0`

## Depois da v1.0

Terminal interativo · integração com o GitHub · diagramas interativos · demonstrações executáveis · gato pixelado no site · easter eggs · blog técnico · e-mail no domínio próprio · Portfolio como projeto no catálogo.
