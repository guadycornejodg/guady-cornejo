// Nav scroll state
const nav = document.querySelector('.site-nav');
const onScroll = () => {
  if (!nav) return;
  nav.classList.toggle('is-scrolled', window.scrollY > 12);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open');
    navToggle.textContent = open ? 'Cerrar' : 'Menú';
    navToggle.setAttribute('aria-expanded', String(open));
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      navToggle.textContent = 'Menú';
    });
  });
}

// Lightbox for gallery figures
const lightbox = document.querySelector('.lightbox');
if (lightbox) {
  const lightboxImg = lightbox.querySelector('img');
  const closeBtn = lightbox.querySelector('.lightbox-close');

  document.querySelectorAll('.masonry figure img, .collage figure img, .slider figure img, .photo-stack figure img').forEach(img => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt || '';
      lightbox.classList.add('is-open');
    });
  });

  const close = () => {
    lightbox.classList.remove('is-open');
    lightboxImg.src = '';
  };

  closeBtn.addEventListener('click', close);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}

/* Carrusel horizontal (Clases) */
document.querySelectorAll('.slider-wrap').forEach(function(w){
  var s=w.querySelector('.slider'),p=w.querySelector('.prev'),n=w.querySelector('.next');
  function step(d){s.scrollBy({left:d*Math.max(s.clientWidth*0.8,240),behavior:'smooth'});}
  p.addEventListener('click',function(){step(-1);}); n.addEventListener('click',function(){step(1);});
  var down=false,x0=0,s0=0,moved=false;
  s.addEventListener('mousedown',function(e){down=true;moved=false;x0=e.pageX;s0=s.scrollLeft;s.classList.add('drag');});
  window.addEventListener('mouseup',function(){down=false;s.classList.remove('drag');});
  s.addEventListener('mousemove',function(e){if(!down)return;var dx=e.pageX-x0;if(Math.abs(dx)>4)moved=true;s.scrollLeft=s0-dx;});
  s.addEventListener('click',function(e){if(moved){e.stopPropagation();e.preventDefault();moved=false;}},true);
});

/* Eventos con fecha: se ocultan solos cuando la fecha ya pasó (hora de Argentina).
   Uso: ponerle data-fecha="AAAA-MM-DD" al bloque del evento (el último día en que se muestra),
   y data-eventos a la sección que los contiene para que también se esconda cuando no queda ninguno. */
(function(){
  var hoy;
  try { hoy = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Argentina/Buenos_Aires' }); }
  catch (e) { var d = new Date(); hoy = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function ocultar(el){ el.hidden = true; el.style.display = 'none'; }
  document.querySelectorAll('[data-fecha]').forEach(function(el){
    if (el.getAttribute('data-fecha') < hoy) ocultar(el);
  });
  document.querySelectorAll('[data-eventos]').forEach(function(sec){
    var quedan = [].some.call(sec.querySelectorAll('[data-fecha]'), function(el){ return !el.hidden; });
    if (!quedan) ocultar(sec);
  });
})();
