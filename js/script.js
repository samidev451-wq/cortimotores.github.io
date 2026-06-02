// Menú mobile
function toggleMenu(){
  const m=document.getElementById('mobileNav');
  m.classList.toggle('open');
}
function closeMenu(){
  document.getElementById('mobileNav').classList.remove('open');
}
document.addEventListener('click',e=>{
  const nav=document.getElementById('mobileNav');
  if(nav.classList.contains('open')&&!nav.contains(e.target)&&!e.target.closest('.hamburger'))
    nav.classList.remove('open');
});

// Scroll reveal
const ro=new IntersectionObserver((entries)=>{
  entries.forEach((en,i)=>{
    if(en.isIntersecting){
      setTimeout(()=>en.target.classList.add('visible'),i*55);
      ro.unobserve(en.target);
    }
  });
},{threshold:.08});
document.querySelectorAll('.reveal').forEach(el=>ro.observe(el));

// Nav active + shadow on scroll
const secs=document.querySelectorAll('section[id]');
const navAs=document.querySelectorAll('.nav-links a');
window.addEventListener('scroll',()=>{
  let cur='';
  secs.forEach(s=>{if(window.scrollY>=s.offsetTop-80)cur=s.id});
  navAs.forEach(a=>{
    const href=a.getAttribute('href');
    a.classList.toggle('active',href==='#'+cur);
  });
  document.getElementById('navbar').style.boxShadow=
    window.scrollY>10?'0 2px 20px rgba(0,0,0,.5)':'none';
},{passive:true});

// Formulario → WhatsApp
function enviarWA(){
  const name  =document.getElementById('f-name').value.trim()||'Sin nombre';
  const phone =document.getElementById('f-phone').value.trim()||'No indicado';
  const svc   =document.getElementById('f-service');
  const service=(svc.value&&svc.value!=='')?svc.value:'No especificado';
  const desc  =document.getElementById('f-desc').value.trim()||'Sin descripción';
  const msg=
    '*Solicitud desde Cortimotores GDL CyG*%0A%0A'+
    '*Nombre:* '+encodeURIComponent(name)+'%0A'+
    '*Tel%C3%A9fono:* '+encodeURIComponent(phone)+'%0A'+
    '*Servicio:* '+encodeURIComponent(service)+'%0A'+
    '*Descripci%C3%B3n:* '+encodeURIComponent(desc);
  window.location.href='https://api.whatsapp.com/send?phone=523319757072&text='+msg;
}

// Hero background slider
(function(){
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.slider-dot');
  let current  = 0;
  let timer;

  function goSlide(n){
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = n % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
    clearInterval(timer);
    timer = setInterval(nextSlide, 5500);
  }
  function nextSlide(){ goSlide((current + 1) % slides.length); }
  window.goSlide = goSlide;

  // Auto-advance every 5.5s
  timer = setInterval(nextSlide, 5500);

  // Pause on hover (desktop)
  const hero = document.getElementById('inicio');
  if(hero){
    hero.addEventListener('mouseenter', () => clearInterval(timer));
    hero.addEventListener('mouseleave', () => { timer = setInterval(nextSlide, 5500); });
  }
})();