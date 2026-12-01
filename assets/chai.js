(() => {
  const hero = document.querySelector('#hero');
  const menu = document.createElement('dialog');
  menu.className = 'chai-menu';
  menu.setAttribute('aria-label', '포트폴리오 전체 메뉴');
  const items = [['PROFILE','현재','#profile','#78e6c0'],['EXPERIENCE','흔적','#experience','#9861ff'],['WORK','현장','#campaign','#82ec45'],['TOOLKIT','확장','#skills','#fb724f']];
  menu.innerHTML = '<button class="chai-close" aria-label="메뉴 닫기">×</button>' + items.map(([en,ko,id,color]) => '<a href="'+id+'" style="--chapter-color:'+color+'"><b>'+en+'</b><span>'+ko+' +</span></a>').join('') + '<a href="mailto:guswkd725@naver.com"><b>CONTACT</b><span>이메일 보내기 +</span></a>';
  document.body.append(menu);
  const toggle = document.createElement('button');
  toggle.className = 'chai-toggle'; toggle.setAttribute('aria-label','메뉴 열기'); toggle.setAttribute('aria-expanded','false');
  toggle.innerHTML = '<i></i><i></i><i></i>';
  document.body.append(toggle);
  const home = document.createElement('button');
  home.className='chai-home';home.type='button';home.setAttribute('aria-label','첫 화면으로 올라가기');
  home.innerHTML='<span aria-hidden="true">↑</span>';
  document.body.append(home);
  const topbar=document.createElement('nav');topbar.className='chai-topbar';topbar.setAttribute('aria-label','차이 화면 이동');
  topbar.append(home,toggle);document.body.append(topbar);
  const updateBar=()=>{
    const overview=hero.getBoundingClientRect().bottom<=87;
    topbar.classList.toggle('is-overview',overview);
    if(!overview)topbar.classList.remove('is-visible');
  };
  window.addEventListener('scroll',updateBar,{passive:true});
  window.addEventListener('pointermove',e=>{
    if(document.body.dataset.portfolioVersion!=='chai')return;
    topbar.classList.toggle('is-visible',topbar.classList.contains('is-overview')&&e.clientY<=87);
  },{passive:true});
  home.onclick=()=>{close();if(detail.open)detail.close();hero.scrollIntoView({behavior:'smooth',block:'start'});};
  hero.querySelectorAll('.hero-cell').forEach((cell,i)=>cell.style.setProperty('--chai-letter-delay',(0.7+i*0.13)+'s'));
  const close = () => { menu.close(); toggle.setAttribute('aria-expanded','false'); };
  toggle.onclick = () => { menu.showModal(); toggle.setAttribute('aria-expanded','true'); };
  menu.querySelector('button').onclick = close;
  menu.addEventListener('click', e => { if(e.target.closest('a')) close(); });
  menu.addEventListener('close', () => toggle.setAttribute('aria-expanded','false'));
  const rail = document.createElement('aside');
  rail.className = 'chai-identity';
  rail.innerHTML = '<strong>FIELD<br>TO IDEA</strong><p>언제나<br>현장이 답이다</p><img src="assets/chai-logo.png" alt="CHAI" width="138">';
  hero.prepend(rail);
  const finder = document.createElement('div'); finder.className = 'chai-finder';
  const questions = [['어떤 광고를 운영했나요?','#campaign'],['어떤 경험을 쌓았나요?','#experience'],['어떤 도구를 쓰나요?','#skills'],['강점과 보완점은 무엇인가요?','#profile']];
  finder.innerHTML = '<span class="chai-question-before" aria-hidden="true"></span><a class="chai-question"><span></span><b aria-hidden="true">⌕</b></a><span class="chai-question-after" aria-hidden="true"></span>';
  hero.append(finder);
  const hub = document.createElement('section');
  hub.className = 'chai-hub';
  hub.id = 'chai-overview';
  const columns = [
    ['WORK','캠페인 운영','프로젝트별 담당 업무와 운영 결과','#campaign','#83eb48'],
    ['PRIDE','강점과 보완점','광고 운영과 광고주 보고 경험','#profile','#77e8c2'],
    ['CAREER','걸어온 흔적','교육부터 미디어플래닝, 캠페인 운영까지','#experience','#a06aff'],
    ['TOOLS','실무 도구','매체 운영 · 분석 · 소재 기획','#skills','#fa714f'],
    ['CONTACT','연락하기','조현장 · Digital Marketing AE','mailto:guswkd725@naver.com','#65aff3']
  ];
  columns.forEach(([title,label,copy,target,color]) => {
    const card=document.createElement('article');card.style.setProperty('--column-color',color);
    card.tabIndex=0;card.setAttribute('aria-label',title+' 독립 스크롤 영역');
    const heading=document.createElement('h2');heading.textContent=title;
    const desc=document.createElement('p');desc.textContent=copy;
    const link=document.createElement('a');link.href=target;link.textContent=label+' +';
    card.append(heading,desc,link);
    if(target==='#campaign'){
      const source=document.querySelector('#campaign .brand-creative-grid img');
      if(source){const img=source.cloneNode();img.removeAttribute('id');img.loading='lazy';card.append(img);}
    }
    if(target==='#experience'){
      const p=document.createElement('p');p.textContent='NMG / Media Planner\nGrowth B / Performance Marketer';card.append(p);
    }
    if(target==='#skills'){
      const p=document.createElement('p');p.textContent='Meta Ads\nNaver Ads\nGoogle Ads\nExcel · PowerPoint';card.append(p);
    }
    if(target.startsWith('mailto:')){const p=document.createElement('p');p.textContent='guswkd725@naver.com';card.append(p);}
    const sources=target==='#campaign'?document.querySelectorAll('#campaign .project-card'):
      target==='#profile'?document.querySelectorAll('#profile .swot-item'):
      target==='#experience'?document.querySelectorAll('#experience .experience-card'):
      target==='#skills'?document.querySelectorAll('#skills .skill-tab'):[];
    sources.forEach((source,i)=>{
      const entry=document.createElement('a');entry.className='chai-column-entry';
      if(!source.id)source.id='chai-'+target.slice(1)+'-'+i;
      entry.href='#'+source.id;
      const heading=source.querySelector('.project-title,.exp-org,strong');
      const title=document.createElement('h3');
      title.textContent=heading?.textContent.trim()||source.getAttribute('aria-label')||source.textContent.trim();
      const img=source.querySelector('img');
      if(img){
        const copy=img.cloneNode();copy.removeAttribute('id');copy.removeAttribute('style');copy.loading='lazy';
        if(target==='#experience' && img.dataset.darkSrc){
          copy.src=img.dataset.darkSrc.split('/').pop();
          copy.classList.remove('theme-swap-logo');
          copy.removeAttribute('data-dark-src');copy.removeAttribute('data-light-src');
        }
        entry.append(copy);
      }
      entry.append(title);
      const description=source.querySelector('.campaign-role-copy,.exp-role,dd');
      if(description){const p=document.createElement('p');p.textContent=description.textContent.trim();entry.append(p);}
      card.append(entry);
    });
    if(target.startsWith('mailto:')){
      const tel=document.createElement('a');tel.className='chai-column-entry';tel.href='tel:01071682504';tel.textContent='010-7168-2504';card.append(tel);
    }
    hub.append(card);
  });
  hero.after(hub);
  let pageTransition=false;
  function showOverview(){
    if(pageTransition)return;
    pageTransition=true;hub.scrollIntoView({behavior:'smooth',block:'start'});
    setTimeout(()=>pageTransition=false,650);
  }
  hero.addEventListener('wheel',e=>{
    if(document.body.dataset.portfolioVersion!=='chai'||e.deltaY<=0)return;
    e.preventDefault();showOverview();
  },{passive:false});
  hero.querySelector('.scroll-indicator')?.addEventListener('click',()=>{
    if(document.body.dataset.portfolioVersion==='chai')showOverview();
  });
  // Match the original: overview columns scroll independently; the upper arrow returns to the intro.
  hub.addEventListener('wheel',e=>{
    const column=e.target.closest('article');
    if(!column||Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;
    const atTop=column.scrollTop<=1;
    const atBottom=column.scrollTop+column.clientHeight>=column.scrollHeight-1;
    if((e.deltaY<0&&atTop)||(e.deltaY>0&&atBottom)){
      e.preventDefault();
    }
  },{passive:false});
  const detail=document.createElement('dialog');detail.className='chai-detail';
  detail.innerHTML='<aside class="chai-detail-nav"><h2></h2><p></p><button type="button">전체 보기 +</button><img src="assets/chai-logo.png" alt="CHAI"></aside><div class="chai-detail-content"></div><button class="chai-detail-close" aria-label="상세 화면 닫기">×</button>';
  document.body.append(detail);
  let relocated, marker;
  function restore(){
    if(relocated && marker){marker.replaceWith(relocated);relocated=null;marker=null;}
  }
  detail.addEventListener('close',restore);
  detail.querySelector('.chai-detail-close').onclick=()=>detail.close();
  detail.querySelector('.chai-detail-nav button').onclick=()=>detail.close();
  function openSection(target){
    const selected=document.querySelector(target);
    const section=selected?.closest('#campaign,#profile,#experience,#skills');
    const column=columns.find(c=>c[3]==='#'+section?.id);
    if(!column||!section)return;
    restore();marker=document.createComment('chai section position');section.before(marker);
    relocated=section;detail.querySelector('.chai-detail-content').append(section);
    detail.querySelector('h2').textContent=column[0];detail.querySelector('p').textContent=column[2];
    detail.style.setProperty('--column-color',column[4]);
    detail.showModal();detail.querySelector('.chai-detail-content').scrollTop=0;
    if(selected!==section)selected.scrollIntoView({block:'start'});
  }
  [hub,menu,finder].forEach(root=>root.addEventListener('click',e=>{
    const link=e.target.closest('a');if(!link||!link.getAttribute('href').startsWith('#'))return;
    if(document.body.dataset.portfolioVersion!=='chai')return;
    e.preventDefault();close();
    openSection(link.getAttribute('href'));
  }));
  let index = 0;
  function rotate() {
    const active = finder.querySelector('a'); active.href = questions[index][1]; active.querySelector('span').textContent=questions[index][0];
    finder.firstElementChild.textContent=questions[(index+3)%4][0]; finder.lastElementChild.textContent=questions[(index+1)%4][0];
    index=(index+1)%4;
  }
  rotate();
  let timer, transitionTimer;
  function rotateSmooth(){
    finder.classList.add('chai-question-exit');
    transitionTimer=setTimeout(()=>{
      rotate();finder.classList.remove('chai-question-exit');finder.classList.add('chai-question-enter');
      requestAnimationFrame(()=>requestAnimationFrame(()=>finder.classList.remove('chai-question-enter')));
    },350);
  }
  function sync(){
    const on = document.body.dataset.portfolioVersion === 'chai';
    topbar.hidden=!on;updateBar();
    rail.hidden=finder.hidden=toggle.hidden=home.hidden=!on;
    hub.hidden=!on;
    document.body.classList.toggle('chai-columns-ready',on);
    if(!on)detail.close();
    if(!on) close();
    clearInterval(timer);
    clearTimeout(transitionTimer);finder.classList.remove('chai-question-exit','chai-question-enter');
    if(on && !matchMedia('(prefers-reduced-motion: reduce)').matches) timer=setInterval(rotateSmooth,3600);
  }
  window.addEventListener('portfolio-version-change',sync); sync();
})();
