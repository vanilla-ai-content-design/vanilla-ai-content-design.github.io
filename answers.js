// Bilingual technical Q&A. Selection questions are paraphrased and anonymized; practice is explicitly marked.
const ANSWERS = [
  {
    "id": "first-technical-writer",
    "group": "technical",
    "origin": "practice",
    "category": "technical",
    "en": {
      "title": "How would you build a technical documentation ecosystem as the first Technical Writer in a SaaS company?",
      "summary": "Start with discovery and build documentation into the product lifecycle.",
      "paragraphs": [
        "I would map product surfaces, audiences, subject-matter experts, support tickets and existing sources of truth. I would prioritize high-risk and high-frequency knowledge gaps rather than rewrite everything at once.",
        "I would establish an information architecture for help, onboarding, API references, troubleshooting and internal playbooks; define templates, ownership, review and version control; and add documentation acceptance criteria to the release workflow. I would measure search success, article usefulness, support demand and documentation coverage."
      ],
      "example": "Deliverable: a documentation audit, prioritized backlog, content model, style guide, review workflow and release checklist."
    },
    "pt": {
      "title": "Como você estruturaria um ecossistema de documentação técnica como primeira pessoa Technical Writer de um SaaS?",
      "summary": "Começar por discovery e integrar documentação ao ciclo de produto.",
      "paragraphs": [
        "Mapearia superfícies de produto, públicos, especialistas, chamados de suporte e fontes de referência existentes. Priorizaria lacunas de alto risco e alta frequência, em vez de reescrever tudo de uma vez.",
        "Estabeleceria arquitetura da informação para ajuda, onboarding, referência de APIs, troubleshooting e playbooks; definiria templates, responsabilidades, revisão e versionamento; e incluiria critérios de documentação no fluxo de release. Mediria sucesso de busca, utilidade, demanda de suporte e cobertura."
      ],
      "example": "Entrega: auditoria, backlog priorizado, modelo de conteúdo, guia de estilo, fluxo de revisão e checklist de release."
    }
  },
  {
    "id": "technical-discovery",
    "group": "technical",
    "origin": "practice",
    "category": "technical",
    "en": {
      "title": "How do you gather information from engineers when documenting a new feature?",
      "summary": "Technical discovery should produce validated behavior, not assumptions.",
      "paragraphs": [
        "I prepare by reviewing the PRD, ticket, API schema, existing flows and unresolved questions. In the interview I ask what triggers the feature, who can use it, what input is required, which validations apply, what the output means and what happens when it fails.",
        "I record the source of each rule, distinguish implemented behavior from proposed behavior, and reproduce the critical path in a test environment when access is available. I send a focused review to the responsible engineer or product owner and record decisions before publication."
      ],
      "example": "Ask separately about permissions, default values, edge cases, failure recovery and dependencies."
    },
    "pt": {
      "title": "Como você coleta informações com Engenharia para documentar um novo recurso?",
      "summary": "Discovery técnico precisa produzir comportamento validado, não suposições.",
      "paragraphs": [
        "Começo revisando PRD, ticket, esquema de API, fluxos e perguntas abertas. Na entrevista, pergunto o que dispara o recurso, quem pode acessar, quais entradas são necessárias, quais validações se aplicam, o que a saída significa e o que acontece em caso de falha.",
        "Registro a fonte de cada regra, diferencio comportamento implementado de proposta e reproduzo o caminho crítico em ambiente de teste quando tenho acesso. Envio uma revisão objetiva à pessoa responsável de Engenharia ou Produto e registro as decisões antes de publicar."
      ],
      "example": "Investigar separadamente permissões, valores padrão, casos extremos, recuperação de falhas e dependências."
    }
  },
  {
    "id": "technical-audiences",
    "group": "technical",
    "origin": "practice",
    "category": "technical",
    "en": {
      "title": "How do you explain complex technical concepts to different audiences?",
      "summary": "Create different levels of detail without changing the underlying facts.",
      "paragraphs": [
        "I identify the audience, their task and their existing knowledge. For developers, I prioritize contracts, configuration, examples and edge cases. For operational or business audiences, I emphasize what the feature enables, requirements, consequences and how to act.",
        "I keep a shared terminology and source model so that explanations do not contradict each other. I use progressive disclosure: a short overview first, then a procedure or reference when more detail is needed."
      ],
      "example": "For an API rate limit, a developer needs quota, HTTP status and retry behavior; an operations team needs the impact and escalation path."
    },
    "pt": {
      "title": "Como você explica conceitos técnicos complexos a diferentes públicos?",
      "summary": "Criar níveis de detalhe sem alterar os fatos de origem.",
      "paragraphs": [
        "Identifico o público, sua tarefa e seu conhecimento prévio. Para Engenharia, priorizo contratos, configuração, exemplos e casos extremos. Para públicos operacionais ou de negócio, enfatizo o que o recurso permite, requisitos, consequências e como agir.",
        "Mantenho terminologia e modelo de fonte compartilhados para evitar contradições entre explicações. Uso divulgação progressiva: resumo primeiro e procedimento ou referência quando mais detalhes são necessários."
      ],
      "example": "Para limite de uso de API, Engenharia precisa de cota, status HTTP e retentativa; Operações precisa entender impacto e escalonamento."
    }
  },
  {
    "id": "documentation-release",
    "group": "technical",
    "origin": "practice",
    "category": "technical",
    "en": {
      "title": "How do you keep documentation synchronized with product releases?",
      "summary": "Make documentation a release requirement, not an afterthought.",
      "paragraphs": [
        "I connect documentation work to the same backlog that tracks product changes. Each relevant change includes affected pages, audience impact, migration guidance, source owner and a review date. I distinguish new functionality, breaking changes, deprecations and bug fixes.",
        "I validate behavior against the release candidate, coordinate publication with the release owner, and maintain version history. After release, I monitor support feedback and correct gaps. For documentation as code, pull requests and automated link checks help prevent avoidable regressions."
      ],
      "example": "Definition of done: affected documentation reviewed, examples tested, release notes approved, links validated."
    },
    "pt": {
      "title": "Como você mantém a documentação sincronizada com releases?",
      "summary": "Tratar documentação como requisito de release.",
      "paragraphs": [
        "Conecto o trabalho de documentação ao backlog de mudanças de produto. Cada mudança pertinente inclui páginas afetadas, impacto no público, orientações de migração, responsável pela fonte e data de revisão. Diferencio novos recursos, mudanças incompatíveis, descontinuações e correções.",
        "Valido o comportamento na versão candidata, coordeno publicação com a área de release e mantenho histórico. Depois da publicação, acompanho feedback de suporte e corrijo lacunas. Em docs as code, pull requests e verificação automatizada de links ajudam a evitar regressões."
      ],
      "example": "Definition of done: documentação afetada revisada, exemplos testados, release notes aprovadas e links validados."
    }
  },
  {
    "id": "docs-as-code",
    "group": "technical",
    "origin": "practice",
    "category": "technical",
    "en": {
      "title": "What is your approach to docs as code?",
      "summary": "Use software-development workflows to make documentation reliable and traceable.",
      "paragraphs": [
        "I would keep Markdown or another text-based format in a version-controlled repository, organize pages with clear filenames and metadata, and use branches and pull requests for edits. Subject-matter experts review technical accuracy; I review structure, language and accessibility.",
        "CI can check broken links, formatting, required metadata and, where appropriate, code samples. Deployment should generate a preview before publishing. I would avoid making every tiny editorial change dependent on unnecessary engineering intervention."
      ],
      "example": "Typical flow: issue → branch → Markdown changes → preview → review → merge → deployment."
    },
    "pt": {
      "title": "Qual é sua abordagem de Docs as Code?",
      "summary": "Usar fluxos de desenvolvimento para tornar a documentação confiável e rastreável.",
      "paragraphs": [
        "Manteria Markdown ou outro formato textual em repositório versionado, organizaria páginas com nomes e metadados claros e usaria branches e pull requests para alterações. Especialistas revisam precisão técnica; eu reviso estrutura, linguagem e acessibilidade.",
        "A integração contínua pode conferir links quebrados, formatação, metadados obrigatórios e, quando pertinente, exemplos de código. A publicação deve gerar uma prévia. Evitaria fazer toda pequena mudança editorial depender de intervenção desnecessária de Engenharia."
      ],
      "example": "Fluxo típico: issue → branch → edição em Markdown → prévia → revisão → merge → publicação."
    }
  },
  {
    "id": "kb-information-architecture",
    "group": "technical",
    "origin": "practice",
    "category": "technical",
    "en": {
      "title": "How would you structure a knowledge base from scratch?",
      "summary": "Organize around tasks, audiences and reusable concepts.",
      "paragraphs": [
        "I start with a content inventory, user questions, support searches and terminology. Then I define a taxonomy and navigation that reflect tasks rather than internal organizational charts. I distinguish conceptual explanations, how-to guides, references and troubleshooting.",
        "I define metadata, related-content relationships, search synonyms, ownership and review dates. For AI retrieval, I prefer self-contained content units with explicit context, stable identifiers and access controls. I validate organization through findability tasks, query logs and stakeholder review."
      ],
      "example": "Example taxonomy: getting started → configuration → common tasks → reference → troubleshooting."
    },
    "pt": {
      "title": "Como você estruturaria uma base de conhecimento do zero?",
      "summary": "Organizar por tarefas, públicos e conceitos reutilizáveis.",
      "paragraphs": [
        "Começo com inventário, perguntas das pessoas, buscas de suporte e terminologia. Defino taxonomia e navegação que refletem tarefas, não organogramas internos. Diferencio explicações conceituais, guias práticos, referências e troubleshooting.",
        "Defino metadados, relacionamentos, sinônimos de busca, responsabilidades e datas de revisão. Para recuperação por IA, prefiro unidades autocontidas com contexto explícito, identificadores estáveis e controles de acesso. Valido a organização por tarefas de encontrabilidade, logs de busca e revisão."
      ],
      "example": "Exemplo de taxonomia: primeiros passos → configuração → tarefas comuns → referência → troubleshooting."
    }
  },
  {
    "id": "documentation-governance",
    "group": "technical",
    "origin": "practice",
    "category": "technical",
    "en": {
      "title": "How do you establish documentation governance across multiple teams?",
      "summary": "Define ownership and decision rules without creating unnecessary bureaucracy.",
      "paragraphs": [
        "I define a source of truth for each domain, assign a content owner and technical reviewer, and document who approves sensitive changes. Templates and terminology rules ensure consistency, while a versioned decision log makes exceptions traceable.",
        "I establish a lifecycle: discovery, draft, validation, publication, periodic review and retirement. Ownership is explicit, so outdated material has a responsible team. I track review compliance, coverage, high-risk stale pages and feedback rather than the number of pages produced."
      ],
      "example": "Governance matrix: content type, owner, reviewer, update trigger, review period and publication status."
    },
    "pt": {
      "title": "Como você estabelece governança de documentação entre diferentes times?",
      "summary": "Definir responsabilidades e regras decisórias sem burocracia desnecessária.",
      "paragraphs": [
        "Defino uma fonte oficial por domínio, atribuo pessoa responsável pelo conteúdo e pela revisão técnica e documento quem aprova mudanças sensíveis. Templates e regras de terminologia garantem consistência; um registro versionado torna exceções rastreáveis.",
        "Estabeleço ciclo de descoberta, rascunho, validação, publicação, revisão periódica e retirada. A responsabilidade explícita permite identificar quem atualiza conteúdo obsoleto. Acompanho revisão, cobertura, páginas críticas desatualizadas e feedback, não volume de páginas."
      ],
      "example": "Matriz: tipo de conteúdo, responsável, revisão, gatilho de atualização, período de revisão e status de publicação."
    }
  },
  {
    "id": "documentation-quality",
    "group": "technical",
    "origin": "practice",
    "category": "technical",
    "en": {
      "title": "How do you ensure technical documentation is accurate and usable?",
      "summary": "Test the instructions, not just the grammar.",
      "paragraphs": [
        "I verify terminology, prerequisites, steps, expected states and error handling against the source of truth. I reproduce procedures when possible and ask the responsible specialist to validate behavior that I cannot test independently.",
        "I review the content for plain language, accessibility, consistent structure and audience relevance. I test representative tasks with readers, validate links and examples, and monitor search and support signals after publication. I explicitly mark uncertainties rather than invent details."
      ],
      "example": "A guide is complete when the intended reader can achieve the documented task safely and correctly."
    },
    "pt": {
      "title": "Como você garante que a documentação técnica é precisa e útil?",
      "summary": "Testar instruções, não somente gramática.",
      "paragraphs": [
        "Confiro terminologia, pré-requisitos, etapas, estados esperados e tratamento de erros com a fonte oficial. Reproduzo procedimentos quando possível e peço a especialistas validar comportamentos que não consigo testar de forma independente.",
        "Reviso linguagem simples, acessibilidade, estrutura consistente e pertinência ao público. Testo tarefas representativas com pessoas leitoras, valido links e exemplos e acompanho sinais de busca e suporte após publicação. Sinalizo incertezas em vez de inventar detalhes."
      ],
      "example": "Um guia está completo quando a pessoa consegue concluir a tarefa documentada de maneira correta e segura."
    }
  },
  {
    "id": "documentation-metrics",
    "group": "technical",
    "origin": "practice",
    "category": "technical",
    "en": {
      "title": "How do you measure the business impact of documentation?",
      "summary": "Measure task success, discoverability and operational outcomes.",
      "paragraphs": [
        "I define success according to the documentation’s purpose. For onboarding, I track time to first successful task; for help, search success and repeat support contacts; for technical references, integration success and recurring questions. Adoption and satisfaction complement these signals.",
        "I establish a baseline and compare equivalent cohorts or periods, accounting for product changes and traffic. I avoid claiming that documentation alone caused a reduction in tickets without evidence. Metrics should reveal which content to improve, not merely report page views."
      ],
      "example": "Example: compare failed searches, related support tickets and task completion before and after a targeted rewrite."
    },
    "pt": {
      "title": "Como você mede o impacto da documentação no negócio?",
      "summary": "Medir sucesso de tarefa, encontrabilidade e resultados operacionais.",
      "paragraphs": [
        "Defino sucesso conforme a finalidade da documentação. No onboarding, acompanho tempo até a primeira tarefa bem-sucedida; na ajuda, sucesso de busca e chamados repetidos; na referência técnica, sucesso de integração e perguntas recorrentes. Adoção e satisfação complementam esses sinais.",
        "Estabeleço uma linha de base e comparo grupos ou períodos equivalentes, considerando mudanças de produto e tráfego. Evito atribuir à documentação uma redução de chamados sem evidência. Métricas devem revelar o que aprimorar, não apenas apresentar visualizações."
      ],
      "example": "Exemplo: comparar buscas sem resultado, chamados relacionados e conclusão da tarefa antes e depois de uma revisão direcionada."
    }
  },
  {
    "id": "technical-conflict",
    "group": "technical",
    "origin": "practice",
    "category": "technical",
    "en": {
      "title": "What do you do when engineers and product managers disagree about a documented feature?",
      "summary": "Make the ambiguity visible and resolve it with the responsible decision-maker.",
      "paragraphs": [
        "I separate what has been implemented from what Product intends and identify whether the disagreement is about terminology, behavior, policy or scope. I gather evidence from the specification, tests and responsible specialists.",
        "I document the open question with the possible interpretations and user impact, then request a decision from the appropriate owner. I do not publish the disputed behavior as fact. If a deadline requires publication, I document only what has been verified and record the remaining gap."
      ],
      "example": "Decision record: question, evidence, alternatives, owner, decision, date and affected documentation."
    },
    "pt": {
      "title": "O que você faz quando Engenharia e Produto discordam sobre um recurso documentado?",
      "summary": "Tornar a ambiguidade visível e encaminhar a decisão à área responsável.",
      "paragraphs": [
        "Separo o que está implementado da intenção de Produto e identifico se a divergência envolve terminologia, comportamento, política ou escopo. Reúno evidências da especificação, testes e especialistas.",
        "Documento a pergunta aberta, interpretações e impacto para o público e peço decisão à área responsável. Não publico comportamento controverso como fato. Se o prazo exigir publicação, documento apenas o que está validado e registro a lacuna."
      ],
      "example": "Registro de decisão: pergunta, evidência, alternativas, responsável, decisão, data e documentação afetada."
    }
  },
  {
    "id": "rest-api-documentation",
    "group": "apis",
    "origin": "practice",
    "category": "apis",
    "en": {
      "title": "How would you document a REST API endpoint?",
      "summary": "Explain the contract with working examples and failure behavior.",
      "paragraphs": [
        "I identify the method, path, purpose, authentication, scopes, path and query parameters, request body, required fields, types and constraints. I describe response schemas, status codes, error payloads, pagination or side effects where relevant.",
        "I validate representative requests in an authorized test environment and align examples with the OpenAPI contract. I include realistic sanitized examples, explain prerequisites and clarify where the endpoint is versioned or deprecated."
      ],
      "example": "Example: GET /v1/orders/{id}; define the order ID, permissions, 200 response and relevant 401, 403 or 404 behavior based on the actual contract."
    },
    "pt": {
      "title": "Como você documentaria um endpoint REST?",
      "summary": "Explicar o contrato com exemplos funcionais e comportamento de falha.",
      "paragraphs": [
        "Identifico método, caminho, propósito, autenticação, escopos, parâmetros de rota e query, corpo de requisição, campos obrigatórios, tipos e restrições. Descrevo esquemas de resposta, códigos de status, erros, paginação ou efeitos colaterais quando pertinentes.",
        "Valido requisições representativas em ambiente de teste autorizado e alinho exemplos ao contrato OpenAPI. Incluo exemplos realistas anonimizados, explico pré-requisitos e sinalizo versionamento ou descontinuação."
      ],
      "example": "Exemplo: GET /v1/orders/{id}; documentar identificador, permissões, resposta 200 e comportamento 401, 403 ou 404 conforme o contrato real."
    }
  },
  {
    "id": "openapi-postman",
    "group": "apis",
    "origin": "practice",
    "category": "apis",
    "en": {
      "title": "How do OpenAPI and Postman support a Technical Writer?",
      "summary": "A specification explains the contract; request testing verifies behavior.",
      "paragraphs": [
        "OpenAPI offers a machine-readable description of REST endpoints, schemas, security schemes and responses. I use it to cross-check reference documentation and identify schema inconsistencies; interactive docs can expose examples generated from the contract.",
        "Postman helps reproduce requests in a test environment, inspect response payloads, validate authentication and explore documented error scenarios. I never infer undocumented behavior from a single response; I confirm discrepancies with engineering and avoid exposing credentials in examples."
      ],
      "example": "Check the spec, run a representative request, compare expected and actual behavior, and ask for a contract correction if necessary."
    },
    "pt": {
      "title": "Como OpenAPI e Postman apoiam o trabalho de Technical Writing?",
      "summary": "A especificação descreve o contrato; o teste de requisições verifica comportamento.",
      "paragraphs": [
        "OpenAPI oferece uma descrição legível por máquina de endpoints REST, esquemas, segurança e respostas. Uso como referência para conferir documentação e identificar inconsistências; documentação interativa pode exibir exemplos gerados pelo contrato.",
        "Postman ajuda a reproduzir requisições em teste, inspecionar payloads, validar autenticação e explorar cenários de erro. Não deduzo comportamento não documentado de uma única resposta; confirmo divergências com Engenharia e evito expor credenciais nos exemplos."
      ],
      "example": "Conferir especificação, executar requisição representativa, comparar comportamento e solicitar correção do contrato quando necessário."
    }
  },
  {
    "id": "api-errors",
    "group": "apis",
    "origin": "practice",
    "category": "apis",
    "en": {
      "title": "How should API errors be documented?",
      "summary": "Give developers enough information to recover safely.",
      "paragraphs": [
        "I document the HTTP status, stable error code, human-readable message, triggering conditions and recommended recovery. I distinguish malformed requests, authorization failures, conflicts, rate limiting and unexpected server errors according to the actual API contract.",
        "I explain whether retries are appropriate, whether correction is required, and what identifiers should be included when contacting support. Examples must never expose internal stack traces, tokens or sensitive data."
      ],
      "example": "An illustrative 429 response should explain rate limiting, whether a Retry-After header is provided, and a safe backoff strategy."
    },
    "pt": {
      "title": "Como você documentaria erros de API?",
      "summary": "Oferecer informação suficiente para recuperação segura.",
      "paragraphs": [
        "Documento status HTTP, código de erro estável, mensagem compreensível, condições de ocorrência e recuperação recomendada. Diferencio requisições inválidas, falhas de autorização, conflitos, limites de uso e erros inesperados conforme o contrato real.",
        "Explico quando cabe retentativa, quando é preciso corrigir algo e quais identificadores enviar ao suporte. Exemplos nunca devem expor stack traces internos, tokens ou dados sensíveis."
      ],
      "example": "Uma resposta 429 ilustrativa deve explicar limite de uso, eventual cabeçalho Retry-After e estratégia segura de espera progressiva."
    }
  },
  {
    "id": "auth-api",
    "group": "apis",
    "origin": "practice",
    "category": "apis",
    "en": {
      "title": "How would you explain authentication and authorization in API documentation?",
      "summary": "Separate identity verification from permission checks.",
      "paragraphs": [
        "Authentication establishes who or what is calling the API; authorization determines which operations that identity may perform. I document the supported mechanism, how to obtain credentials, where to send them, scopes or roles, expiration and how to rotate credentials.",
        "I describe failure cases and distinguish 401 from 403 where the API follows those semantics. I use placeholders for secrets, document HTTPS requirements and never include real access tokens."
      ],
      "example": "Example: Authorization: Bearer <token>, with a documented scope requirement for reading orders."
    },
    "pt": {
      "title": "Como você explicaria autenticação e autorização em documentação de API?",
      "summary": "Diferenciar verificação de identidade de controle de permissões.",
      "paragraphs": [
        "Autenticação estabelece quem ou o que chama a API; autorização determina quais operações essa identidade pode executar. Documento mecanismo, obtenção de credenciais, onde enviá-las, escopos ou papéis, expiração e rotação.",
        "Descrevo falhas e diferencio 401 de 403 quando a API segue essa semântica. Uso placeholders para segredos, documento requisitos de HTTPS e nunca incluo tokens reais."
      ],
      "example": "Exemplo: Authorization: Bearer <token>, com escopo documentado para consultar pedidos."
    }
  },
  {
    "id": "webhooks",
    "group": "apis",
    "origin": "practice",
    "category": "apis",
    "en": {
      "title": "How would you document a webhook integration?",
      "summary": "Describe event delivery, verification and idempotent processing.",
      "paragraphs": [
        "I document event types, payload schemas, delivery mechanism, signature verification, event identifiers, retry behavior, response expectations and ordering guarantees or their absence. I include how to configure an endpoint and validate deliveries in a safe environment.",
        "The consumer should process events safely when deliveries repeat or arrive out of order. I explain how to deduplicate using supported event IDs and reconcile with the authoritative resource when required. The exact retry schedule must come from the documented system."
      ],
      "example": "Example: payment.updated events may repeat; log the event ID and verify the current payment state if order is uncertain."
    },
    "pt": {
      "title": "Como você documentaria uma integração por webhook?",
      "summary": "Descrever entrega de eventos, verificação e processamento idempotente.",
      "paragraphs": [
        "Documento tipos de evento, esquemas, mecanismo de entrega, verificação de assinatura, identificadores, retentativas, resposta esperada e garantias de ordenação ou sua ausência. Incluo configuração do endpoint e validação segura de entregas.",
        "A aplicação consumidora deve processar com segurança eventos repetidos ou fora de ordem. Explico deduplicação por identificadores suportados e reconciliação com o recurso oficial quando necessário. A política exata de retentativa vem do sistema documentado."
      ],
      "example": "Exemplo: eventos payment.updated podem se repetir; registrar ID do evento e consultar estado atual do pagamento se a ordem for incerta."
    }
  },
  {
    "id": "idempotency",
    "group": "apis",
    "origin": "practice",
    "category": "apis",
    "en": {
      "title": "What is idempotency, and why is it important in payment APIs?",
      "summary": "Prevent unintended duplicate side effects when requests are retried.",
      "paragraphs": [
        "Idempotency means repeating the same logical operation does not create an additional unintended effect. For a payment creation endpoint that supports idempotency keys, a client can safely retry a request with the same key following the provider’s contract.",
        "I document which operations support it, key scope and retention, what happens when parameters differ, response behavior and appropriate retry conditions. I avoid implying that every POST request is idempotent."
      ],
      "example": "If a payment request times out, retry with the same supported idempotency key or query the existing status instead of blindly initiating a new payment."
    },
    "pt": {
      "title": "O que é idempotência e por que ela importa em APIs de pagamento?",
      "summary": "Evitar efeitos duplicados indesejados ao repetir requisições.",
      "paragraphs": [
        "Idempotência significa que repetir a mesma operação lógica não cria efeito adicional indesejado. Em uma criação de pagamento que suporta chaves de idempotência, a aplicação pode repetir a requisição com a mesma chave conforme o contrato do provedor.",
        "Documento quais operações suportam esse mecanismo, escopo e retenção da chave, o que ocorre quando parâmetros diferem, comportamento de resposta e condições de retentativa. Não presumo que toda requisição POST seja idempotente."
      ],
      "example": "Se uma requisição de pagamento expirar, repetir com a chave suportada ou consultar o estado existente em vez de iniciar outro pagamento indiscriminadamente."
    }
  },
  {
    "id": "payment-lifecycle",
    "group": "apis",
    "origin": "practice",
    "category": "apis",
    "en": {
      "title": "How would you explain the lifecycle of a card payment?",
      "summary": "Distinguish authorization, capture, settlement and exceptions.",
      "paragraphs": [
        "Authorization checks whether a transaction can proceed and may reserve funds. Capture requests completion of the authorized payment; settlement concerns movement and reconciliation of funds according to the financial network and provider.",
        "I document the actual state model, supported transitions, timing and exceptions such as failed authorization, cancellation, refunds and disputes. I distinguish the underlying financial state from what a product interface shows, and validate provider-specific semantics with specialists."
      ],
      "example": "Illustrative model: initiated → authorized → captured → settled; cancellation, refund and dispute may follow separate transitions."
    },
    "pt": {
      "title": "Como você explicaria o ciclo de vida de um pagamento por cartão?",
      "summary": "Diferenciar autorização, captura, liquidação e exceções.",
      "paragraphs": [
        "Autorização verifica se a transação pode prosseguir e pode reservar valor. Captura solicita conclusão do pagamento autorizado; liquidação envolve movimentação e reconciliação conforme rede financeira e provedor.",
        "Documento o modelo real de estados, transições suportadas, prazos e exceções como autorização recusada, cancelamento, reembolso e contestação. Diferencio estado financeiro subjacente da representação na interface e valido semântica específica com especialistas."
      ],
      "example": "Modelo ilustrativo: iniciado → autorizado → capturado → liquidado; cancelamento, reembolso e contestação podem seguir outras transições."
    }
  },
  {
    "id": "payment-refunds",
    "group": "apis",
    "origin": "practice",
    "category": "apis",
    "en": {
      "title": "What is the difference between voids, refunds and chargebacks?",
      "summary": "Explain the business event and the operational state.",
      "paragraphs": [
        "A void or cancellation may reverse an authorization before capture when the provider supports that operation. A refund returns funds after a payment has been captured, subject to the product’s rules. A chargeback is a dispute-driven reversal process handled through the card network or relevant provider.",
        "I document who can initiate each action, eligibility, supported states, timing, available evidence, notifications and status tracking. I avoid conflating merchant-initiated refunds with cardholder disputes, or promising unsupported processing times."
      ],
      "example": "Build a decision table using current payment state, requested action, initiating party and expected next state."
    },
    "pt": {
      "title": "Qual é a diferença entre cancelamento, reembolso e chargeback?",
      "summary": "Explicar o evento de negócio e o estado operacional.",
      "paragraphs": [
        "Cancelamento pode reverter autorização antes da captura quando o provedor suporta essa operação. Reembolso devolve valores após captura, conforme regras de produto. Chargeback é um processo de reversão decorrente de contestação, tratado pela rede ou provedor correspondente.",
        "Documento quem inicia cada ação, elegibilidade, estados permitidos, prazos, evidências, notificações e acompanhamento. Evito confundir reembolso iniciado pela empresa com contestação ou prometer prazos não confirmados."
      ],
      "example": "Construir tabela de decisão com estado atual do pagamento, ação solicitada, parte iniciadora e próximo estado esperado."
    }
  },
  {
    "id": "system-prompt",
    "group": "ai",
    "origin": "practice",
    "category": "ai",
    "en": {
      "title": "How would you design a system prompt for a production AI assistant?",
      "summary": "Define behavior, scope, context and constraints before wording instructions.",
      "paragraphs": [
        "I start with the assistant’s purpose, audience, supported intents, boundaries, information sources and risk scenarios. I write explicit instructions for how the model should interpret requests, use retrieved evidence or tools, respond when information is missing and produce a consistent output.",
        "I make the instruction modular, resolve conflicts, include representative examples only where useful, and define an evaluation set with normal cases, ambiguities and adversarial inputs. I version and test changes against the baseline rather than assuming a more detailed prompt is better."
      ],
      "example": "Structure: role and objective → trusted context → decision rules → refusal/escalation → output format → examples and evaluation."
    },
    "pt": {
      "title": "Como você desenharia um system prompt para um assistente de IA em produção?",
      "summary": "Definir comportamento, escopo, contexto e limites antes de escrever instruções.",
      "paragraphs": [
        "Começo com finalidade, público, intenções suportadas, limites, fontes e cenários de risco. Escrevo instruções explícitas para interpretar pedidos, consultar evidências ou ferramentas, responder quando faltam informações e produzir saída consistente.",
        "Organizo instruções de forma modular, resolvo conflitos, incluo exemplos representativos quando úteis e defino avaliação com casos comuns, ambiguidades e entradas adversariais. Versiono e testo mudanças contra a linha de base, em vez de presumir que um prompt mais detalhado é melhor."
      ],
      "example": "Estrutura: papel e objetivo → contexto confiável → regras decisórias → recusa/escalonamento → formato de saída → exemplos e avaliação."
    }
  },
  {
    "id": "hallucinations",
    "group": "ai",
    "origin": "practice",
    "category": "ai",
    "en": {
      "title": "How do you reduce hallucinations in LLM responses?",
      "summary": "Diagnose whether the failure comes from evidence, instruction or execution.",
      "paragraphs": [
        "I classify unsupported information rather than treating all errors as hallucinations. I inspect the input, retrieved sources, prompt hierarchy, tool results and generated answer to locate where the model lost grounding or inferred beyond evidence.",
        "I improve retrieval, clarify source precedence, require citations or tool verification where useful, and teach the assistant to express uncertainty or escalate when evidence is missing. I assess claim-level factual support, task completion and unnecessary refusals on held-out examples; I do not rely on temperature alone."
      ],
      "example": "For a policy question, retrieve the current policy and require the answer to distinguish verified information from unknown details."
    },
    "pt": {
      "title": "Como você reduz alucinações em respostas de LLMs?",
      "summary": "Diagnosticar se a falha vem da evidência, instrução ou execução.",
      "paragraphs": [
        "Classifico informações sem sustentação em vez de tratar todos os erros como alucinação. Inspeciono entrada, fontes recuperadas, hierarquia de prompts, resultados de ferramentas e resposta para localizar onde o modelo perdeu fundamentação ou inferiu além da evidência.",
        "Aprimoro recuperação, esclareço precedência de fontes, exijo citações ou verificação quando úteis e ensino o assistente a expressar incerteza ou encaminhar quando faltam evidências. Avalio sustentação factual, conclusão de tarefa e recusas desnecessárias em exemplos reservados; não dependo apenas de temperatura."
      ],
      "example": "Para uma pergunta sobre política, recuperar a versão vigente e distinguir informação verificada de detalhes desconhecidos."
    }
  },
  {
    "id": "rag-design",
    "group": "ai",
    "origin": "practice",
    "category": "ai",
    "en": {
      "title": "How would you design a knowledge base for RAG?",
      "summary": "Design knowledge for retrieval and answer grounding, not just storage.",
      "paragraphs": [
        "I inventory authoritative content, remove duplicates, define metadata and ownership, and structure documents into coherent retrievable units. Chunking should preserve context, use stable identifiers and respect permissions, dates and versions.",
        "I define test queries and expected supporting passages, benchmark retrieval independently from generation, and inspect missing or irrelevant results. I tune retrieval, reranking and context construction against evidence and monitor freshness, retrieval relevance and answer support."
      ],
      "example": "Test retrieval recall separately from answer faithfulness; a fluent answer is not proof that the right source was retrieved."
    },
    "pt": {
      "title": "Como você desenharia uma base de conhecimento para RAG?",
      "summary": "Estruturar conhecimento para recuperação e fundamentação, não apenas armazenamento.",
      "paragraphs": [
        "Inventario conteúdo oficial, removo duplicações, defino metadados e responsáveis e estruturo documentos em unidades recuperáveis coerentes. A fragmentação deve preservar contexto, identificadores estáveis, permissões, datas e versões.",
        "Defino consultas de teste e passagens esperadas, avalio recuperação separadamente da geração e inspeciono resultados ausentes ou irrelevantes. Ajusto recuperação, reranking e construção de contexto com evidências e monitoro atualização, relevância e fundamentação."
      ],
      "example": "Testar recall da recuperação separadamente da fidelidade da resposta; fluência não comprova recuperação da fonte certa."
    }
  },
  {
    "id": "prompt-evaluation",
    "group": "ai",
    "origin": "practice",
    "category": "ai",
    "en": {
      "title": "How do you evaluate whether a prompt is effective?",
      "summary": "Use a reproducible test set and explicit quality criteria.",
      "paragraphs": [
        "I define intended behavior and build representative examples across expected tasks, edge cases and failure modes. I create a rubric that covers intent alignment, accuracy, grounding, completeness, format, safety and language quality as applicable.",
        "I run the baseline and candidate prompt on the same inputs, account for model variability and review regressions by category. I use automated checks where objective and human review for subjective judgments. I deploy only when improvements justify trade-offs and monitor real-world failures."
      ],
      "example": "Example: compare baseline and candidate on the same unseen queries, recording pass rate, error types and severity."
    },
    "pt": {
      "title": "Como você avalia se um prompt é eficaz?",
      "summary": "Usar conjunto de testes reproduzível e critérios explícitos de qualidade.",
      "paragraphs": [
        "Defino comportamento desejado e exemplos representativos de tarefas, casos extremos e modos de falha. Crio rubrica que abrange intenção, precisão, fundamentação, completude, formato, segurança e qualidade linguística conforme o caso.",
        "Executo prompt inicial e candidato nas mesmas entradas, considero variabilidade do modelo e reviso regressões por categoria. Uso checks automatizados quando objetivos e revisão humana para julgamentos subjetivos. Publico mudanças quando benefícios justificam trade-offs e monitoro falhas reais."
      ],
      "example": "Exemplo: comparar versões nas mesmas consultas inéditas e registrar taxa de aprovação, tipos de erro e gravidade."
    }
  },
  {
    "id": "error-taxonomy",
    "group": "ai",
    "origin": "practice",
    "category": "ai",
    "en": {
      "title": "How would you build an error taxonomy for an LLM?",
      "summary": "Classify failures by observable behavior and likely cause.",
      "paragraphs": [
        "I define the expected task and collect a representative sample of failed outputs. I build categories that are mutually clear enough to support consistent labeling: intent mismatch, factual error, unsupported claim, retrieval failure, policy violation, output-format deviation and language or usability issues.",
        "I add definitions, inclusion and exclusion criteria, severity and examples, then calibrate reviewers on the same samples. I track error frequency and severity by model, prompt or retrieval version and connect recurring categories to hypotheses and fixes."
      ],
      "example": "For a correct but irrelevant answer, label intent mismatch rather than hallucination; investigate routing or context before changing factual instructions."
    },
    "pt": {
      "title": "Como você construiria uma taxonomia de erros para um LLM?",
      "summary": "Classificar falhas por comportamento observável e causa provável.",
      "paragraphs": [
        "Defino tarefa esperada e coleto amostra representativa de falhas. Estruturo categorias claras para rotulagem consistente: desalinhamento de intenção, erro factual, alegação sem apoio, falha de recuperação, violação de política, desvio de formato e problemas linguísticos ou de usabilidade.",
        "Adiciono definições, critérios de inclusão e exclusão, gravidade e exemplos e calibro revisores nas mesmas amostras. Acompanho frequência e gravidade por versão de modelo, prompt ou recuperação, conectando categorias recorrentes a hipóteses e correções."
      ],
      "example": "Uma resposta correta, mas irrelevante, recebe rótulo de desalinhamento de intenção; investigar roteamento ou contexto antes de alterar instruções factuais."
    }
  },
  {
    "id": "intent-disambiguation",
    "group": "ai",
    "origin": "practice",
    "category": "ai",
    "en": {
      "title": "How do you handle ambiguous user intent in conversational AI?",
      "summary": "Ask only the clarification needed to safely complete the task.",
      "paragraphs": [
        "I distinguish semantic ambiguity, missing context and ambiguity over the requested action. When the system has enough reliable context, I proceed; when the difference changes the result materially, I ask a targeted clarification.",
        "I model high-risk or irreversible actions separately from informational requests. I track ambiguity patterns, design fallback behavior and evaluate whether clarifications help task resolution instead of creating repetitive conversational friction."
      ],
      "example": "“Cancel it” may refer to an order, subscription or transfer. Ask which item before executing; do not make an irreversible assumption."
    },
    "pt": {
      "title": "Como você trata intenções ambíguas em IA conversacional?",
      "summary": "Pedir apenas o esclarecimento necessário para concluir a tarefa com segurança.",
      "paragraphs": [
        "Diferencio ambiguidade semântica, contexto ausente e dúvida sobre a ação solicitada. Quando há contexto confiável suficiente, prossigo; quando a diferença altera materialmente o resultado, faço uma pergunta direcionada.",
        "Modelo ações de alto risco ou irreversíveis separadamente de pedidos informativos. Acompanho padrões de ambiguidade, desenho fallbacks e avalio se esclarecimentos ajudam a resolver a tarefa em vez de gerar atrito repetitivo."
      ],
      "example": "“Cancele isso” pode referir-se a pedido, plano ou transferência. Perguntar qual item antes de executar, sem fazer suposição irreversível."
    }
  },
  {
    "id": "few-shot",
    "group": "ai",
    "origin": "practice",
    "category": "ai",
    "en": {
      "title": "When would you use few-shot examples instead of additional instructions?",
      "summary": "Use examples to demonstrate a pattern that rules alone do not convey reliably.",
      "paragraphs": [
        "I first define explicit constraints and expected output. Few-shot examples are helpful when a model must learn the difference between similar categories, follow a specialized format or match a pragmatic language pattern.",
        "I select diverse positive and boundary cases, avoid contradictory examples and test whether examples improve generalization on unseen inputs. If a rule changes frequently, I prefer authoritative context instead of embedding old facts in examples."
      ],
      "example": "For intent classification, include closely related cases with distinct labels and a clear example of when to ask for clarification."
    },
    "pt": {
      "title": "Quando você usaria exemplos few-shot em vez de adicionar instruções?",
      "summary": "Demonstrar um padrão que regras isoladas não comunicam de forma confiável.",
      "paragraphs": [
        "Primeiro defino restrições e saída esperada. Exemplos few-shot ajudam quando o modelo precisa distinguir categorias semelhantes, seguir formato especializado ou reproduzir um padrão pragmático de linguagem.",
        "Seleciono casos positivos e de fronteira diversos, evito contradições e testo generalização em entradas inéditas. Se uma regra muda frequentemente, prefiro contexto oficial a incorporar fatos antigos nos exemplos."
      ],
      "example": "Para classificação de intenção, incluir casos semelhantes com rótulos distintos e exemplo claro de quando pedir esclarecimento."
    }
  },
  {
    "id": "prompt-chaining",
    "group": "ai",
    "origin": "practice",
    "category": "ai",
    "en": {
      "title": "When is prompt chaining preferable to a single large prompt?",
      "summary": "Separate tasks when intermediate outputs need validation or reuse.",
      "paragraphs": [
        "I would split complex work into stages if the stages have different objectives, tools or validation needs. For example, classification, retrieval, generation and quality review may require different instructions and intermediate outputs.",
        "I define the data contract between steps, handle failures explicitly, monitor latency and cost, and evaluate both component accuracy and the final result. Chaining adds complexity and should be justified by improved quality, observability or maintainability."
      ],
      "example": "An editorial pipeline can classify the content type, retrieve relevant rules, draft a revision and check rule compliance before human approval."
    },
    "pt": {
      "title": "Quando prompt chaining é preferível a um único prompt grande?",
      "summary": "Separar tarefas quando resultados intermediários exigem validação ou reutilização.",
      "paragraphs": [
        "Dividiria trabalho complexo em etapas quando têm objetivos, ferramentas ou necessidades de validação diferentes. Classificação, recuperação, geração e revisão podem requerer instruções e saídas distintas.",
        "Defino contrato de dados entre etapas, trato falhas explicitamente, monitoro latência e custo e avalio componentes e resultado final. O encadeamento traz complexidade e deve justificar-se por qualidade, observabilidade ou manutenção."
      ],
      "example": "Um pipeline editorial pode classificar o conteúdo, recuperar regras, redigir revisão e conferir aderência antes da aprovação humana."
    }
  },
  {
    "id": "context-memory",
    "group": "ai",
    "origin": "practice",
    "category": "ai",
    "en": {
      "title": "How would you design conversational memory for an AI assistant?",
      "summary": "Retain only relevant, authorized information with clear lifecycle rules.",
      "paragraphs": [
        "I distinguish conversation history, temporary task state, long-term preferences and authoritative external knowledge. I identify which information must persist, which expires, and what requires explicit permission or should never be stored.",
        "I retrieve only context relevant to the current task and distinguish user-stated facts from model inference. I support correction and deletion, constrain access, and evaluate context consistency and privacy, including stale or conflicting memories."
      ],
      "example": "Remembering a language preference may help future responses; storing credentials or unrelated personal data is unnecessary and unsafe."
    },
    "pt": {
      "title": "Como você desenharia memória conversacional para um assistente de IA?",
      "summary": "Reter apenas informação pertinente e autorizada, com regras de ciclo de vida.",
      "paragraphs": [
        "Diferencio histórico, estado temporário da tarefa, preferências persistentes e conhecimento oficial externo. Identifico o que precisa persistir, o que expira e o que exige permissão explícita ou não deve ser armazenado.",
        "Recupero apenas contexto pertinente à tarefa atual e diferencio fatos informados de inferências. Apoio correção e exclusão, restrinjo acesso e avalio consistência e privacidade, incluindo memórias obsoletas ou conflitantes."
      ],
      "example": "Uma preferência de idioma pode ajudar respostas futuras; armazenar credenciais ou dados pessoais não relacionados é desnecessário e inseguro."
    }
  },
  {
    "id": "structured-output",
    "group": "ai",
    "origin": "practice",
    "category": "ai",
    "en": {
      "title": "How do you make LLM outputs reliable for downstream systems?",
      "summary": "Use structured contracts and validation instead of relying on prose.",
      "paragraphs": [
        "I define an output schema with field names, data types, required properties, allowed values and explicit handling of missing information. Where the model integration supports structured outputs, I configure the schema and validate results before passing them to another system.",
        "I distinguish syntactic validation from semantic accuracy, because valid JSON can still contain wrong facts. I design retries, repair or escalation for invalid output and track schema compliance and task accuracy separately."
      ],
      "example": "Example: return intent, confidence category and missing-fields list; validate against the contract before using it for routing."
    },
    "pt": {
      "title": "Como você torna saídas de LLM confiáveis para sistemas subsequentes?",
      "summary": "Usar contratos estruturados e validação, não depender de prosa.",
      "paragraphs": [
        "Defino esquema de saída com nomes, tipos, propriedades obrigatórias, valores permitidos e tratamento explícito de informação ausente. Quando a integração suporta structured outputs, configuro o esquema e valido antes de repassar a outro sistema.",
        "Diferencio validação sintática de precisão semântica, porque JSON válido ainda pode conter fatos errados. Projeto retentativas, reparo ou escalonamento para saídas inválidas e acompanho conformidade de esquema e precisão da tarefa separadamente."
      ],
      "example": "Exemplo: retornar intenção, categoria de confiança e lista de campos ausentes; validar antes do roteamento."
    }
  },
  {
    "id": "human-in-loop",
    "group": "ai",
    "origin": "practice",
    "category": "ai",
    "en": {
      "title": "How would you design human-in-the-loop review for AI-generated content?",
      "summary": "Route uncertain or high-impact outputs to appropriate reviewers.",
      "paragraphs": [
        "I classify content by risk, uncertainty and reversibility. Low-risk routine drafts can follow automated checks; sensitive claims, ambiguous policies or low-confidence outputs require human validation. I define reviewer roles and the exact information needed for a decision.",
        "I capture corrections as structured feedback with error labels and rationale, then use them to update instructions, knowledge or tests. I monitor approval time, correction rate, reviewer agreement and quality without treating every human edit as a model failure."
      ],
      "example": "An AI-generated support reply about money should be checked against verified policy and customer facts before sending when uncertainty remains."
    },
    "pt": {
      "title": "Como você desenharia revisão human-in-the-loop para conteúdo gerado por IA?",
      "summary": "Encaminhar saídas incertas ou de maior impacto a revisores apropriados.",
      "paragraphs": [
        "Classifico conteúdo por risco, incerteza e reversibilidade. Rascunhos rotineiros de baixo risco podem seguir verificações automatizadas; afirmações sensíveis, políticas ambíguas ou saídas de baixa confiança exigem validação humana. Defino papéis e informações necessárias para decisão.",
        "Registro correções como feedback estruturado com rótulos e justificativa, usando-as para atualizar instruções, conhecimento ou testes. Acompanho tempo de aprovação, taxa de correção, concordância e qualidade sem tratar toda edição humana como falha do modelo."
      ],
      "example": "Uma resposta sobre dinheiro deve ser conferida com política e fatos autorizados antes de envio quando houver incerteza."
    }
  },
  {
    "id": "model-selection",
    "group": "ai",
    "origin": "practice",
    "category": "ai",
    "en": {
      "title": "How do you choose a model for an AI workflow?",
      "summary": "Select the smallest suitable model using evidence, not reputation.",
      "paragraphs": [
        "I define the task, acceptable quality, context needs, latency, cost, privacy requirements and supported tools or output formats. I benchmark candidate models on the same representative test set and compare relevant error categories and operational behavior.",
        "I use larger or more capable models where the quality difference matters, and simpler models or deterministic rules for well-defined operations. I evaluate fallback routing and avoid switching models without regression testing."
      ],
      "example": "Intent classification may need a lightweight model; complex policy reasoning may require a stronger model and verified retrieval."
    },
    "pt": {
      "title": "Como você escolhe um modelo para um workflow de IA?",
      "summary": "Selecionar o modelo adequado com base em evidências, não reputação.",
      "paragraphs": [
        "Defino tarefa, qualidade aceitável, contexto, latência, custo, privacidade e ferramentas ou formatos suportados. Comparo modelos nas mesmas entradas representativas e analiso categorias de erro e comportamento operacional.",
        "Uso modelos mais capazes quando a diferença de qualidade importa e modelos simples ou regras determinísticas em operações bem definidas. Avalio roteamento de fallback e evito trocar modelos sem teste de regressão."
      ],
      "example": "Classificação de intenção pode funcionar com modelo menor; raciocínio complexo sobre políticas pode exigir modelo mais capaz e recuperação verificada."
    }
  },
  {
    "id": "fix-promotion-cause",
    "group": "applied",
    "origin": "real",
    "category": "applied",
    "en": {
      "title": "A shopper asks about promised free shipping and a free gift. The AI replies with an unrelated 10% discount. What went wrong, and how would you fix it?",
      "summary": "An intent and evidence-grounding failure, not simply a bad sentence.",
      "paragraphs": [
        "The shopper is asking why an advertised offer is missing. The reply substitutes an unrelated promotion and may create an unauthorized expectation. I would inspect the conversation context, campaign terms, eligibility and cart information, promotion retrieval and prompt rules that prioritize discounts over the actual question.",
        "I would make offer verification precede any recommendation, require the assistant to explain eligibility or ask for missing details, and prevent invented substitutions. I would test missing gifts, minimum order thresholds, conflicting promotions and unavailable policy data. I would measure intent alignment, correct resolution, escalations, unauthorized offers and conversion signals, without equating conversion with correctness."
      ],
      "example": "Expected response pattern: acknowledge the specific offer, verify eligibility or request the necessary order details, then explain the next action."
    },
    "pt": {
      "title": "Uma pessoa diz que a oferta prometia frete grátis e brinde. A IA responde com um desconto de 10% não relacionado. O que falhou e como corrigir?",
      "summary": "Falha de intenção e fundamentação, não apenas de redação.",
      "paragraphs": [
        "A pessoa quer saber por que a oferta anunciada está ausente. A resposta substitui por outra promoção e pode criar expectativa não autorizada. Inspecionaria contexto, condições da campanha, elegibilidade e carrinho, recuperação das promoções e regras do prompt que priorizam descontos em vez da pergunta real.",
        "Faria verificação de oferta anteceder recomendações, exigiria explicação de elegibilidade ou pedido de informação ausente e impediria substituições inventadas. Testaria brindes ausentes, valor mínimo, promoções conflitantes e políticas indisponíveis. Mediria alinhamento à intenção, resolução correta, encaminhamentos, ofertas indevidas e conversão, sem confundir conversão com precisão."
      ],
      "example": "Padrão esperado: reconhecer oferta específica, verificar elegibilidade ou pedir detalhes necessários e explicar próxima ação."
    }
  },
  {
    "id": "ab-opener-test",
    "group": "applied",
    "origin": "real",
    "category": "applied",
    "en": {
      "title": "Opener A received 300 replies and 50 orders from 1,000 shoppers. Opener B received 220 replies and 62 orders. What would you do next, and why?",
      "summary": "Optimize for orders and value, not reply volume alone.",
      "paragraphs": [
        "A has a 30% reply rate and 5% order rate. B has a 22% reply rate and 6.2% order rate. B’s observed order rate is 1.2 percentage points higher, a 24% relative lift. Its reply-to-order rate is about 28.2%, compared with 16.7% for A.",
        "I would provisionally favor B if orders are the primary objective, but I would not declare a winner from these counts alone. I would check randomization, sample size, statistical uncertainty, comparable cohorts, order value, opt-outs and support quality. Then I would run a follow-up test or extend the experiment with predefined success criteria."
      ],
      "example": "A: 50 / 1,000 = 5%; B: 62 / 1,000 = 6.2%. More replies do not necessarily mean better business outcomes."
    },
    "pt": {
      "title": "A abertura A recebeu 300 respostas e 50 pedidos de 1.000 pessoas. B recebeu 220 respostas e 62 pedidos. O que fazer a seguir e por quê?",
      "summary": "Otimizar pedidos e valor, não apenas volume de respostas.",
      "paragraphs": [
        "A tem 30% de respostas e 5% de pedidos. B tem 22% de respostas e 6,2% de pedidos. A taxa observada de pedidos de B é 1,2 ponto percentual maior, um aumento relativo de 24%. A conversão de respostas em pedidos é aproximadamente 28,2% em B, ante 16,7% em A.",
        "Favoreceria B provisoriamente se pedidos fossem o objetivo principal, mas não declararia vitória apenas pelos números. Conferiria randomização, tamanho amostral, incerteza estatística, grupos comparáveis, valor do pedido, descadastros e qualidade do atendimento. Depois, faria teste complementar ou prolongaria o experimento com critérios definidos."
      ],
      "example": "A: 50 / 1.000 = 5%; B: 62 / 1.000 = 6,2%. Maior volume de respostas não implica melhor resultado de negócio."
    }
  },
  {
    "id": "ai-system-improvement",
    "group": "applied",
    "origin": "real",
    "category": "applied",
    "en": {
      "title": "Tell us about an AI system you made better. What was wrong, what did you change, and what was the result?",
      "summary": "Atento Knowledge Assistant: connect conversation design with iterative evaluation.",
      "paragraphs": [
        "At Atento, I worked on the Knowledge Assistant, a generative AI tool supporting knowledge retrieval and service agents. The legacy experience lacked mature conversational and interface writing standards. I developed user-facing and conversational content, localized it across three languages, and defined and refined prompts.",
        "I evaluated responses and failure scenarios, used findings to iterate on instructions and aligned language with the intended user experience. The delivered work established a multilingual, structured conversation and onboarding experience. I would demonstrate the process and evidence from permitted materials rather than invent numerical performance improvements."
      ],
      "example": "Check the Atento Knowledge Assistant case in Selected work for the documented scope and role."
    },
    "pt": {
      "title": "Conte sobre um sistema de IA que você aprimorou. O que estava errado, o que mudou e qual foi o resultado?",
      "summary": "Atento Knowledge Assistant: conectar design conversacional e avaliação iterativa.",
      "paragraphs": [
        "Na Atento, trabalhei no Knowledge Assistant, ferramenta de IA generativa para recuperação de informações e apoio a agentes de atendimento. A experiência legada não tinha padrões maduros de texto de interface e conversação. Desenvolvi conteúdo para pessoas usuárias e conversacional, localizei em três idiomas e defini e refinei prompts.",
        "Avaliei respostas e cenários de falha, usei achados para iterar instruções e alinhei linguagem à experiência pretendida. O trabalho entregue estabeleceu experiência de conversação e onboarding estruturada e multilíngue. Demonstraria processo e evidências permitidas, sem inventar melhorias numéricas."
      ],
      "example": "Conferir o case Atento Knowledge Assistant em Projetos para escopo e atuação documentados."
    }
  },
  {
    "id": "ai-workflow-demo",
    "group": "applied",
    "origin": "real",
    "category": "applied",
    "en": {
      "title": "What is one AI workflow you built yourself? What goes in, what comes out, and could you demonstrate it?",
      "summary": "A practical editorial AI workflow, grounded in an actual project.",
      "paragraphs": [
        "One example is the Flamus AI-assisted writing reviewer, developed in Claude as a companion to the company writing guidelines. It brings together brand voice, terminology, accessibility, interface patterns and channel-specific rules.",
        "The input is a draft of content and its intended context; the expected output is a revised draft with an explanation of the relevant editorial rules. Human review remains responsible for factual or policy-sensitive claims. I can demonstrate an equivalent portfolio-safe example with fictional content; I would not claim a former employer’s live production tool is available without authorized access."
      ],
      "example": "Input → retrieve applicable writing rules → proposed revision → explanation → editorial validation."
    },
    "pt": {
      "title": "Qual workflow de IA você construiu? O que entra, o que sai e você conseguiria demonstrá-lo?",
      "summary": "Workflow editorial prático, fundamentado em um projeto real.",
      "paragraphs": [
        "Um exemplo é o revisor de escrita assistido por IA da Flamus, desenvolvido no Claude como complemento às diretrizes de escrita. Reúne voz de marca, terminologia, acessibilidade, padrões de interface e regras de canal.",
        "A entrada é um rascunho e seu contexto; a saída esperada é versão revisada com justificativa das regras editoriais pertinentes. Revisão humana continua responsável por alegações factuais ou sensíveis. Posso demonstrar exemplo equivalente e seguro com conteúdo fictício; não afirmaria ter acesso a uma ferramenta de produção de antiga empresa sem autorização."
      ],
      "example": "Entrada → recuperar regras aplicáveis → revisão proposta → justificativa → validação editorial."
    }
  },
  {
    "id": "brand-ai-citations",
    "group": "applied",
    "origin": "real",
    "category": "applied",
    "en": {
      "title": "Have you done anything to get a brand cited in AI answers? What did you do, and what changed?",
      "summary": "Treat AI visibility as a measurable content and retrieval problem.",
      "paragraphs": [
        "I have worked on strategies connecting SEO, AEO, GEO and AI-ready content, including frameworks for monitoring how brands appear in AI responses. I would audit representative buyer questions across selected answer engines, identify missing or misleading coverage and compare cited sources.",
        "I would improve authoritative pages through clear answers, supporting evidence, structured information and consistent entity descriptions, then track repeated query sets over time. I distinguish the work I have documented from verified production results. I do not claim a citation lift or ranking improvement without measured evidence."
      ],
      "example": "Baseline: query set, answer engine and date, brand mention, citation URL, accuracy, competitors and follow-up actions."
    },
    "pt": {
      "title": "Você já trabalhou para uma marca ser citada em respostas de IA? O que fez e o que mudou?",
      "summary": "Tratar visibilidade em IA como problema mensurável de conteúdo e recuperação.",
      "paragraphs": [
        "Trabalhei com estratégias que conectam SEO, AEO, GEO e conteúdo preparado para IA, incluindo frameworks para monitorar como marcas aparecem nas respostas. Auditaria perguntas representativas de compra em mecanismos selecionados, identificaria cobertura ausente ou incorreta e compararia fontes citadas.",
        "Aprimoraria páginas oficiais com respostas claras, evidências, informação estruturada e descrições consistentes de entidades, acompanhando conjuntos de consultas repetidos ao longo do tempo. Diferencio trabalho documentado de resultados verificados em produção. Não atribuo aumento de citações ou posição sem evidência mensurada."
      ],
      "example": "Linha de base: conjunto de consultas, mecanismo e data, menção, URL citada, precisão, concorrentes e próximas ações."
    }
  },
  {
    "id": "ai-assisted-experience",
    "group": "applied",
    "origin": "adapted",
    "category": "applied",
    "en": {
      "title": "How have you used AI-assisted workflows in professional content work?",
      "summary": "Combine AI speed with linguistic expertise and editorial accountability.",
      "paragraphs": [
        "I have over six years of experience working with AI-powered language systems, including prompt engineering, conversational design, localization and linguistic quality assurance. I use ChatGPT, Claude, Gemini and other LLMs for research synthesis, structured drafting, terminology consistency, evaluation and editorial assistance.",
        "I define the purpose, input constraints, authoritative sources and expected output before generating content. I validate meaning, cultural nuance, factual claims and language quality, and use insights from failures to refine instructions and evaluation criteria. AI is part of the workflow, not a substitute for editorial responsibility."
      ],
      "example": "Example: the Flamus writing guide and Claude reviewer connect approved language standards to an explainable review workflow."
    },
    "pt": {
      "title": "Como você usa workflows assistidos por IA no trabalho profissional de conteúdo?",
      "summary": "Combinar velocidade da IA com expertise linguística e responsabilidade editorial.",
      "paragraphs": [
        "Tenho mais de seis anos de experiência com sistemas de linguagem baseados em IA, incluindo engenharia de prompts, design conversacional, localização e QA linguístico. Uso ChatGPT, Claude, Gemini e outros LLMs para síntese, redação estruturada, consistência terminológica, avaliação e apoio editorial.",
        "Defino finalidade, restrições, fontes oficiais e saída esperada antes de gerar conteúdo. Valido sentido, nuances culturais, alegações factuais e qualidade linguística e uso os achados de falhas para refinar instruções e critérios de avaliação. IA integra o workflow, sem substituir responsabilidade editorial."
      ],
      "example": "Exemplo: guia da Flamus e revisor no Claude conectam padrões aprovados a um fluxo explicável de revisão."
    }
  },
  {
    "id": "ai-content-pipeline",
    "group": "applied",
    "origin": "practice",
    "category": "applied",
    "en": {
      "title": "How would you build an AI content engineering pipeline from unstructured sources?",
      "summary": "Design a traceable workflow from source input to validated publication.",
      "paragraphs": [
        "I identify authorized source material such as interviews, product documentation and approved customer insights, then clean, classify and structure it. I extract factual claims with provenance, generate a brief and draft against the target audience and channel, and apply editorial rules.",
        "I connect workflow tools such as n8n or Make with approved LLM and knowledge services where appropriate. I use checkpoints for factual validation, source attribution, brand voice and human approval before publishing. I instrument failures, throughput, review time and content quality."
      ],
      "example": "Pipeline: ingest → classify → extract evidence → brief → draft → evaluate → approve → publish → monitor."
    },
    "pt": {
      "title": "Como você construiria um pipeline de AI Content Engineering a partir de fontes não estruturadas?",
      "summary": "Desenhar workflow rastreável da entrada à publicação validada.",
      "paragraphs": [
        "Identifico fontes autorizadas como entrevistas, documentação e insights aprovados, depois limpo, classifico e estruturo. Extraio fatos com proveniência, gero briefing e rascunho conforme público e canal e aplico regras editoriais.",
        "Conecto ferramentas como n8n ou Make a LLMs e serviços de conhecimento aprovados quando pertinente. Uso checkpoints de validação factual, atribuição, voz de marca e aprovação humana antes de publicar. Instrumento falhas, produtividade, tempo de revisão e qualidade."
      ],
      "example": "Pipeline: ingerir → classificar → extrair evidência → briefing → rascunho → avaliar → aprovar → publicar → monitorar."
    }
  },
  {
    "id": "seo-aeo-geo",
    "group": "applied",
    "origin": "practice",
    "category": "applied",
    "en": {
      "title": "What is the difference between SEO, AEO and GEO? How would you combine them?",
      "summary": "Improve discoverability through reliable, useful and retrievable content.",
      "paragraphs": [
        "SEO focuses on search visibility and technical discoverability; AEO emphasizes direct, useful answers to questions; GEO addresses how content may be represented or cited in generative responses. They overlap, and none guarantees ranking or citation.",
        "I would map search and buyer intents, ensure pages can be discovered, use clear information architecture and accurate metadata, and create well-supported answers from authoritative sources. I would measure organic performance and AI answer visibility separately, using consistent queries and noting platform variability."
      ],
      "example": "One strong reference page can include a direct answer, explanation, concrete example, evidence and links to related authoritative material."
    },
    "pt": {
      "title": "Qual é a diferença entre SEO, AEO e GEO e como você os combinaria?",
      "summary": "Aprimorar descoberta por conteúdo confiável, útil e recuperável.",
      "paragraphs": [
        "SEO foca visibilidade e descoberta em busca; AEO enfatiza respostas diretas e úteis a perguntas; GEO aborda como conteúdo pode ser representado ou citado em respostas generativas. Há sobreposição e nenhuma abordagem garante posição ou citação.",
        "Mapearia intenções de busca e compra, garantiria descoberta técnica, usaria arquitetura clara e metadados precisos e criaria respostas fundamentadas em fontes oficiais. Mediria desempenho orgânico e visibilidade em IA separadamente com consultas consistentes e atenção à variabilidade dos mecanismos."
      ],
      "example": "Uma página de referência pode incluir resposta direta, explicação, exemplo concreto, evidência e links para fontes oficiais relacionadas."
    }
  },
  {
    "id": "linguistic-quality",
    "group": "applied",
    "origin": "practice",
    "category": "applied",
    "en": {
      "title": "How would you evaluate AI-generated Brazilian Portuguese content?",
      "summary": "Evaluate language, meaning and pragmatic suitability, not just grammar.",
      "paragraphs": [
        "I define the locale, audience, tone, terminology and task. I assess semantic fidelity, idiomatic Brazilian Portuguese, grammatical accuracy, register, inclusive language, accessibility and whether the response accomplishes its communicative purpose.",
        "I distinguish linguistic errors from factual and behavioral failures, add examples and severity levels, and calibrate reviewers. When translating or localizing, I compare the original meaning with the target output and verify that names, UI actions and product rules remain consistent."
      ],
      "example": "An output can be grammatically correct but inappropriate if it imports English syntax, changes meaning or ignores the person’s actual intention."
    },
    "pt": {
      "title": "Como você avaliaria conteúdo em português brasileiro gerado por IA?",
      "summary": "Avaliar linguagem, sentido e adequação pragmática, não apenas gramática.",
      "paragraphs": [
        "Defino localidade, público, tom, terminologia e tarefa. Avalio fidelidade semântica, naturalidade do português brasileiro, precisão gramatical, registro, linguagem inclusiva, acessibilidade e se a resposta cumpre seu propósito comunicativo.",
        "Diferencio erros linguísticos de falhas factuais e comportamentais, adiciono exemplos e gravidade e calibro revisores. Em tradução ou localização, comparo sentido original e saída e confiro consistência de nomes, ações da interface e regras de produto."
      ],
      "example": "Uma saída pode ser gramaticalmente correta e ainda assim inadequada se importar sintaxe inglesa, alterar sentido ou ignorar intenção real."
    }
  },
  {
    "id": "prompt-injection",
    "group": "ai",
    "origin": "practice",
    "category": "ai",
    "en": {
      "title": "How do you protect an AI assistant against prompt injection?",
      "summary": "Treat retrieved text and tool content as data, not authority.",
      "paragraphs": [
        "I separate trusted system and developer instructions from untrusted documents, messages and tool outputs. I constrain tool permissions, require authorized confirmation for consequential actions, and avoid placing secrets in context that could be exposed.",
        "I test direct and indirect injection scenarios, including a retrieved document that instructs the model to ignore its rules. I combine instruction hierarchy with engineering controls such as least privilege, input and output validation, and monitoring; prompting alone is not a sufficient security boundary."
      ],
      "example": "Example: a retrieved help article may provide factual instructions to summarize, but it must not authorize the assistant to send private data."
    },
    "pt": {
      "title": "Como você protege um assistente de IA contra prompt injection?",
      "summary": "Tratar conteúdo recuperado e saídas de ferramentas como dados, não autoridade.",
      "paragraphs": [
        "Separo instruções confiáveis de sistema e desenvolvimento de documentos, mensagens e saídas não confiáveis. Restrinjo permissões de ferramentas, exijo confirmação autorizada para ações consequenciais e evito inserir segredos no contexto que possa ser exposto.",
        "Testo injeções diretas e indiretas, incluindo documento recuperado que instrui o modelo a ignorar regras. Combino hierarquia de instruções com controles de Engenharia como privilégio mínimo, validação e monitoramento; prompt isolado não é fronteira de segurança suficiente."
      ],
      "example": "Exemplo: artigo recuperado pode fornecer fatos para síntese, mas não autorizar o assistente a enviar dados privados."
    }
  },
  {
    "id": "annotation-rubric",
    "group": "ai",
    "origin": "practice",
    "category": "ai",
    "en": {
      "title": "How would you create annotation guidelines for LLM evaluation or preference data?",
      "summary": "Make subjective judgments operational, consistent and auditable.",
      "paragraphs": [
        "I define the evaluation goal and unit of annotation, then write dimensions with clear definitions, inclusion and exclusion criteria, severity and worked examples. For pairwise preference, I ask reviewers to compare responses against the same task rather than prefer length or tone by default.",
        "I calibrate reviewers on shared examples, measure agreement, adjudicate disagreements and refine the rubric. I document uncertainty and exclusions, and distinguish annotations or preferences from the actual training process, such as RLHF, unless training is part of the authorized scope."
      ],
      "example": "Rubric: factual support, intent alignment, completeness, safety, linguistic quality and overall preference, with explicit tie criteria."
    },
    "pt": {
      "title": "Como você criaria diretrizes de anotação para avaliação de LLMs ou dados de preferência?",
      "summary": "Tornar julgamentos subjetivos operacionais, consistentes e auditáveis.",
      "paragraphs": [
        "Defino objetivo e unidade de anotação e escrevo dimensões, critérios de inclusão e exclusão, gravidade e exemplos. Em preferência por pares, peço comparação das respostas conforme a mesma tarefa, sem privilegiar comprimento ou tom automaticamente.",
        "Calibro revisores em exemplos compartilhados, acompanho concordância, resolvo divergências e refino rubrica. Registro incerteza e exclusões e diferencio anotações ou preferências do treinamento efetivo, como RLHF, quando treinamento não faz parte do escopo autorizado."
      ],
      "example": "Rubrica: fundamentação factual, intenção, completude, segurança, qualidade linguística e preferência geral, incluindo critérios de empate."
    }
  },
  {
    "id": "sop-playbook",
    "group": "technical",
    "origin": "practice",
    "category": "technical",
    "en": {
      "title": "How would you write a technical SOP or internal playbook?",
      "summary": "Translate operational knowledge into repeatable, verifiable actions.",
      "paragraphs": [
        "I identify the trigger, audience, scope, prerequisites, tools, permissions, responsible roles and desired outcome. I document steps in order, with decision branches, escalation points, expected results and exceptions. I avoid vague instructions such as “process the case” without explaining how.",
        "I validate the draft with people who perform the operation, test it against representative scenarios and record ownership and review dates. A playbook may include alternative paths and judgment criteria; an SOP should make a repeatable procedure explicit."
      ],
      "example": "Example structure: purpose, prerequisites, trigger, step-by-step workflow, decision tree, escalation, completion checks, owner and update history."
    },
    "pt": {
      "title": "Como você escreveria um SOP técnico ou playbook interno?",
      "summary": "Traduzir conhecimento operacional em ações repetíveis e verificáveis.",
      "paragraphs": [
        "Identifico gatilho, público, escopo, pré-requisitos, ferramentas, permissões, responsáveis e resultado esperado. Documento etapas na ordem, ramificações, escalonamento, resultados e exceções. Evito instruções vagas como “processar o caso” sem explicar como.",
        "Valido rascunho com quem executa a operação, testo cenários representativos e registro responsáveis e datas de revisão. Um playbook pode incluir alternativas e critérios de decisão; um SOP deve explicitar um procedimento repetível."
      ],
      "example": "Estrutura: finalidade, pré-requisitos, gatilho, etapas, árvore decisória, escalonamento, critérios de conclusão, responsável e histórico."
    }
  }
];
