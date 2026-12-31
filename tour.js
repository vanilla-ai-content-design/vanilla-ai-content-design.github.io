/* V41: optional, bilingual guided portfolio journeys. */
(() => {
  'use strict';
  const view = document.getElementById('view');
  const main = document.getElementById('main');
  if (!view || !main) return;
  const tr = (en, pt) => document.documentElement.lang.toLowerCase().startsWith('pt') ? pt : en;
  const step = (hash, en, pt, de, dp) => ({ hash, title: [en, pt], description: [de, dp] });
  const paths = {
    overview: { title: ['Portfolio overview', 'Visão geral do portfólio'], description: ['Professional background, selected work and ways to explore.', 'Trajetória profissional, trabalhos selecionados e caminhos de exploração.'], steps: [
      step('profile','Meet Marianna','Conheça Marianna','Start with my professional trajectory, areas of expertise and tools.','Comece pela minha trajetória profissional, áreas de atuação e ferramentas.'),
      step('evidence','Find evidence relevant to your role','Encontre evidências relevantes para a vaga','Filter professional cases and independent demonstrations by expertise.','Filtre cases profissionais e demonstrações independentes por área de atuação.'),
      step('work','Check selected work','Conheça os trabalhos selecionados','Browse professional projects and the context behind each deliverable.','Explore projetos profissionais e o contexto de cada entrega.'),
      step('docs','Explore the knowledge hub','Explore a biblioteca de conhecimento','Find practical documentation and technical reference materials.','Encontre documentação prática e materiais técnicos de referência.'),
      step('playground','Try interactive demonstrations','Experimente as demonstrações interativas','Explore original portfolio labs and system demonstrations.','Explore laboratórios autorais e demonstrações de sistemas.'),
      step('answers','Read Marianna answers','Leia Marianna answers','Discover how I approach professional questions and technical decisions.','Descubra como abordo questões profissionais e decisões técnicas.'),
      step('expertise','Find your area of interest','Encontre sua área de interesse','Explore the wider collection of specialist frameworks.','Explore a coleção de frameworks especializados.')
    ]},
    content: { title: ['Content Design & UX Writing','Content Design e UX Writing'], description: ['Content systems, product interfaces and inclusive content.', 'Sistemas de conteúdo, interfaces de produto e conteúdo inclusivo.'], steps: [
      step('profile/content-design','Explore relevant experience','Explore experiências relevantes','Find professional cases and independent demonstrations relevant to product content.','Encontre cases profissionais e demonstrações independentes sobre conteúdo de produto.'),
      step('visual-work','Check interface and content decisions','Conheça decisões de interface e conteúdo','Browse visual case studies showing content in context.','Explore cases visuais que apresentam o conteúdo em contexto.'),
      step('design-system','Explore content patterns','Explore padrões de conteúdo','Review the original content design system and its reusable patterns.','Conheça o sistema de design de conteúdo autoral e seus padrões reutilizáveis.'),
      step('accessibility','Review accessibility and inclusive content','Conheça acessibilidade e conteúdo inclusivo','Try the evidence-based interface QA workbench.','Experimente a bancada de QA de interfaces baseada em evidências.'),
      step('contentops','Connect content to governance','Conecte conteúdo e governança','Explore content lifecycle and release readiness.','Explore o ciclo de vida do conteúdo e a prontidão para publicação.')
    ]},
    technical: { title: ['Technical Writing & Documentation','Technical Writing e Documentação'], description: ['API docs, knowledge management and documentation operations.', 'Documentação de APIs, gestão do conhecimento e operações de documentação.'], steps: [
      step('profile/technical-writing','Explore relevant documentation work','Explore trabalhos de documentação','Review role-specific cases and original portfolio demonstrations.','Conheça cases e demonstrações autorais relevantes para a área.'),
      step('developer','Visit the Developer Portal','Visite o Developer Portal','Explore API reference material, integration guidance and a request simulator.','Explore referências de API, guias de integração e um simulador de requisições.'),
      step('docops','Check documentation operations','Conheça operações de documentação','Discover content inventories, quality checks and release workflows.','Conheça inventários de conteúdo, verificações de qualidade e fluxos de publicação.'),
      step('knowledge-engineering','Explore knowledge engineering','Explore engenharia do conhecimento','Check how semantic structure supports retrieval and knowledge systems.','Confira como a estrutura semântica apoia a recuperação e os sistemas de conhecimento.')
    ]},
    ai: { title: ['Conversational AI & Prompt Engineering','IA Conversacional e Engenharia de Prompts'], description: ['Prompts, agents, architecture and AI evaluation.', 'Prompts, agentes, arquitetura e avaliação de IA.'], steps: [
      step('profile/ai-engineering','Explore AI experience','Explore experiências em IA','Review selected professional AI cases and independent demonstrations.','Conheça cases profissionais de IA e demonstrações independentes.'),
      step('architecture','Understand system architecture','Conheça a arquitetura de sistemas','Explore reference architectures for intelligent language systems.','Explore arquiteturas de referência para sistemas de linguagem inteligentes.'),
      step('prompts','Explore the prompt library','Explore a biblioteca de prompts','Review reusable prompt patterns and quality criteria.','Conheça padrões reutilizáveis de prompts e critérios de qualidade.'),
      step('agentic','Explore agentic systems','Explore sistemas agênticos','Check orchestration, tool contracts and state management in practice.','Conheça orquestração, contratos de ferramentas e gestão de estado na prática.'),
      step('evaluation','Evaluate system behavior','Avalie o comportamento de sistemas','Explore quality rubrics and evaluation workbenches.','Explore rubricas de qualidade e bancadas de avaliação.'),
      step('voice','Explore Voice AI','Explore IA de voz','Discover spoken interaction and conversational QA demonstrations.','Conheça interação por voz e demonstrações de QA conversacional.')
    ]},
    learning: { title: ['Instructional Design & AI Adoption','Design Instrucional e Adoção de IA'], description: ['Onboarding, learning operations and multimedia.', 'Onboarding, operações de aprendizagem e multimídia.'], steps: [
      step('profile/learning-design','Explore learning design experience','Explore experiências em design instrucional','Find learning, teaching and adoption examples.','Encontre exemplos de aprendizagem, ensino e adoção.'),
      step('learning','Explore learning journeys','Explore trilhas de aprendizagem','Review frameworks and original interactive courses.','Conheça frameworks e cursos interativos autorais.'),
      step('studio','Visit the learning studio','Visite o estúdio de aprendizagem','Explore multimedia learning, assessment and practice.','Explore aprendizagem multimídia, avaliação e prática.'),
      step('learningops','Connect learning to AI adoption','Conecte aprendizagem e adoção de IA','Explore role-based learning and performance consulting.','Explore aprendizagem por papel e consultoria de desempenho.')
    ]},
    linguistics: { title: ['Linguistics, Localization & LQA','Linguística, Localização e LQA'], description: ['Language quality, translation review and AI evaluation.', 'Qualidade linguística, revisão de tradução e avaliação de IA.'], steps: [
      step('profile/linguistics','Explore linguistic expertise','Explore a atuação em linguística','Find language quality and multilingual portfolio examples.','Encontre exemplos de qualidade linguística e conteúdo multilíngue.'),
      step('linguistics/lqa-review','Try the LQA workbench','Experimente a bancada de LQA','Review a synthetic bilingual translation exercise.','Revise um exercício sintético de tradução bilíngue.'),
      step('linguistics/subtitle-editor','Explore timed-text QA','Explore QA de legendas','Review an original timed-text editing demonstration.','Conheça uma demonstração autoral de edição de legendas.'),
      step('linguistics/llm-review','Explore LLM preference evaluation','Explore avaliação de preferência de LLMs','Compare model outputs against evidence.','Compare respostas de modelos com base em evidências.')
    ]},
    marketing: { title: ['Marketing, Growth & Search','Marketing, Growth e Busca'], description: ['Creative work, lifecycle content and discoverability.', 'Trabalhos criativos, conteúdo de ciclo de vida e descoberta.'], steps: [
      step('profile/marketing-growth','Explore marketing experience','Explore experiências em marketing','Find professional cases and original creative demonstrations.','Encontre cases profissionais e demonstrações criativas autorais.'),
      step('marketing','Explore marketing strategy','Explore estratégia de marketing','Discover lifecycle and editorial strategy frameworks.','Conheça frameworks de estratégia editorial e de ciclo de vida.'),
      step('creative','Check creative work','Conheça trabalhos criativos','Review original copy, briefs and communication concepts.','Conheça textos, briefs e conceitos de comunicação autorais.'),
      step('seo','Explore SEO, AEO & GEO','Explore SEO, AEO e GEO','Check how content discovery and search visibility are approached.','Conheça abordagens de descoberta de conteúdo e visibilidade em buscas.')
    ]},
    product: { title: ['Business Analysis & Product Strategy','Análise de Negócios e Estratégia de Produto'], description: ['Discovery, requirements, prioritization and product decisions.', 'Discovery, requisitos, priorização e decisões de produto.'], steps: [
      step('profile/business-analysis','Explore product and business experience','Explore experiências de produto e negócios','Review the focused professional profile and original demonstrations.','Conheça o perfil profissional temático e demonstrações autorais.'),
      step('research','Explore research and discovery','Explore pesquisa e discovery','Check evidence-linked synthesis and content recommendations.','Conheça síntese e recomendações de conteúdo vinculadas a evidências.'),
      step('business','Explore business analysis','Explore análise de negócios','Review requirements, traceability and prioritization demonstrations.','Conheça demonstrações de requisitos, rastreabilidade e priorização.'),
      step('product-strategy','Explore AI product strategy','Explore estratégia de produto com IA','Review an independent product case and experiment decisions.','Conheça um case independente de produto e decisões de experimentação.')
    ]}
  };
  const l = pair => tr(...pair);
  const currentHash = () => location.hash.slice(1) || 'home';
  const key = 'vanilla-tour-v41';
  let state = null;
  try {
    const saved = JSON.parse(sessionStorage.getItem(key) || 'null');
    if (saved && Object.hasOwn(paths, saved.path) && Number.isInteger(saved.index) && saved.index >= 0 && saved.index < paths[saved.path].steps.length) state = {path:saved.path, index:saved.index};
  } catch (_) {}
  const save = () => { try { sessionStorage.setItem(key, JSON.stringify(state)); } catch (_) {} };
  const activeStep = () => state ? paths[state.path].steps[state.index] : null;
  const isActive = () => activeStep()?.hash === currentHash() || (activeStep()?.hash === 'evidence' && currentHash().startsWith('evidence/'));
  const el = (tag, className, contents) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (contents !== undefined) node.textContent = contents;
    return node;
  };
  const button = (label, className, handler) => {
    const b = el('button', className, label); b.type = 'button'; b.addEventListener('click',handler); return b;
  };
  const panel = el('section', 'vt-panel');
  panel.hidden = true;
  panel.setAttribute('aria-labelledby','vt-step-title');
  main.insertBefore(panel,view);
  const dialog = el('dialog','vt-dialog');
  dialog.setAttribute('aria-labelledby','vt-dialog-title');
  document.body.append(dialog);
  let opener = null;
  let pendingFocus = false;
  let navigating = false;
  const closeDialog = (restore = true) => {
    if (dialog.open) dialog.close();
    if (restore && opener?.isConnected) opener.focus();
  };
  dialog.addEventListener('cancel', e => { e.preventDefault(); closeDialog(); });
  function go(index) {
    state.index = index; save(); pendingFocus = true; navigating = true;
    const hash = activeStep().hash;
    if (currentHash() === hash) { navigating = false; refresh(); }
    else location.hash = hash;
  }
  function start(path) {
    state = {path,index:0}; save(); closeDialog(false); go(0);
  }
  function stop() {
    state = null; save(); pendingFocus = false; refresh();
    document.querySelector('.vt-launch')?.focus();
  }
  function drawDialog() {
    dialog.replaceChildren();
    const top = el('div','vt-dialog-top');
    const title = el('h2','',tr('Start here','Comece por aqui')); title.id = 'vt-dialog-title';
    const close = button(tr('Close','Fechar'),'vt-link',()=>closeDialog());
    top.append(title,close);
    dialog.append(top,el('p','vt-intro',tr('Choose a guided journey based on what you want to learn about my work. You can leave at any time.','Escolha uma trilha guiada de acordo com o que deseja conhecer sobre meu trabalho. Você pode sair a qualquer momento.')));
    if (state) {
      const resume = button(tr('Resume: ','Continuar: ')+l(paths[state.path].title),'vt-primary',()=>{ closeDialog(false); go(state.index); });
      dialog.append(resume);
    }
    const list = el('div','vt-paths');
    for (const [id,path] of Object.entries(paths)) {
      const choice = button('', 'vt-choice',()=>start(id));
      choice.append(el('strong','',l(path.title)),el('span','',l(path.description)));
      list.append(choice);
    }
    dialog.append(list);
  }
  function choose(e) {
    opener = e?.currentTarget || document.activeElement;
    drawDialog();
    if (!dialog.open) dialog.showModal();
    dialog.querySelector('.vt-choice')?.focus();
  }
  function ensureLaunchers() {
    const bar = document.querySelector('.page-actions');
    if (bar && !bar.querySelector('.vt-launch')) {
      const launch = button('', 'vt-launch', choose);
      bar.insertBefore(launch,bar.querySelector('.page-share'));
    }
    const hero = view.querySelector('.hero .actions');
    if (currentHash()==='home' && hero && !hero.querySelector('.vt-home-start')) {
      hero.prepend(button('', 'cta vt-home-start', choose));
    }
    document.querySelectorAll('.vt-launch').forEach(b => {
      b.textContent = state && !isActive() ? tr('Resume tour','Continuar tour') : tr('Guided tour','Tour guiado');
      b.setAttribute('aria-haspopup','dialog');
    });
    view.querySelectorAll('.vt-home-start').forEach(b => {
      b.textContent = tr('Start here →','Comece por aqui →');
      b.setAttribute('aria-haspopup','dialog');
    });
  }
  let panelSignature = '';
  function drawPanel() {
    panel.hidden = !state || !isActive();
    if (panel.hidden) { panelSignature=''; panel.replaceChildren(); return; }
    const signature = state.path + ':' + state.index + ':' + document.documentElement.lang;
    if (signature === panelSignature) {
      if (pendingFocus) { pendingFocus=false; panel.querySelector('h2')?.focus({preventScroll:true}); }
      return;
    }
    panelSignature=signature;
    const path = paths[state.path], s = activeStep(), i = state.index, total = path.steps.length;
    panel.replaceChildren();
    const top = el('div','vt-panel-top');
    top.append(el('span','vt-path-name',l(path.title)),button(tr('End tour','Encerrar tour'),'vt-link',stop));
    const progress = el('progress','vt-progress'); progress.max = total; progress.value = i+1;
    progress.setAttribute('aria-label',tr('Tour progress','Progresso do tour'));
    const count = el('p','vt-count',tr('Step '+(i+1)+' of '+total,'Etapa '+(i+1)+' de '+total));
    const title = el('h2','',l(s.title)); title.id='vt-step-title'; title.tabIndex=-1;
    const controls = el('div','vt-controls');
    const prev = button(tr('Previous','Anterior'),'vt-secondary',()=>go(i-1)); prev.disabled = i===0;
    const next = button(i===total-1?tr('Finish tour','Concluir tour'):tr('Next section →','Próxima seção →'),'vt-primary',()=>i===total-1?stop():go(i+1));
    controls.append(prev,next);
    panel.append(top,progress,count,title,el('p','vt-description',l(s.description)),controls);
    if (pendingFocus) { pendingFocus=false; title.focus({preventScroll:true}); }
  }
  function refresh() { ensureLaunchers(); drawPanel(); }
  let queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    queueMicrotask(()=>{queued=false; if (!navigating) refresh();});
  }
  // app.js renders the view synchronously on hash changes and language switches.
  // Only direct-child mutations are observed, so launcher insertion cannot recurse.
  new MutationObserver(schedule).observe(view,{childList:true});
  new MutationObserver(()=>{schedule();if(dialog.open)drawDialog();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  window.addEventListener('hashchange',()=>{navigating=false;refresh();});
  refresh();
})();
