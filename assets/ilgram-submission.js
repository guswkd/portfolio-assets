(() => {
  const heading = document.querySelector('#profile > .section-heading');
  const hero = document.querySelector('#hero > .hero-copy');
  if (!heading || !hero) return;
  const intro = document.createElement('div');
  intro.className = 'ae-role-intro ilgram-submission-copy';
  intro.innerHTML = '<p class="ae-role-title">광고를 운영한 경험으로<br>브랜드 캠페인을 기획하겠습니다.</p><p>미디어믹스 업무와 매체별 리포팅을 거쳐 소재·카피 기획, 타깃·예산 운영, 광고주 보고를 맡았습니다. 일그램에서는 집행 결과를 다음 캠페인의 메시지와 콘텐츠를 제안하는 데 쓰고 싶습니다.</p>';
  heading.after(intro);
  const role = document.createElement('p');
  role.className = 'ilgram-submission-role';
  role.textContent = 'Brand Marketing AE · 조현장';
  hero.append(role);
  const sync = () => { role.hidden = intro.hidden = document.body.dataset.portfolioVersion !== 'ilgram'; };
  sync();
  window.addEventListener('portfolio-version-change', sync);
})();
