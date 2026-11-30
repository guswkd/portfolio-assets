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
  let index = 0;
  function rotate() {
    const active = finder.querySelector('a'); active.href = questions[index][1]; active.querySelector('span').textContent=questions[index][0];
    finder.firstElementChild.textContent=questions[(index+3)%4][0]; finder.lastElementChild.textContent=questions[(index+1)%4][0];
    index=(index+1)%4;
  }
  rotate();
  let timer;
  function sync(){
    const on = document.body.dataset.portfolioVersion === 'chai';
    rail.hidden=finder.hidden=toggle.hidden=!on;
    if(!on) close();
    clearInterval(timer);
    if(on && !matchMedia('(prefers-reduced-motion: reduce)').matches) timer=setInterval(rotate,3600);
  }
  window.addEventListener('portfolio-version-change',sync); sync();
})();
