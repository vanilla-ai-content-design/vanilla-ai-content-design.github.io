// Add new articles to ARTICLES. Each item has an id, category and translated content.
const AREAS=[
{id:'content',en:'Content design',pt:'Content design',de:'Strategy, systems, governance and accessibility.',dp:'Estratégia, sistemas, governança e acessibilidade.'},
{id:'conversation',en:'Conversational AI',pt:'IA conversacional',de:'Intent, interaction and conversational architecture.',dp:'Intenção, interação e arquitetura conversacional.'},
{id:'prompts',en:'Prompt engineering',pt:'Engenharia de prompts',de:'Instructions, behaviour and guardrails.',dp:'Instruções, comportamento e guardrails.'},
{id:'evaluation',en:'LLM evaluation',pt:'Avaliação de LLMs',de:'Response quality, linguistic evaluation and safety.',dp:'Qualidade de respostas, avaliação linguística e segurança.'},
{id:'knowledge',en:'Knowledge engineering',pt:'Engenharia do conhecimento',de:'Retrieval, knowledge bases and taxonomy.',dp:'Recuperação, bases de conhecimento e taxonomia.'},
{id:'operations',en:'Content operations',pt:'Operações de conteúdo',de:'Documentation, workflows and collaboration.',dp:'Documentação, processos e colaboração.'}];
const ARTICLES = [
  {
    id: "conversation-as-interface",
    category: "conversation",
    en: {
      title: "When conversation becomes the interface",
      summary: "The evolving role of Content Design in conversational AI.",
      paragraphs: [
        "When conversation becomes the interface, language is no longer a complementary element of the digital experience. It becomes the primary interaction mechanism.",
        "Content designers must move beyond interface copy and consider intent, context, conversational architecture and system behaviour.",
        "Designing conversational experiences requires defining how systems interpret requests, handle ambiguity, communicate uncertainty and recover from errors.",
        "The role of Content Design expands into a multidisciplinary practice connecting language, product, design and engineering."
      ]
    },
    pt: {
      title: "Quando a conversa se torna a própria interface",
      summary: "A transformação do papel do Content Design em experiências conversacionais.",
      paragraphs: [
        "Quando a conversa se torna a própria interface, a linguagem deixa de ser um elemento complementar da experiência digital e passa a ser seu principal mecanismo de interação.",
        "Content Design precisa ir além dos textos de interface e considerar intenção, contexto, arquitetura conversacional e comportamento do sistema.",
        "Desenhar experiências conversacionais exige definir como sistemas interpretam pedidos, tratam ambiguidades, comunicam incertezas e se recuperam de erros.",
        "Content Design se expande como uma prática multidisciplinar que conecta linguagem, produto, design e engenharia."
      ]
    }
  }
];

const DOCS=[];
