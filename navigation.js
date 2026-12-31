/* V39: persistent return navigation, page sharing and authorship attribution. */
(() => {
  'use strict';

  const AUTHOR = 'Marianna Marcinichen Garcia';
  const SITE = 'Vanilla AI Content Design';
  const YEAR = '2026';
  const main = document.querySelector('main');
  if (!main) return;
  const isPT = () => document.documentElement.lang.toLowerCase().startsWith('pt');
  const text = (en, pt) => isPT() ? pt : en;
  const primaryParents = {
    'architecture':'playground', 'prompts':'playground', 'design-system':'playground',
    'visual-work':'work', 'creative':'work',
    'developer':'docs', 'docops':'docs',
    'marketing':'expertise', 'content-design':'expertise', 'seo':'expertise',
    'learning':'expertise', 'linguistics':'expertise', 'evaluation':'expertise',
    'agentic':'expertise', 'learningops':'expertise', 'studio':'expertise',
    'business':'expertise', 'voice':'expertise', 'executive':'expertise',
    'governance':'expertise', 'contentops':'expertise', 'knowledge-engineering':'expertise',
    'observability':'expertise', 'product-strategy':'expertise',
    'automation':'expertise', 'research':'expertise', 'accessibility':'expertise', 'about':'profile', 'evidence':'profile', 'impact':'expertise'
  };
  function landing(hash) {
    return '/?lang=' + (isPT()?'pt':'en') + '#' + hash;
  }
  const isSPA = () => Boolean(document.querySelector('#view'));
  function returnTarget() {
    if (isSPA()) {
      const parts = location.hash.replace(/^#/, '').split('/').filter(Boolean);
      const page = parts[0] || 'home';
      if (page === 'home') return null;
      return '#' + (parts.length > 1 ? page : (primaryParents[page] || 'home'));
    }
    const parts = location.pathname.split('/').filter(part=>part && part!=='index.html');
    if (parts[0]==='discovery') {
      return parts.length>2 ? '/discovery/'+(isPT()?'pt':'en')+'/' : landing('seo');
    }
    if (parts[0]==='articles') return landing('articles');
    if (parts[0]==='docs') return landing('docs');
    return landing('home');
  }
  function shareUrl() {
    const url = new URL(location.href);
    // Share the actual publication/hash, never a temporary cache-busting URL.
    url.search = '';
    if (isSPA()) {
      url.searchParams.set('lang',isPT()?'pt':'en');
      if (!url.hash || url.hash==='#home') url.hash='';
    }
    return url.href;
  }
  const attribution = () => '© '+YEAR+' '+AUTHOR+' · '+SITE;
  const icon = (path) => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');
    svg.setAttribute('width','18'); svg.setAttribute('height','18');
    svg.setAttribute('fill','none'); svg.setAttribute('stroke','currentColor');
    svg.setAttribute('stroke-width','1.8'); svg.setAttribute('stroke-linecap','round');
    svg.setAttribute('stroke-linejoin','round'); svg.setAttribute('aria-hidden','true');
    const line = document.createElementNS(svg.namespaceURI,'path');
    line.setAttribute('d',path); svg.appendChild(line);return svg;
  };
  const bar = document.createElement('nav');
  bar.className='page-actions'; bar.setAttribute('aria-label',text('Page actions','Ações da página'));
  const back = document.createElement('a');
  back.className='page-return';
  const backLabel=document.createElement('span');
  back.append(icon('M19 12H5m7-7-7 7 7 7'),backLabel);
  const share = document.createElement('button');
  share.type='button'; share.className='page-share';
  const shareLabel=document.createElement('span');
  share.append(icon('M12 16V3m-5 5 5-5 5 5M5 12v8h14v-8'),shareLabel);
  const feedback = document.createElement('p');
  feedback.className='page-share-feedback'; feedback.setAttribute('role','status'); feedback.hidden=true;
  const fallback = document.createElement('div');
  fallback.className='page-share-fallback'; fallback.hidden=true;
  const fallbackLabel=document.createElement('label');
  fallbackLabel.htmlFor='page-share-copy';
  const copyField=document.createElement('textarea');
  copyField.id='page-share-copy'; copyField.readOnly=true; copyField.rows=4;
  fallback.append(fallbackLabel,copyField);
  bar.append(back,share,feedback,fallback);
  main.prepend(bar);
  const footer=document.querySelector('footer');
  const copyright=document.createElement('small');
  copyright.className='portfolio-copyright';
  if(footer) footer.appendChild(copyright);
  function resetFeedback() {
    feedback.hidden=true;feedback.textContent='';
    fallback.hidden=true;copyField.value='';
  }
  function refresh() {
    const target=returnTarget();
    back.hidden=!target;
    if(target) back.href=target;
    backLabel.textContent=text('Back','Voltar');
    shareLabel.textContent=text('Share','Compartilhar');
    bar.setAttribute('aria-label',text('Page actions','Ações da página'));
    fallbackLabel.textContent=text('Copy the link and author credit:','Copie o link e o crédito de autoria:');
    copyright.textContent=attribution()+' · '+text('Original portfolio content.','Conteúdo autoral do portfólio.');
    resetFeedback();
  }
  function showMessage(message) {
    feedback.textContent=message;feedback.hidden=false;
  }
  async function copyText(payload) {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(payload);
        showMessage(text('Link and author credit copied!','Link e crédito de autoria copiados!'));
        return;
      } catch (_) {}
    }
    // Clipboard can be blocked in some embedded browsers: retain a selectable fallback.
    fallback.hidden=false;copyField.value=payload;
    copyField.focus();copyField.select();
    showMessage(text('Select and copy the text below.','Selecione e copie o texto abaixo.'));
  }
  share.addEventListener('click',async()=>{
    resetFeedback();
    const url=shareUrl();
    const title=(main.querySelector('h1')?.textContent || document.title || SITE).trim();
    const payload=title+'\n'+attribution()+'\n'+url;
    if (typeof navigator.share==='function') {
      try {
        await navigator.share({title,text:title+'\n'+attribution(),url});
        return;
      } catch(error) {
        if(error?.name==='AbortError')return;
      }
    }
    await copyText(payload);
  });
  refresh();
  window.addEventListener('hashchange',refresh);
  window.addEventListener('vanilla:route-replaced',refresh);
  // app.js switches the language without navigation; keep action labels in sync.
  new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
