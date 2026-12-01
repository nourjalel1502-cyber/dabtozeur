(function(){
  var html=document.documentElement,btn=document.getElementById('lang');
  function setLang(l){
    html.lang=l;html.dir=l==='ar'?'rtl':'ltr';
    document.querySelectorAll('[data-'+l+']').forEach(function(e){e.textContent=e.getAttribute('data-'+l)});
    btn.textContent=l==='ar'?'Français':'العربية';
    try{localStorage.setItem('lang',l)}catch(e){}
  }
  btn.onclick=function(){setLang(html.lang==='fr'?'ar':'fr')};
  document.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(){document.body.classList.remove('open')})});
  var s;try{s=localStorage.getItem('lang')}catch(e){}
  if(s==='ar')setLang('ar');
  document.getElementById('y').textContent=new Date().getFullYear();
  var io=new IntersectionObserver(function(es){es.forEach(function(en){
    if(!en.isIntersecting)return;io.unobserve(en.target);
    var el=en.target,n=parseFloat(el.dataset.n),d=parseInt(el.dataset.dec||0),t0=null;
    (function f(t){t0=t0||t;var p=Math.min((t-t0)/1200,1);el.textContent=(n*p).toFixed(d);if(p<1)requestAnimationFrame(f)})(performance.now());
  })},{threshold:.5});
  document.querySelectorAll('.count').forEach(function(c){io.observe(c)});
  var lb=document.createElement('div');lb.className='lb';lb.innerHTML='<img alt="">';document.body.appendChild(lb);
  lb.onclick=function(){lb.classList.remove('on')};
  document.querySelectorAll('.gallery img').forEach(function(i){i.onclick=function(){lb.firstChild.src=i.src;lb.classList.add('on')}});
})();
