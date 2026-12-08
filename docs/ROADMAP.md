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

## Fase 1 — Documentação e inicialização · `v0.2.0` · ✅ concluída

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
- [x] Integrar `feature/initial-setup` à `develop`

## Fase 2 — Design System · `v0.3.0` · ✅ concluída

- [x] Tokens de design (cores, tipografia, espaçamento, raios, movimento) em `globals.css`
- [x] Tema claro e escuro com next-themes, sem flash
- [x] Componentes base: `Container`, `SectionHeading`, `Button`, `Card`, `Badge`
- [x] `Navbar` (fixa, estado de scroll, seção ativa)
- [x] `MobileMenu` (foco preso, Esc, retorno de foco)
- [x] `ThemeToggle` e `LanguageSwitcher`
- [x] Iluminação ambiente: `AmbientGlow`, `GridBackground`, grain

## Fase 3 — Página inicial · `v0.4.0` · ✅ concluída

- [x] Hero
- [x] Sobre, com formação e experiência
- [x] Stack (Principal · Complementares · Estudando · Práticas)
- [x] Bento Grid de projetos
- [x] Lab
- [x] Contato e rodapé

## Fase 4 — Páginas internas · `v0.5.0` · ✅ concluída

- [x] Modelo de dados tipado (`src/data/`)
- [x] Catálogo de projetos e páginas de estudo de caso
- [x] Catálogo do Lab e páginas individuais
- [x] Ilustrações dos projetos (até chegarem as imagens reais)
- [x] Demo ao vivo do Little Universe (iframe isolado)

## Fase 5 — Internacionalização e refinamento · `v0.6.0` · em andamento

- [x] Traduções completas
- [ ] Revisão humana do inglês antes do lançamento
- [x] Animações de entrada (reveal com IntersectionObserver, respeita `prefers-reduced-motion`)
- [x] Cursor Spotlight e Border Glow (só em ponteiro fino; brilho estático no toque)
- [ ] Currículo público (sem telefone) e links profissionais
- [x] Revisão de responsividade (390, 768 e 1440 px, temas claro e escuro)

## Fase 6 — Qualidade · `v0.9.0` · em revisão

- [x] Vitest (dados, mensagens e metadata)
- [x] Playwright (navegação, idioma, tema, teclado, SEO; desktop e mobile)
- [x] Auditoria de acessibilidade (WCAG 2.2 AA) automatizada com axe-core
- [ ] Revisão manual com leitor de tela
- [ ] Otimização de performance (metas Lighthouse): medir no Chrome DevTools
- [x] SEO: `sitemap.ts`, `robots.ts`, Open Graph por página, JSON-LD `Person`
- [x] GitHub Actions (lint, typecheck, testes, build)
- [x] Validar o build de produção

## Fase 7 — Publicação · `v1.0.0`

- [x] Publicar na Vercel
- [x] Vincular o domínio e validar o HTTPS (`lailsonroodrigues.dev`, `www` redireciona)
- [ ] Testar em produção
- [ ] Publicar a release `v1.0.0`

## Depois da v1.0

Terminal interativo · integração com o GitHub · diagramas interativos · demonstrações executáveis · gato pixelado no site · easter eggs · blog técnico · e-mail no domínio próprio · Portfolio como projeto no catálogo.
