var c=window.RAAD_CONFIG||{};
document.querySelectorAll('#wa,[data-wa]').forEach(function(a){a.href='https://wa.me/'+(c.WHATSAPP_NUMBER||'254700000000')+'?text='+encodeURIComponent('Hello RAAD CONCIERGE, I would like to enquire about your services.')});
var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
document.querySelectorAll('img[data-srcs]').forEach(function(im){var l=im.dataset.srcs.split('|');var next=function(){if(l.length){im.src=l.shift()}else{im.onerror=null}};im.onerror=next;if(im.complete&&im.naturalWidth===0)next();});

(function(){
var d=document.documentElement;d.classList.add('js');
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches){return}
var sel='.eyebrow,h1,h2,h3,.intro,.hero p,.actions,.trust,.tile,.price p,.price .btn,.split>div>p,footer p';
var els=[].slice.call(document.querySelectorAll(sel));
els.forEach(function(el){
  var sib=[].indexOf.call(el.parentNode.children,el);
  el.style.setProperty('--d',(Math.min(sib,5)*0.12)+'s');
  el.classList.add('fx');
});
var io=new IntersectionObserver(function(es){
  es.forEach(function(e){e.target.classList.toggle('in',e.isIntersecting)});
},{threshold:0.15,rootMargin:'0px 0px -6% 0px'});
els.forEach(function(el){io.observe(el)});
})();

(function(){var h=document.querySelector('header.nav'),b=document.querySelector('.menubtn');if(!h||!b)return;
function set(o){h.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu')}
b.addEventListener('click',function(){set(!h.classList.contains('open'))});
h.querySelectorAll('.links a').forEach(function(a){a.addEventListener('click',function(){set(false)})});
})();
