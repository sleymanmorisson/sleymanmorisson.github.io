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
const callbackClose = document.getElementById("callback-close");

if (callbackToggle && callbackForm && callbackClose) {
  function openCallbackForm(event) {
    event.preventDefault();
    callbackForm.classList.add("is-visible");
    callbackForm.setAttribute("aria-hidden", "false");
    callbackToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    callbackClose.focus();
  }

  function closeCallbackForm() {
    callbackForm.classList.remove("is-visible");
    callbackForm.setAttribute("aria-hidden", "true");
    callbackToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    callbackToggle.focus();
  }

  callbackToggle.addEventListener("click", openCallbackForm);
  callbackClose.addEventListener("click", closeCallbackForm);

  callbackForm.addEventListener("click", function(event) {
    if (event.target === callbackForm) {
      closeCallbackForm();
    }
  });

  document.addEventListener("keydown", function(event) {
    if (
      event.key === "Escape" &&
      callbackForm.classList.contains("is-visible")
    ) {
      closeCallbackForm();
    }
  });
}

