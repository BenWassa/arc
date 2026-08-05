const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const menu=document.getElementById('mobile-menu');const menuButton=document.getElementById('menuButton');const progress=document.getElementById('progress');
const openIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';const closeIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';
function setMenu(open){menu.classList.toggle('mobile-menu--open',open);menu.setAttribute('aria-hidden',String(!open));menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close chapter menu':'Open chapter menu');menuButton.innerHTML=open?closeIcon:openIcon;document.body.style.overflow=open?'hidden':'';if(open)menu.querySelector('button')?.focus();}
menuButton.addEventListener('click',()=>setMenu(menuButton.getAttribute('aria-expanded')!=='true'));addEventListener('keydown',e=>{if(e.key==='Escape'&&menuButton.getAttribute('aria-expanded')==='true'){setMenu(false);menuButton.focus();}});
function go(id){setMenu(false);if(id==='top')scrollTo({top:0,behavior:reduced?'auto':'smooth'});else document.getElementById(id)?.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});}
document.querySelectorAll('[data-scroll]').forEach(button=>button.addEventListener('click',()=>go(button.dataset.scroll)));
let frame=0;function updateProgress(){cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const range=document.documentElement.scrollHeight-innerHeight;const amount=range?Math.min(1,Math.max(0,scrollY/range)):0;progress.style.transform='scaleX('+amount+')';});}
addEventListener('scroll',updateProgress,{passive:true});addEventListener('resize',updateProgress,{passive:true});updateProgress();
const navButtons=[...document.querySelectorAll('.desktop-nav [data-scroll]')];const ids=navButtons.map(b=>b.dataset.scroll);if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{const hit=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];if(!hit)return;navButtons.forEach(b=>{if(b.dataset.scroll===hit.target.id)b.setAttribute('aria-current','location');else b.removeAttribute('aria-current');});},{rootMargin:'-22% 0px -62% 0px',threshold:[0,.15,.4,.7]});ids.map(id=>document.getElementById(id)).filter(Boolean).forEach(el=>observer.observe(el));}
(() => {
const installButton = document.getElementById('installApp');
const connectionStatus = document.getElementById('connectionStatus');
let installPrompt = null;
const updateConnection = () => {
const offline = !navigator.onLine;
connectionStatus.hidden = !offline;
if (offline) connectionStatus.textContent = 'Offline — cached copy';
};
window.addEventListener('online', updateConnection);
window.addEventListener('offline', updateConnection);
updateConnection();
window.addEventListener('beforeinstallprompt', (event) => {
event.preventDefault();
installPrompt = event;
installButton.hidden = false;
});
installButton.addEventListener('click', async () => {
if (!installPrompt) return;
installButton.hidden = true;
await installPrompt.prompt();
await installPrompt.userChoice;
installPrompt = null;
});
window.addEventListener('appinstalled', () => {
installButton.hidden = true;
installPrompt = null;
});
if ('serviceWorker' in navigator) {
window.addEventListener('load', async () => {
try {
const registration = await navigator.serviceWorker.register('./sw.js');
registration.update();
} catch (error) {
console.error('Service worker registration failed:', error);
}
});
}
})();
