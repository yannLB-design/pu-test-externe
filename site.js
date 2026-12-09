/* Interactions discrètes du site « ivoire 2 » (toutes pages).
   Sans dépendance. Tout est désactivé si l'utilisateur demande moins d'animations ; le contenu reste complet sans JS. */
(function(){
  var d=document,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var raf=function(f){var t=false;return function(){if(t)return;t=true;requestAnimationFrame(function(){t=false;f();});};};

  /* Menu mobile */
  var en=d.getElementById('entete'),mb=en.querySelector('.menu-bouton');
  function ferme(){en.classList.remove('ouvert');mb.setAttribute('aria-expanded','false');mb.textContent='Menu';}
  mb.addEventListener('click',function(){var o=en.classList.toggle('ouvert');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Fermer':'Menu';});
  d.addEventListener('keydown',function(k){if(k.key==='Escape'&&en.classList.contains('ouvert')){ferme();mb.focus();}});

  /* Barre de contact mobile après le hero */
  var hero=d.querySelector('.hero,.ouv');
  var theme=raf(function(){if(!hero)return;d.body.classList.toggle('barre-ok',hero.getBoundingClientRect().bottom<=en.offsetHeight);});
  theme();addEventListener('scroll',theme,{passive:true});addEventListener('resize',theme);

  /* Apparition au défilement */
  var rv=[].slice.call(d.querySelectorAll('.rv'));
  if(rm||!('IntersectionObserver' in window)){rv.forEach(function(e){e.classList.add('vu');});}
  else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vu');io.unobserve(e.target);}});},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    rv.forEach(function(e){io.observe(e);});}

  /* Aperçu photographique des domaines (survol et clavier) */
  var exp=d.querySelector('.exp');
  if(exp)[].forEach.call(d.querySelectorAll('.exp-liste>li'),function(li){
    var set=function(){exp.setAttribute('data-actif',li.getAttribute('data-i'));};
    li.addEventListener('mouseenter',set);li.addEventListener('focusin',set);});

  /* Ligne de mission : horizontale sur ordinateur, verticale en dessous */
  var ol=d.getElementById('etapes'),et=ol?[].slice.call(ol.querySelectorAll('.etape')):[],mq=matchMedia('(min-width: 1024px)');
  if(!ol){}
  else if(rm){et.forEach(function(e){e.classList.add('atteint');});}
  else{ol.style.setProperty('--p',0);
    var trace=raf(function(){var vh=innerHeight,r=ol.getBoundingClientRect(),h=mq.matches,p;
      if(h){p=Math.max(0,Math.min(1,(vh*.86-r.top)/(vh*.34)));}
      else{p=Math.max(0,Math.min(1,(vh*.62-r.top)/r.height));}
      ol.style.setProperty('--p',p.toFixed(3));
      et.forEach(function(e,i){var ok=h?(p>0&&p>=i/(et.length-1)-.001):e.getBoundingClientRect().top<vh*.62;e.classList.toggle('atteint',ok);});});
    trace();addEventListener('scroll',trace,{passive:true});addEventListener('resize',trace);}

  /* Parallaxe photographique très légère */
  var px=[].slice.call(d.querySelectorAll('.px img'));
  if(!rm&&px.length){
    var par=raf(function(){px.forEach(function(img){var r=img.parentNode.getBoundingClientRect(),vh=innerHeight;
      if(r.bottom<0||r.top>vh)return;var c=(r.top+r.height/2-vh/2)/vh;img.style.transform='translate3d(0,'+(c*-6).toFixed(2)+'%,0)';});});
    par();addEventListener('scroll',par,{passive:true});addEventListener('resize',par);}
})();
