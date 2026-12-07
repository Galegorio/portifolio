# Design — Portfolio

Identidade visual, Design System, layouts e efeitos. Os valores aqui são o ponto de partida aprovado e podem ser refinados na implementação. Qualquer mudança é registrada neste documento.

## 1. Conceito: Minimalismo Interativo, com "luz de estúdio"

O site se passa em um ambiente escuro iluminado por **uma única fonte de luz acima do conteúdo**. A luz revela o grid e a tipografia, e a profundidade vem dela, não de cores. O tema claro é "papel sob luz do dia": a mesma estrutura, com profundidade feita de sombra.

A personalidade vem da **tipografia, composição, iluminação, contraste, espaçamento e movimento**.

### Princípios

1. **A cor está no conteúdo, não na interface.** A interface é monocromática e só as imagens reais dos projetos têm cor.
2. **Uma fonte de luz.** Os efeitos de iluminação são coerentes entre si, como se viessem do mesmo lugar.
3. **Hierarquia pela tipografia.** Tamanho, peso e espaçamento organizam a página antes de qualquer caixa ou borda.
4. **Movimento só com motivo.** Toda animação responde a uma ação ou à entrada de um conteúdo.
5. **Cards com anatomia própria.** Cada projeto tem uma composição que remete ao seu domínio.

### Evitar

Neon, gradientes coloridos, excesso de glassmorphism, partículas, emojis como elementos de UI, excesso de badges, cards idênticos repetidos, cara de dashboard ou landing page genérica, textos promocionais, animações em loop e qualquer efeito que prejudique a leitura ou a performance.

## 2. Paleta

### Tema escuro

| Token | Valor | Uso |
| --- | --- | --- |
| `--background` | `#101010` | Fundo principal |
| `--surface` | `#191919` | Cards e superfícies |
| `--border` | `#303030` | Bordas e divisores |
| `--muted` | `#A3A3A3` | Texto secundário (≈ 7,5:1 sobre o fundo) |
| `--foreground` | `#F5F5F5` | Texto principal |
| `--glow` | `#FFFFFF` | Iluminação, sempre com baixa opacidade |

### Tema claro

| Token | Valor | Uso |
| --- | --- | --- |
| `--background` | `#FAFAFA` | Fundo principal |
| `--surface` | `#FFFFFF` | Cards e superfícies |
| `--border` | `#E0E0E0` | Bordas e divisores |
| `--muted` | **`#6B6B6B`** | Texto secundário (≈ 5,1:1). Ajustado a partir de `#737373`, que dava 4,55:1, no limite do AA |
| `--foreground` | `#171717` | Texto principal |
| `--shadow` | `#D4D4D4` | Sombras e profundidade |

**Cor de status:** o indicador "disponível" pode usar um verde discreto. Ele é o único elemento de UI com cor. Se a decisão for por monocromia absoluta, ele fica na cor do texto.

## 3. Tipografia

| Papel | Fonte | Uso |
| --- | --- | --- |
| Principal | **Geist** | Títulos, texto e interface |
| Técnica | **Geist Mono** | Índices de seção (`01 — Sobre`), metadados, anos, nomes de tecnologia, rótulos |

Escala inicial, com `clamp()` para tamanhos fluidos:

| Nível | Tamanho aproximado | Peso | Observação |
| --- | --- | --- | --- |
| Display (nome no hero) | 48 → 88 px | 500 | `letter-spacing` levemente negativo |
| H2 (título de seção) | 32 → 48 px | 500 | |
| H3 (título de card) | 20 → 24 px | 500 | |
| Corpo | 16 → 18 px | 400 | Linha de no máximo ~65 caracteres |
| Pequeno | 14 px | 400 | |
| Mono / rótulo | 12 → 13 px | 400 | Caixa alta com espaçamento largo em rótulos |

## 4. Tokens do Design System

| Token | Valor |
| --- | --- |
| Largura máxima do conteúdo | 1200 px |
| Altura da navbar | 64 px |
| Grid | 12 colunas (desktop), 6 (tablet), 1 (mobile) |
| Espaçamento base | 4 px (escala 4, 8, 12, 16, 24, 32, 48, 64, 96, 128) |
| Raio dos cards | 16 px |
| Raio dos botões | 8 px |
| Borda | 1 px |
| Microinterações | 150–250 ms |
| Entradas | 300–600 ms |
| Curva padrão | `cubic-bezier(0.2, 0, 0, 1)` |
| Intensidade da iluminação | Baixa (opacidade de 4 a 10%) |
| Ícones | Lucide React, traço de 1,5 px |
| Tema inicial | Preferência do sistema |

Os tokens ficam em variáveis CSS em `src/app/globals.css` e são expostos ao Tailwind via `@theme`. Os componentes nunca usam cores hex diretamente.

## 5. Iluminação e efeitos

Tudo é feito em CSS nativo, sem bibliotecas.

| Efeito | Implementação | Onde |
| --- | --- | --- |
| **Ambient Glow** | Dois `radial-gradient` brancos e elípticos, com 4 a 8% de opacidade, fixos e vindos do topo | Hero e, mais fraco, o início de algumas seções |
| **Grid Background** | Linhas com `linear-gradient` e uma `mask-image` radial, para que o grid só apareça onde há luz | Hero |
| **Grain** | Ruído SVG (`feTurbulence`) embutido no CSS, com ≈ 3% de opacidade, estático | Fundo geral (opcional) |
| **Cursor Spotlight** | Um listener `pointermove` no container grava `--x` e `--y` no card sob o cursor (via `requestAnimationFrame`). A luz é um `radial-gradient` no `::before` do card | Bento Grid e cards do Lab |
| **Border Glow** | Máscara em duas camadas (`padding-box` e `border-box`) que acende a borda perto do cursor | Bento Grid |

**Regras:**

- Os efeitos de cursor só existem em `@media (hover: hover) and (pointer: fine)`. Em telas touch, o card recebe um glow estático leve.
- Com `prefers-reduced-motion: reduce`, o spotlight fica fixo e não há animações de entrada.
- No tema claro, o glow vira sombra difusa (`--shadow`), e o grid fica um pouco mais visível em cinza.
- Nenhum efeito pode reduzir o contraste do texto abaixo do AA.

## 6. Movimento

- **Entrada de seções:** opacidade de 0 para 1 e deslocamento de 8 a 16 px, em 400 a 500 ms, com pequeno escalonamento entre itens. É feita com `IntersectionObserver` e transições CSS.
- **Hover em cards:** a borda acende e o card sobe no máximo 2 px, em 200 ms.
- **Troca de tema:** sem transição global, para evitar o "flash" de cores.
- **Menu mobile:** entrada e saída com Motion. É o único uso de Motion previsto para a Home.
- **Proibido:** pulsar em loop, piscar, partículas, parallax pesado e qualquer animação que atrase a navegação.

## 7. Layouts

### 7.1 Navbar

Fixa, com 64 px de altura.

- **No topo da página:** fundo transparente.
- **Depois de rolar:** fundo sólido com 85% de opacidade, `backdrop-blur` leve e borda inferior de 1 px.
- **Itens:** logo "lr." (provisório), Sobre, Projetos, Lab, Contato, PT/EN e o botão de tema.
- **Link ativo:** marca a seção visível na tela.
- **Mobile:** botão que abre um painel de tela cheia, com foco preso dentro dele, fechamento com Esc e retorno do foco ao botão.

### 7.2 Hero

```
                     ░░▒▒▓▓ luz no topo ▓▓▒▒░░
  ┊ grid revelado apenas na área iluminada ┊
  EMBU DAS ARTES, BR · ● DISPONÍVEL PARA OPORTUNIDADES   (mono, muted)
  Lailson Rodrigues                                      (display)
  Desenvolvedor de Software                              (H2 leve)
  Backend · Python                                       (mono)
  Uma frase sobre o que construo e como penso.           (muted, ≤ 60ch)
  [ Ver projetos → ]  [ ↓ Currículo ]
```

- O layout funciona sem foto. Se houver foto, ela entra nas colunas 9 a 12 no desktop.
- Sem chips de tecnologia e sem números de vaidade ("X anos", "X projetos").

### 7.3 Seções da Home

Cada seção abre com um índice em mono e um título curto: `01 — Sobre`, `02 — Stack`, `03 — Projetos`, `04 — Lab`, `05 — Contato`.

- **Sobre:** apresentação em texto à esquerda. À direita, uma linha do tempo de formação e experiência (anos em mono).
  Abaixo vem a **filosofia de desenvolvimento**: quatro princípios, cada um com uma linha "Na prática" que aponta uma evidência real no código.
- **Stack:** três blocos (Principal, Complementares e Estudando) mais "Práticas de engenharia". Itens em texto com hierarquia, sem barras de progresso e sem excesso de badges.
- **Projetos:** Bento Grid (abaixo).
- **Lab:** dois cards grandes de imagem. É a seção com mais personalidade. Pixel art com `image-rendering: pixelated`.
- **Contato:** e-mail com ação de copiar, GitHub, LinkedIn e currículo.
- **Rodapé:** autoria, ©, links e localização.

### 7.4 Bento Grid

Desktop, 12 colunas:

```
┌─────────────────────────────┬──────────────────┐
│ TaskMind Logistics  (7×2)   │ TaskMind API (5) │
│ ilustração: grafo de rotas  │ trecho req/res   │
│                             ├──────────────────┤
│                             │ Sistema Eleitoral│
│                             │ apuração         │
├─────────────────────────────┴──────────────────┤
│ NutrIA (12, horizontal) · conversa ilustrada   │
└────────────────────────────────────────────────┘
```

- **Tablet (6 colunas):** Logistics ocupa a largura toda, API e Eleitoral ficam lado a lado e NutrIA ocupa a largura toda.
- **Mobile:** uma coluna, na ordem de importância.
- **Anatomia do card:** área visual, categoria (mono), título, resumo de uma linha, 2 a 4 tecnologias e uma seta de acesso. O card todo é um único link.
- **Ilustrações:** SVGs abstratos, monocromáticos e ligados ao domínio do projeto, rotulados como ilustração até chegarem as imagens reais.

### 7.5 Páginas de projeto

Estudo de caso com as seções: Overview, Problem, Solution, Architecture, Tech Stack, Features, Engineering Decisions, Challenges, Testing, Demonstration, Roadmap e Repository. Seções sem conteúdo real são omitidas. As páginas do Lab são mais visuais e simples.

## 8. Componentes

| Componente | Tipo | Responsabilidade |
| --- | --- | --- |
| `Container` | Server | Largura máxima e margens |
| `SectionHeading` | Server | Índice em mono e título |
| `Button` | Server | Variantes primária, secundária e ghost |
| `Card` | Server | Superfície base |
| `Badge` | Server | Tecnologia ou categoria (uso moderado) |
| `ProjectCard` | Server + `Spotlight` | Card do Bento Grid |
| `BentoGrid` | Server | Layout dos projetos |
| `Navbar` | Client (scroll e seção ativa) | Navegação principal |
| `MobileMenu` | Client | Navegação em telas pequenas |
| `ThemeToggle` | Client | Alternância de tema |
| `LanguageSwitcher` | Client | Alternância PT/EN |
| `SocialLinks` | Server | Links profissionais |
| `Footer` | Server | Rodapé |
| `AmbientGlow` | Server (CSS) | Luz estática |
| `GridBackground` | Server (CSS) | Textura de grid |
| `Spotlight` | Client | Luz que acompanha o cursor |
| `Reveal` | Client | Animação de entrada |

## 9. Acessibilidade visual

- Contraste mínimo AA em todos os textos, nos dois temas.
- Foco visível em todos os elementos interativos (`outline` de 2 px com offset), nunca removido.
- Áreas de toque de pelo menos 44 × 44 px no mobile.
- Ícones sem texto têm `aria-label`.
- Nenhuma informação transmitida só por cor ou por efeito de luz.
