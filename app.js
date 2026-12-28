const tr=document.documentElement.lang==='tr';
const language=document.querySelector('a.language');
function updateLanguageLink(){language.search=location.search;language.hash=location.hash;}
updateLanguageLink();
window.addEventListener('hashchange',updateLanguageLink);
// International digits only. Leave empty for offline preview.
const whatsapp = '971566928909';
const menu = document.querySelector('#menu');
function toggle(open){
  menu.setAttribute('aria-expanded', open);
  document.querySelector('nav').classList.toggle('open',open);
}
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const form=document.querySelector('form');
if(form){
  const radios=form.querySelectorAll('input[type=radio]');
  if(radios.length) (radios[new URLSearchParams(location.search).get('type')|0]||radios[0]).checked=true;
  const wa=document.querySelector('#wa');
  const output=form.querySelector('output');
  if(wa) {
    if(whatsapp)wa.href='https://wa.me/'+whatsapp;
    else wa.onclick=()=>output.textContent=tr?'Yerel önizleme — WhatsApp bağlantısı henüz kurulmadı.':'Local preview — WhatsApp is not connected.';
  }
  if(whatsapp) form.querySelector('button').textContent=tr?'WhatsApp üzerinden devam et ↗':'Continue on WhatsApp ↗';
  form.oninput=()=>output.textContent='';
  form.onsubmit=e=>{
    e.preventDefault();
    const text=Array.from(new FormData(form),([key,value])=>key+': '+value.trim()).join('\n');
    if(whatsapp) location.href='https://wa.me/'+whatsapp+'?text='+encodeURIComponent(text);
    else output.textContent=(tr?'Yerel önizleme — mesaj gönderilmedi.':'Local preview — nothing sent.')+'\n\n'+text;
  };
}
