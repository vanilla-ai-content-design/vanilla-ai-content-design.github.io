/* V41 — bilingual, first-visit portfolio tour. No analytics or account data. */
(() => {
  'use strict';
  const STORAGE_KEY='vanilla-tour-v1-seen';
  const steps=[
    {route:'profile',en:{title:'Start here: my profile',body:'Get to know my professional background, areas of expertise and selected work organized by career path.'},pt:{title:'Comece por aqui: meu perfil',body:'Conheça minha trajetória profissional, especialidades e trabalhos selecionados por área de atuação.'}},
    {route:'work',en:{title:'Explore my professional work',body:'See project context, decisions, deliverables and case studies. Independent demonstrations are identified separately.'},pt:{title:'Conheça meus projetos',body:'Explore o contexto, as decisões, as entregas e os cases de projetos. As demonstrações independentes são identificadas separadamente.'}},
    {route:'expertise',en:{title:'Find an area of expertise',body:'Explore content design, conversational AI, research, governance, automation, accessibility and other disciplines.'},pt:{title:'Explore minhas especialidades',body:'Conheça Content Design, IA conversacional, pesquisa, governança, automação, acessibilidade e outras áreas.'}},
    {route:'docs',en:{title:'Go deeper with documentation',body:'Browse technical guides, methods, API documentation and practical writing frameworks.'},pt:{title:'Aprofunde-se na documentação',body:'Encontre guias técnicos, métodos, documentação de APIs e frameworks práticos de escrita.'}},
    {route:'articles',en:{title:'Read my articles',body:'Discover publications about language, AI, intelligent interfaces and content systems.'},pt:{title:'Conheça meus artigos',body:'Leia publicações sobre linguagem, IA, interfaces inteligentes e sistemas de conteúdo.'}},
    {route:'playground',en:{title:'Try the AI Playground',body:'Interact with simulators, prompt templates, content patterns and practical AI labs. Explore how the systems behave.'},pt:{title:'Experimente o AI Playground',body:'Interaja com simuladores, templates de prompts, padrões de conteúdo e laboratórios práticos de IA. Explore como os sistemas se comportam.'}},
    {route:'answers',en:{title:'See how I approach challenges',body:'Explore my approaches to interview questions, adapted scenarios and realistic practice prompts.'},pt:{title:'Veja como eu abordo desafios',body:'Explore minhas abordagens a perguntas de entrevista, cenários adaptados e exercícios de preparação profissional.'}},
    {route:'search',en:{title:'Find exactly what you need',body:'Looking for a specific topic, skill or project? Search across the portfolio in English or Portuguese.'},pt:{title:'Encontre exatamente o que procura',body:'Procura um assunto, uma competência ou um projeto específico? Busque no portfólio em inglês ou português.'}}
  ];
  const rootApp=Boolean(document.querySelector('#view'));
  const actionBar=document.querySelector('.page-actions');
  if(!actionBar)return;
  const locale=()=>document.documentElement.lang.toLowerCase().startsWith('pt')?'pt':'en';
  const tr=(en,pt)=>locale()==='pt'?pt:en;
  let visitedThisPage=false,stepIndex=0,active=false,opener=null,lastFrame=0,returnScroll={x:0,y:0};
  function seen(){
    if(visitedThisPage)return true;
    try{if(localStorage.getItem(STORAGE_KEY)==='1')return true;}catch(_){}
    try{if(sessionStorage.getItem(STORAGE_KEY)==='1')return true;}catch(_){}
    return false;
  }
  function remember(){
    visitedThisPage=true;
    try{localStorage.setItem(STORAGE_KEY,'1');}catch(_){}
    try{sessionStorage.setItem(STORAGE_KEY,'1');}catch(_){}
  }
  const replay=document.createElement('button');
  replay.type='button';replay.className='page-tour';
  replay.innerHTML='<span aria-hidden="true">?</span> <span class="vt-replay-label"></span>';
  actionBar.insertBefore(replay,actionBar.querySelector('.page-share'));
  const welcome=document.createElement('aside');
  welcome.className='vt-welcome';welcome.hidden=true;
  welcome.setAttribute('role','region');welcome.setAttribute('aria-labelledby','vt-welcome-title');
  welcome.innerHTML='<h2 id="vt-welcome-title"></h2><p id="vt-welcome-description"></p><div class="vt-welcome-actions"><button type="button" id="vt-start" class="vt-primary"></button><button type="button" id="vt-later" class="vt-secondary"></button></div>';
  document.body.appendChild(welcome);
  const dialog=document.createElement('dialog');
  dialog.className='vt-dialog';
  dialog.setAttribute('aria-labelledby','vt-title');dialog.setAttribute('aria-describedby','vt-description');
  dialog.innerHTML='<div class="vt-spotlight" aria-hidden="true"></div><section class="vt-panel"><div class="vt-top"><p id="vt-count" role="status" aria-live="polite"></p><button type="button" id="vt-skip" class="vt-secondary"></button></div><progress id="vt-progress" value="1" max="8"></progress><h2 id="vt-title" tabindex="-1"></h2><p id="vt-description"></p><button type="button" id="vt-open" class="vt-open-link"></button><div class="vt-button-row"><button type="button" id="vt-prev" class="vt-secondary"></button><button type="button" id="vt-next" class="vt-primary"></button></div></section>';
  document.body.appendChild(dialog);
  const el=id=>document.getElementById(id);
  const panel=dialog.querySelector('.vt-panel'),spotlight=dialog.querySelector('.vt-spotlight');
  const narrow=()=>window.innerWidth<=640;
  const targetFor=()=>document.querySelector('header nav a[href="#'+steps[stepIndex].route+'"]');
  function labelStatic(){
    replay.querySelector('.vt-replay-label').textContent='Tour';
    replay.setAttribute('aria-label',tr('Take the guided tour','Fazer o tour guiado'));
    replay.title=tr('Take the guided tour','Fazer o tour guiado');
    el('vt-welcome-title').textContent=tr('First visit? Start here.','Primeira visita? Comece por aqui.');
    el('vt-welcome-description').textContent=tr('Take a quick tour of the portfolio to find projects, expertise, articles and interactive labs. You can skip it and return whenever you like.','Faça um tour pelo portfólio para encontrar projetos, especialidades, artigos e laboratórios interativos. Você pode pular e voltar quando quiser.');
    el('vt-start').textContent=tr('Start the tour','Começar o tour');
    el('vt-later').textContent=tr('Not now','Agora não');
  }
  function updateStep(){
    const data=steps[stepIndex][locale()];
    el('vt-count').textContent=tr('Step ','Etapa ')+(stepIndex+1)+tr(' of ',' de ')+steps.length;
    el('vt-progress').max=steps.length;
    el('vt-progress').value=stepIndex+1;
    el('vt-progress').setAttribute('aria-label',tr('Tour progress','Progresso do tour'));
    el('vt-title').textContent=data.title;
    el('vt-description').textContent=data.body;
    el('vt-prev').textContent=tr('← Previous','← Anterior');
    el('vt-prev').disabled=stepIndex===0;
    el('vt-next').textContent=stepIndex===steps.length-1?tr('Finish','Concluir'):tr('Next →','Próximo →');
    el('vt-skip').textContent=tr('Skip tour','Pular tour');
    el('vt-open').textContent=tr('Explore this section →','Explorar esta seção →');
  }
  function layout(){
    if(!active)return;
    const target=targetFor(),vw=window.innerWidth,vh=window.innerHeight;
    const box=target?.getBoundingClientRect();
    const padding=8;
    if(box && box.width && box.height && box.bottom>0 && box.top<vh){
      const left=Math.max(3,box.left-padding),top=Math.max(3,box.top-padding);
      const right=Math.min(vw-3,box.right+padding),bottom=Math.min(vh-3,box.bottom+padding);
      spotlight.hidden=false;
      Object.assign(spotlight.style,{left:left+'px',top:top+'px',width:Math.max(1,right-left)+'px',height:Math.max(1,bottom-top)+'px'});
    }else spotlight.hidden=true;
    // Use the docked card on phones. On desktop, anchor beside the highlighted navigation item.
    panel.style.top='';panel.style.bottom='';panel.style.left='';panel.style.right='';panel.style.maxHeight='';
    if(narrow()){panel.style.left='12px';panel.style.right='12px';}
    const ph=panel.offsetHeight,pw=panel.offsetWidth;
    const visible=box&&!spotlight.hidden;
    if(narrow()){
      const above=visible?box.top-24:0,below=visible?vh-box.bottom-24:vh-24;
      if(visible&&below<ph&&above>below){
        panel.style.top='max(12px, env(safe-area-inset-top))';
        if(above>=150)panel.style.maxHeight=above+'px';
      }else{
        panel.style.bottom='max(12px, env(safe-area-inset-bottom))';
        if(visible&&below>=150)panel.style.maxHeight=below+'px';
      }
    }else{
      const px=Math.max(16,Math.min(vw-pw-16,visible?box.left+box.width/2-pw/2:(vw-pw)/2));
      const below=visible?box.bottom+18:(vh-ph)/2;
      const above=visible?box.top-ph-18:below;
      const py=below+ph<=vh-16?Math.max(16,below):above>=16?above:Math.max(16,vh-ph-16);
      panel.style.left=px+'px';panel.style.top=py+'px';
    }
  }
  function queueLayout(){if(lastFrame)cancelAnimationFrame(lastFrame);lastFrame=requestAnimationFrame(()=>{lastFrame=0;layout();});}
  function displayStep(focus=true){
    updateStep();
    const target=targetFor();
    if(target){target.scrollIntoView({block:'center',inline:'nearest',behavior:'auto'});}
    layout();queueLayout();
    if(focus)el('vt-title').focus({preventScroll:true});
  }
  function closeTour(restore=true){
    if(!active)return;
    active=false;remember();
    if(lastFrame){cancelAnimationFrame(lastFrame);lastFrame=0;}
    if(dialog.open && typeof dialog.close==='function')dialog.close();
    else dialog.removeAttribute('open');
    document.body.classList.remove('vt-tour-active');
    if(restore){
      window.scrollTo({left:returnScroll.x,top:returnScroll.y,behavior:'auto'});
      const focusTo=opener?.isConnected&&!opener.closest('[hidden]')?opener:replay;
      focusTo.focus({preventScroll:true});
    }
    opener=null;
  }
  function startTour(trigger){
    remember();welcome.hidden=true;
    if(!rootApp){
      location.assign('/?lang='+locale()+'&tour=1#home');
      return;
    }
    if(active)return;
    stepIndex=0;opener=trigger||replay;returnScroll={x:window.scrollX||0,y:window.scrollY||0};active=true;
    // Scroll before opening to keep every highlighted menu item visible on narrow screens.
    targetFor()?.scrollIntoView({block:'center',inline:'nearest',behavior:'auto'});
    document.body.classList.add('vt-tour-active');
    if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
    displayStep();
  }
  el('vt-start').addEventListener('click',()=>startTour(el('vt-start')));
  el('vt-later').addEventListener('click',()=>{remember();welcome.hidden=true;replay.focus({preventScroll:true});});
  replay.addEventListener('click',()=>startTour(replay));
  el('vt-skip').addEventListener('click',()=>closeTour());
  el('vt-prev').addEventListener('click',()=>{if(stepIndex>0){stepIndex--;displayStep();}});
  el('vt-next').addEventListener('click',()=>{if(stepIndex===steps.length-1){closeTour();return;}stepIndex++;displayStep();});
  el('vt-open').addEventListener('click',()=>{const route=steps[stepIndex].route;closeTour(false);location.hash=route;document.getElementById('main')?.focus({preventScroll:true});});
  dialog.addEventListener('cancel',event=>{event.preventDefault();closeTour();});
  dialog.addEventListener('keydown',event=>{
    if(event.key==='Escape'){event.preventDefault();closeTour();return;}
    if(event.key!=='Tab'||typeof dialog.showModal==='function')return;
    // Focus loop for environments where the native modal method is unavailable.
    const controls=[...dialog.querySelectorAll('button:not(:disabled)')];
    if(!controls.length)return;
    const first=controls[0],last=controls[controls.length-1];
    if(event.shiftKey&&(document.activeElement===first||document.activeElement===el('vt-title'))){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  });
  window.addEventListener('resize',queueLayout);
  window.addEventListener('scroll',queueLayout,{passive:true});
  window.addEventListener('hashchange',()=>{if(active)closeTour(false);});
  window.visualViewport?.addEventListener('resize',queueLayout);
  new MutationObserver(()=>{labelStatic();if(active)displayStep(false);}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  labelStatic();
  const launchUrl=new URL(location.href);
  const requested=rootApp&&launchUrl.searchParams.get('tour')==='1';
  if(requested){
    launchUrl.searchParams.delete('tour');history.replaceState(history.state,'',launchUrl.href);
    startTour(replay);
  }else if(!seen())welcome.hidden=false;
})();
