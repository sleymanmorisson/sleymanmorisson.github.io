const menuButton=document.getElementById('menuButton');
const nav=document.getElementById('nav');
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')==='true';menuButton.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open);});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=new Date().getFullYear();
const progress=document.getElementById('progress');
window.addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?window.scrollY/max*100:0)+'%';},{passive:true});
const lightbox=document.getElementById('lightbox'),lightboxImage=document.getElementById('lightboxImage'),lightboxCaption=document.getElementById('lightboxCaption');
document.querySelectorAll('.gallery-item').forEach(item=>item.addEventListener('click',()=>{lightboxImage.src=item.dataset.full;lightboxImage.alt=item.querySelector('img').alt;lightboxCaption.textContent=item.dataset.caption;lightbox.classList.add('visible');lightbox.setAttribute('aria-hidden','false');document.getElementById('lightboxClose').focus();}));
function closeLightbox(){lightbox.classList.remove('visible');lightbox.setAttribute('aria-hidden','true');lightboxImage.src='';}
document.getElementById('lightboxClose').addEventListener('click',closeLightbox);lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox();});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox();});
const sections=[...document.querySelectorAll('main section[id]')],links=[...nav.querySelectorAll('a[href^="#"]')];
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){links.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+entry.target.id));}}),{rootMargin:'-35% 0px -55% 0px'});sections.forEach(section=>observer.observe(section));
const callbackToggle = document.getElementById("callback-toggle");
const callbackForm = document.getElementById("callback-form");

if (callbackToggle && callbackForm) {
  callbackToggle.addEventListener("click", function (event) {
    event.preventDefault();

    const isOpen = callbackForm.classList.contains("is-visible");

    if (isOpen) {
      callbackForm.classList.remove("is-visible");
      callbackToggle.setAttribute("aria-expanded", "false");
    } else {
      callbackForm.classList.add("is-visible");
      callbackToggle.setAttribute("aria-expanded", "true");

      callbackForm.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
}
