const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});}
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
const lightbox=document.getElementById('lightbox');
document.querySelectorAll('[data-lightbox]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();if(!lightbox)return;const img=lightbox.querySelector('img');img.src=link.href;img.alt=link.querySelector('img')?.alt||'Portfolio photograph';lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');}));
function closeLightbox(){if(lightbox){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');}}
document.querySelector('.lightbox-close')?.addEventListener('click',closeLightbox);
lightbox?.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox();});
const form=document.getElementById('contactForm');
form?.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form);const subject=encodeURIComponent('Website enquiry - '+d.get('interest'));const body=encodeURIComponent(`Name: ${d.get('name')}\nEmail: ${d.get('email')}\nInterest: ${d.get('interest')}\n\nMessage:\n${d.get('message')}`);document.getElementById('formNote').textContent='Opening your email app…';window.location.href=`mailto:sarkarvvrik@gmail.com?subject=${subject}&body=${body}`;});
