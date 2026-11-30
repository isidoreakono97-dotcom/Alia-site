(function(){
  var d=document,root=d.documentElement;
  root.classList.remove('no-js');
  var b=d.getElementById('burger'),m=d.getElementById('menu');
  if(b&&m){
    b.addEventListener('click',function(){
      var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o);
      b.textContent=o?'✕':'☰';
    });
    m.addEventListener('click',function(e){if(e.target.tagName==='A'){m.classList.remove('open');b.setAttribute('aria-expanded','false');b.textContent='☰';}});
  }
  var els=d.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
    els.forEach(function(el){io.observe(el);});
  } else { els.forEach(function(el){el.classList.add('in');}); }
  var y=d.getElementById('yr'); if(y) y.textContent=new Date().getFullYear();
})();
