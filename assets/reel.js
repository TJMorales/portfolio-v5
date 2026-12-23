/* hero reel: pause/play control, respects reduced motion, nav goes light over the video, loops */
(function(){
  var hero = document.querySelector('.hero-reel'); if(!hero) return;
  var v = hero.querySelector('.reel-video'), btn = hero.querySelector('.reel-toggle');
  if (!v || !btn) return;
  var h = document.documentElement;
  var icon = btn.querySelector('.rt-icon'), text = btn.querySelector('.rt-text');
  var userPaused = false;
  try { userPaused = localStorage.getItem('tjdc-reel') === 'paused'; } catch(e){}
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) userPaused = true;
  /* data saver: show the poster frame instead of streaming the reel */
  var c = navigator.connection; if (c && c.saveData) userPaused = true;
  function show(paused){
    btn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    icon.textContent = paused ? '▶' : '❚❚';
    text.textContent = paused ? 'Play video' : 'Pause video';
  }
  function play(){ var p = v.play(); if (p && p.catch) p.catch(function(){}); }
  v.loop = true;
  if (userPaused){ v.removeAttribute('autoplay'); v.pause(); }
  show(userPaused);
  btn.addEventListener('click', function(){
    userPaused = !userPaused;
    try { localStorage.setItem('tjdc-reel', userPaused ? 'paused' : 'playing'); } catch(e){}
    if (userPaused) v.pause(); else play();
    show(userPaused);
  });
  /* loop guard for browsers that stop at the end anyway */
  v.addEventListener('ended', function(){ if (!userPaused){ v.currentTime = 0; play(); } });
  new IntersectionObserver(function(es){
    es.forEach(function(e){
      if (userPaused) return;
      if (e.isIntersecting) play(); else v.pause();
    });
  }, {threshold:[0, 0.02]}).observe(hero);
  /* header sits over the video while the hero is under it; checked on every scroll so the top state always comes back */
  var tk = false;
  function onReel(){ tk = false; h.classList.toggle('on-reel', hero.getBoundingClientRect().bottom > 70); }
  window.addEventListener('scroll', function(){ if(!tk){ tk = true; requestAnimationFrame(onReel); } }, {passive:true});
  window.addEventListener('resize', onReel);
  onReel();
})();
