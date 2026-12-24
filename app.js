/* Akta Welca: silnik gry, wersja 2. Jedna osoba = jedna poszlaka, wszystko przy planie. */
{
const $=(s,r=document)=>r.querySelector(s), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const dec=s=>new TextDecoder().decode(Uint8Array.from(atob([...s].reverse().join('')),c=>c.charCodeAt(0)));
const C=DATA.case1, SOL=JSON.parse(dec(C.sol)), HS=JSON.parse(dec(C.hints)), PP=C.people, KEY='akta-welca-2';
const LAST=6, LV=['--h0','--h1','--h2','--h3'], BV=['--b0','--b1','--b2','--b3'], LN=['','A','B','C'], CREW=[...'ITLSPNOB'];

/* ---------- stan i zapis ---------- */
const blank=()=>({v:2,ts:0,cur:0,open:0,st:{}});
let S=blank(), ui={person:null,cell:null,clue:0,hint:null,msg:null,show:null,crew:false,win:1};
try{const r=localStorage.getItem(KEY);if(r)S={...blank(),...JSON.parse(r)}}catch{}
const st=n=>S.st[n]??={m:{},h:[],used:[],done:false,tries:0,hints:0,ms:0,undo:[],redo:[]};
function save(){S.ts=Date.now();try{localStorage.setItem(KEY,JSON.stringify({...S,st:Object.fromEntries(Object.entries(S.st).map(([k,v])=>[k,{...v,undo:v.undo.slice(-40),redo:[]}]))}))}catch{}}
setInterval(()=>{if(!document.hidden&&S.open&&S.cur>=1&&!st(S.cur).done)st(S.cur).ms+=5000},5000);

/* ---------- model ---------- */
const D=n=>C.st[n], typ=n=>D(n)?.type, zone=o=>C.map[+o.split('-')[0]-1][+o.split('-')[1]];
const COL=['A','B','|','D','E','F','|','H','K'], colName=c=>c===2?'lewe przejście':c===6?'prawe przejście':'kolumna '+COL[c];
const cellName=o=>{const[r,c]=o.split('-');return `rząd ${r}, ${colName(+c)}`};
const CELLS={};for(const n of[1,2,3]){CELLS[n]=[];for(const r of D(n).rows)for(const c of D(n).cols){const o=r+'-'+c;if(!D(n).block[o]&&zone(o)!=='X')CELLS[n].push(o)}}
const CAT=['os','it','se'], BOX=[1,2,3,4,5], OWN=['T','S','P','L','O'];
const vars=n=>typ(n)==='plan'?D(n).people:typ(n)==='say'?[...Object.keys(C.wit).map(p=>'k'+p),'H']:CAT.flatMap(c=>BOX.map(k=>c+k));
const opts=(n,v)=>typ(n)==='plan'?CELLS[n]:typ(n)==='say'?(v==='H'?['T','S','P']:['P','F']):v.startsWith('os')?OWN:Object.keys(C.cats[v.slice(0,2)]);
const mk=(n,v)=>{const k=st(n).m[v]??={x:{}};k.x??={};return k};
const val=(n,v)=>st(n).m[v]?.v??null, crossed=(n,v,o)=>!!st(n).m[v]?.x&&o in st(n).m[v].x;
const relOK=(t,k,q,o)=>{const[r,c]=q.split('-').map(Number),[a,b]=o.split('-').map(Number);return t==='dr'?r-a===+k:t==='dc'?c-b===+k:Math.abs(r-a)===1&&Math.abs(c-b)===1};
function filt(n,p,o){for(const k in st(n).m[p]?.f||{}){const[a,b,t,d]=k.split(':');
  if(a==='u'&&!D(n).F[b].includes(o))return false;if(a==='f'&&o!==b)return false;
  if(a==='r'){const L=left(n,b);if(L.length<=4&&!L.some(q=>relOK(t,d,o,q)&&q!==o&&q.split('-')[0]!==o.split('-')[0]&&q.split('-')[1]!==o.split('-')[1]))return false}}return true}
function auto(n,v,o){if(typ(n)==='plan'){const[r,c]=o.split('-'),m=st(n).m;
  for(const q of D(n).people)if(q!==v&&val(n,q)!=null){const[a,b]=val(n,q).split('-');if(a===r||b===c)return true}
  if(m['R'+r]?.v&&m['R'+r].v!==v||m['C'+c]?.v&&m['C'+c].v!==v)return true;
  for(const k in m)if(m[k].v===v&&(k[0]==='R'&&/^R\d$/.test(k)&&k.slice(1)!==r||/^C\d$/.test(k)&&k.slice(1)!==c))return true;return false}
 if(typ(n)==='box')return BOX.some(k=>v.slice(0,2)+k!==v&&val(n,v.slice(0,2)+k)===o);return false}
const open=(n,v,o)=>{const w=val(n,v);return w!=null?w===o:!crossed(n,v,o)&&!auto(n,v,o)&&(typ(n)!=='plan'||filt(n,v,o))};
const left=(n,v)=>opts(n,v).filter(o=>open(n,v,o));
const lvl=()=>st(S.cur).h.length, snap=n=>JSON.stringify([st(n).m,st(n).h]);
const num=(k,a,b,c)=>k===1?'1 '+a:k%10>=2&&k%10<=4&&!(k%100>=12&&k%100<=14)?k+' '+b:k+' '+c, pola=k=>num(k,'pole','pola','pól');
function change(f){const n=S.cur,s=st(n);if(s.done)return;s.undo.push(snap(n));if(s.undo.length>200)s.undo.shift();s.redo=[];f();ui.msg=ui.hint=ui.show=null;after();save();draw()}
function undo(a,b){const s=st(S.cur);if(!s[a].length)return;s[b].push(snap(S.cur));[s.m,s.h]=JSON.parse(s[a].pop());ui.hint=ui.msg=ui.show=null;save();draw()}
/* raz: skreśl, drugi raz: wpisz, trzeci: wyczyść; gdy zostało jedno pole, od razu wpisz */
function tap(v,o){const n=S.cur,k=st(n).m[v];if(val(n,v)===o)change(()=>{delete k.v;delete k.l});
 else if(val(n,v)!=null)return;else if(crossed(n,v,o))change(()=>{delete k.x[o];if(!auto(n,v,o)){k.v=o;k.l=lvl()}});
 else if(!open(n,v,o))return;else if(left(n,v).length===1)change(()=>{const k=mk(n,v);k.v=o;k.l=lvl()});else change(()=>{mk(n,v).x[o]=lvl()})}
function after(){const n=S.cur,s=st(n),T=SOL[n];if(n>5||!vars(n).every(v=>val(n,v)!=null))return;
 if(vars(n).every(v=>val(n,v)===T[v])){s.h=[];if(typ(n)==='plan')s.ask=true;else s.done=true;ui.scroll=true}
 else{s.tries++;ui.msg=['bad',typ(n)==='plan'?'Wszyscy stoją na planie, ale ten układ się nie zgadza. Co najmniej jedna osoba jest nie tam, gdzie powinna.':'Wszystko wypełnione, ale coś się nie zgadza. Cofnij ostatnie kroki albo zajrzyj do Pomocy.']}}

/* ---------- pomoc ---------- */
function findHint(n){const T=SOL[n],m=st(n).m;
 if(typ(n)==='plan')for(const k in m)if(m[k].v&&/^[RC]\d$/.test(k)&&T[m[k].v].split('-')[k[0]==='R'?0:1]!==k[1])return{bad:k};
 for(const v of vars(n)){const w=val(n,v);if(w!=null&&w!==T[v]||crossed(n,v,T[v]))return{bad:v}}
 for(const s of HS[n]){const rest=s.e.filter(([v,o])=>open(n,v,o));if(rest.length||s.p&&val(n,s.p)==null)return{s,rest}}
 return{end:1}}
const NAMES={I:/Iwon/,T:/Tadeusz/,L:/Len/,S:/Sabin/,P:/Patryk/,N:/Nadi/,O:/Oskar/,B:/Brun/,W:/Dahl/};
const focus=t=>Object.entries(NAMES).map(([p,r])=>[t.search(r),p]).filter(x=>x[0]>=0).sort((a,b)=>a[0]-b[0])[0]?.[1];
const vname=(n,v)=>/^[RC]\d$/.test(v)?(v[0]==='R'?'rząd '+v[1]:colName(+v[1])):typ(n)==='plan'?PP[v].s:v==='H'?'kto podał herbatę':v[0]==='k'?PP[v[1]].s:C.catn[v.slice(0,2)].toLowerCase()+' w szufladzie '+v[2];
function hintHTML(n){const h=ui.hint;if(!h)return'';let t,b='';
 if(h.bad){t=h.l<2?'W Twoich notatkach jest błąd. Dalsze szukanie nic nie da, dopóki go nie poprawisz.':`Błąd jest tutaj: <b>${esc(vname(n,h.bad))}</b>.`;b=h.l<2?'Pokaż, gdzie':'Usuń ten wpis'}
 else if(h.end)t='Wszystko już wiadomo. Wystarczy wpisać to, co zostało.';
 else{const p=typ(n)==='plan'?focus(h.s.t):null;t=h.l<2?(p?`Przyjrzyj się teraz: <b>${esc(PP[p].s)}</b>.`:typ(n)==='say'?'Porównaj zdania z planami, potem policz kłamców.':'Następny krok wynika z tego, co już masz.'):esc(h.s.t);b=h.l<2?'Wyjaśnij krok':'Zapisz to na planie';if(typ(n)!=='plan'&&h.l>=2)b='Zapisz to za mnie'}
 return `<div class="hint"><p>${t}</p><div>${b?`<button class="btn" data-a="hintmore">${b}</button>`:''}<button class="btn q" data-a="hintx">Zamknij</button></div></div>`}

/* ---------- ekran główny ---------- */
function home(){const done=st(LAST).done;
 $('#wins').innerHTML=C.titles.map((t,i)=>`<button class="win ${i?'':'open'}" style="left:${i*100/12}%;${i?'':'background-position:0 0'}" data-a="win" data-i="${i+1}" aria-pressed="${ui.win===i+1}" aria-label="Sprawa ${i+1}: ${esc(t)}"><span>${i+1}</span></button>`).join('');
 const i=ui.win,go=S.st[1]?.undo?.length||S.st[1]?.done,box=$('#pass');box.classList.toggle('pic',i===1);
 box.innerHTML=i===1?`<img src="img/herbata.webp" alt="Filiżanka herbaty, koperta z lakową pieczęcią i klucz na stoliku przy oknie samolotu" width="1600" height="1000"><div><h2>${esc(C.title)}</h2><div class="meta"><span><b>Nowy Jork – Warszawa</b>rejs HY 012</span><span><b>14/15 lutego 2011</b>noc nad Atlantykiem</span></div><p class="story" style="margin-bottom:24px">${esc(C.blurb)}</p><button class="btn" data-a="open">${done?'Zajrzyj do teczki':go?'Wróć do sprawy':'Otwórz teczkę'}</button>${done?'<p class="dim" style="margin:14px 0 0">Sprawa zamknięta. Fałszywe ustalenie: 6.</p>':''}</div>`
 :`<div><h2>${esc(C.titles[i-1])}</h2><p class="story" style="margin:14px 0 0">Sprawa ${i}. Roleta jest jeszcze opuszczona, teczka w przygotowaniu.</p></div>`;
 $('#letter').innerHTML=C.letter;$('#how').innerHTML=C.how}

/* ---------- teczka ---------- */
const OK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="rozwiązane"><path d="M5 13l5 5L19 7"/></svg>';
const NAV=['Akta','01:50','02:30','02:50','Zeznania','Wózek','Raport'], NEXT=['','zdjęcia z 02:30','zdjęcia z 02:50','zeznań','wózka','raportu'];
const unlocked=n=>n<=1||st(n-1).done;
function draw(){const box=$('#case');$('#home').hidden=!!S.open;box.hidden=!S.open;if(!S.open){home();return}
 const n=S.cur,y=scrollY;
 box.innerHTML=`<div class="bar"><div class="wrap"><button class="ico" data-a="home" aria-label="Wróć do archiwum">${UI.back}</button><h2>${esc(C.title)}</h2><button class="ico" data-a="crew" aria-label="Załoga" aria-pressed="${ui.crew}">${UI.crew}</button></div></div>
 <nav class="steps" aria-label="Etapy"><div class="wrap">${NAV.map((t,i)=>`<button data-a="go" data-i="${i}" ${i===n?'aria-current="step"':''} class="${i&&st(i).done?'ok':''}" ${unlocked(i)?'':'disabled'}>${t}${i&&st(i).done?OK:''}</button>`).join('')}</div></nav>
 <div class="sheet t-${typ(n)||'akta'}"><div class="wrap">${ui.crew?crew():''}${n===0?file():{plan:planStage,say:sayStage,box:boxStage,rap:report}[typ(n)](n)}</div></div>`;
 scrollTo(0,y);const cur=$('.steps [aria-current]');if(cur&&cur.parentNode.scrollWidth>cur.parentNode.clientWidth)cur.parentNode.scrollLeft=cur.offsetLeft-cur.parentNode.offsetLeft-50;
 if(ui.scroll){ui.scroll=false;$('.ask,.msg.good')?.scrollIntoView({block:'center'})}}
const crew=(b=1)=>`<section><h3>Załoga i pasażer</h3><div class="crew">${[...CREW,'W'].map(p=>`<div>${face(p)}<p><b>${esc(PP[p].n)}</b><em>${esc(PP[p].r)}</em>${esc(PP[p].b)}</p></div>`).join('')}</div>${b?'<button class="btn q" data-a="crew">Schowaj</button><hr>':''}</section>`;
const file=()=>`<div class="akta"><img class="cover" src="img/herbata.webp" alt="" width="1600" height="1000"><div><h3>${esc(C.title)}</h3><div class="story">${C.intro}</div><p style="margin-top:22px"><button class="btn" data-a="go" data-i="1">Obejrzyj pierwsze zdjęcie</button></p></div></div>${ui.crew?'':'<div style="height:44px"></div>'+crew(0)}`;
function tools(n){const s=st(n),L=s.h.length,T=[['undo','Cofnij',!s.undo.length],['redo','Ponów',!s.redo.length],['hint','Pomoc',0],['hyp','Hipoteza',L>=3],['clear','Wyczyść',!Object.keys(s.m).length]];
 return `<div class="tools" style="--n:5">${T.map(([k,l,off])=>`<button data-a="${k}" ${off?'disabled':''}>${UI[k]}${l}</button>`).join('')}</div>${L?`<div class="hyp" style="background:var(${LV[L]})"><span>Hipoteza ${LN[L]}: sprawdzasz „a co, jeśli”</span><button data-a="hyes">Przyjmij</button><button data-a="hno">Odrzuć</button></div>`:''}`}
const msg=()=>ui.msg?`<div class="msg ${ui.msg[0]}" role="status">${esc(ui.msg[1])}</div>`:'';
const doneBox=n=>`<div class="msg good">${typ(n)==='plan'?'Zdjęcie odczytane.':'Zgadza się.'}</div><div class="story">${dec(D(n).done)}</div><p><button class="btn" data-a="go" data-i="${n+1}">Przejdź do ${NEXT[n]}</button></p>`;

/* plan kabiny */
const terms=(n,p,plain)=>D(n).say[p].replace(/\[([^|\]]+)\|([^\]]+)\]/g,(m,t,k)=>plain?t:`<button class="term" data-a="term" data-i="${k}" aria-pressed="${!!st(n).m[p]?.f&&k in st(n).m[p].f}">${t}</button>`);
function board(n,mini){const d=D(n),s=st(n),p=mini?null:ui.person,R=d.rows,K=d.cols,W=K.length+1.6,H=R.length+1.6,T=SOL[n];
 const at=o=>d.people.find(q=>(mini?T[q]:val(n,q))===o), sel=p&&val(n,p)==null, L=sel?left(n,p):[];let g='';
 for(const r of R)for(const c of K){const o=r+'-'+c;if(d.block[o]||zone(o)==='X'){g+=`<span class="cell ${sel||ui.show&&!mini?'blk':''}"></span>`;continue}
  const who=at(o);let inner='',cl='';
  if(who)inner=face(who).replace('class="med','class="med'+(who===p?' sel':''))+(!mini&&s.m[who]?.l?`<span class="lv" style="--c:var(${BV[s.m[who].l]})"></span>`:'');
  else if(sel){if(crossed(n,p,o)){cl='no';inner=`<span class="x"><svg viewBox="0 0 24 24" fill="none" stroke="var(${BV[s.m[p].x[o]]})" stroke-width="2.600" stroke-linecap="round"><path d="M3 3l18 18M21 3L3 21"/></svg></span>`}else if(!open(n,p,o))cl='no'}
  if(ui.show&&!mini)cl=ui.show.includes(o)?'show':'no';else if(sel&&L.length===1&&L[0]===o)cl='only';
  g+=mini?`<span class="cell">${inner}</span>`:`<button class="cell ${cl}" data-a="cell" data-i="${o}" aria-label="${cellName(o)}, ${C.zones[zone(o)]}${who?', '+PP[who].s:crossed(n,p,o)?', skreślone':cl==='no'?', odpada':''}">${inner}</button>`}
 const lab=(k,t,a,g)=>{const w=s.m[k]?.v;return mini?`<span style="${g}">${t}</span>`:`<button style="${g}" data-a="line" data-i="${k}" aria-label="${a}${w?', zajmuje '+PP[w].s:''}" class="${w?'has':''}">${w?face(w):t}</button>`};
 return `<div class="plan ${mini?'mini':''}" style="--w:${W};--h:${H};--c:${K.length};--r:${R.length}"><span class="nose" aria-hidden="true">${mini?'':'kokpit'}</span><div class="lt">${K.map(c=>lab('C'+c,COL[c],colName(c),'grid-area:1/'+(c-K[0]+2))).join('')}</div><div class="lr">${R.map(r=>lab('R'+r,r,'rząd '+r,'grid-area:'+(r-R[0]+2)+'/1')).join('')}</div><div class="cab" style="background-image:url(img/plan-${n}.webp)"><div class="pg">${g}</div></div></div>`}
function tip(n){if(n!==1)return'';const s=st(n),m=s.m,F=D(n).people.filter(p=>m[p]?.f&&Object.keys(m[p].f).length),one=D(n).people.find(p=>val(n,p)==null&&left(n,p).length===1);
 const t=!F.length?'Dotknij podkreślonych słów. Na planie zostaną tylko pasujące pola.':one?`${PP[one].s} ma już tylko jedno pole. Wybierz tę twarz i dotknij jasnego pola na planie.`
  :F.length<4?'Zrób to samo z pozostałymi osobami. Liczba pod twarzą mówi, ile pól jeszcze pasuje.':m.L?.f&&!m.R6&&val(n,'L')==null?'Wszystkie pola Leny leżą w rzędzie 6, więc nikt inny tam nie stanie. Wybierz Lenę i dotknij cyfry 6 przy planie.':'';return t?`<p class="tip">${t}</p>`:''}
function planStage(n){const d=D(n),s=st(n),p=ui.person&&d.people.includes(ui.person)?ui.person:(ui.person=d.people[0]),fresh=!s.undo.length&&!s.done;
 const zs=[...new Set(CELLS[n].map(zone))];
 const v=val(n,p),l=left(n,p).length;
 const pal=`<div class="pal" style="--n:${d.people.length}">${d.people.map(q=>{const w=val(n,q),k=left(n,q).length;return `<button data-a="person" data-i="${q}" aria-pressed="${p===q}" class="${w!=null?'set':''}" aria-label="${PP[q].s}, ${w!=null?'na planie':'możliwych pól: '+k}">${face(q)}<span>${w!=null?OK:k}</span></button>`}).join('')}</div>`;
 const card=`<div class="card">${face(p)}<div><b>${PP[p].s}</b><p>${terms(n,p)}</p><small>${v!=null?`Stoi: ${cellName(v)}`:l===0?'Nie zostało żadne pole. Gdzieś wcześniej jest błąd.':'Możliwe: '+pola(l)}</small></div></div>`;
 const ask=s.ask&&!s.done?`<div class="ask"><h3 class="s">Kto był z Dahlem sam na sam?</h3><div class="pal" style="--n:${d.people.length-1}">${d.people.filter(q=>q!=='W').map(q=>`<button data-a="mate" data-i="${q}">${face(q)}<span>${PP[q].s}</span></button>`).join('')}</div>${msg()}</div>`:'';
 return `<header class="hd"><h3>${d.t}</h3><p>${d.sub}, ${d.size}</p></header><p class="story in">${esc(d.story)}</p>
 <div class="work"><div class="right">${s.done?doneBox(n):ask}
 ${s.done||s.ask?'':pal+card+(ui.hint?hintHTML(n):msg()||tip(n))}${board(n)}${s.done||s.ask?'':tools(n)}
 <div class="chips">${zs.map(z=>`<button data-a="zone" data-i="${z}"><i class="zn z${z}"></i>${C.zones[z]}</button>`).join('')}</div></div>
 <div class="left"><details class="rul" ${fresh&&n===1?'open':''}><summary>Jak się w to gra</summary><ul class="rules"><li><b>W każdym rzędzie i w każdej kolumnie jest dokładnie jedna osoba.</b> Przejścia też są kolumnami.</li><li>Dahl jest w jednej strefie z <b>dokładnie jedną</b> osobą z załogi.</li><li>Wybierz twarz i dotknij podkreślonych słów w poszlace. Na planie zostaną tylko pasujące pola.</li><li>Dotknij pola raz, żeby je skreślić, drugi raz, żeby postawić tam osobę. Gdy zostało jedno pole, wystarczy raz.</li><li>Wiesz, że ktoś na pewno zajmuje rząd 6? Dotknij jego twarzy, a potem cyfry 6. Rząd odpadnie wszystkim innym. Tak samo działa litera kolumny.</li><li>„Rząd za” to następny rząd w stronę ogona, w dowolnej kolumnie. „Kolumnę na lewo” to sąsiednia kolumna, w dowolnym rzędzie.</li></ul></details>
 <h3 class="s" style="margin-top:18px">Wszystkie poszlaki</h3><ul class="all">${d.people.map(q=>`<li><button data-a="person" data-i="${q}" class="${val(n,q)!=null?'off':''}" aria-pressed="${p===q}">${face(q)}<span><b>${PP[q].s}.</b> ${terms(n,q,1)}</span></button></li>`).join('')}</ul></div></div>`}
const photos=()=>`<details class="ph" open><summary>Twoje trzy plany</summary><div class="phs">${[1,2,3].map(i=>`<figure><figcaption><b>${D(i).t}</b> z Dahlem: ${PP[SOL.mate[i]].s}</figcaption>${board(i,1)}</figure>`).join('')}</div></details>`;

/* zeznania */
function sayStage(n){const d=D(n),s=st(n),W=Object.keys(C.wit),lies=W.filter(p=>val(n,'k'+p)==='F').length,H=val(n,'H');
 return `<header class="hd"><h3>${d.t}</h3></header><p class="story in">${esc(d.story)}</p>${s.done?doneBox(n):''}<ul class="rules big">${d.rules.map(r=>`<li>${r}</li>`).join('')}</ul>
 <div class="work"><div class="right">${s.done?'':hintHTML(n)+msg()}
 ${W.map(p=>`<div class="wit">${face(p)}<div><b>${PP[p].s}</b><p>„${esc(C.wit[p])}”</p><span class="pf">${[['P','mówi prawdę'],['F','kłamie']].map(([k,t])=>`<button data-a="say" data-v="k${p}" data-i="${k}" class="${val(n,'k'+p)===k?k.toLowerCase():''} ${crossed(n,'k'+p,k)?'no':''}" aria-pressed="${val(n,'k'+p)===k}">${t}</button>`).join('')}</span></div></div>`).join('')}
 <p class="cnt ${lies===2?'full':lies>2?'over':''}">Zaznaczonych kłamców: ${lies} z 2</p>
 <h3 class="s" style="margin-top:24px">Kto podał herbatę?</h3><div class="pal" style="--n:3">${[['T','01:50'],['S','02:30'],['P','02:50']].map(([p,t])=>`<button data-a="say" data-v="H" data-i="${p}" aria-pressed="${H===p}" class="${crossed(n,'H',p)&&H!==p?'no':''}">${face(p)}<span>${PP[p].s}, ${t}</span></button>`).join('')}</div>${s.done?'':tools(n)}</div><div class="left">${photos()}</div></div>`}

/* wózek */
const glyph=(v,o)=>v.startsWith('os')?face(o):`<i>${ICON[o]}</i>`;
function boxStage(n){const d=D(n),s=st(n),v=ui.cell;
 const cell=v=>{const w=val(n,v),l=s.m[v]?.l;return `<button class="vc" data-a="vc" data-i="${v}" aria-pressed="${ui.cell===v}" ${l?`style="box-shadow:inset 0 0 0 3px var(${LV[l]})"`:''} aria-label="${esc(vname(n,v))}${w!=null?': '+esc(v.startsWith('os')?PP[w].s:C.cats[v.slice(0,2)][w]):', możliwości: '+left(n,v).length}">${w!=null?`${glyph(v,w)}<span>${esc(v.startsWith('os')?PP[w].s:C.short[w])}</span>`:`<span class="mini">${opts(n,v).map(o=>open(n,v,o)?glyph(v,o):'<i class="off"></i>').join('')}</span>`}</button>`};
 const ed=v?`<div class="ed"><h4>Szuflada ${v[2]}: ${C.catn[v.slice(0,2)].toLowerCase()}</h4><div class="opts">${opts(n,v).map(o=>{const w=val(n,v),x=s.m[v]?.x?.[o];return `<button data-a="opt" data-i="${o}" class="${w===o?'yes':!open(n,v,o)?'no':''}" ${x?`style="color:var(${LV[x]})"`:''}>${v.startsWith('os')?face(o):ICON[o]}${esc(v.startsWith('os')?PP[o].s:C.cats[v.slice(0,2)][o])}</button>`}).join('')}</div><p class="dim" style="margin:10px 0 0">Raz: skreśl. Drugi raz: wpisz. Gdy została jedna możliwość, wystarczy raz.</p></div>`:'<p class="dim" style="margin:12px 0">Dotknij pola w szufladzie, żeby skreślać albo wpisywać.</p>';
 return `<header class="hd"><h3>${d.t}</h3></header><p class="story in">${esc(d.story)}</p>${s.done?doneBox(n):''}<ul class="rules big">${d.rules.map(r=>`<li>${r}</li>`).join('')}</ul>
 <div class="work"><div class="right"><div class="stick">${s.done?'':hintHTML(n)+msg()}<div class="cart"><div class="tb"><span></span>${CAT.map(c=>`<span class="ch">${C.catn[c]}</span>`).join('')}${BOX.map(k=>`<span class="dn">${k}</span>`+CAT.map(c=>cell(c+k)).join('')).join('')}</div></div>${s.done?'':ed+tools(n)}</div></div>
 <div class="left"><h3 class="s">Poszlaki</h3><ol class="clues">${d.clues.map((t,i)=>`<li><button data-a="used" data-i="${i}" class="${s.used.includes(i)?'off':''}" aria-pressed="${s.used.includes(i)}"><b>${i+1}</b><span>${esc(t)}</span></button></li>`).join('')}</ol><p class="dim" style="margin-top:10px">Dotknij poszlaki, gdy już ją wykorzystasz.</p>${photos()}</div></div>
 ${s.done?'':`<div class="strip"><button class="ico" data-a="cp" aria-label="Poprzednia poszlaka">${UI.prev}</button><p><b>${ui.clue+1}.</b> ${esc(d.clues[ui.clue])}</p><button class="ico" data-a="cn" aria-label="Następna poszlaka">${UI.next}</button></div>`}`}

/* raport */
function report(n){const s=st(n),d=D(n),a=s.acc??={},f=s.fl??={},b5=SOL[5];
 const sel=(k,l,o)=>`<label>${l}<select id="acc-${k}" data-k="${k}" ${s.done?'disabled':''}><option value="">wybierz</option>${o.map(([v,t])=>`<option value="${v}" ${a[k]===v?'selected':''}>${esc(t)}</option>`).join('')}</select></label>`;
 const sum=k=>[1,2,3,4,5,6].reduce((x,i)=>x+(st(i)[k]||0),0),mins=sum('ms')/60000;
 return `<header class="hd"><h3>${esc(d.t)}</h3></header>
 ${s.done?`<div class="msg good">Oskarżenie przyjęte. Fałszywe ustalenie: numer 6.</div><div class="story">${dec(d.done)}</div><div class="res"><div><b>${mins<90?Math.max(1,Math.round(mins))+' min':Math.floor(mins/60)+' h '+Math.round(mins%60)+' min'}</b><span>czas przy planach</span></div><div><b>${sum('hints')}</b><span>użytych podpowiedzi</span></div></div>`:`<p class="story in">${esc(d.story)}</p>`}
 <div class="work"><div class="right"><ol class="find">${C.find.map((t,i)=>`<li><b>${i+1}</b><span>${esc(t)}</span><span class="pf">${['P','F'].map(x=>`<button data-a="fl" data-v="${i}" data-i="${x}" class="${f[i]===x?x.toLowerCase():''}" aria-pressed="${f[i]===x}">${x==='P'?'prawda':'fałsz'}</button>`).join('')}</span></li>`).join('')}</ol><p class="story" style="margin-top:14px"><i>${esc(C.concl)}</i></p>
 <h3 class="s" style="margin-top:28px">Twoje oskarżenie</h3><div class="acc">${sel('who','Kto podał herbatę z kroplami?',CREW.map(p=>[p,PP[p].n]))}${sel('why','Czyja tajemnica była motywem?',Object.entries(C.cats.se))}${sel('dr','Gdzie ukryto filiżankę?',BOX.map(k=>[''+k,'Szuflada '+k]))}${sel('no','Które ustalenie jest fałszywe?',[1,2,3,4,5,6].map(k=>[''+k,'Numer '+k]))}</div>${msg()}${s.done?'':`<button class="btn" data-a="accuse" ${['who','why','dr','no'].every(k=>a[k])?'':'disabled'}>Podpisuję oskarżenie</button>`}</div>
 <div class="left">${photos()}<details open><summary>Co już wiadomo</summary><ul class="facts">${C.facts.map(t=>`<li>${esc(t)}</li>`).join('')}<li>W zeznaniach skłamali Sabina i Oskar.</li>${BOX.map(k=>`<li>Szuflada ${k}: ${PP[b5['os'+k]].s}, ${esc(C.cats.it[b5['it'+k]])}, ${esc(C.cats.se[b5['se'+k]])}.</li>`).join('')}</ul></details></div></div>`}

/* ---------- zdarzenia ---------- */
const go=n=>{S.cur=n;ui={...ui,person:null,hint:null,msg:null,show:null,cell:null,crew:false};save();draw();scrollTo(0,0)};
const A={
 win:i=>{ui.win=+i;home()},open:()=>{S.open=1;draw();scrollTo(0,0);save()},home:()=>{S.open=0;save();draw();scrollTo(0,0)},
 go:i=>unlocked(+i)&&go(+i),crew:()=>{ui.crew=!ui.crew;draw();if(ui.crew)scrollTo(0,0)},
 undo:()=>undo('undo','redo'),redo:()=>undo('redo','undo'),
 hyp:()=>change(()=>{const s=st(S.cur);s.h.push(JSON.stringify(s.m))}),hno:()=>change(()=>{const s=st(S.cur);s.m=JSON.parse(s.h.pop())}),
 hyes:()=>change(()=>{const s=st(S.cur),L=s.h.length;s.h.pop();for(const k of Object.values(s.m)){if(k.l===L)k.l=L-1;for(const o in k.x)if(k.x[o]===L)k.x[o]=L-1}}),
 clear:()=>change(()=>{const s=st(S.cur);s.m={};s.h=[]}),
 used:i=>{const u=st(S.cur).used,k=u.indexOf(+i);k<0?u.push(+i):u.splice(k,1);save();draw()},
 person:i=>{ui.person=i;ui.show=ui.msg=null;draw();const c=$('.card');if(c&&c.getBoundingClientRect().top<90)scrollBy(0,c.getBoundingClientRect().top-170)},
 term:k=>{const n=S.cur,p=ui.person;if(st(n).m[p]?.f&&k in st(n).m[p].f){change(()=>{delete st(n).m[p].f[k]});return}
  const[a,b]=k.split(':');if(a==='r'){const L=left(n,b);if(L.length>4){ui.msg=['info',`Najpierw zawęź, gdzie ${'ILSN'.includes(b)?'była':'był'} ${PP[b].s}. Na razie pasuje ${pola(L.length)}.`];ui.show=null;draw();return}}
  change(()=>{(mk(n,p).f??={})[k]=lvl()})},
 zone:z=>{const L=CELLS[S.cur].filter(o=>zone(o)===z);ui.show=ui.show&&ui.show.join()===L.join()?null:L;draw()},
 cell:o=>{const n=S.cur,s=st(n);if(s.done||s.ask)return;if(ui.show){ui.show=null;draw();return}const w=D(n).people.find(q=>val(n,q)===o);if(w&&w!==ui.person){ui.person=w;draw();return}tap(ui.person,o)},
 line:k=>{const n=S.cur,s=st(n),p=ui.person;if(s.done||s.ask)return;change(()=>{const m=s.m[k];if(m?.v===p)delete s.m[k];else s.m[k]={v:p,l:lvl()}})},
 mate:p=>{const n=S.cur,s=st(n);if(p===SOL.mate[n]){s.done=true;ui.msg=null;ui.scroll=true}else{s.tries++;ui.msg=['bad',`${PP[p].s} ${'ILSN'.includes(p)?'była':'był'} w innej strefie niż Dahl. Spójrz na plan jeszcze raz.`]}save();draw()},
 cp:()=>{const l=D(S.cur).clues.length;ui.clue=(ui.clue+l-1)%l;draw()},cn:()=>{ui.clue=(ui.clue+1)%D(S.cur).clues.length;draw()},
 vc:v=>{ui.cell=ui.cell===v?null:v;draw()},opt:o=>tap(ui.cell,o),
 say:(o,d)=>change(()=>{const k=mk(S.cur,d.v);if(k.v===o){delete k.v;delete k.l}else{k.v=o;k.l=lvl();delete k.x[o]}}),
 fl:(o,d)=>{const f=st(LAST).fl;f[d.v]===o?delete f[d.v]:f[d.v]=o;save();draw()},
 hint:()=>{const n=S.cur;ui.show=ui.msg=null;ui.hint={...findHint(n),l:1};if(!ui.hint.end)st(n).hints++;const p=ui.hint.s&&typ(n)==='plan'&&focus(ui.hint.s.t);if(p)ui.person=p;save();draw();$('.hint')?.scrollIntoView({block:'nearest'})},hintx:()=>{ui.hint=null;draw()},
 hintmore:()=>{const n=S.cur,h=ui.hint;if(h.l<2){h.l=2;draw();return}
  if(h.bad)change(()=>{delete st(n).m[h.bad]});else change(()=>{if(h.s.p&&val(n,h.s.p)==null){const k=mk(n,h.s.p);k.v=h.s.at;k.l=lvl();delete k.x[h.s.at]}const m=h.s.m;if(m?.[0]==='f')(mk(n,m[1]).f??={})[m[2]]=lvl();if(m?.[0]==='l')st(n).m[m[2]]={v:m[1],l:lvl()};
   for(const[v,o]of h.rest)if(val(n,v)==null&&open(n,v,o))mk(n,v).x[o]=lvl();
      if(typ(n)!=='plan')for(const v of new Set(h.s.e.map(e=>e[0]))){if(val(n,v)==null&&left(n,v).length===1){const k=mk(n,v);k.v=left(n,v)[0];k.l=lvl()}}})},
 accuse:()=>{const s=st(LAST);if(Object.entries(SOL[6]).every(([k,v])=>s.acc[k]===v)){s.done=true;ui.msg=null;save();draw();scrollTo(0,0)}else{s.tries++;const bad=Object.entries(SOL[6]).filter(([k,v])=>s.acc[k]!==v).length;ui.msg=['bad',bad===1?'Prawie. Jedna z czterech odpowiedzi jest błędna.':'Oskarżenie nie trzyma się dowodów. Porównaj ustalenia z planami i wózkiem.'];save();draw()}}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const k=[b.dataset.a,b.dataset.i,b.dataset.v];A[k[0]](k[1],b.dataset);
 if(!b.isConnected){const q=[...document.querySelectorAll(`[data-a="${k[0]}"]`)].find(x=>x.dataset.i===k[1]&&x.dataset.v===k[2]);q?.focus({preventScroll:true})}});
document.addEventListener('change',e=>{const k=e.target.dataset?.k;if(k){st(LAST).acc[k]=e.target.value;save();draw();$('#acc-'+k)?.focus({preventScroll:true})}});
document.addEventListener('keydown',e=>{if(!S.open||S.cur<1||S.cur>5||e.target.matches('select,input,textarea'))return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();e.shiftKey?A.redo():A.undo()}});
draw();
}
