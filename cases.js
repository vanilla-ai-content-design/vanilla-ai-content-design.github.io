// Portfolio-facing summaries. Internal source PDFs and private metrics are intentionally excluded.
const CASES = [
  {
    id:'flamus-writing-guide',group:'systems',category:'Content Design · Content Operations',
    en:{title:'Building a unified writing system',summary:'A cross-channel editorial reference connecting brand voice, product writing, accessibility and documentation.',context:'As a creator-economy platform evolved, its product, growth, CRM and support teams needed a shared language rather than disconnected writing rules.',approach:['Consolidated existing brand principles, product terminology, content patterns and CRM guidance into one reference.','Organized guidance around real writing tasks: screens, campaigns, terminology and review.','Standardized information hierarchy, inclusive and accessible language, interface states, buttons and grammar.','Connected the guide to governance and an AI-assisted review workflow.'],deliverable:'A structured writing guide covering voice, vocabulary, UI components, messages, channels, localization and a pre-publication checklist.',status:'Content Design documentation; operational adoption and impact have not been independently measured.'},
    pt:{title:'Construção de um sistema unificado de escrita',summary:'Referência editorial multicanal que conecta voz de marca, escrita para produto, acessibilidade e documentação.',context:'Com a evolução de uma plataforma de creator economy, Produto, Growth, CRM e Suporte precisavam de uma linguagem compartilhada, em vez de regras isoladas.',approach:['Consolidação de princípios de marca, terminologia de produto, padrões de conteúdo e diretrizes de CRM em uma única referência.','Organização das orientações por tarefa: telas, campanhas, terminologia e revisão.','Padronização da hierarquia da informação, linguagem inclusiva e acessível, estados de interface, botões e gramática.','Conexão do guia com a governança e um fluxo de revisão assistida por IA.'],deliverable:'Guia de escrita estruturado com voz, vocabulário, componentes, mensagens, canais, localização e checklist antes da publicação.',status:'Documentação de Content Design; adoção operacional e impacto não mensurados de forma independente.'}
  },
  {
    id:'flamus-ai-writing-reviewer',group:'systems',category:'AI Content Design · Editorial QA',
    en:{title:'AI-assisted writing reviewer',summary:'An editorial quality-assurance concept that translates writing standards into practical review guidance.',context:'A static writing guide is valuable only when teams can apply it at the moment they create or review content.',approach:['Structured the source guidance into navigable sections for product and campaign writing.','Connected editorial review to the rules behind each language recommendation, making feedback explainable.','Included terminology, tone, accessibility, grammar, UI patterns and channel-specific guidance.','Designed the experience in Claude as a practical companion to the editorial reference.'],deliverable:'A Claude-based writing reviewer and reference prototype; a foundation for a rule-based editorial QA workflow.',status:'Prototype documentation. No production integration, automated evaluation score or adoption figure is claimed.'},
    pt:{title:'Revisor de escrita assistido por IA',summary:'Proposta de controle de qualidade editorial que transforma padrões de escrita em orientações práticas de revisão.',context:'Um guia de escrita estático só gera valor quando os times conseguem aplicá-lo no momento de criar ou revisar conteúdo.',approach:['Estruturação das diretrizes em seções navegáveis para escrita de produto e campanhas.','Conexão da revisão editorial às regras que justificam as recomendações de linguagem.','Inclusão de terminologia, tom de voz, acessibilidade, gramática, padrões de interface e regras por canal.','Desenho da experiência no Claude como apoio prático à referência editorial.'],deliverable:'Protótipo de revisor e referência de escrita no Claude, como base para um fluxo de QA editorial orientado por regras.',status:'Documentação de protótipo. Não há alegação de integração em produção, pontuação de avaliação automatizada ou adoção.'}
  },
  {
    id:'flamus-brandbook',group:'systems',category:'Brand Content Design · Strategy',
    en:{title:'Brand voice and content strategy',summary:'A proposed verbal identity that connects creator entrepreneurship, community and product experience.',context:'A shift toward creator-led communities called for a clearer brand positioning and a coherent way to explain the product across touchpoints.',approach:['Defined verbal positioning, value propositions, voice characteristics and principles for communicating community.','Translated brand attributes into vocabulary choices, CTA patterns and practical do-and-avoid examples.','Aligned editorial expression with product screens, growth, social and support communication.','Separated established content principles from pending visual identity decisions.'],deliverable:'Content Design recommendations for a revised brandbook, linked to the writing guide and CRM governance.',status:'Strategic recommendations; the document is not a finalized visual identity manual.'},
    pt:{title:'Voz de marca e estratégia de conteúdo',summary:'Proposta de identidade verbal que conecta carreira de quem cria, comunidade e experiência de produto.',context:'A mudança para comunidades lideradas por Creators exigia um posicionamento mais claro e uma forma coerente de comunicar o produto em diferentes pontos de contato.',approach:['Definição de posicionamento verbal, proposta de valor, características da voz e princípios de comunicação sobre comunidade.','Tradução dos atributos de marca em vocabulário, padrões de CTA e exemplos de faça e evite.','Alinhamento da expressão editorial com telas de produto, Growth, redes sociais e Suporte.','Separação entre princípios de conteúdo consolidados e decisões de identidade visual pendentes.'],deliverable:'Recomendações de Content Design para a revisão do brandbook, conectadas ao guia de escrita e à governança de CRM.',status:'Recomendações estratégicas; o material não constitui um manual final de identidade visual.'}
  },
  {
    id:'flamus-crm-governance',group:'systems',category:'Content Operations · CRM · Technical Writing',
    en:{title:'Event-driven CRM governance',summary:'An operational documentation system linking lifecycle messaging, business rules and technical implementation.',context:'Lifecycle communications need a single source of truth so teams know what triggers a message, who receives it, how it is approved and when it stops.',approach:['Mapped lifecycle stages and communication types for both sides of the marketplace.','Connected journeys, email copy, trigger events, fields and automation rules through structured identifiers.','Defined review and approval responsibilities across CRM, product, engineering, legal, compliance and other stakeholders.','Documented measurement principles, localization, open decisions and change control.'],deliverable:'A CRM governance hub with journey maps, messaging flows, copy specifications and implementation-oriented event documentation for ActiveCampaign.',status:'Governance and proposed specifications; deployment and business impact are not confirmed.'},
    pt:{title:'Governança de CRM orientada a eventos',summary:'Sistema de documentação operacional que conecta comunicação de ciclo de vida, regras de negócio e implementação técnica.',context:'Comunicações de ciclo de vida exigem uma fonte única de referência para indicar o que dispara uma mensagem, quem recebe, como ela é aprovada e quando deixa de ser enviada.',approach:['Mapeamento de estágios das jornadas e tipos de comunicação para os dois lados do marketplace.','Conexão entre jornadas, textos de e-mail, eventos, campos e regras de automação por identificadores estruturados.','Definição de responsabilidades de revisão e aprovação entre CRM, Produto, Engenharia, Jurídico, Compliance e outras áreas.','Documentação de princípios de mensuração, localização, decisões em aberto e controle de mudanças.'],deliverable:'Hub de governança de CRM com mapas de jornada, réguas, especificações de texto e documentação de eventos para implementação no ActiveCampaign.',status:'Governança e especificações propostas; implantação e impacto de negócio não confirmados.'}
  },
  {
    id:'flamus-membership',group:'product',category:'Product Documentation · Business Rules',
    en:{title:'Membership product documentation',summary:'A product study translating recurring membership concepts into business rules, UX terminology and engineering requirements.',context:'A membership experience requires clarity across plan creation, benefits, billing, content access and recurring payments.',approach:['Compared reference product behaviour with local creator practices.','Distinguished membership plans from hierarchical tiers and payment frequency from plan structure.','Mapped product behaviour and backend implications, including eligibility, benefits and access states.','Connected design critiques, wireframes, microcopy and open decisions to product requirements.'],deliverable:'A cross-functional product specification and research reference for design and engineering.',status:'Product-team study, included for its relevance to Content Design and technical documentation; individual ownership of the study is not claimed.'},
    pt:{title:'Documentação de produto para Membership',summary:'Estudo que traduz conceitos de assinaturas recorrentes em regras de negócio, terminologia de UX e requisitos de Engenharia.',context:'Uma experiência de Membership precisa de clareza na criação de planos, benefícios, cobrança, acesso a conteúdo e pagamentos recorrentes.',approach:['Comparação do comportamento de produtos de referência com práticas locais de Creators.','Distinção entre planos e camadas hierárquicas, e entre periodicidade de cobrança e estrutura dos planos.','Mapeamento de comportamento do produto e implicações de back-end, como elegibilidade, benefícios e acesso.','Conexão entre critiques de Design, wireframes, microcopy e decisões em aberto com requisitos de produto.'],deliverable:'Especificação e referência de pesquisa multidisciplinar para Design e Engenharia.',status:'Estudo do time de Produto, incluído pela relação com Content Design e documentação técnica; não atribuído à autoria individual.'}
  },
  {
    id:'flamus-home',group:'product',category:'Information Architecture · SEO · UX',
    en:{title:'Information architecture for an open discovery experience',summary:'A top-of-funnel study connecting discoverability, navigation, search indexing and account creation.',context:'A platform that gates content behind authentication can introduce friction before visitors understand its value.',approach:['Benchmarked logged-out discovery journeys across comparable creator platforms.','Proposed an information architecture for public content, creator pages, search and help.','Explored three navigation and homepage organizing hypotheses with wireframes and card-sorting proposals.','Separated known behaviour, hypotheses and pending decisions related to SEO, authentication and conversion.'],deliverable:'A research-backed architecture proposal and testable homepage wireframe concepts for Design, Growth and Engineering.',status:'Product-team study; proposed hypotheses were not presented as shipped features or individually authored work.'},
    pt:{title:'Arquitetura da informação para descoberta aberta',summary:'Estudo de topo de funil que conecta descoberta, navegação, indexação em busca e criação de conta.',context:'Uma plataforma que exige autenticação antes de apresentar seu conteúdo pode criar atrito antes que as pessoas compreendam seu valor.',approach:['Benchmark de jornadas deslogadas em plataformas de referência da creator economy.','Proposta de arquitetura para conteúdo público, páginas de Creators, busca e ajuda.','Exploração de três hipóteses de organização da home e navegação com wireframes e propostas de card sorting.','Separação entre comportamento conhecido, hipóteses e decisões pendentes sobre SEO, autenticação e conversão.'],deliverable:'Proposta de arquitetura fundamentada em pesquisa e conceitos de wireframes testáveis para Design, Growth e Engenharia.',status:'Estudo do time de Produto; hipóteses não apresentadas como funcionalidades lançadas nem autoria individual.'}
  },
  {
    id:'flamus-pivot-research',group:'research',category:'Desk Research · UX Strategy',
    en:{title:'Anticipating friction during a product pivot',summary:'Competitive research turning recurring customer complaints into actionable product and communication considerations.',context:'Changing monetization and community models can affect trust, especially when creators depend on predictable payments and clear rules.',approach:['Compared public complaints from multiple creator platforms with existing internal research.','Separated interface friction from financial, policy and trust-related concerns.','Translated observed patterns into preventive recommendations and questions for responsible teams.','Outlined usability research scenarios to validate assumptions with creators.'],deliverable:'A desk research report connecting competitive evidence, risk considerations and UX research priorities.',status:'Research and recommendations; no claim that proposed mitigations were shipped or experimentally validated.'},
    pt:{title:'Antecipação de atritos em uma pivotagem de produto',summary:'Pesquisa competitiva que transforma reclamações recorrentes em considerações práticas de produto e comunicação.',context:'Mudanças em modelos de monetização e comunidade podem afetar a confiança, especialmente quando Creators dependem de pagamentos previsíveis e regras claras.',approach:['Cruzamento de reclamações públicas de plataformas de referência com pesquisas internas existentes.','Separação entre atritos de interface e problemas financeiros, de política e de confiança.','Tradução de padrões observados em recomendações preventivas e perguntas para as áreas responsáveis.','Estruturação de cenários de pesquisa de usabilidade para validar hipóteses com Creators.'],deliverable:'Relatório de desk research conectando evidências competitivas, riscos e prioridades de UX Research.',status:'Pesquisa e recomendações; não há alegação de implantação ou validação experimental das medidas propostas.'}
  },
  {
    id:'flamus-fan-engagement',group:'research',category:'Product Analytics · Research Synthesis',
    en:{title:'From acquisition to first meaningful interaction',summary:'A behavioural research synthesis connecting acquisition context, first actions and engagement hypotheses.',context:'Acquisition alone does not explain whether visitors find what they came for or return after registering.',approach:['Examined registration, first-interaction timing and return behaviour in product data.','Compared acquisition context with the concentration of first actions around individual creators.','Identified a discovery-related hypothesis: visitors may lose their original goal after registration.','Documented data gaps, mitigation ideas and opportunities for further validation.'],deliverable:'A research synthesis connecting behavioural signals to activation and onboarding opportunities.',status:'Data and Product team study; causal findings and personal authorship are not claimed. Internal metrics are omitted.'},
    pt:{title:'Da aquisição à primeira interação relevante',summary:'Síntese de pesquisa comportamental que conecta contexto de aquisição, primeiras ações e hipóteses de engajamento.',context:'A aquisição, por si só, não explica se as pessoas encontram o que procuravam ou retornam após criar uma conta.',approach:['Análise de cadastros, tempo até a primeira interação e comportamento de retorno a partir de dados de produto.','Comparação do contexto de aquisição com a concentração das primeiras ações em determinados Creators.','Identificação de uma hipótese de descoberta: visitantes podem perder seu objetivo inicial após o cadastro.','Documentação de lacunas de dados, ideias de mitigação e oportunidades de validação.'],deliverable:'Síntese de pesquisa conectando sinais comportamentais a oportunidades de ativação e onboarding.',status:'Estudo dos times de Dados e Produto; não atribuído à autoria individual nem apresentado como comprovação de causalidade. Métricas internas omitidas.'}
  },
  {
    id:'flamus-creator-personas',group:'research',category:'Audience Strategy · ICP · Proto-personas',
    en:{title:'Defining an ideal creator profile',summary:'A strategic audience synthesis informing product positioning, growth, messaging and creator onboarding.',context:'During a pivot, identifying the creators with the strongest fit for community-led monetization can help teams focus their positioning and onboarding.',approach:['Synthesized existing interviews, creator-market research, product data and competitor benchmarks.','Organized evidence into an ideal customer profile and five proto-personas, explicitly distinguishing hypotheses from validated research.','Connected audience characteristics, motivations and constraints to brand and growth implications.','Outlined cross-functional recommendations and areas requiring further validation.'],deliverable:'An ICP and proto-persona reference supporting positioning, product strategy and acquisition decisions.',status:'Product-team research synthesis, not new field research or an individually authored study.'},
    pt:{title:'Definição do perfil ideal de Creator',summary:'Síntese estratégica de públicos para orientar posicionamento, Growth, comunicação e onboarding de Creators.',context:'Durante uma pivotagem, identificar Creators com maior aderência à monetização por comunidade ajuda a direcionar posicionamento e onboarding.',approach:['Síntese de entrevistas existentes, pesquisa de mercado, dados de produto e benchmarks de concorrentes.','Organização das evidências em um ICP e cinco protopersonas, diferenciando hipóteses de pesquisa validada.','Conexão entre características, motivações e restrições do público e implicações para marca e Growth.','Estruturação de recomendações multidisciplinares e pontos que exigem validação adicional.'],deliverable:'Referência de ICP e protopersonas para apoiar posicionamento, estratégia de produto e decisões de aquisição.',status:'Síntese de pesquisa do time de Produto, não apresentada como nova pesquisa de campo ou autoria individual.'}
  },
  {
    id:'flamus-activation-campaign',group:'growth',category:'Lifecycle Strategy · Growth · CRM',
    en:{title:'From creator reactivation to sustainable monetization',summary:'A lifecycle campaign proposal connecting creator activity, paid memberships and post-campaign retention.',context:'Reactivation campaigns should move beyond one-time activity toward meaningful and measurable creator outcomes.',approach:['Separated reactivation, monetization and post-campaign retention into distinct phases.','Aligned lifecycle communication with creator actions and intended business outcomes.','Designed a framework for monitoring eligibility, activation, monetization and paid-member acquisition.','Distinguished measured outcomes, goals, simulations and data still pending.'],deliverable:'An executive campaign overview and measurement framework for a creator activation and monetization initiative.',status:'The second-phase results were pending in the source. Internal budgets, incentives and results are not disclosed.'},
    pt:{title:'Da reativação de Creators à monetização sustentável',summary:'Proposta de campanha de ciclo de vida que conecta atividade de Creators, planos pagos e retenção pós-campanha.',context:'Campanhas de reativação devem ir além de ações pontuais para incentivar resultados relevantes e mensuráveis para quem cria.',approach:['Separação entre as fases de reativação, monetização e retenção pós-campanha.','Alinhamento da comunicação de ciclo de vida às ações de Creators e aos resultados de negócio esperados.','Desenho de um framework para acompanhar elegibilidade, ativação, monetização e aquisição de membros pagantes.','Distinção entre resultados medidos, metas, simulações e dados pendentes.'],deliverable:'Visão executiva e framework de mensuração para uma iniciativa de ativação e monetização de Creators.',status:'Resultados da segunda fase estavam pendentes no material. Orçamentos, incentivos e resultados internos não divulgados.'}
  }
];

// Public Notion portfolio projects; linked source pages retain original artifacts.
CASES.forEach(c=>{c.company="Flamus";c.year="2026"});
CASES.push(...[
  {
    "id": "payments-discovery",
    "company": "Payments project",
    "group": "product",
    "category": "Product Discovery · UX Writing",
    "source": "https://vanillacontentdesign.notion.site/Payments-293983824ef581669044db43eb9df7b0",
    "en": {
      "title": "Payments: discovery and UX writing",
      "summary": "Research and content design for a payment macro-feature.",
      "context": "The original portfolio identifies a broad payments feature as the scope, with product discovery, interviews, surveys, usability testing and UX writing as the disciplines involved. Payment experiences benefit from precise terminology, visible transaction states and clear next steps.",
      "approach": [
        "Product discovery and interview-based research.",
        "Survey research and usability testing.",
        "UX writing for the wider payment experience."
      ],
      "deliverable": "A documented payments project combining research and UX writing.",
      "status": "The public Notion entry lists the disciplines but does not provide the flow, employer, findings or measured outcomes."
    },
    "pt": {
      "title": "Pagamentos: discovery e UX Writing",
      "summary": "Pesquisa e Content Design para uma macrofuncionalidade de pagamentos.",
      "context": "O portfólio original identifica uma macrofuncionalidade de pagamentos, com Product Discovery, entrevistas, survey, testes de usabilidade e UX Writing. Experiências de pagamento exigem terminologia precisa, estados de transação visíveis e próximos passos claros.",
      "approach": [
        "Product Discovery e pesquisa com entrevistas.",
        "Pesquisa por survey e testes de usabilidade.",
        "UX Writing para a experiência de pagamentos."
      ],
      "deliverable": "Projeto de pagamentos que combina pesquisa e UX Writing.",
      "status": "A página pública lista as disciplinas, mas não detalha o fluxo, a empresa, os achados ou os resultados mensurados."
    },
    "detail": {}
  },
  {
    "id": "atento-design-system",
    "company": "Atento",
    "group": "systems",
    "category": "Design System · Content Design · Brand",
    "source": "https://vanillacontentdesign.notion.site/Atento-Design-System-293983824ef58125af33c9e7d3e1f310",
    "en": {
      "title": "Building Atento’s Design System",
      "summary": "Standardizing components, content patterns and design decisions across digital experiences.",
      "context": "Atento did not have an established design system. Designers, developers and product managers had limited shared standards, making it harder to scale design and maintain consistency between experiences. Recreating components and decisions repeatedly also generated unnecessary effort.",
      "approach": [
        "Collaborated on a shared system of reusable design patterns and components.",
        "Connected UX Writing, tone of voice and brand standards to component behavior.",
        "Created a reference for cross-functional collaboration and consistent decisions.",
        "Supported the reuse of established patterns rather than redesigning equivalent elements across flows."
      ],
      "deliverable": "A centralized design-system project supporting product design, development and content consistency.",
      "status": "The original portfolio describes qualitative benefits including reuse, reduced effort and accelerated delivery. No numerical evidence is supplied. The Figma project is restricted and can be presented with permission."
    },
    "pt": {
      "title": "Construção do Design System da Atento",
      "summary": "Padronização de componentes, padrões de conteúdo e decisões de design em experiências digitais.",
      "context": "A Atento ainda não tinha um Design System estabelecido. Design, Engenharia e Produto tinham poucas referências compartilhadas, dificultando a escala e a consistência entre experiências. Recriar componentes e decisões também gerava esforço desnecessário.",
      "approach": [
        "Colaboração na construção de um sistema compartilhado de padrões e componentes reutilizáveis.",
        "Conexão de UX Writing, tom de voz e padrões de marca ao comportamento dos componentes.",
        "Estruturação de uma referência para colaboração multidisciplinar e decisões consistentes.",
        "Apoio à reutilização de padrões em vez de redesenhar elementos equivalentes em cada fluxo."
      ],
      "deliverable": "Projeto de Design System centralizado para apoiar Design, Engenharia e consistência de conteúdo.",
      "status": "O portfólio original relata benefícios qualitativos de reutilização, redução de esforço e agilidade de entrega, sem evidência numérica. O projeto Figma tem acesso restrito e pode ser apresentado mediante autorização."
    },
    "detail": {
      "en": {
        "sections": [
          {
            "title": "Why a content layer matters",
            "body": [
              "A reusable visual component does not automatically provide a reusable writing decision. Naming, state-specific messages, labels and guidance must also be documented so that the interaction remains coherent when a component is reused in a different context.",
              "The case illustrates how a shared design reference connects the work of designers, product managers and developers. Content standards belong alongside visual and interaction standards rather than arriving as a final writing pass."
            ]
          }
        ],
        "artifact": {
          "title": "Design-system contribution map",
          "headers": [
            "Layer",
            "What it supports"
          ],
          "rows": [
            [
              "Brand and voice",
              "Recognizable language across surfaces"
            ],
            [
              "Content patterns",
              "Consistent labels, messages and guidance"
            ],
            [
              "Component reuse",
              "A shared reference for comparable interactions"
            ],
            [
              "Collaboration",
              "Alignment between Design, Product and Engineering"
            ]
          ]
        }
      },
      "pt": {
        "sections": [
          {
            "title": "Por que a camada de conteúdo importa",
            "body": [
              "Um componente visual reutilizável não garante por si só uma decisão de escrita reutilizável. Nomes, mensagens por estado de interface, rótulos e orientações também precisam estar documentados para preservar a coerência da interação em diferentes contextos.",
              "O case demonstra a conexão entre Design, Produto e Engenharia por meio de referências compartilhadas. Padrões de conteúdo fazem parte das diretrizes visuais e de interação, em vez de serem uma revisão de texto ao final."
            ]
          }
        ],
        "artifact": {
          "title": "Mapa de contribuição ao Design System",
          "headers": [
            "Camada",
            "O que apoia"
          ],
          "rows": [
            [
              "Marca e voz",
              "Linguagem reconhecível em diferentes superfícies"
            ],
            [
              "Padrões de conteúdo",
              "Rótulos, mensagens e orientações consistentes"
            ],
            [
              "Reutilização",
              "Referência compartilhada para interações comparáveis"
            ],
            [
              "Colaboração",
              "Alinhamento entre Design, Produto e Engenharia"
            ]
          ]
        }
      }
    }
  },
  {
    "id": "atento-knowledge-assistant",
    "company": "Atento",
    "group": "systems",
    "category": "Conversational AI · Prompt Engineering · Localization",
    "source": "https://vanillacontentdesign.notion.site/Atento-Knowledge-Assistant-Onboarding-293983824ef5811bab66fe4c54482995",
    "en": {
      "title": "Atento Knowledge Assistant: conversation and onboarding",
      "summary": "Creating a multilingual generative AI assistant experience from the ground up.",
      "context": "The Atento Knowledge Assistant supports customer-service agents with knowledge management and intelligent information retrieval. The legacy experience was in Spanish and lacked interface copy and mature design guidance. The project needed to connect the business purpose of an agent-support tool with clear product and conversational language.",
      "approach": [
        "Created all conversational content and user-facing copy from scratch.",
        "Participated in explorations, interviews, collaborative activities and testing to refine user flows.",
        "Localized the experience across Portuguese, English and Spanish for different markets.",
        "Defined, tested and refined prompts; evaluated responses, identified failure scenarios and iterated to improve intent understanding and answer quality."
      ],
      "deliverable": "Multilingual onboarding and conversational content, with prompt engineering and iterative evaluation for the generative AI assistant.",
      "status": "The role and activities are explicitly described in the original portfolio. The Figma project is restricted; the source does not include quantified model-performance results."
    },
    "pt": {
      "title": "Atento Knowledge Assistant: conversação e onboarding",
      "summary": "Construção de uma experiência multilíngue de assistente com IA generativa desde o início.",
      "context": "O Atento Knowledge Assistant apoia agentes de atendimento na gestão de conhecimento e recuperação inteligente de informações. A experiência legada estava em espanhol e não contava com textos de interface nem diretrizes maduras de design. O projeto exigia conectar o propósito da ferramenta de apoio ao atendimento com linguagem clara de produto e conversação.",
      "approach": [
        "Criação de todo o conteúdo conversacional e microcopy desde o início.",
        "Participação em explorações, entrevistas, dinâmicas e testes para aperfeiçoar os fluxos.",
        "Localização da experiência em português, inglês e espanhol para diferentes mercados.",
        "Definição, teste e refinamento de prompts; avaliação de respostas, identificação de falhas e iteração para melhorar a compreensão da intenção e a qualidade das respostas."
      ],
      "deliverable": "Conteúdo multilíngue de onboarding e conversação, com engenharia de prompts e avaliação iterativa do assistente de IA generativa.",
      "status": "A atuação e as atividades estão descritas explicitamente no portfólio original. O projeto Figma tem acesso restrito; a fonte não apresenta métricas numéricas de desempenho do modelo."
    },
    "detail": {
      "en": {
        "sections": [
          {
            "title": "From knowledge access to reliable interaction",
            "body": [
              "An agent-facing assistant is not simply a chat surface. It must help a support professional retrieve relevant information and understand the next action without introducing uncertainty during service. This makes conversational content and retrieval behavior equally important.",
              "The work combined interface writing and conversational logic. The prompt iteration cycle treated a poor answer as an opportunity to investigate intent, test alternative instructions and reassess the resulting response. Localization also had to preserve the meaning of product concepts across markets rather than translate words in isolation."
            ]
          }
        ],
        "flow": [
          "Investigate user need",
          "Design conversation and UI",
          "Build and test prompts",
          "Evaluate failures",
          "Refine and localize"
        ],
        "artifact": {
          "title": "Evaluation lens (portfolio reconstruction)",
          "headers": [
            "Dimension",
            "Question"
          ],
          "rows": [
            [
              "Intent",
              "Does the response address the actual request?"
            ],
            [
              "Usefulness",
              "Can an agent act on the information?"
            ],
            [
              "Language",
              "Is it clear, consistent and appropriate for the market?"
            ],
            [
              "Failure handling",
              "Does the interaction acknowledge uncertainty and guide the next step?"
            ]
          ]
        }
      },
      "pt": {
        "sections": [
          {
            "title": "Do acesso ao conhecimento à interação confiável",
            "body": [
              "Um assistente para agentes não é apenas uma interface de chat. Ele precisa ajudar profissionais de atendimento a recuperar informações relevantes e compreender o próximo passo sem gerar incerteza durante o atendimento. Isso torna o conteúdo conversacional e o comportamento da recuperação igualmente importantes.",
              "O trabalho combinou escrita de interface e lógica conversacional. O ciclo de iteração de prompts tratava uma resposta inadequada como oportunidade de investigar a intenção, testar instruções alternativas e reavaliar a resposta. A localização também precisava preservar o significado dos conceitos de produto entre mercados."
            ]
          }
        ],
        "flow": [
          "Investigar a necessidade",
          "Desenhar conversação e interface",
          "Construir e testar prompts",
          "Avaliar falhas",
          "Refinar e localizar"
        ],
        "artifact": {
          "title": "Dimensões de avaliação (reconstrução de portfólio)",
          "headers": [
            "Dimensão",
            "Pergunta"
          ],
          "rows": [
            [
              "Intenção",
              "A resposta atende ao pedido real?"
            ],
            [
              "Utilidade",
              "O conteúdo permite que a pessoa agente prossiga?"
            ],
            [
              "Linguagem",
              "É clara, consistente e adequada ao mercado?"
            ],
            [
              "Tratamento de falhas",
              "A interação explica a incerteza e orienta o próximo passo?"
            ]
          ]
        }
      }
    }
  },
  {
    "id": "dock-registration",
    "company": "Dock",
    "group": "product",
    "category": "UX Writing · Content Critique · Onboarding",
    "source": "https://vanillacontentdesign.notion.site/Dock-user-registration-sign-up-flow-293983824ef5804a927be718099f8550",
    "en": {
      "title": "Dock: account registration content critique",
      "summary": "Reviewing sign-up microcopy to reduce ambiguity and guide the next action.",
      "context": "A quick content critique of the account registration journey, reviewing the experience from a content perspective rather than redesigning the entire product. Registration is an important moment of trust: the purpose of each step and the requested information should be understandable.",
      "approach": [
        "Reviewed clarity and consistency throughout the sign-up flow.",
        "Identified usability and user-guidance opportunities.",
        "Recommended simpler language and reduced friction.",
        "Proposed improvements for a more intuitive onboarding experience."
      ],
      "deliverable": "A content critique and recommendations for improving account registration.",
      "status": "The source describes a critique, not a claimed shipped redesign or validated conversion increase. The original page contains a visual reference."
    },
    "pt": {
      "title": "Dock: crítica de conteúdo do cadastro",
      "summary": "Revisão dos microtextos de cadastro para reduzir ambiguidades e orientar a próxima ação.",
      "context": "Crítica rápida de conteúdo da jornada de cadastro, avaliando a experiência sob a ótica de Content Design, sem redesenhar todo o produto. O cadastro é um momento importante de confiança: a finalidade de cada etapa e das informações solicitadas deve ser compreensível.",
      "approach": [
        "Revisão da clareza e consistência ao longo do cadastro.",
        "Identificação de oportunidades de usabilidade e orientação.",
        "Recomendações de linguagem mais simples e menor atrito.",
        "Propostas para tornar o onboarding mais intuitivo."
      ],
      "deliverable": "Crítica de conteúdo e recomendações para melhorar o cadastro.",
      "status": "A fonte descreve uma crítica, não um redesenho implantado nem aumento de conversão validado. A página original contém uma referência visual."
    },
    "detail": {
      "en": {
        "sections": [
          {
            "title": "What a registration critique evaluates",
            "body": [
              "A critique examines whether labels predict what will happen, whether the relationship between fields and actions is clear, and whether validation messages explain the next step. It also examines whether terminology stays consistent when the user moves from one screen to another.",
              "These are review criteria and illustrative design considerations, not a transcription of restricted screen copy or a claim that a particular UI defect was observed."
            ]
          }
        ],
        "artifact": {
          "title": "Illustrative review checklist",
          "headers": [
            "Area",
            "Review question"
          ],
          "rows": [
            [
              "Action labels",
              "Is the outcome of a button predictable?"
            ],
            [
              "Field labels",
              "Does the user understand the required information?"
            ],
            [
              "Errors",
              "Can the user recover without guessing?"
            ],
            [
              "Progress",
              "Does the language explain what happens next?"
            ]
          ]
        }
      },
      "pt": {
        "sections": [
          {
            "title": "O que uma crítica de cadastro avalia",
            "body": [
              "Uma crítica examina se rótulos antecipam o que vai acontecer, se a relação entre campos e ações está clara e se as mensagens de validação explicam o próximo passo. Também avalia se a terminologia se mantém consistente de uma tela para outra.",
              "Esses são critérios de revisão e considerações ilustrativas de design, não uma transcrição de telas restritas nem uma afirmação de que um erro específico foi observado."
            ]
          }
        ],
        "artifact": {
          "title": "Checklist ilustrativo de revisão",
          "headers": [
            "Área",
            "Pergunta de revisão"
          ],
          "rows": [
            [
              "Rótulos de ação",
              "É possível antecipar o resultado do botão?"
            ],
            [
              "Rótulos de campo",
              "A informação solicitada é compreensível?"
            ],
            [
              "Erros",
              "É possível corrigir o problema sem adivinhar?"
            ],
            [
              "Progresso",
              "A linguagem explica o próximo passo?"
            ]
          ]
        }
      }
    }
  },
  {
    "id": "neon-written-guideline",
    "company": "Neon",
    "group": "systems",
    "category": "Content Design · Written Guidelines · Brand",
    "source": "https://vanillacontentdesign.notion.site/Neon-written-guideline-293983824ef58020863dc98836f72258",
    "en": {
      "title": "Neon: written guidelines",
      "summary": "Brand, product and design-system writing guidance.",
      "context": "The portfolio identifies this work as a guideline initiative spanning brand, product and Design System. A written guideline provides a shared vocabulary and decision reference between teams, particularly when product communication must remain coherent across interactions.",
      "approach": [
        "Brand writing guidance.",
        "Product-language standards.",
        "Connection with the Design System."
      ],
      "deliverable": "A written guideline project linking brand and product content standards.",
      "status": "The source entry does not disclose the guideline, specific decisions or measured outcomes."
    },
    "pt": {
      "title": "Neon: diretrizes de escrita",
      "summary": "Diretrizes de escrita de marca, produto e Design System.",
      "context": "O portfólio identifica o projeto como uma iniciativa de diretrizes que abrange marca, produto e Design System. Uma diretriz de escrita oferece vocabulário e referências compartilhadas para as decisões de diferentes times, especialmente quando a comunicação de produto deve ser coerente entre interações.",
      "approach": [
        "Diretrizes de escrita para a marca.",
        "Padrões de linguagem para produto.",
        "Conexão com o Design System."
      ],
      "deliverable": "Projeto de diretrizes de escrita que conecta padrões de conteúdo de marca e produto.",
      "status": "A página original não disponibiliza as diretrizes, decisões específicas ou resultados mensurados."
    },
    "detail": {}
  },
  {
    "id": "prompt-library-template",
    "company": "Independent framework",
    "group": "systems",
    "category": "Prompt Engineering · Knowledge Management",
    "source": "https://vanillacontentdesign.notion.site/Prompt-library-template-388983824ef580828aecc121a2f5a833",
    "en": {
      "title": "Prompt library template and glossary",
      "summary": "A reusable prompt-library model for organizations and training.",
      "context": "Prompt engineering becomes difficult to maintain when instructions and their purpose are scattered across individual documents or conversations. A common template gives teams a starting point for organizing prompts and sharing concepts.",
      "approach": [
        "Created a reusable template for basic prompt libraries.",
        "Included a glossary as an educational reference.",
        "Designed the resource for use in companies and teaching contexts."
      ],
      "deliverable": "A template and glossary, linked from the original Notion portfolio.",
      "status": "The original page explicitly states authorship and educational purpose; the linked document is retained at its original destination."
    },
    "pt": {
      "title": "Template e glossário de Prompt Library",
      "summary": "Modelo reutilizável de biblioteca de prompts para organizações e treinamento.",
      "context": "A engenharia de prompts se torna difícil de manter quando instruções e suas finalidades estão dispersas em documentos ou conversas individuais. Um template compartilhado oferece um ponto de partida para organizar prompts e compartilhar conceitos.",
      "approach": [
        "Criação de um template reutilizável para bibliotecas básicas de prompts.",
        "Inclusão de glossário como referência educacional.",
        "Desenho do recurso para uso em empresas e contextos de ensino."
      ],
      "deliverable": "Template e glossário com acesso pela página original do Notion.",
      "status": "A página original informa explicitamente a autoria e a finalidade educacional; o documento vinculado permanece em seu destino original."
    },
    "detail": {
      "en": {
        "sections": [
          {
            "title": "A reusable documentation model",
            "body": [
              "A prompt library makes the instruction itself only one part of the artifact. For maintainability, a team also benefits from knowing why a prompt exists, what it accepts, what it should return and how changes are evaluated. The following example describes a useful library structure; it is an illustrative extension, not a reproduction of the linked template."
            ]
          }
        ],
        "artifact": {
          "title": "Illustrative prompt record",
          "headers": [
            "Field",
            "Purpose"
          ],
          "rows": [
            [
              "Name and purpose",
              "Identify the prompt and intended job"
            ],
            [
              "Input context",
              "Declare expected information and constraints"
            ],
            [
              "Instructions",
              "Capture the reusable prompt"
            ],
            [
              "Output contract",
              "Describe expected format and behavior"
            ],
            [
              "Evaluation and version",
              "Record tests and changes"
            ]
          ]
        }
      },
      "pt": {
        "sections": [
          {
            "title": "Um modelo de documentação reutilizável",
            "body": [
              "Uma biblioteca de prompts transforma a instrução em apenas uma parte do artefato. Para facilitar a manutenção, o time também precisa entender por que o prompt existe, o que recebe, o que deve devolver e como mudanças são avaliadas. O exemplo a seguir descreve uma estrutura útil de biblioteca: é uma extensão ilustrativa, não uma reprodução do template vinculado."
            ]
          }
        ],
        "artifact": {
          "title": "Registro ilustrativo de prompt",
          "headers": [
            "Campo",
            "Finalidade"
          ],
          "rows": [
            [
              "Nome e finalidade",
              "Identificar o prompt e a tarefa"
            ],
            [
              "Contexto de entrada",
              "Declarar informações e restrições esperadas"
            ],
            [
              "Instruções",
              "Registrar o prompt reutilizável"
            ],
            [
              "Contrato de saída",
              "Descrever formato e comportamento esperados"
            ],
            [
              "Avaliação e versão",
              "Registrar testes e mudanças"
            ]
          ]
        }
      }
    }
  },
  {
    "id": "adp-content-bot",
    "company": "ADP",
    "group": "systems",
    "category": "Conversational AI · Content Guidelines",
    "source": "https://vanillacontentdesign.notion.site/ADP-Content-Bot-Guideline-388983824ef580af8ff6eaa9c567e7b6",
    "en": {
      "title": "ADP Content Bot guideline",
      "summary": "A portfolio record for conversational content governance.",
      "context": "The published portfolio identifies a Content Bot guideline project for ADP. Conversational guidelines provide a way to align how an assistant communicates, how responses are structured and how content is reviewed.",
      "approach": [
        "Project identified in the original professional portfolio.",
        "Detailed content and individual responsibilities are not disclosed in the public entry."
      ],
      "deliverable": "A guideline project for a Content Bot; original portfolio reference provided.",
      "status": "No source detail is available to substantiate specific prompt rules, implementation or results."
    },
    "pt": {
      "title": "ADP: diretrizes para Content Bot",
      "summary": "Registro de portfólio para governança de conteúdo conversacional.",
      "context": "O portfólio publicado identifica um projeto de diretrizes para Content Bot da ADP. Diretrizes conversacionais permitem alinhar como um assistente se comunica, como as respostas são estruturadas e como o conteúdo é revisado.",
      "approach": [
        "Projeto identificado no portfólio profissional original.",
        "O conteúdo detalhado e as responsabilidades individuais não são divulgados na página pública."
      ],
      "deliverable": "Projeto de diretrizes para Content Bot, com referência ao portfólio original.",
      "status": "A fonte não detalha regras de prompts, implementação ou resultados."
    },
    "detail": {}
  },
  {
    "id": "flamus-content-design-system",
    "company": "Flamus",
    "group": "systems",
    "category": "Content Design System · Accessibility · Localization",
    "source": "https://vanillacontentdesign.notion.site/Flamus-Content-Design-System-388983824ef580a1ba89f4b7dd1a00c6",
    "en": {
      "title": "Flamus Content Design System",
      "summary": "A scalable content layer connecting interaction patterns, brand language and product teams.",
      "context": "The purpose of the Content Design System was to provide a common reference across customer touchpoints: consistent tone, terminology, writing patterns, accessibility and localization. Designers could reuse standards instead of starting from scratch and debating the same conventions across flows.",
      "approach": [
        "Created the Flamus Content Design System.",
        "Defined standards for tone of voice, terminology and writing patterns.",
        "Integrated accessibility and localization considerations.",
        "Provided a reusable reference for designers and cross-functional teams."
      ],
      "deliverable": "Content Design System guidance, including a Spanish-language PDF available in the original portfolio.",
      "status": "Authorship is explicitly stated in the source. Efficiency and consistency are reported as qualitative benefits; no measured impact is supplied."
    },
    "pt": {
      "title": "Content Design System da Flamus",
      "summary": "Camada de conteúdo escalável que conecta padrões de interação, linguagem de marca e times de produto.",
      "context": "O propósito do Content Design System era oferecer uma referência comum entre pontos de contato: tom de voz, terminologia, padrões de escrita, acessibilidade e localização consistentes. Designers poderiam reutilizar padrões em vez de começar do zero e rediscutir as mesmas convenções em cada fluxo.",
      "approach": [
        "Criação do Content Design System da Flamus.",
        "Definição de padrões de tom de voz, terminologia e escrita.",
        "Integração de considerações de acessibilidade e localização.",
        "Disponibilização de referência reutilizável para Design e times multidisciplinares."
      ],
      "deliverable": "Diretrizes de Content Design System, incluindo anexo em espanhol disponível no portfólio original.",
      "status": "A autoria está explícita na fonte. Eficiência e consistência aparecem como benefícios qualitativos; não há impacto mensurado divulgado."
    },
    "detail": {}
  },
  {
    "id": "flamus-taxonomy",
    "company": "Flamus",
    "group": "systems",
    "category": "Taxonomy · Information Architecture",
    "source": "https://vanillacontentdesign.notion.site/Flamus-Taxonomy-38a983824ef58048841ac9d83157f838",
    "en": {
      "title": "Flamus taxonomy",
      "summary": "A project record for organizing concepts and terminology.",
      "context": "The original portfolio includes a dedicated taxonomy project. Taxonomy is a foundation of information architecture: controlled categories and vocabulary help make content consistent, navigable and easier to retrieve.",
      "approach": [
        "Taxonomy project recorded in the original portfolio.",
        "Detailed taxonomy, classifications and validation method are not disclosed."
      ],
      "deliverable": "Original portfolio reference for the taxonomy project.",
      "status": "The public entry contains no further project description; related Flamus writing and information architecture cases provide separate evidence of the broader work."
    },
    "pt": {
      "title": "Taxonomia da Flamus",
      "summary": "Registro de projeto para organização de conceitos e terminologia.",
      "context": "O portfólio original inclui um projeto específico de taxonomia. Taxonomia é uma base da arquitetura da informação: categorias e vocabulário controlados ajudam a tornar o conteúdo consistente, navegável e recuperável.",
      "approach": [
        "Projeto de taxonomia registrado no portfólio original.",
        "A taxonomia detalhada, as classificações e o método de validação não estão divulgados."
      ],
      "deliverable": "Referência original do projeto de taxonomia.",
      "status": "A página pública não apresenta descrição adicional; os cases separados de escrita e arquitetura da informação trazem evidências do trabalho mais amplo na Flamus."
    },
    "detail": {}
  },
  {
    "id": "flamus-brand-wheel",
    "company": "Flamus",
    "group": "systems",
    "category": "Brand Strategy · Content Strategy",
    "source": "https://vanillacontentdesign.notion.site/Flamus-Brand-wheel-38a983824ef580a3b281f915cab99bc4",
    "en": {
      "title": "Flamus brand wheel",
      "summary": "Cross-functional collaboration with Branding and Marketing to define brand foundations.",
      "context": "A brand wheel is a structured way to bring brand attributes, positioning and expression together. The original portfolio describes collaboration with Branding and Marketing in building the Flamus Brand Wheel.",
      "approach": [
        "Supported Branding and Marketing in developing the brand wheel.",
        "Connected the work to a broader brand and content strategy context."
      ],
      "deliverable": "A collaborative Brand Wheel document, attached as a PDF in the original portfolio.",
      "status": "The source explicitly describes support rather than sole authorship. The attachment remains accessible through its original project page."
    },
    "pt": {
      "title": "Brand Wheel da Flamus",
      "summary": "Colaboração com Branding e Marketing na construção dos fundamentos de marca.",
      "context": "Uma Brand Wheel organiza atributos, posicionamento e expressão de marca. O portfólio original descreve colaboração com Branding e Marketing para construir a Brand Wheel da Flamus.",
      "approach": [
        "Apoio a Branding e Marketing no desenvolvimento da Brand Wheel.",
        "Conexão do trabalho ao contexto mais amplo de marca e estratégia de conteúdo."
      ],
      "deliverable": "Documento colaborativo de Brand Wheel, anexado em PDF no portfólio original.",
      "status": "A fonte descreve explicitamente apoio, não autoria exclusiva. O anexo permanece disponível na página original."
    },
    "detail": {}
  },
  {
    "id": "flamus-sign-in",
    "company": "Flamus",
    "group": "product",
    "category": "UX Writing · Authentication Flow",
    "source": "https://vanillacontentdesign.notion.site/Flamus-Sign-in-flow-38a983824ef5801caf0edfb1b6421645",
    "en": {
      "title": "Flamus sign-in flow",
      "summary": "A project record for an authentication experience.",
      "context": "The portfolio lists a sign-in flow project. Authentication content must help people identify the access action, understand required information and recover from interruptions. The source entry does not display the actual screens.",
      "approach": [
        "Authentication-flow project recorded in the original portfolio.",
        "Detailed microcopy and personal responsibilities are not disclosed in this entry."
      ],
      "deliverable": "Original portfolio reference for the sign-in flow.",
      "status": "No screen-level evidence or outcome is included in the original public entry."
    },
    "pt": {
      "title": "Fluxo de login da Flamus",
      "summary": "Registro de projeto para a experiência de autenticação.",
      "context": "O portfólio lista um projeto de fluxo de login. O conteúdo de autenticação precisa ajudar as pessoas a identificar a ação de acesso, compreender as informações solicitadas e recuperar-se de interrupções. A página de origem não apresenta as telas.",
      "approach": [
        "Projeto de fluxo de autenticação registrado no portfólio original.",
        "Microcopy detalhado e responsabilidades individuais não estão divulgados neste registro."
      ],
      "deliverable": "Referência original do fluxo de login.",
      "status": "A página de origem não inclui evidência por tela ou resultados."
    },
    "detail": {}
  },
  {
    "id": "flamus-publishing",
    "company": "Flamus",
    "group": "product",
    "category": "UX Writing · Content Publishing",
    "source": "https://vanillacontentdesign.notion.site/Flamus-publishing-flow-38a983824ef580b180abe02fdcb133a0",
    "en": {
      "title": "Flamus publishing flow",
      "summary": "A project record for the creator publishing experience.",
      "context": "The original portfolio lists a publishing flow. The separate Flamus writing guide refers to publishing critiques as a source of rules about access states, explicit action labels and uploading. These related documents provide context without establishing that every decision belonged to this specific case.",
      "approach": [
        "Publishing-flow project recorded in the original portfolio.",
        "Publishing-related writing principles are documented in the separate writing-guide case."
      ],
      "deliverable": "Original portfolio reference, with related product-writing documentation in the portfolio.",
      "status": "The original project page does not disclose screens or individual responsibilities."
    },
    "pt": {
      "title": "Fluxo de publicação da Flamus",
      "summary": "Registro de projeto para a experiência de publicação de Creators.",
      "context": "O portfólio original lista um fluxo de publicação. O guia de escrita da Flamus, apresentado separadamente, cita critiques de publicação como origem de regras sobre estados de acesso, rótulos explícitos de ações e envio de arquivos. Esses documentos relacionados fornecem contexto sem afirmar que todas as decisões pertencem a este case específico.",
      "approach": [
        "Projeto de fluxo de publicação registrado no portfólio original.",
        "Princípios de escrita relativos à publicação documentados no case separado do guia de escrita."
      ],
      "deliverable": "Referência original de portfólio, com documentação de escrita para produto relacionada.",
      "status": "A página original não divulga telas nem responsabilidades individuais."
    },
    "detail": {}
  }
]);

const CASE_DEPTH = {
  "flamus-writing-guide": {
    "en": {
      "role": "Content Design contribution: the guide identifies the Content Design function as the reviewer of product terminology and interface copy and names the portfolio author as available for writing review.",
      "sections": [
        {
          "title": "The challenge: scattered writing decisions",
          "body": [
            "The guide consolidates brand positioning, original writing standards, product design patterns, membership terminology, CRM rules and internal documentation conventions. The goal is not a generic style manual; it is a reference that teams can consult when designing an actual interaction or preparing a campaign.",
            "A useful guide must distinguish among what is established, what is proposed and what is still under decision. The governance section identifies review roles and official references rather than letting every team reinterpret the standards independently."
          ]
        },
        {
          "title": "Design decisions and rationale",
          "body": [
            "The guide prioritizes language that explains the action or outcome before supplementary information. It organizes information into urgent, important and complementary levels, and translates principles such as accessibility and plain language into actionable screen checks.",
            "Component guidance covers buttons, fields and messages; error, warning, loading, empty and success states must be designed together with the happy path. It also sets expectations for consistent terminology, active voice where appropriate, localization and avoiding misleading claims."
          ]
        }
      ],
      "flow": [
        "Source documents",
        "Terminology and principles",
        "Channel and component patterns",
        "Review checklist",
        "Publication approval"
      ],
      "artifact": {
        "title": "Content guidance architecture (adapted for portfolio)",
        "headers": [
          "Layer",
          "Decision"
        ],
        "rows": [
          [
            "Brand",
            "Stable voice and tone adapted to context"
          ],
          [
            "Information design",
            "Action and essential information first"
          ],
          [
            "Product interface",
            "Explicit verbs, state-specific copy, same vocabulary across labels"
          ],
          [
            "CRM and channels",
            "Apply channel conventions and verify the destination of the CTA"
          ],
          [
            "Governance",
            "Document ownership, approvals, version and open decisions"
          ]
        ]
      },
      "example": {
        "title": "Illustrative microcopy: make the action predictable",
        "before": "Continue",
        "after": "Publish post",
        "why": "An explicit action verb states what will happen. If something prevents publishing, separately explain what is missing. This is an illustrative application of the guide, not a production screenshot."
      }
    },
    "pt": {
      "role": "Contribuição de Content Design: o guia identifica Content Design como área de revisão de terminologia de produto e textos de interface e menciona a autora do portfólio como referência para apoio de revisão.",
      "sections": [
        {
          "title": "O desafio: decisões de escrita dispersas",
          "body": [
            "O guia consolida posicionamento de marca, padrões de escrita anteriores, diretrizes de produto, terminologia de Membership, regras de CRM e convenções de documentação interna. O objetivo não é um manual de estilo genérico, mas uma referência que os times possam consultar quando desenham uma interação ou preparam uma campanha.",
            "Um guia útil diferencia o que está decidido, o que é proposta e o que ainda exige definição. A governança identifica responsabilidades de revisão e referências oficiais, em vez de permitir que cada time interprete os padrões de maneira independente."
          ]
        },
        {
          "title": "Decisões e racional de design",
          "body": [
            "O guia prioriza linguagem que explica a ação ou o resultado antes de informações complementares. Organiza a informação em níveis urgente, importante e complementar e transforma acessibilidade e linguagem simples em critérios práticos de revisão de telas.",
            "As diretrizes de componentes abrangem botões, campos e mensagens; estados de erro, atenção, carregamento, vazio e sucesso devem ser desenhados juntos com o fluxo principal. Também estabelece consistência terminológica, voz ativa quando apropriada, localização e prevenção de promessas enganosas."
          ]
        }
      ],
      "flow": [
        "Documentos de origem",
        "Terminologia e princípios",
        "Padrões de componentes e canais",
        "Checklist de revisão",
        "Aprovação de publicação"
      ],
      "artifact": {
        "title": "Arquitetura das diretrizes (adaptada para portfólio)",
        "headers": [
          "Camada",
          "Decisão"
        ],
        "rows": [
          [
            "Marca",
            "Voz estável, com tom adaptado ao contexto"
          ],
          [
            "Design da informação",
            "A ação e as informações essenciais vêm primeiro"
          ],
          [
            "Interface",
            "Verbos explícitos, textos por estado e vocabulário consistente"
          ],
          [
            "CRM e canais",
            "Aplicar convenções de canal e verificar o destino do CTA"
          ],
          [
            "Governança",
            "Documentar responsabilidade, aprovação, versão e decisões abertas"
          ]
        ]
      },
      "example": {
        "title": "Microcopy ilustrativo: antecipar a ação",
        "before": "Continuar",
        "after": "Publicar post",
        "why": "Um verbo explícito informa o que vai acontecer. Se houver um impedimento, explicar separadamente o que falta para publicar. Exemplo de aplicação do guia, não uma tela de produção."
      }
    }
  },
  "flamus-ai-writing-reviewer": {
    "en": {
      "role": "Content Design / AI prototype: the companion reviewer is documented as a way to review an existing text and explain which guide rule motivates each proposed change.",
      "sections": [
        {
          "title": "From static rules to an actionable workflow",
          "body": [
            "Writing guidelines are often consulted too late, after the draft has already circulated. The reviewer was designed to reduce that gap by making the rules available inside a practical Claude-based experience. A designer or marketer can approach it by task: write a screen, prepare a campaign, consult terminology or revise an existing draft.",
            "The knowledge base mirrors the editorial system instead of introducing a competing style guide. It uses voice, vocabulary, accessibility, component rules and channel conventions as shared reference points."
          ]
        },
        {
          "title": "Explainability and editorial quality",
          "body": [
            "A useful review presents the improved draft and the rationale for its changes. Separating the revision from the explanation helps readers judge whether a recommendation follows an actual language rule or is merely stylistic preference.",
            "Human review remains essential for statements that depend on product behavior, pricing, policy, legal claims or other facts that language rules alone cannot verify. Proposed evaluations would check rule adherence, preservation of meaning and unwanted factual changes."
          ]
        }
      ],
      "flow": [
        "Original draft",
        "Relevant writing rules",
        "Proposed revision",
        "Explanation of changes",
        "Human review"
      ],
      "artifact": {
        "title": "Illustrative editorial QA rubric",
        "headers": [
          "Dimension",
          "What to evaluate"
        ],
        "rows": [
          [
            "Terminology",
            "Uses the approved name consistently"
          ],
          [
            "Clarity",
            "States intent and next action"
          ],
          [
            "Accessibility",
            "Does not rely only on visual position or color"
          ],
          [
            "Faithfulness",
            "Preserves the original facts and intent"
          ],
          [
            "Explanation",
            "Identifies the rule behind each recommendation"
          ]
        ]
      },
      "example": {
        "title": "Illustrative reviewer output",
        "before": "Click the green button to continue.",
        "after": "Select Continue.",
        "why": "Name the control rather than rely on color. The example shows the intended review format; it is not a recorded model response."
      }
    },
    "pt": {
      "role": "Content Design e protótipo de IA: o revisor é documentado como apoio à revisão de um texto pronto, informando qual regra do guia justifica cada alteração proposta.",
      "sections": [
        {
          "title": "De regras estáticas a um fluxo prático",
          "body": [
            "Diretrizes de escrita muitas vezes são consultadas tarde, depois de um texto já ter circulado. O revisor foi desenhado para reduzir essa lacuna ao tornar as regras consultáveis em uma experiência no Claude. Design e Marketing podem acessá-lo pela tarefa: escrever uma tela, preparar uma campanha, consultar vocabulário ou revisar um texto pronto.",
            "A base espelha o sistema editorial em vez de criar um guia concorrente, com voz, vocabulário, acessibilidade, regras de componentes e convenções de canais como referências compartilhadas."
          ]
        },
        {
          "title": "Explicabilidade e qualidade editorial",
          "body": [
            "Uma revisão útil apresenta o texto aprimorado e a justificativa das mudanças. Separar a revisão da explicação ajuda a distinguir a aplicação de uma regra real de uma preferência de estilo.",
            "A revisão humana continua essencial em afirmações que dependem de comportamento do produto, preço, políticas, regras jurídicas ou outros fatos que as diretrizes de linguagem não verificam. Uma avaliação proposta conferiria aderência às regras, preservação de sentido e alterações factuais indevidas."
          ]
        }
      ],
      "flow": [
        "Texto original",
        "Regras pertinentes",
        "Revisão proposta",
        "Justificativa das mudanças",
        "Revisão humana"
      ],
      "artifact": {
        "title": "Rubrica ilustrativa de QA editorial",
        "headers": [
          "Dimensão",
          "O que avaliar"
        ],
        "rows": [
          [
            "Terminologia",
            "Usa o nome aprovado de maneira consistente"
          ],
          [
            "Clareza",
            "Explicita intenção e próxima ação"
          ],
          [
            "Acessibilidade",
            "Não depende apenas de posição ou cor"
          ],
          [
            "Fidelidade",
            "Preserva fatos e intenção do texto original"
          ],
          [
            "Justificativa",
            "Identifica a regra por trás de cada recomendação"
          ]
        ]
      },
      "example": {
        "title": "Exemplo ilustrativo de revisão",
        "before": "Clique no botão verde para continuar.",
        "after": "Selecione Continuar.",
        "why": "Nomear o controle, sem depender da cor. Exemplo do formato de revisão pretendido, não uma resposta registrada do modelo."
      }
    }
  },
  "flamus-brandbook": {
    "en": {
      "role": "Content Design recommendations supporting brand strategy. A separate public portfolio case documents collaboration with Branding and Marketing on the Brand Wheel.",
      "sections": [
        {
          "title": "Verbal identity for an evolving product",
          "body": [
            "The brandbook separates positioning, thesis, promise and expression. This prevents marketing copy from treating audience reach and long-term community relationships as the same concept. Its value proposition is organized around five functions of the product, each tied to a demonstrable capability.",
            "The proposal distinguishes the message for a creator exploring a career path from the message for a fan interested in discovering or supporting a creator. The underlying brand remains shared."
          ]
        },
        {
          "title": "Brand governance and claims",
          "body": [
            "Brand voice remains consistent while tone changes with the situation: discovery can be inviting, payment information must be precise, and errors or moderation require a respectful, direct explanation. The document also separates verbal recommendations from unresolved visual specifications.",
            "The brand must not promise guaranteed income, fame or community growth. Features in development should be described as such. This turns positioning into a practical claim-review rule for campaigns, landing pages, product and CRM."
          ]
        }
      ],
      "flow": [
        "Positioning",
        "Value proposition",
        "Proof in product",
        "Channel expression",
        "Editorial review"
      ],
      "artifact": {
        "title": "Value proposition map (portfolio summary)",
        "headers": [
          "Capability",
          "Evidence to show"
        ],
        "rows": [
          [
            "Create",
            "Content formats and real interface examples"
          ],
          [
            "Connect",
            "Community, participation and interactions"
          ],
          [
            "Monetize",
            "Available membership and paid-content mechanisms"
          ],
          [
            "Understand",
            "Real audience insights, without invented figures"
          ],
          [
            "Grow",
            "Education, discovery and actual opportunities"
          ]
        ]
      },
      "example": {
        "title": "Illustrative claim review",
        "before": "Guarantee growth with your community.",
        "after": "Build new ways to support your creative work.",
        "why": "The revised message describes an opportunity, not a guaranteed result."
      }
    },
    "pt": {
      "role": "Recomendações de Content Design para estratégia de marca. O case público separado da Brand Wheel documenta a colaboração com Branding e Marketing.",
      "sections": [
        {
          "title": "Identidade verbal para um produto em evolução",
          "body": [
            "O brandbook separa posicionamento, tese, promessa e expressão. Isso impede que a comunicação confunda alcance de audiência com relações duradouras de comunidade. A proposta de valor é organizada em cinco funções do produto, cada uma conectada a uma capacidade demonstrável.",
            "A proposta diferencia o contexto de um Creator que explora possibilidades de carreira de uma pessoa Fã que procura descobrir ou apoiar Creators. A marca permanece compartilhada."
          ]
        },
        {
          "title": "Governança da marca e alegações",
          "body": [
            "A voz permanece consistente enquanto o tom muda de acordo com a situação: a descoberta pode ser convidativa, a cobrança precisa de precisão e erros ou moderação exigem explicação direta e respeitosa. O documento também separa recomendações verbais de especificações visuais ainda abertas.",
            "A marca não deve prometer renda, fama ou crescimento de comunidade garantidos. Recursos em desenvolvimento devem aparecer como tais. Isso transforma posicionamento em regra prática de revisão de campanhas, landing pages, produto e CRM."
          ]
        }
      ],
      "flow": [
        "Posicionamento",
        "Proposta de valor",
        "Evidência no produto",
        "Expressão por canal",
        "Revisão editorial"
      ],
      "artifact": {
        "title": "Mapa da proposta de valor (síntese de portfólio)",
        "headers": [
          "Capacidade",
          "Evidência para apresentar"
        ],
        "rows": [
          [
            "Criar",
            "Formatos de conteúdo e exemplos reais de interface"
          ],
          [
            "Conectar",
            "Comunidade, participação e interações"
          ],
          [
            "Monetizar",
            "Mecanismos de planos e conteúdo pago disponíveis"
          ],
          [
            "Entender",
            "Dados reais de audiência, sem números inventados"
          ],
          [
            "Crescer",
            "Educação, descoberta e oportunidades efetivas"
          ]
        ]
      },
      "example": {
        "title": "Revisão ilustrativa de alegação",
        "before": "Garanta o crescimento da sua comunidade.",
        "after": "Construa novas formas de apoiar seu trabalho criativo.",
        "why": "A versão revisada apresenta uma oportunidade, não um resultado garantido."
      }
    }
  },
  "flamus-crm-governance": {
    "en": {
      "role": "Content Operations and CRM documentation. The source specifies cross-functional review and validation by CRM, Compliance, Product, Tech, Finance and other relevant teams.",
      "sections": [
        {
          "title": "The architecture of lifecycle communication",
          "body": [
            "A message is more than copy: it connects a recipient, a journey stage, an event, a channel, a condition and a business objective. The governance document brings together lifecycle maps, message content, event and field definitions and change-control rules, so implementation can be traced back to the intended communication.",
            "Three message categories distinguish service or transaction-related updates, activity notifications and marketing. The classification determines how preferences and consent considerations are handled; edge cases are marked for Compliance validation rather than treated as automatic policy."
          ]
        },
        {
          "title": "Technical specifications and measurement",
          "body": [
            "The approach starts with a movement between stages and then identifies the event or state change that should trigger communication. Engineering validates event availability; CRM verifies conflict, frequency and stop rules; subject specialists review sensitive claims before approval.",
            "Success is linked to the intended journey outcome rather than opening and clicking alone. Onboarding can be assessed against first publication or first meaningful interaction; renewal messaging against retention and recovered payments. The document identifies where metrics are real, simulated or yet to be confirmed."
          ]
        }
      ],
      "flow": [
        "Event or state change",
        "Recipient and eligibility",
        "Message and channel",
        "Suppression and exit",
        "Journey outcome"
      ],
      "artifact": {
        "title": "Illustrative automation specification",
        "headers": [
          "Field",
          "Purpose"
        ],
        "rows": [
          [
            "Journey stage",
            "Origin and desired next stage"
          ],
          [
            "Trigger",
            "Product event or state transition"
          ],
          [
            "Recipient",
            "Role in the event, not simply account type"
          ],
          [
            "Exit condition",
            "Stop when target state is reached"
          ],
          [
            "Measurement",
            "Connect message performance to a journey outcome"
          ]
        ]
      },
      "example": {
        "title": "Illustrative communication logic",
        "before": "Send a reminder to everyone on a fixed schedule.",
        "after": "Trigger a relevant reminder only for eligible people who have not completed the target action.",
        "why": "A state-aware journey reduces irrelevant communication. Delivery rules and consent must be validated before deployment."
      }
    },
    "pt": {
      "role": "Documentação de Content Ops e CRM. A fonte prevê revisão e validação multidisciplinar com CRM, Compliance, Produto, Tech, Financeiro e outras áreas pertinentes.",
      "sections": [
        {
          "title": "Arquitetura da comunicação de ciclo de vida",
          "body": [
            "Uma mensagem é mais do que um texto: conecta destinatário, etapa da jornada, evento, canal, condição e objetivo de negócio. A governança reúne mapas de jornada, textos, definições de eventos e campos e regras de controle de mudanças para rastrear a implementação até a intenção da comunicação.",
            "Três categorias distinguem atualizações de serviço ou transacionais, notificações de atividade e marketing. A classificação orienta preferências e considerações de consentimento; casos de fronteira ficam sinalizados para validação de Compliance, não como política automática."
          ]
        },
        {
          "title": "Especificações técnicas e mensuração",
          "body": [
            "A abordagem começa com a passagem entre etapas e identifica o evento ou a mudança de estado que deve disparar a comunicação. Engenharia valida os eventos; CRM confere conflitos, frequência e condições de saída; especialistas revisam alegações sensíveis antes da aprovação.",
            "O sucesso é vinculado ao resultado da jornada em vez de apenas aberturas e cliques. O onboarding pode ser acompanhado por primeira publicação ou primeira interação relevante; renovação, por retenção e recuperação de pagamentos. O documento identifica onde as métricas são reais, simuladas ou ainda a confirmar."
          ]
        }
      ],
      "flow": [
        "Evento ou mudança de estado",
        "Destinatário e elegibilidade",
        "Mensagem e canal",
        "Supressão e saída",
        "Resultado da jornada"
      ],
      "artifact": {
        "title": "Especificação ilustrativa de automação",
        "headers": [
          "Campo",
          "Finalidade"
        ],
        "rows": [
          [
            "Etapa da jornada",
            "Origem e próxima etapa desejada"
          ],
          [
            "Gatilho",
            "Evento de produto ou transição de estado"
          ],
          [
            "Destinatário",
            "Papel no evento, não apenas tipo de conta"
          ],
          [
            "Condição de saída",
            "Encerrar ao alcançar o estado-alvo"
          ],
          [
            "Mensuração",
            "Associar desempenho ao resultado da jornada"
          ]
        ]
      },
      "example": {
        "title": "Lógica ilustrativa de comunicação",
        "before": "Enviar lembrete para toda a base em um calendário fixo.",
        "after": "Disparar um lembrete pertinente apenas para pessoas elegíveis que não concluíram a ação.",
        "why": "Uma jornada orientada por estado reduz comunicação irrelevante. Regras e consentimento precisam de validação antes da implantação."
      }
    }
  },
  "flamus-membership": {
    "en": {
      "role": "Cross-functional Product study; the source names a Product lead as responsible. The portfolio demonstrates its relevance to Content Design and Technical Writing, not sole authorship.",
      "sections": [
        {
          "title": "Product vocabulary as a business decision",
          "body": [
            "A key terminology distinction is that a plan is not necessarily a tier. Plans can be independent, and a higher price does not automatically imply inherited benefits. Monthly and annual describe billing frequency, not different product types. Language must match this underlying model.",
            "The study uses a major membership platform as a behavioral reference and analyzes other local creator practices. Its structure connects reference behavior, backend implications and proposed decisions, explicitly marking open and unverified items."
          ]
        },
        {
          "title": "Designing states and rules together",
          "body": [
            "Plan setup, benefits, access permissions, recurring billing, renewals and cancellation all interact. The distinction between advertised benefits and actual access to content matters: content should communicate who can access a post and what a membership includes without implying a rule the backend does not support.",
            "Design critiques and wireframes are connected to business specifications. Product copy should anticipate the state before an action, such as which plans get access, rather than informing the creator only after publishing."
          ]
        }
      ],
      "flow": [
        "Benchmark",
        "Business rules",
        "Data and access states",
        "Wireframe critique",
        "Product specification"
      ],
      "artifact": {
        "title": "Model of terms and rules (portfolio abstraction)",
        "headers": [
          "Concept",
          "Design implication"
        ],
        "rows": [
          [
            "Plan",
            "Independent package of benefits and access"
          ],
          [
            "Billing frequency",
            "Monthly or annual payment schedule"
          ],
          [
            "Benefit",
            "What the plan communicates as value"
          ],
          [
            "Access",
            "System-defined permission to content"
          ],
          [
            "Renewal or cancellation",
            "Communicate timing and effect of the decision"
          ]
        ]
      },
      "example": {
        "title": "Illustrative terminology choice",
        "before": "Upgrade your tier.",
        "after": "Choose a plan.",
        "why": "Describe the product precisely if plans are independent. Avoid suggesting a hierarchy the product does not support."
      }
    },
    "pt": {
      "role": "Estudo multidisciplinar de Produto, com liderança de Produto identificada como responsável. O portfólio demonstra a relação com Content Design e Technical Writing, sem atribuir autoria exclusiva.",
      "sections": [
        {
          "title": "Vocabulário de produto como decisão de negócio",
          "body": [
            "Uma distinção importante é que plano não equivale necessariamente a tier. Planos podem ser independentes e um preço maior não implica herança automática de benefícios. Mensal e anual descrevem a periodicidade de cobrança, não tipos diferentes de produto. A linguagem precisa corresponder ao modelo real.",
            "O estudo usa uma plataforma de Membership como referência de comportamento e analisa outras práticas locais de Creators. A estrutura conecta comportamento de referência, implicações de back-end e decisões propostas, com sinalização de pontos abertos e não verificados."
          ]
        },
        {
          "title": "Desenho de estados e regras em conjunto",
          "body": [
            "Configuração de planos, benefícios, permissões de acesso, cobrança recorrente, renovação e cancelamento interagem. A distinção entre benefícios anunciados e acesso efetivo ao conteúdo importa: a escrita precisa comunicar quem acessa um post e o que o plano inclui sem sugerir uma regra que o back-end não garante.",
            "Critiques de design e wireframes são conectados às especificações de negócio. O microcopy deve antecipar o estado antes da ação, como quais planos terão acesso, em vez de informar a pessoa Creator somente após publicar."
          ]
        }
      ],
      "flow": [
        "Benchmark",
        "Regras de negócio",
        "Dados e estados de acesso",
        "Critique de wireframes",
        "Especificação de produto"
      ],
      "artifact": {
        "title": "Modelo de termos e regras (abstração de portfólio)",
        "headers": [
          "Conceito",
          "Implicação de design"
        ],
        "rows": [
          [
            "Plano",
            "Conjunto independente de benefícios e acesso"
          ],
          [
            "Periodicidade",
            "Cobrança mensal ou anual"
          ],
          [
            "Benefício",
            "Valor comunicado pelo plano"
          ],
          [
            "Acesso",
            "Permissão de conteúdo definida pelo sistema"
          ],
          [
            "Renovação ou cancelamento",
            "Comunicar prazo e efeito da decisão"
          ]
        ]
      },
      "example": {
        "title": "Escolha ilustrativa de terminologia",
        "before": "Faça upgrade do seu tier.",
        "after": "Escolha um plano.",
        "why": "Descrever o produto com precisão quando os planos são independentes. Evitar sugerir uma hierarquia inexistente."
      }
    }
  },
  "flamus-home": {
    "en": {
      "role": "Cross-functional Product study for Design, Growth and Tech. The source does not attribute primary ownership to the portfolio author.",
      "sections": [
        {
          "title": "Public discovery before registration",
          "body": [
            "An open homepage changes how people discover creators: they can explore content before needing an account. The central design question is when authentication adds value and when it interrupts discovery. The study compares logged-out experiences on creator platforms, highlighting public content, creator pages, topic navigation, search and previews.",
            "The proposed architecture connects discovery with indexability. Public pages would have their own URLs and meaningful content, while account-specific pages remain separate. Authentication is proposed at the action that requires it, with an explanation of what the account unlocks and a route back to the intended content."
          ]
        },
        {
          "title": "Testable navigation decisions",
          "body": [
            "Three organizational hypotheses and wireframe concepts were documented for later card-sorting and usability work. They distinguish what is known about the current product from hypotheses that require validation. This prevents a benchmark-based recommendation from being presented as a tested interaction.",
            "SEO, product design and engineering are linked: meaningful titles, public URLs, crawlable pages and clear navigation labels support discovery together. A usability test would examine whether someone can find a relevant creator, correctly anticipate a restricted action and return to the same destination after account creation."
          ]
        }
      ],
      "flow": [
        "Public homepage",
        "Explore topics and creators",
        "Open content or preview",
        "Choose an action",
        "Authenticate if required"
      ],
      "artifact": {
        "title": "Information architecture decision map",
        "headers": [
          "Surface",
          "Purpose"
        ],
        "rows": [
          [
            "Home",
            "Show value and entry routes before registration"
          ],
          [
            "Explore and topics",
            "Make browsing understandable and organized"
          ],
          [
            "Creator page",
            "Explain who the creator is and available content"
          ],
          [
            "Post",
            "Provide preview or access according to rules"
          ],
          [
            "Authentication",
            "Explain why an account is needed at the relevant moment"
          ]
        ]
      },
      "example": {
        "title": "Illustrative authentication prompt",
        "before": "Sign up to continue.",
        "after": "Create an account to follow this creator.",
        "why": "The request is tied to the person’s intended action. This is a design hypothesis, not a shipped screen."
      }
    },
    "pt": {
      "role": "Estudo multidisciplinar de Produto para Design, Growth e Tech. A fonte não atribui responsabilidade principal à autora do portfólio.",
      "sections": [
        {
          "title": "Descoberta pública antes do cadastro",
          "body": [
            "Uma home aberta muda a maneira de descobrir Creators: as pessoas exploram o conteúdo antes de precisar criar conta. A questão central é quando autenticação gera valor e quando interrompe a descoberta. O estudo compara experiências deslogadas de plataformas de Creators, destacando conteúdo público, páginas de Creator, navegação por temas, busca e prévias.",
            "A arquitetura proposta conecta descoberta e indexabilidade. Páginas públicas teriam URLs próprias e conteúdo compreensível, enquanto áreas de conta ficam separadas. A autenticação é proposta no momento da ação que a requer, explicando o que a conta libera e permitindo retornar ao conteúdo desejado."
          ]
        },
        {
          "title": "Decisões de navegação testáveis",
          "body": [
            "Três hipóteses de organização e conceitos de wireframes foram documentados para card sorting e testes de usabilidade posteriores. O estudo diferencia o comportamento conhecido do produto das hipóteses que precisam de validação. Assim, recomendações de benchmark não são apresentadas como interações testadas.",
            "SEO, Product Design e Engenharia se conectam: títulos significativos, URLs públicas, páginas rastreáveis e rótulos claros de navegação apoiam a descoberta. Um teste de usabilidade avaliaria se a pessoa encontra um Creator relevante, antecipa uma ação restrita e retorna ao mesmo destino após criar uma conta."
          ]
        }
      ],
      "flow": [
        "Home pública",
        "Explorar temas e Creators",
        "Abrir conteúdo ou prévia",
        "Escolher ação",
        "Autenticar se necessário"
      ],
      "artifact": {
        "title": "Mapa de decisões de arquitetura da informação",
        "headers": [
          "Superfície",
          "Finalidade"
        ],
        "rows": [
          [
            "Home",
            "Apresentar valor e caminhos antes do cadastro"
          ],
          [
            "Explorar e temas",
            "Tornar a navegação organizada e compreensível"
          ],
          [
            "Página de Creator",
            "Explicar quem cria e quais conteúdos estão disponíveis"
          ],
          [
            "Post",
            "Apresentar prévia ou acesso conforme as regras"
          ],
          [
            "Autenticação",
            "Explicar por que criar conta no momento pertinente"
          ]
        ]
      },
      "example": {
        "title": "Convite ilustrativo de autenticação",
        "before": "Cadastre-se para continuar.",
        "after": "Crie uma conta para seguir este Creator.",
        "why": "O pedido se conecta à ação que a pessoa pretende concluir. Hipótese de design, não uma tela implantada."
      }
    }
  },
  "flamus-pivot-research": {
    "en": {
      "role": "Research and recommendations connected to product and communication decisions. The study is a cross-functional input, not evidence of individually implemented changes.",
      "sections": [
        {
          "title": "Research beyond the interface",
          "body": [
            "Competitive complaints were analyzed alongside existing internal studies. The key insight is that creators may tolerate some interface friction but financial uncertainty, unexplained changes or unresolved support concerns can undermine trust more directly. Qualitative complaint evidence reveals risk patterns, not prevalence or causal effect.",
            "The study separates the events that create friction from the downstream communication needs. It turns observed themes into preventive rules: clear notice of terms, respect for existing commitments, understandable billing, communication ownership and staged validation."
          ]
        },
        {
          "title": "From findings to cross-functional action",
          "body": [
            "A pivot affects more than a product screen. Teams need to align policy, customer support, financial mechanisms, product changes and the language used to announce them. The report assigns decisions to relevant functions rather than silently guessing rates, payment options or final policy.",
            "An accompanied pilot with a creator is proposed as a way to observe where migration gets stuck before wider rollout. Research questions and monitoring indicators connect risk to support contacts, successful payment or withdrawal, renewal and retention."
          ]
        }
      ],
      "flow": [
        "Public complaints",
        "Risk themes",
        "Preventive recommendations",
        "Owner and decision",
        "Pilot and monitor"
      ],
      "artifact": {
        "title": "Risk-to-communication map (adapted)",
        "headers": [
          "Risk",
          "Communication or research response"
        ],
        "rows": [
          [
            "Payment uncertainty",
            "Explain timing and state; test comprehension"
          ],
          [
            "Change of terms",
            "Communicate the effective date and implications clearly"
          ],
          [
            "Unwanted changes",
            "Identify who decides and how consent or confirmation works"
          ],
          [
            "Support handoff",
            "Provide a clear path when a problem concerns the platform"
          ],
          [
            "Trust and migration",
            "Validate the experience with a small pilot"
          ]
        ]
      },
      "example": {
        "title": "Illustrative transition message",
        "before": "We’re changing everything soon!",
        "after": "Here is what is changing, when it changes, and what you need to do.",
        "why": "A migration notice should provide actionable information rather than rely on excitement."
      }
    },
    "pt": {
      "role": "Pesquisa e recomendações conectadas a decisões de produto e comunicação. O estudo é insumo multidisciplinar, não comprovação de mudanças individualmente implantadas.",
      "sections": [
        {
          "title": "Pesquisa para além da interface",
          "body": [
            "Reclamações públicas de plataformas concorrentes foram analisadas em conjunto com estudos internos existentes. A principal leitura é que Creators podem tolerar algum atrito de interface, mas incerteza financeira, mudanças sem explicação e problemas de suporte não resolvidos afetam a confiança de forma mais direta. Evidências qualitativas de reclamações revelam padrões de risco, não prevalência ou causalidade.",
            "O estudo diferencia eventos que geram atrito das necessidades de comunicação resultantes. Converte padrões observados em recomendações preventivas: avisos claros de condições, respeito a compromissos existentes, cobrança compreensível, responsabilidade pela comunicação e validação em etapas."
          ]
        },
        {
          "title": "Dos achados à ação multidisciplinar",
          "body": [
            "Uma pivotagem afeta mais do que uma tela. Os times precisam alinhar políticas, suporte, mecanismos financeiros, mudanças de produto e a linguagem usada para anunciá-las. O relatório direciona decisões às áreas pertinentes em vez de presumir taxas, meios de pagamento ou política final.",
            "Um piloto acompanhado com um Creator é proposto para observar onde a migração trava antes de expandi-la. Perguntas de pesquisa e indicadores de acompanhamento conectam os riscos a chamados, pagamentos ou saques bem-sucedidos, renovação e retenção."
          ]
        }
      ],
      "flow": [
        "Reclamações públicas",
        "Temas de risco",
        "Recomendações preventivas",
        "Responsável e decisão",
        "Piloto e acompanhamento"
      ],
      "artifact": {
        "title": "Mapa de risco e comunicação (adaptado)",
        "headers": [
          "Risco",
          "Resposta de comunicação ou pesquisa"
        ],
        "rows": [
          [
            "Incerteza no pagamento",
            "Explicar prazo e estado; testar compreensão"
          ],
          [
            "Mudança de condições",
            "Comunicar data e implicações de forma clara"
          ],
          [
            "Mudanças indesejadas",
            "Identificar quem decide e como funciona a confirmação"
          ],
          [
            "Transferência para suporte",
            "Orientar quando o problema é da plataforma"
          ],
          [
            "Confiança e migração",
            "Validar a experiência com um piloto pequeno"
          ]
        ]
      },
      "example": {
        "title": "Mensagem ilustrativa de transição",
        "before": "Tudo vai mudar em breve!",
        "after": "Confira o que muda, quando muda e o que você precisa fazer.",
        "why": "O aviso de migração deve oferecer informação acionável em vez de depender apenas de entusiasmo."
      }
    }
  },
  "flamus-fan-engagement": {
    "en": {
      "role": "Cross-functional Data and Product study. The action plan explicitly assigns the portfolio author guidance for creators, a help-center article, creator-page links in blog posts and collaborative fan onboarding.",
      "sections": [
        {
          "title": "What the data can and cannot answer",
          "body": [
            "The study examines the distance between account creation and meaningful engagement. It compares registration waves associated with creator promotion, timing of first interaction, repeat activity and concentration of engagement around creators. The central hypothesis is that some fans arrive with a particular creator in mind, but lose their destination during or after registration.",
            "The report separates hypotheses supported by available observations from assumptions requiring more data and discarded explanations. Gaps in attribution and event history, incomplete category data and small samples limit conclusions. Correlation is not treated as proof of the cause of disengagement."
          ]
        },
        {
          "title": "Turning research into content and growth actions",
          "body": [
            "The action plan connects the hypothesis to specific Content Design and Growth interventions: guide creators on how to lead followers to their page, offer a help-center resource, include direct creator-page links in editorial content and design onboarding messages that offer useful discovery paths.",
            "The proposed validation links channels to behavior rather than only acquisition volume. Compare first meaningful action and time to first action by relevant cohorts; improve attribution to distinguish traffic sources and whether users reached their original destination."
          ]
        }
      ],
      "flow": [
        "Creator promotion",
        "Fan arrives with intent",
        "Registration",
        "Return to creator or discovery",
        "First meaningful action"
      ],
      "artifact": {
        "title": "Evidence-to-action matrix (portfolio adaptation)",
        "headers": [
          "Research signal",
          "Proposed intervention"
        ],
        "rows": [
          [
            "Arrival linked to a creator",
            "Provide a direct and recognizable destination"
          ],
          [
            "No first interaction",
            "Explain the next useful action in onboarding"
          ],
          [
            "Interaction concentrated on one creator",
            "Explore relevant suggestions after the first success"
          ],
          [
            "Incomplete attribution",
            "Record origin and entry destination for future analysis"
          ]
        ]
      },
      "example": {
        "title": "Illustrative onboarding language",
        "before": "Welcome! Explore the platform.",
        "after": "Find the creator you came to follow.",
        "why": "Reconnect the first action to the original intent. This is a sample proposal, not a recorded experiment result."
      }
    },
    "pt": {
      "role": "Estudo multidisciplinar de Dados e Produto. O plano de ação atribui explicitamente à autora do portfólio orientações a Creators, material para a Central de Ajuda, links de páginas de Creators em posts de blog e onboarding colaborativo de Fãs.",
      "sections": [
        {
          "title": "O que os dados permitem ou não concluir",
          "body": [
            "O estudo analisa a distância entre criar conta e engajar de forma significativa. Compara ondas de cadastro associadas às divulgações de Creators, tempo até a primeira interação, atividade recorrente e concentração de engajamento por Creator. A hipótese central é que algumas pessoas Fãs chegam procurando um Creator específico, mas perdem o destino durante ou após o cadastro.",
            "O relatório diferencia hipóteses sustentadas por observações, suposições que exigem mais dados e explicações descartadas. Lacunas de atribuição e histórico de eventos, categorias incompletas e amostras pequenas limitam conclusões. Correlação não é apresentada como prova da causa do desengajamento."
          ]
        },
        {
          "title": "Da pesquisa às ações de conteúdo e Growth",
          "body": [
            "O plano de ação conecta a hipótese a intervenções específicas de Content Design e Growth: orientar Creators a conduzir seguidores à página, oferecer material na Central de Ajuda, incluir links diretos em conteúdo editorial e desenhar mensagens de onboarding com caminhos úteis de descoberta.",
            "A validação proposta conecta canais ao comportamento, em vez de apenas volume de aquisição. Comparar primeira ação relevante e tempo até a ação entre grupos comparáveis; melhorar atribuição para distinguir origens e identificar se as pessoas chegaram ao destino pretendido."
          ]
        }
      ],
      "flow": [
        "Divulgação do Creator",
        "Fã chega com intenção",
        "Cadastro",
        "Retorno ao Creator ou descoberta",
        "Primeira ação relevante"
      ],
      "artifact": {
        "title": "Matriz de evidência e ação (adaptação de portfólio)",
        "headers": [
          "Sinal de pesquisa",
          "Intervenção proposta"
        ],
        "rows": [
          [
            "Chegada vinculada a um Creator",
            "Oferecer destino direto e reconhecível"
          ],
          [
            "Ausência de primeira interação",
            "Explicar próxima ação útil no onboarding"
          ],
          [
            "Interação concentrada em um Creator",
            "Explorar sugestões pertinentes depois da primeira interação"
          ],
          [
            "Atribuição incompleta",
            "Registrar origem e destino para análises futuras"
          ]
        ]
      },
      "example": {
        "title": "Linguagem ilustrativa para onboarding",
        "before": "Boas-vindas! Explore a plataforma.",
        "after": "Encontre o Creator que você veio seguir.",
        "why": "Reconectar a primeira ação à intenção original. Exemplo de proposta, não resultado de experimento."
      }
    }
  },
  "flamus-creator-personas": {
    "en": {
      "role": "Cross-functional Product research synthesis; a Product lead is named as responsible. The case demonstrates content and marketing applications of the framework, not new field research by the portfolio author.",
      "sections": [
        {
          "title": "Evidence-based segmentation",
          "body": [
            "The study reorganizes existing creator interviews, market material, product and social signals and competitor references into an ideal customer profile and five proto-personas. It emphasizes that an ICP is a prioritization filter, not a fictional biography. Personas represent patterns of motivations, behavior, needs and obstacles rather than interchangeable demographic stereotypes.",
            "The framework evaluates behavior, knowledge and growth opportunity. An existing community or direct-support behavior can indicate readiness; understanding the model indicates what education may be needed; potential indicates an opportunity rather than a guarantee. Some proto-personas remain explicitly hypothetical."
          ]
        },
        {
          "title": "Translating strategy into communications",
          "body": [
            "Segmenting by readiness changes content strategy. Creators who already manage a community may need clear migration and operational guidance; those who are exploring direct support may need educational resources, onboarding and explanation of realistic milestones. The study connects persona evidence to Partnerships, Marketing-Growth and Product recommendations.",
            "An effective content system should therefore maintain a common brand while adapting message emphasis to the audience’s actual stage and question. Useful validation would examine whether the segment is understood, the message addresses an evidenced barrier and the suggested action matches the product."
          ]
        }
      ],
      "flow": [
        "Existing evidence",
        "Behavior, knowledge and potential",
        "ICP prioritization",
        "Proto-personas",
        "Channel and product recommendations"
      ],
      "artifact": {
        "title": "ICP framework (portfolio summary)",
        "headers": [
          "Dimension",
          "Content implication"
        ],
        "rows": [
          [
            "Behavior",
            "Match the message to existing practices"
          ],
          [
            "Knowledge",
            "Explain value and terminology at the right depth"
          ],
          [
            "Potential",
            "Frame opportunity without guaranteeing growth"
          ],
          [
            "Pain point",
            "Address a documented operational or educational need"
          ]
        ]
      },
      "example": {
        "title": "Illustrative segmented messaging",
        "before": "Start your community today.",
        "after": "Already manage a community? Explore how to bring your members together.",
        "why": "Use a message that reflects the creator’s current behavior rather than assume a universal starting point."
      }
    },
    "pt": {
      "role": "Síntese multidisciplinar de pesquisa de Produto, com liderança de Produto identificada como responsável. O case demonstra aplicações do framework em conteúdo e marketing, não autoria de uma nova pesquisa de campo.",
      "sections": [
        {
          "title": "Segmentação fundamentada em evidências",
          "body": [
            "O estudo reorganiza entrevistas existentes com Creators, materiais de mercado, sinais de produto e redes sociais e referências de concorrentes em um ICP e cinco protopersonas. Reforça que um ICP é um filtro de priorização, não uma biografia fictícia. Personas sintetizam motivações, comportamento, necessidades e obstáculos, em vez de estereótipos demográficos intercambiáveis.",
            "O framework avalia comportamento, conhecimento e oportunidade de crescimento. Uma comunidade existente ou práticas de apoio direto sinalizam aderência; compreender o modelo indica o que precisa de educação; potencial aponta oportunidade, não garantia. Algumas protopersonas permanecem explicitamente hipotéticas."
          ]
        },
        {
          "title": "Tradução da estratégia em comunicação",
          "body": [
            "Segmentar por maturidade muda a estratégia de conteúdo. Creators que já administram comunidade podem precisar de orientações de migração e operação; quem está explorando apoio direto pode precisar de recursos educativos, onboarding e explicação de objetivos realistas. O estudo conecta evidência de personas a recomendações de Partnerships, Marketing-Growth e Produto.",
            "Um sistema de conteúdo deve manter uma marca comum, adaptando ênfase da mensagem à etapa e à dúvida reais do público. Uma validação útil investigaria se a segmentação é compreensível, se a mensagem atende a uma barreira evidenciada e se a ação sugerida corresponde ao produto."
          ]
        }
      ],
      "flow": [
        "Evidência existente",
        "Comportamento, conhecimento e potencial",
        "Priorização de ICP",
        "Protopersonas",
        "Recomendações por canal e produto"
      ],
      "artifact": {
        "title": "Framework de ICP (síntese de portfólio)",
        "headers": [
          "Dimensão",
          "Implicação de conteúdo"
        ],
        "rows": [
          [
            "Comportamento",
            "Alinhar a mensagem a práticas existentes"
          ],
          [
            "Conhecimento",
            "Explicar valor e terminologia na profundidade certa"
          ],
          [
            "Potencial",
            "Apresentar oportunidade sem garantir crescimento"
          ],
          [
            "Dor",
            "Responder a uma necessidade operacional ou educacional documentada"
          ]
        ]
      },
      "example": {
        "title": "Mensagem segmentada ilustrativa",
        "before": "Comece sua comunidade hoje.",
        "after": "Já administra uma comunidade? Conheça formas de reunir quem apoia seu trabalho.",
        "why": "A mensagem reflete o comportamento atual do Creator em vez de presumir um ponto de partida universal."
      }
    }
  },
  "flamus-activation-campaign": {
    "en": {
      "role": "Lifecycle and growth campaign documentation. The source is a short executive version and does not establish full individual attribution or results for the second phase.",
      "sections": [
        {
          "title": "From short-term activity to long-term value",
          "body": [
            "The campaign is structured into three phases: reactivation, monetization and sustainability. Its first phase focuses on publishing and returning to the platform. The second connects creator activity to paid memberships, and the post-campaign period considers retention and recurrence.",
            "The strategic premise is that reactivation is a means rather than the end objective. A creator who participates in a campaign but does not develop lasting value cannot be evaluated only by participation or incentive spending. The communication should clarify the desired action and the intended next stage."
          ]
        },
        {
          "title": "Measurement architecture",
          "body": [
            "The executive overview separates actual measurements, targets, simulations and pending data. The proposed second-phase dashboard includes creators eligible, reached, publishing and monetizing, as well as first-time monetization and new paying members. This separation prevents a financial simulation from being mistaken for a forecast or achieved result.",
            "Post-campaign assessment should look at recurrence and engagement rather than only the immediate campaign period. The source reports no second-phase results at the time of the document; confidential incentive terms and internal numbers are deliberately omitted."
          ]
        }
      ],
      "flow": [
        "Reactivate",
        "Publish",
        "Mobilize community",
        "Acquire paying members",
        "Assess retention"
      ],
      "artifact": {
        "title": "Campaign KPI architecture (no internal figures)",
        "headers": [
          "Stage",
          "Primary measurement question"
        ],
        "rows": [
          [
            "Reactivation",
            "Did targeted creators return and publish?"
          ],
          [
            "Activation",
            "Did active creators move toward a meaningful outcome?"
          ],
          [
            "Monetization",
            "Did creators gain paid memberships or monetize for the first time?"
          ],
          [
            "Sustainability",
            "Did paid members renew and communities remain engaged?"
          ],
          [
            "Data status",
            "Is each metric measured, targeted, simulated or pending?"
          ]
        ]
      },
      "example": {
        "title": "Illustrative campaign framing",
        "before": "Join the campaign and earn more.",
        "after": "Take the next step: invite your community to become paying members.",
        "why": "Tie the call to action to the intended behavior. The example does not represent a published campaign message or guarantee revenue."
      }
    },
    "pt": {
      "role": "Documentação de campanha de Growth e ciclo de vida. A fonte é uma versão executiva curta e não estabelece atribuição individual completa nem resultados da segunda fase.",
      "sections": [
        {
          "title": "Da atividade de curto prazo ao valor de longo prazo",
          "body": [
            "A campanha se organiza em três fases: reativação, monetização e sustentabilidade. A primeira prioriza publicação e retorno à plataforma. A segunda conecta atividade de Creators a planos pagos, e o período pós-campanha considera retenção e recorrência.",
            "A premissa estratégica é que reativação é meio, não objetivo final. A participação de um Creator sem geração de valor duradouro não deve ser avaliada apenas pela participação ou consumo de incentivo. A comunicação precisa esclarecer a ação esperada e a próxima etapa desejada."
          ]
        },
        {
          "title": "Arquitetura da mensuração",
          "body": [
            "A visão executiva separa medidas efetivas, metas, simulações e dados pendentes. O painel proposto para a segunda fase inclui Creators elegíveis, impactados, que publicaram e monetizaram, além da primeira monetização e de novos membros pagantes. Essa distinção evita interpretar simulação financeira como previsão ou resultado alcançado.",
            "A avaliação pós-campanha deve acompanhar recorrência e engajamento, não apenas o período imediato. A fonte não apresenta resultados da segunda fase à data do documento; termos confidenciais de incentivo e números internos foram omitidos."
          ]
        }
      ],
      "flow": [
        "Reativar",
        "Publicar",
        "Mobilizar comunidade",
        "Atrair membros pagantes",
        "Avaliar retenção"
      ],
      "artifact": {
        "title": "Arquitetura de KPIs (sem números internos)",
        "headers": [
          "Etapa",
          "Pergunta principal de mensuração"
        ],
        "rows": [
          [
            "Reativação",
            "Creators impactados retornaram e publicaram?"
          ],
          [
            "Ativação",
            "Creators ativos avançaram para um resultado significativo?"
          ],
          [
            "Monetização",
            "Creators conquistaram planos pagos ou monetizaram pela primeira vez?"
          ],
          [
            "Sustentabilidade",
            "Membros renovaram e comunidades permaneceram engajadas?"
          ],
          [
            "Status do dado",
            "A métrica é medida, meta, simulação ou pendência?"
          ]
        ]
      },
      "example": {
        "title": "Abordagem ilustrativa de campanha",
        "before": "Participe da campanha e ganhe mais.",
        "after": "Dê o próximo passo: convide sua comunidade a fazer parte de um plano pago.",
        "why": "Associar o CTA ao comportamento esperado. O exemplo não representa texto publicado nem promessa de receita."
      }
    }
  }
};
CASES.forEach(c=>{if(CASE_DEPTH[c.id])c.detail=CASE_DEPTH[c.id]});
