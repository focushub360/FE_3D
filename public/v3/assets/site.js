
document.addEventListener('DOMContentLoaded',()=>{
 const menu=document.querySelector('.menu'), nav=document.querySelector('.navlinks');
 if(menu&&nav) menu.addEventListener('click',()=>nav.classList.toggle('open'));
 document.querySelectorAll('.dropdown>.dropbtn').forEach(b=>b.addEventListener('click',e=>{if(window.innerWidth<=960){e.preventDefault();b.parentElement.classList.toggle('open')}}));
 document.querySelectorAll('.tab').forEach(t=>t.addEventListener('click',()=>{
   const target=t.dataset.tab;
   document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x===t));
   document.querySelectorAll('.tab-panel').forEach(x=>x.classList.toggle('active',x.id===target));
 }));
 document.querySelectorAll('a[href="#apply-now"]').forEach(a=>a.addEventListener('click',()=>{const t=document.querySelector('[data-tab="apply"]');if(t)t.click();}));
 document.querySelectorAll('form[data-demo]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();alert('Prototype form only. Connect the approved HR or CRM endpoint before launch.');}));
 document.querySelectorAll('[data-year]').forEach(x=>x.textContent=new Date().getFullYear());
});
