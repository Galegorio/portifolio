# Planejamento — Portfolio

| Informação | Definição |
| --- | --- |
| Projeto | Portfolio |
| Autor | Lailson Rodrigues |
| Domínio | `lailsonroodrigues.dev` |
| Repositório | `Galegorio/portifolio` |
| Versão de lançamento | `v1.0.0` |
| Referência | `diogopereira.dev/pt` (inspiração de qualidade e organização; não copiar identidade, código ou composição) |
| Última revisão | 2026-12-07 |

## 1. Visão

Website pessoal e profissional que apresenta a trajetória, a formação, as competências e os projetos de Lailson Rodrigues.

O site não é um currículo online. Ele precisa mostrar **como Lailson pensa, projeta e implementa sistemas**. O próprio portfólio é um projeto de engenharia e deve servir de demonstração.

> Minimalista na aparência, sofisticado na execução.

### Objetivos

- Construir uma identidade profissional na internet.
- Dar visibilidade a recrutadores e empresas.
- Apresentar os projetos como estudos de caso técnicos, e não como uma lista de links.
- Demonstrar conhecimento de engenharia e arquitetura de software.
- Apresentar experimentos de programação criativa.
- Facilitar o acesso ao currículo e aos contatos.
- Ser uma plataforma que evolui junto com a carreira.

### Público-alvo

Recrutadores, empresas de tecnologia, desenvolvedores, engenheiros de software, potenciais clientes e colaboradores.

## 2. Regra de veracidade

Todo conteúdo publicado precisa ser **verificável**.

- Não inventar experiências, certificações, clientes, métricas, resultados, funcionalidades, imagens ou links.
- Números de projetos só aparecem quando estão documentados no próprio repositório, e sempre como **resultado de teste**, nunca como métrica de negócio.
- Quando faltar material, usar placeholders claramente identificados. Imagens ausentes viram ilustrações abstratas rotuladas como ilustração.
- Diferenciar tecnologias **usadas em projetos** das que estão **em estudo**.

## 3. Escopo da versão 1.0

### Requisitos funcionais (todos aprovados)

| ID | Requisito |
| --- | --- |
| RF-001 | Página inicial completa |
| RF-002 | Menu superior fixo |
| RF-003 | Tema claro e escuro |
| RF-004 | Português e inglês |
| RF-005 | Bento Grid de projetos |
| RF-006 | Páginas individuais dos projetos |
| RF-007 | Seção Lab |
| RF-008 | Iluminação ambiente e responsiva ao cursor |
| RF-009 | Animações suaves |
| RF-010 | Download do currículo |
| RF-011 | Links profissionais |
| RF-012 | Responsividade |
| RF-013 | SEO e acessibilidade |

### Requisitos não funcionais

| Área | Meta |
| --- | --- |
| Performance | Lighthouse ≥ 90 · LCP ≤ 2,5 s · CLS ≤ 0,1 · INP ≤ 200 ms |
| SEO | Lighthouse ≥ 95, Metadata API, Open Graph, sitemap, robots, canonical, hreflang, JSON-LD quando fizer sentido |
| Acessibilidade | Lighthouse ≥ 95, WCAG 2.2 AA, teclado, foco visível, contraste, `alt`, leitores de tela, `prefers-reduced-motion` |
| Responsividade | Desktop, notebook, tablet e smartphone. O Bento Grid se reorganiza. Efeitos de cursor ficam desativados em telas touch |
| Segurança e privacidade | HTTPS, nenhum segredo no código, nenhum rastreamento desnecessário, nenhum dado pessoal sensível publicado |

As metas são objetivos de qualidade, não resultados já medidos.

### Fora do escopo da v1

Banco de dados, backend próprio, formulário de contato com backend, microsserviços, Docker, Kubernetes, Three.js e WebGL.

## 4. Conteúdo

### 4.1 Perfil

| Campo | Valor |
| --- | --- |
| Nome de exibição | Lailson Rodrigues |
| Título | **Desenvolvedor de Software** (PT) / **Software Developer** (EN) |
| Linha de apoio | Backend · Python |
| Localização | Embu das Artes – SP, Brasil |
| Disponibilidade | Buscando a primeira oportunidade como desenvolvedor júnior ou trainee, em período diurno e integral |
| Idiomas | Português (nativo) e inglês (básico, com leitura de documentação técnica) |

### 4.2 Formação

| Curso | Instituição | Período | Situação |
| --- | --- | --- | --- |
| Tecnólogo em Análise e Desenvolvimento de Sistemas | Uni Ítalo, Santo Amaro – SP | Jan. 2026 – Jul. 2028 (previsão) | Cursando, período noturno |
| Técnico em Desenvolvimento de Sistemas | Etec, Embu das Artes – SP | Jan. 2024 – Jul. 2025 | Concluído |

### 4.3 Experiência

| Organização | Função | Período |
| --- | --- | --- |
| Carvalho e De Marco Advogados | Apoio administrativo e arquivo digital | Set. 2026 – atual |

Atividades: organização e padronização de documentos digitais de processos jurídicos (incluindo junção e compressão de PDFs), controle e manutenção do arquivo em nuvem, e apoio em outras demandas.

### 4.4 Áreas de interesse

Desenvolvimento backend, APIs, engenharia de software, arquitetura de sistemas, bancos de dados, inteligência artificial e segurança da informação.

### 4.5 Tecnologias

A classificação abaixo foi validada com o autor e com os repositórios.

| Nível | Tecnologias |
| --- | --- |
| **Stack principal** (usada em projetos) | Python, FastAPI, SQL, SQLite, pytest, Git, GitHub, GitHub Actions |
| **Complementares** | Java, Spring Boot, JavaScript, React Native, Firebase, Django, Node.js, PostgreSQL, Docker, Tkinter, HTML, CSS, C# (noções) |
| **Estudando** | TypeScript, React, Next.js, Tailwind CSS |

**Práticas de engenharia (com evidência em código):**

| Prática | Onde aparece |
| --- | --- |
| Arquitetura em camadas | TaskMind Logistics (`domain`, `services`, `repositories`) e TaskMind API (`domain`, `service`, `web`) |
| Testes automatizados | pytest (TaskMind Logistics) e JUnit (TaskMind API) |
| Algoritmos de grafos | Dijkstra e ordenação topológica de Kahn (TaskMind Logistics) |
| Integridade de dados | Máquina de estados, idempotência e restrições `CHECK` no SQLite |
| APIs REST | FastAPI e Spring Boot |
| Integração contínua | GitHub Actions nos dois TaskMind |

**Em estudo:** Clean Architecture, Domain-Driven Design e SOLID.

**Não exibir:** barras ou porcentagens de conhecimento, ferramentas de uso geral (VS Code, Windows, Postman) e assistentes de IA usados como ferramenta.

Tecnologias muito específicas (`heapq`, uvicorn, Expo, PyInstaller etc.) aparecem só nas páginas dos projetos.

### 4.6 Projetos

| Projeto | Categoria | Stack | Repositório | Destaque |
| --- | --- | --- | --- | --- |
| **TaskMind Logistics** | Backend · Logística | Python (núcleo só com a biblioteca padrão), FastAPI (opcional), SQLite, pytest, GitHub Actions | [Galegorio/TaskMindLogistics](https://github.com/Galegorio/TaskMindLogistics) (MIT) | **Principal** |
| **TaskMind API** | Backend · Automação | Java 17, Spring Boot 3.3, Maven, JUnit | [Galegorio/TaskMindAPI](https://github.com/Galegorio/TaskMindAPI) | Em desenvolvimento |
| **Sistema Eleitoral** | Sistemas desktop | Python, Tkinter, SQLite | [Galegorio/sistema-eleitoral](https://github.com/Galegorio/sistema-eleitoral) | Em desenvolvimento (refinamento); simulação educacional |
| **NutrIA** | IA · Mobile (TCC Etec) | React Native, JavaScript, Firebase, API do Gemini | [Vanguardevs/nutrIA](https://github.com/Vanguardevs/nutrIA) (repositório da equipe) | — |
| **Little Universe** | Lab | HTML, CSS, JavaScript (arquivo único) | [Galegorio/ProgramasTedio](https://github.com/Galegorio/ProgramasTedio) | Demo ao vivo na página do Lab |
| **GatoDesktop** | Lab | Python, Tkinter, PyInstaller | [Galegorio/ProgramasTedio](https://github.com/Galegorio/ProgramasTedio) | — |
| **Portfolio** | Frontend | Next.js, React, TypeScript, Tailwind, next-intl | `Galegorio/portifolio` | Entra no catálogo depois da v1.0 |

**Fatos confirmados por projeto:**

- **TaskMind Logistics:**
  - Núcleo de decisão e distribuição de entregas, com API REST e CLI.
  - Dijkstra com `heapq` para rotas, Kahn para dependências e alocação gulosa por capacidade, disponibilidade e prazo.
  - Máquina de estados do pedido, persistência transacional e idempotência.
  - Módulo de simulação e benchmark de estresse.
  - README: **160 testes** com pytest (concorrência, falhas injetadas, testes de propriedade, oráculo Floyd-Warshall) e **400 requisições concorrentes para 100 pedidos, sem atribuição duplicada**.
  - Não atribuir resultados comerciais ou operacionais.
- **TaskMind API:** organiza tarefas a partir de pedidos em linguagem natural, com integração **prevista** ao Google Tasks. Está em desenvolvimento e o site precisa indicar isso.
- **Sistema Eleitoral:** cadastro de eleitores e candidatos, registro de votos, validações, prevenção de voto duplicado, apuração (brancos, nulos e percentuais) e persistência em SQLite.
- **NutrIA:**
  - Aplicativo mobile de apoio à nutrição.
  - Chatbot de IA generativa restrito ao tema, usando documentos nutricionais como base de conhecimento.
  - **Papel do autor:** principalmente front-end mobile, com participação no back-end e na documentação. Deixar claro que foi um trabalho em equipe.
- **Little Universe:** simulação procedural em pixel art, com ilha flutuante, ciclo de dia e noite, lua e estrelas, chuva, árvores, personagens e eventos diferentes a cada execução.
- **GatoDesktop:** gato pixelado interativo na área de trabalho do Windows, com animações, personalização, comportamentos e efeitos opcionais. É distribuído com PyInstaller.

### 4.7 Contato

| Canal | Valor |
| --- | --- |
| E-mail | `lailsonroodrigues@gmail.com` (grafia confirmada, com dois "o") |
| GitHub | [github.com/Galegorio](https://github.com/Galegorio) |
| LinkedIn | [linkedin.com/in/lailson-rodrigues-59b569252](https://www.linkedin.com/in/lailson-rodrigues-59b569252/) |
| Currículo | **Pendente**: o botão fica sem arquivo até existir uma versão pública **sem telefone** |

O telefone não deve ser publicado no site nem no PDF público.

## 5. Funcionalidades futuras (pós-v1)

Terminal interativo, integração dinâmica com o GitHub, diagramas interativos de arquitetura, demonstrações executáveis complexas, gato pixelado dentro do site, easter eggs, blog técnico e e-mail no domínio próprio.

## 6. Pendências

| Decisão | Situação |
| --- | --- |
| Foto pessoal | Pendente. O layout funciona sem ela |
| Logotipo definitivo | Pendente. Por enquanto é "lr." |
| Favicon definitivo | Pendente |
| Licença do repositório | Pendente |
| Textos finais da apresentação | A redigir na Fase 3 e revisar com o autor |
| Imagens reais dos projetos | Pendente. Até lá, ilustrações rotuladas |
| Currículo público (PT e EN) | Pendente. É necessária uma versão sem telefone |
| Revisão das traduções em inglês | Revisão humana antes do lançamento |
| Demo ao vivo do Little Universe | ✅ Aprovada e implementada (cópia em `public/demos/`) |
