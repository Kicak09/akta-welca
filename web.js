/* Dodatki wersji samodzielnej: instalacja na telefonie, praca bez sieci, przenoszenie zapisu */
{
const $=i=>document.getElementById(i),KEY='akta-welca-2',info=t=>$('info').textContent=t;
const enc=s=>btoa(Array.from(new TextEncoder().encode(s),c=>String.fromCharCode(c)).join('')),dec=s=>new TextDecoder().decode(Uint8Array.from(atob(s),c=>c.charCodeAt(0)));
const read=()=>{try{return localStorage.getItem(KEY)}catch{return null}};
const show=(v,load)=>{$('box').hidden=false;$('code').value=v;$('code').readOnly=!load;$('ok').hidden=!load};
$('cp').onclick=async()=>{const r=read();if(!r){info('Nie ma jeszcze czego kopiować. Zacznij pierwszą sprawę.');return}
 const s=JSON.parse(r);for(const k in s.st){s.st[k].undo=[];s.st[k].redo=[]}const c='AW2.'+enc(JSON.stringify(s));
 try{await navigator.clipboard.writeText(c);info('Kod skopiowany. Wklej go na drugim urządzeniu.')}catch{show(c,false);$('code').select();info('Zaznacz i skopiuj kod ręcznie.')}};
$('ld').onclick=()=>{show('',true);$('code').focus();info('')};
$('no').onclick=()=>{$('box').hidden=true;info('')};
$('ok').onclick=()=>{try{const t=$('code').value.replace(/\s+/g,'');if(!t.startsWith('AW2.'))throw 0;const s=JSON.parse(dec(t.slice(4)));if(s.v!==2||typeof s.st!=='object')throw 0;localStorage.setItem(KEY,JSON.stringify(s));location.reload()}catch{info('Ten kod jest niepełny albo uszkodzony. Skopiuj go jeszcze raz w całości.')}};
/* instalacja */
const own=matchMedia('(display-mode: standalone)').matches||navigator.standalone, ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
let ev;const inst=$('inst');
if(!own&&ios){inst.hidden=false;inst.innerHTML='<h2>Dodaj grę do ekranu początkowego</h2><p>W Safari dotknij <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Udostępnij"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>, a potem „Do ekranu początkowego”. Gra otworzy się na cały ekran i zadziała bez internetu, także w samolocie.</p><p>Najlepiej zrobić to przed rozpoczęciem sprawy: ikona ma własny zapis, osobny od Safari. Rozpoczętą grę przeniesiesz kodem zapisu.</p>'}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;inst.hidden=false;inst.innerHTML='<h2>Zainstaluj grę</h2><p>Otworzy się jak zwykła aplikacja i zadziała bez internetu.</p><button class="btn" id="go">Zainstaluj</button>';$('go').onclick=()=>{ev.prompt();inst.hidden=true}});
navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker'in navigator&&location.protocol.startsWith('http')){const had=!!navigator.serviceWorker.controller;let once;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!once){once=1;location.reload()}});navigator.serviceWorker.register('sw.js').catch(()=>{})}
}
