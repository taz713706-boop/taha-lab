const clock = document.getElementById('clock');
const toast = document.getElementById('toast');
function tick(){clock.textContent=new Date().toLocaleTimeString('fa-IR',{hour12:false});}
tick(); setInterval(tick,1000);
let toastTimer;
function notify(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600);}
document.querySelectorAll('[data-action]').forEach(button=>button.addEventListener('click',()=>notify('فرمان «'+button.dataset.action+'» در نسخه نمایشی ثبت شد.')));
const note=document.getElementById('note');
const saved=localStorage.getItem('taha-lab-note');
if(saved) note.value=saved;
document.getElementById('save-note').addEventListener('click',()=>{
  localStorage.setItem('taha-lab-note',note.value);
  document.getElementById('save-state').textContent='ذخیره شد روی همین دستگاه.';
  notify('یادداشت کارگاه ذخیره شد.');
});
if('serviceWorker' in navigator && location.protocol!=='file:'){
  window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
}