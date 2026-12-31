/* V43 — role-based recruiter evidence explorer. Uses existing public profile resources. */
const evdTitle=()=>stL('Recruiter view','Visão para recrutamento');
const evdKind=k=>k==='case'?stL('Professional case','Case profissional'):stL('Independent demonstration','Demonstração independente');
const evdRole=id=>PF_PATHS.find(p=>p.id===id);
const evdNormalize=value=>String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function evdRecords(roleId='all'){
  const records=new Map();
  for(const role of PF_PATHS){
    if(roleId!=='all'&&role.id!==roleId)continue;
    for(const resource of role.resources){
      let record=records.get(resource.route);
      if(!record){
        record={route:resource.route,title:resource.title,desc:resource.desc,kind:resource.kind,roles:[],skills:[]};
        records.set(resource.route,record);
      }
      record.roles.push(role);
      record.skills.push(...role.skills);
    }
  }
  return [...records.values()].sort((a,b)=>(a.kind==='case'?0:1)-(b.kind==='case'?0:1)||stT(a.title).localeCompare(stT(b.title),lang));
}
function evdFilter(records,kind,query){
  const tokens=evdNormalize(query).split(/\s+/).filter(Boolean);
  return records.filter(r=>{
    if(kind!=='all'&&r.kind!==kind)return false;
    const searchable=evdNormalize([stT(r.title),stT(r.desc),r.title.en,r.title.pt,r.desc.en,r.desc.pt,...r.roles.flatMap(p=>[p.title.en,p.title.pt]),...r.skills,evdKind(r.kind)].join(' '));
    return tokens.every(token=>searchable.includes(token));
  });
}
function evdLink(roleId=''){
 const href='#evidence'+(evdRole(roleId)?'/'+roleId:'');
 return `<section class="evd-cross"><div><h2>${evdTitle()}</h2><p>${stL('Filter documented professional cases and independent demonstrations by relevant expertise.','Filtre cases profissionais documentados e demonstrações independentes por área de atuação.')}</p></div><a class="cta" href="${esc(href)}">${stL('Explore evidence','Explorar evidências')} →</a></section>`;
}
function evdPage(id){
  const role=evdRole(id),active=role?.id||'all';
  const options=PF_PATHS.map(p=>`<option value="${esc(p.id)}" ${p.id===active?'selected':''}>${esc(stT(p.title))}</option>`).join('');
  return `<article class="evd-page">
  <div class="eyebrow">${stL('Professional portfolio','Portfólio profissional')}</div>
  <h1>${evdTitle()}</h1>
  <p class="lead">${stL('Find relevant work by area, evidence type or keyword. Professional cases and independent demonstrations are clearly identified.','Encontre trabalhos relevantes por área, tipo de evidência ou palavra-chave. Cases profissionais e demonstrações independentes são identificados separadamente.')}</p>
  <div class="evd-person"><div><h2>${esc(PF_NAME)}</h2><p>${esc(stT(PF_HEADLINE))}</p></div><div class="evd-person-actions"><a class="cta" href="#profile">${stL('Full profile','Perfil completo')}</a><a class="cta" href="${esc(PF_LINKEDIN)}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></div></div>
  <form class="evd-filters" id="evd-filters" role="search" aria-label="${stL('Filter portfolio evidence','Filtrar evidências do portfólio')}">
  <div><label for="evd-role">${stL('Area of expertise','Área de atuação')}</label><select id="evd-role"><option value="all">${stL('All areas','Todas as áreas')}</option>${options}</select></div>
  <div><label for="evd-kind">${stL('Evidence type','Tipo de evidência')}</label><select id="evd-kind"><option value="all">${stL('All types','Todos os tipos')}</option><option value="case">${evdKind('case')}</option><option value="demo">${evdKind('demo')}</option></select></div>
  <div class="evd-search"><label for="evd-query">${stL('Search evidence','Buscar evidências')}</label><input type="search" id="evd-query" placeholder="${stL('E.g. RAG, design system, training','Ex.: RAG, design system, treinamento')}"></div>
  <button type="button" class="evd-reset" id="evd-reset">${stL('Clear filters','Limpar filtros')}</button>
  </form>
  <section id="evd-role-context" aria-label="${stL('Selected expertise','Área selecionada')}"></section>
  <div class="evd-totals"><div><strong id="evd-total">0</strong><span>${stL('Matching evidence items','Evidências encontradas')}</span></div><div><strong id="evd-case-count">0</strong><span>${stL('Professional cases','Cases profissionais')}</span></div><div><strong id="evd-demo-count">0</strong><span>${stL('Independent demonstrations','Demonstrações independentes')}</span></div></div>
  <p id="evd-status" role="status" aria-live="polite" class="evd-status"></p>
  <section class="evd-results" id="evd-results" aria-label="${stL('Evidence results','Resultados de evidências')}"></section>
  <p class="portfolio-note">${stL('Professional cases describe documented contributions and scope; demonstrations are original portfolio exercises, not claims of client delivery or measured business impact.','Cases profissionais descrevem contribuições e escopo documentados; demonstrações são exercícios autorais do portfólio, não alegações de entregas a clientes ou impacto de negócio mensurado.')}</p>
  </article>`;
}
function evdCard(record){
 const tags=record.roles.map(p=>`<span>${esc(stT(p.title))}</span>`).join('');
 return `<article class="evd-record"><div><p class="evd-kind" data-kind="${esc(record.kind)}">${evdKind(record.kind)}</p><h3><a href="#${esc(record.route)}">${esc(stT(record.title))}</a></h3><p class="evd-desc">${esc(stT(record.desc))}</p><div class="evd-tags" aria-label="${stL('Relevant areas','Áreas relacionadas')}">${tags}</div></div><a class="evd-open" href="#${esc(record.route)}" aria-label="${esc(stL('Open ','Abrir ')+stT(record.title))}">${stL('Open','Abrir')} →</a></article>`;
}
function evdSetRoleHash(role){
 const url=new URL(location.href);url.hash=role==='all'?'evidence':'evidence/'+role;
 // Preserve locale and use a shareable role-specific URL without rerendering the form.
 history.replaceState(history.state,'',url);
 window.dispatchEvent(new Event('vanilla:route-replaced'));
}
function evdBind(id){
 const form=document.getElementById('evd-filters');
 const role=document.getElementById('evd-role'),kind=document.getElementById('evd-kind'),query=document.getElementById('evd-query');
 const results=document.getElementById('evd-results'),context=document.getElementById('evd-role-context');
 const status=document.getElementById('evd-status');
 if(!form||!role||!kind||!query||!results||!context||!status)return;
 role.value=evdRole(id)?.id||'all';
 function update(){
   const selected=evdRole(role.value);
   const records=evdFilter(evdRecords(role.value),kind.value,query.value);
   const cases=records.filter(r=>r.kind==='case').length;
   const demos=records.length-cases;
   document.getElementById('evd-total').textContent=String(records.length);
   document.getElementById('evd-case-count').textContent=String(cases);
   document.getElementById('evd-demo-count').textContent=String(demos);
   context.innerHTML=selected?`<div class="evd-role-context"><h2>${esc(stT(selected.title))}</h2><p>${esc(stT(selected.summary))}</p><div class="evd-tags">${selected.skills.map(s=>`<span>${esc(s)}</span>`).join('')}</div><a class="publication-link" href="#profile/${esc(selected.id)}">${stL('Open role profile','Abrir perfil da área')} →</a></div>`:'';
   status.textContent=records.length?stL(records.length+' matching results',records.length+' resultados encontrados'):stL('No matching evidence. Try a different keyword or clear the filters.','Nenhuma evidência correspondente. Tente outra palavra-chave ou limpe os filtros.');
   results.innerHTML=records.map(evdCard).join('');
 }
 form.addEventListener('submit',e=>{e.preventDefault();update()});
 role.addEventListener('change',()=>{evdSetRoleHash(role.value);update()});
 kind.addEventListener('change',update);
 query.addEventListener('input',update);
 document.getElementById('evd-reset').addEventListener('click',()=>{role.value='all';kind.value='all';query.value='';evdSetRoleHash('all');update();role.focus()});
 update();
}
