import type { CaseStudy } from "@/types/content";

// Every statement here is backed by the project's README, docs or source code.
export const caseStudies: Record<string, CaseStudy> = {
  "taskmind-logistics": {
    overview: {
      pt: "Núcleo de decisão e distribuição de entregas escrito em Python. Prioriza pedidos, valida as dependências entre eles, calcula rotas e aloca entregadores, com persistência transacional em SQLite e uma API REST opcional em FastAPI.",
      en: "A decision engine for delivery distribution, written in Python. It ranks orders, validates the dependencies between them, computes routes and assigns couriers, with transactional persistence in SQLite and an optional FastAPI REST layer.",
    },
    problem: {
      pt: "Distribuir entregas parece simples até as regras se acumularem: pedidos urgentes, prazos, dependências entre pedidos, capacidade e disponibilidade dos entregadores. E quando várias requisições chegam ao mesmo tempo, o sistema ainda precisa garantir que um pedido nunca seja atribuído duas vezes.",
      en: "Distributing deliveries looks simple until the rules pile up: urgent orders, deadlines, dependencies between orders, courier capacity and availability. And when many requests arrive at once, the system still has to guarantee that an order is never assigned twice.",
    },
    solution: {
      pt: "Dividi o problema em serviços pequenos, cada um com um algoritmo claro: ranking por chave composta, validação do grafo de dependências com Kahn, menor caminho com Dijkstra e alocação gulosa por prazo e tempo de viagem. A integridade não depende só da aplicação: o próprio banco reforça as regras com transações, restrições e chaves de idempotência.",
      en: "I split the problem into small services, each with a clear algorithm: ranking by a composite key, dependency-graph validation with Kahn's algorithm, shortest paths with Dijkstra and greedy allocation by deadline and travel time. Integrity doesn't rely on the application alone: the database itself enforces the rules with transactions, constraints and idempotency keys.",
    },
    architecture: {
      text: {
        pt: "Camadas com dependência de fora para dentro. O domínio usa só a biblioteca padrão, os serviços são funções puras sem I/O e o FastAPI só é carregado dentro de create_app — o núcleo roda sem ele.",
        en: "Layers that depend inwards. The domain uses only the standard library, services are pure functions with no I/O, and FastAPI is only loaded inside create_app — the core runs without it.",
      },
      diagram: {
        pt: "api.py · cli.py      interface (HTTP e terminal)\n      │\nservices/            algoritmos e regras, sem I/O\n      │\nrepositories/        SQLite · arquivos JSON\n      │\ndomain/              modelos · estados · invariantes",
        en: "api.py · cli.py      interface (HTTP and terminal)\n      │\nservices/            algorithms and rules, no I/O\n      │\nrepositories/        SQLite · JSON files\n      │\ndomain/              models · states · invariants",
      },
    },
    features: {
      pt: [
        "Priorização por urgência, prioridade, prazo e ordem de criação",
        "Dependências entre pedidos, com detecção e identificação de ciclos",
        "Menor caminho com Dijkstra e cache de rotas",
        "Distribuição por capacidade, disponibilidade, distância e prazo",
        "Persistência transacional com rollback e auditoria",
        "Idempotência: requisições repetidas não duplicam operações",
        "Simulação de eventos com replanejamento automático",
        "Logs estruturados em JSON",
      ],
      en: [
        "Ranking by urgency, priority, deadline and creation order",
        "Dependencies between orders, with cycle detection and reporting",
        "Shortest paths with Dijkstra and a route cache",
        "Allocation by capacity, availability, distance and deadline",
        "Transactional persistence with rollback and audit log",
        "Idempotency: repeated requests never duplicate operations",
        "Event simulation with automatic replanning",
        "Structured JSON logging",
      ],
    },
    decisions: [
      {
        title: { pt: "Idempotência na mesma transação", en: "Idempotency in the same transaction" },
        body: {
          pt: "A chave de idempotência é gravada junto com o efeito. Isso elimina a janela em que a operação foi aplicada, mas a chave ainda não foi salva.",
          en: "The idempotency key is written together with the effect, closing the window where an operation is applied but its key isn't saved yet.",
        },
      },
      {
        title: { pt: "Um único caminho para mudar de estado", en: "One path to change state" },
        body: {
          pt: "Toda transição passa por with_status, que valida a máquina de estados e as invariantes. Nenhuma camada consegue pular as regras.",
          en: "Every transition goes through with_status, which validates the state machine and the invariants. No layer can bypass the rules.",
        },
      },
      {
        title: { pt: "O banco também protege as regras", en: "The database guards the rules too" },
        body: {
          pt: "BEGIN IMMEDIATE serializa escritores, updates condicionais detectam conflitos e a chave primária em assignments impede atribuições duplicadas.",
          en: "BEGIN IMMEDIATE serializes writers, conditional updates detect conflicts and the primary key on assignments prevents duplicate assignments.",
        },
      },
      {
        title: { pt: "Heurística gulosa, assumida", en: "A greedy heuristic, on purpose" },
        body: {
          pt: "O ótimo global é NP-difícil. A heurística equilibra qualidade e custo, e quando nenhum entregador cumpre o prazo o sistema não esconde o problema: marca a atribuição como atrasada.",
          en: "The global optimum is NP-hard. The heuristic balances quality and cost, and when no courier can meet a deadline the system doesn't hide it: the assignment is flagged as late.",
        },
      },
    ],
    challenges: [
      {
        title: { pt: "Medir antes de otimizar", en: "Measure before optimizing" },
        body: {
          pt: "O Dijkstra dominava o tempo da atribuição, e o cache de rotas acertava só 12% das consultas. Calculando uma árvore de caminhos mínimos por origem, a atribuição de 1.000 pedidos caiu de cerca de 783 ms para 245 ms, com os mesmos resultados de rota.",
          en: "Dijkstra dominated assignment time, and the route cache only hit 12% of queries. By computing a shortest-path tree per origin, assigning 1,000 orders dropped from about 783 ms to 245 ms, with identical routes.",
        },
      },
    ],
    testing: {
      pt: "160 testes com pytest, executados no GitHub Actions a cada push e pull request. Cobrem concorrência (oito threads sincronizadas por barreira), falhas injetadas em transações, testes de propriedade na máquina de estados e oráculos independentes — o Floyd-Warshall confere as rotas do Dijkstra. Em uma rodada com 30 defeitos injetados manualmente, a suíte final detectou todos.",
      en: "160 pytest tests, run on GitHub Actions on every push and pull request. They cover concurrency (eight threads synchronized by a barrier), faults injected into transactions, property tests over the state machine and independent oracles — Floyd-Warshall checks Dijkstra's routes. In a round with 30 manually injected defects, the final suite caught all of them.",
    },
    metrics: [
      { value: "160", label: { pt: "testes automatizados", en: "automated tests" } },
      {
        value: "0",
        label: {
          pt: "atribuições duplicadas em 400 requisições concorrentes",
          en: "duplicate assignments across 400 concurrent requests",
        },
      },
      { value: "~20 ms", label: { pt: "ranking de 10.000 pedidos", en: "to rank 10,000 orders" } },
      {
        value: { pt: "3,2×", en: "3.2×" },
        label: {
          pt: "atribuição mais rápida após a otimização de rotas",
          en: "faster assignment after the routing optimization",
        },
      },
    ],
    metricsNote: {
      pt: "Medições do benchmark do repositório, em máquina de desenvolvimento. São referências, não garantias.",
      en: "Numbers from the repository's benchmark on a development machine. References, not guarantees.",
    },
    limitations: {
      pt: [
        "A distribuição gulosa não garante o ótimo global; casos de risco são sinalizados.",
        "A simulação roda em memória e não sobrevive a reinicializações.",
        "Cada atribuição de um plano é atômica, mas o plano inteiro não é uma única transação.",
      ],
      en: [
        "Greedy allocation doesn't guarantee the global optimum; risky cases are flagged.",
        "The simulation runs in memory and doesn't survive restarts.",
        "Each assignment in a plan is atomic, but the plan as a whole isn't a single transaction.",
      ],
    },
  },

  "taskmind-api": {
    overview: {
      pt: "API REST em Java 17 e Spring Boot 3 para cadastro e priorização de tarefas. É a base do TaskMind: o objetivo é, futuramente, organizar tarefas a partir de pedidos em linguagem natural, com integração ao Google Tasks.",
      en: "A REST API in Java 17 and Spring Boot 3 for creating and prioritizing tasks. It's the foundation of TaskMind: the goal is to eventually organize tasks from natural-language requests, integrated with Google Tasks.",
    },
    problem: {
      pt: "Toda fila de tarefas precisa responder à mesma pergunta: o que fazer primeiro? A resposta precisa ser previsível — mesma entrada, mesma ordem — e as regras não podem ficar presas ao framework.",
      en: "Every task queue has to answer the same question: what comes first? The answer must be predictable — same input, same order — and the rules shouldn't be tied to the framework.",
    },
    solution: {
      pt: "A regra de priorização vive no domínio, em Java puro: filtra as tarefas pendentes e ordena por prioridade decrescente, preservando a ordem de cadastro nos empates. O Spring fica na borda, cuidando de HTTP, validação e erros.",
      en: "The prioritization rule lives in the domain, in plain Java: it filters pending tasks and sorts them by descending priority, keeping insertion order on ties. Spring stays at the edge, handling HTTP, validation and errors.",
    },
    architecture: {
      text: {
        pt: "Três camadas com responsabilidades separadas. O domínio não depende do Spring, então as regras são testadas sem subir a aplicação.",
        en: "Three layers with separate responsibilities. The domain doesn't depend on Spring, so the rules are tested without starting the application.",
      },
      diagram: {
        pt: "web/        TaskController · TaskRequest · ApiExceptionHandler\n   │\nservice/    TaskService (armazenamento em memória)\n   │\ndomain/     Task · PendingTasks · DuplicateTaskException",
        en: "web/        TaskController · TaskRequest · ApiExceptionHandler\n   │\nservice/    TaskService (in-memory storage)\n   │\ndomain/     Task · PendingTasks · DuplicateTaskException",
      },
    },
    features: {
      pt: [
        "Cadastro de tarefas com identificador, título e prioridade de 1 a 5",
        "Consulta de pendentes por prioridade decrescente",
        "Ordenação estável: empates preservam a ordem de cadastro",
        "Validação de entrada com Bean Validation",
        "Erros padronizados: 422 para validação, 409 para identificador duplicado",
        "Health check em /api/health",
      ],
      en: [
        "Create tasks with an id, title and priority from 1 to 5",
        "List pending tasks by descending priority",
        "Stable ordering: ties keep insertion order",
        "Input validation with Bean Validation",
        "Consistent errors: 422 for validation, 409 for duplicate ids",
        "Health check at /api/health",
      ],
    },
    decisions: [
      {
        title: { pt: "Domínio independente do framework", en: "A framework-free domain" },
        body: {
          pt: "A priorização é Java puro. Os testes de domínio rodam sem inicializar o Spring.",
          en: "Prioritization is plain Java. Domain tests run without booting Spring.",
        },
      },
      {
        title: { pt: "Memória primeiro, banco depois", en: "Memory first, database later" },
        body: {
          pt: "O armazenamento em memória mantém o escopo inicial pequeno. Como o TaskService concentra as operações, trocar por um banco não afeta o domínio nem a API.",
          en: "In-memory storage keeps the initial scope small. Since TaskService owns the operations, swapping in a database won't touch the domain or the API.",
        },
      },
    ],
    testing: {
      pt: "Testes de domínio, de serviço e dos endpoints com MockMvc, executados no GitHub Actions.",
      en: "Domain, service and endpoint tests with MockMvc, run on GitHub Actions.",
    },
    roadmap: {
      pt: [
        "Persistência em banco de dados",
        "Interpretação de pedidos em linguagem natural",
        "Integração com o Google Tasks",
        "Autenticação de usuários",
      ],
      en: [
        "Database persistence",
        "Understanding natural-language requests",
        "Google Tasks integration",
        "User authentication",
      ],
    },
  },

  "sistema-eleitoral": {
    overview: {
      pt: "Sistema de votação desktop em Python, com interface em Tkinter e persistência em SQLite. É uma simulação educacional — não foi feito para eleições reais.",
      en: "A desktop voting system in Python, with a Tkinter interface and SQLite persistence. It's an educational simulation — not meant for real elections.",
    },
    problem: {
      pt: "Mesmo uma votação simples tem regras que não podem falhar: cada eleitor vota uma única vez, o voto é confirmado antes de ser registrado e a apuração precisa bater com o que foi gravado — incluindo brancos e nulos.",
      en: "Even a simple vote has rules that can't fail: each voter votes exactly once, a vote is confirmed before it's recorded, and the count must match what was stored — blank and null votes included.",
    },
    solution: {
      pt: "Separei a interface do acesso ao banco. A identificação do eleitor é validada (só números, sem espaços, no mínimo 6 dígitos) e gravada com restrição de unicidade, o que bloqueia o voto duplicado também no banco, não só na tela.",
      en: "I kept the interface apart from data access. Voter ids are validated (digits only, no spaces, at least 6 digits) and stored under a uniqueness constraint, so duplicate votes are blocked in the database, not just on screen.",
    },
    architecture: {
      text: {
        pt: "Dois módulos com papéis bem definidos: telas de um lado, banco de outro.",
        en: "Two modules with clear roles: screens on one side, database on the other.",
      },
      diagram: {
        pt: "main.py     telas Tkinter: identificação · voto · confirmação · resultado\n   │\nbanco.py    conexão · tabelas · consultas · contagem\n   │\nSQLite      candidatos · eleitores · votos",
        en: "main.py     Tkinter screens: identification · vote · confirmation · results\n   │\nbanco.py    connection · tables · queries · counting\n   │\nSQLite      candidatos · eleitores · votos",
      },
    },
    features: {
      pt: [
        "Identificação do eleitor validada e bloqueio de identificação já usada",
        "Voto em candidato, em branco ou nulo",
        "Tela de confirmação, com possibilidade de corrigir a escolha",
        "Apuração com total, percentuais, vencedor e empate",
        "Banco criado automaticamente; os dados persistem entre execuções",
      ],
      en: [
        "Validated voter identification, blocking ids that already voted",
        "Vote for a candidate, blank or null",
        "Confirmation screen, with the option to change the choice",
        "Results with totals, percentages, winner and tie detection",
        "Database created automatically; data persists between runs",
      ],
    },
    testing: {
      pt: "Testado manualmente durante o desenvolvimento: identificações válidas, inválidas e duplicadas, cada tipo de voto, confirmação e cancelamento, contagem, percentuais, vencedor e persistência após reabrir o programa.",
      en: "Tested manually during development: valid, invalid and duplicate ids, every vote type, confirmation and cancellation, counting, percentages, winner and persistence after reopening the program.",
    },
    roadmap: {
      pt: [
        "Refinar a interface e as mensagens de validação",
        "Reorganizar o código",
        "Exportação e relatórios de resultados",
        "Uma versão web com FastAPI",
      ],
      en: [
        "Polish the interface and validation messages",
        "Reorganize the code",
        "Result exports and reports",
        "A web version with FastAPI",
      ],
    },
  },

  nutria: {
    overview: {
      pt: "Aplicativo mobile de apoio à nutrição, desenvolvido em equipe como TCC do curso técnico na Etec. O centro do app é a NIA, uma assistente virtual com IA generativa restrita ao tema nutrição, que usa documentos nutricionais como base de conhecimento.",
      en: "A mobile nutrition app built by a team as our capstone project at Etec. At its core is NIA, a generative-AI assistant limited to nutrition topics that uses nutrition documents as its knowledge base.",
    },
    role: {
      pt: "Atuei principalmente no front-end mobile, com participação no back-end e na documentação.",
      en: "I worked mainly on the mobile front end, and also contributed to the back end and documentation.",
    },
    problem: {
      pt: "A proposta do grupo foi reunir, em um único app, ferramentas de organização alimentar e uma assistente que responde dúvidas sobre nutrição — e só sobre nutrição.",
      en: "Our goal was to bring together, in a single app, tools for organizing your diet and an assistant that answers questions about nutrition — and only about nutrition.",
    },
    features: {
      pt: [
        "Conversa com a NIA, a assistente de nutrição",
        "Cronogramas alimentares e agenda",
        "Artigos sobre nutrição",
        "Busca de alimentos",
        "Mapa de clínicas",
        "Entrada por voz",
      ],
      en: [
        "Chat with NIA, the nutrition assistant",
        "Meal schedules and a planner",
        "Nutrition articles",
        "Food search",
        "Clinic map",
        "Voice input",
      ],
    },
    decisions: [
      {
        title: { pt: "IA com escopo fechado", en: "An AI with a closed scope" },
        body: {
          pt: "A assistente responde apenas sobre nutrição e se apoia em documentos nutricionais, em vez de responder qualquer assunto.",
          en: "The assistant only answers nutrition questions and relies on nutrition documents, instead of answering anything at all.",
        },
      },
    ],
  },
};
