const navToggle=document.querySelector('.nav-toggle');
const nav=document.querySelector('.nav');
if(navToggle&&nav){
 navToggle.addEventListener('click',()=>{const opened=nav.classList.toggle('open');navToggle.setAttribute('aria-expanded',String(opened));navToggle.textContent=opened?'×':'☰';});
 nav.addEventListener('click',e=>{if(e.target.tagName==='A'){nav.classList.remove('open');navToggle.setAttribute('aria-expanded','false');navToggle.textContent='☰';}});
}
const search=document.querySelector('#catalog-search');
if(search){
 const norm=s=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');
 const cards=[...document.querySelectorAll('.product-card')], filters=[...document.querySelectorAll('.filter')], empty=document.querySelector('.empty'), count=document.querySelector('#results-count');
 let current='all';
 function update(){
  const query=norm(search.value.trim());
  let visible=0;
  cards.forEach(card=>{const filter=current==='all'||card.dataset.groups.split(' ').includes(current);const match=norm(card.dataset.search).includes(query);card.hidden=!(filter&&match);if(!card.hidden)visible++;});
  empty.hidden=visible!==0;
  count.textContent=visible===cards.length?cards.length+' kategori':visible+' kategori bulundu';
 }
 filters.forEach(button=>button.addEventListener('click',()=>{current=button.dataset.filter;filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));update();}));
 search.addEventListener('input',update);
 document.querySelector('#clear-search').addEventListener('click',()=>{search.value='';current='all';filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter==='all')));update();search.focus();});
 update();
}
