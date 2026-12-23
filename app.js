/* Akta Welca: silnik gry. Zmienna = pytanie (np. „gdzie była Nadia o 01:50”), opcja = możliwa odpowiedź. */
{
const $=(s,r=document)=>r.querySelector(s), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const dec=s=>new TextDecoder().decode(Uint8Array.from(atob([...s].reverse().join('')),c=>c.charCodeAt(0)));
const C=DATA.case1, SOL=JSON.parse(dec(C.sol)), PP=C.people, KEY='akta-welca-1', LV=['--h0','--h1','--h2','--h3'], BV=['--b0','--b1','--b2','--b3'], LN=['','A','B','C'];
const PID=[...'ITLSPNOBW'], CREW=[...'ITLSPNOB'];

/* ---------- stan i zapis ---------- */
const blank=()=>({v:1,ts:0,cur:0,open:0,auto:true,mode:'x',st:{}});
let S=blank(), ui={person:'I',cell:null,clue:0,hint:null,msg:null,crew:false,win:1};
try{const r=localStorage.getItem(KEY);if(r)S={...blank(),...JSON.parse(r)}}catch{}
const st=n=>S.st[n]??={m:{},h:[],used:[],done:false,tries:0,hints:0,ms:0,undo:[],redo:[]};
function save(){S.ts=Date.now();try{localStorage.setItem(KEY,JSON.stringify({...S,st:Object.fromEntries(Object.entries(S.st).map(([k,v])=>[k,{...v,undo:v.undo.slice(-40),redo:[]}]))}))}catch{}}
setInterval(()=>{if(!document.hidden&&S.open&&S.cur>=1&&S.cur<=5&&!st(S.cur).done){st(S.cur).ms+=5000}},5000);

/* ---------- model etapów ---------- */
const P1=C.plan, zoneAt=(r,c)=>P1.map[r-1][c], tile=(r,c)=>P1.block[r+'-'+c];
const cells=[];for(let r=1;r<=9;r++)for(let c=0;c<9;c++)if(!tile(r,c)&&zoneAt(r,c)!=='X')cells.push(r+'-'+c);
const COLN=['A','B','lewe przejście','D','E','F','prawe przejście','H','K'];
const cellName=o=>{const[r,c]=o.split('-');return `rząd ${r}, ${+c===2||+c===6?COLN[c]:'kolumna '+COLN[c]}`};
const CAT=['os','it','pl','se'];
const M={
 1:{vars:PID,opts:()=>cells,truth:SOL[1],clash:(a,x,b,y)=>{const[p,q]=x.split('-'),[r,s]=y.split('-');return p===r||q===s},peers:()=>PID,
  name:v=>PP[v].s,on:cellName},
 2:{vars:PID.flatMap(p=>[0,1,2,3,4,5].map(t=>p+t)),opts:()=>[...'GKBCRMEZ'],truth:SOL[2],fix:v=>v[1]==='2'?SOL[2][v]:null,clash:()=>false,peers:()=>[],
  name:v=>PP[v[0]].s+', '+C.times[v[1]],on:o=>C.zones[o].n},
 3:{vars:[...CREW.map(p=>'t'+p),'H','A','E'],opts:v=>v==='H'?['0','1','2']:v==='A'||v==='E'?CREW:[...'RKXS'],truth:SOL[3],clash:(a,x,b,y)=>x===y,peers:v=>v==='A'?['E']:v==='E'?['A']:[],
  name:v=>v==='H'?'Chwila podania herbaty':v==='A'?'Kto wziął klucz':v==='E'?'Kto zabrał kopertę':PP[v[1]].s,on:(o,v)=>v==='H'?C.tea[o]:v==='A'||v==='E'?PP[o].s:C.types[o].n},
 4:{vars:CAT.flatMap(c=>[1,2,3,4,5,6,7,8].map(k=>c+k)),opts:v=>v.startsWith('os')?CREW:Object.keys(C.cats[v.slice(0,2)]),truth:SOL[4],clash:(a,x,b,y)=>x===y,peers:v=>[1,2,3,4,5,6,7,8].map(k=>v.slice(0,2)+k),
  name:v=>C.catn[v.slice(0,2)]+', szuflada '+v[2],on:(o,v)=>v.startsWith('os')?PP[o].s:C.cats[v.slice(0,2)][o]}
};
const mk=(n,v)=>st(n).m[v]??={x:{}};
const val=(n,v)=>{const f=M[n].fix?.(v);return f!=null?f:st(n).m[v]?.v??null};
const auto=(n,v,o)=>S.auto&&M[n].peers(v).some(b=>b!==v&&val(n,b)!=null&&M[n].clash(v,o,b,val(n,b)));
const crossed=(n,v,o)=>st(n).m[v]?.x&&o in st(n).m[v].x;
const open=(n,v,o)=>{const w=val(n,v);return w!=null?w===o:!crossed(n,v,o)&&!auto(n,v,o)};
const left=(n,v)=>M[n].opts(v).filter(o=>open(n,v,o));
const lvl=()=>st(S.cur).h.length;
const snap=n=>JSON.stringify([st(n).m,st(n).h]);
function change(f){const n=S.cur,s=st(n);s.undo.push(snap(n));if(s.undo.length>200)s.undo.shift();s.redo=[];f();ui.msg=null;ui.hint=null;save();draw()}
function undo(a,b){const s=st(S.cur);if(!s[a].length)return;s[b].push(snap(S.cur));[s.m,s.h]=JSON.parse(s[a].pop());ui.hint=null;save();draw()}
function mark(v,o,mode=S.mode){const n=S.cur;if(st(n).done||M[n].fix?.(v)!=null)return;
 change(()=>{const k=mk(n,v);if(mode==='v'){if(k.v===o){delete k.v;delete k.l}else{k.v=o;k.l=lvl();delete k.x[o]}}
  else{if(k.v===o){delete k.v;delete k.l}else if(o in k.x)delete k.x[o];else k.x[o]=lvl()}})}

/* ---------- podpowiedzi ---------- */
const HS=JSON.parse(dec(C.hints));
function findHint(n){const T=M[n].truth;
 for(const v of M[n].vars){const w=val(n,v);if(w!=null&&w!==T[v]||crossed(n,v,T[v]))return{bad:v}}
 for(const s of HS[n]){const rest=s.e.filter(([v,o])=>open(n,v,o));if(rest.length)return{s,rest}}
 return{end:1}}
function hintHTML(n){const h=ui.hint;if(!h)return'';let t='',b='';const src=n===3?'zeznania':'poszlaki';
 if(h.bad){t=h.l<2?'W notatkach coś się nie zgadza z aktami. Wcześniejszy krok był błędny.':`Błąd dotyczy pozycji: <b>${esc(M[n].name(h.bad))}</b>. Od tego miejsca warto cofnąć rozumowanie.`;b=h.l<2?'Pokaż, gdzie':'Usuń ten wpis'}
 else if(h.end)t='Wszystkie wnioski są już na planszy. Zostało tylko wpisać odpowiedzi i sprawdzić układ.';
 else{const c=h.s.c,who=n===3?c.map(p=>PP[p].s).join(', '):c.join(', ');
  t=c.length?(c.length>1?`Zestaw ze sobą ${src}: <b>${esc(who)}</b>.`:`Wróć do: <b>${n===3?'zeznanie, '+esc(who):'poszlaka '+esc(who)}</b>.`):'Tu wystarczą same zasady planszy i dotychczasowe skreślenia.';
  const vs=[...new Set(h.rest.map(e=>e[0]))];
  if(h.l>=2)t+=` Wynika z nich coś o: <b>${vs.slice(0,6).map(v=>esc(M[n].name(v))).join('; ')}</b>.`;
  if(h.l>=3)t+=`<br>Odpada: ${vs.slice(0,6).map(v=>esc(M[n].name(v))+' – '+h.rest.filter(e=>e[0]===v).slice(0,8).map(e=>esc(M[n].on(e[1],v))).join(', ')).join('; ')}${h.rest.length>12?' i dalsze':''}.`;
  b=['','O kogo lub o co chodzi?','Pokaż wniosek','Skreśl to za mnie'][h.l]}
 return `<div class="hint"><p>${t}</p><div>${b?`<button class="btn" data-a="hintmore">${b}</button>`:''}<button class="btn q" data-a="hintx">Zamknij</button></div></div>`}

/* ---------- ekran główny ---------- */
function home(){const done=st(5).done;
 $('#wins').innerHTML=C.titles.map((t,i)=>`<button class="win ${i?'':'open'}" style="left:${i*100/12}%;${i?'':`background-position:${i*100/11}% 0`}" data-a="win" data-i="${i+1}" aria-pressed="${ui.win===i+1}" aria-label="Sprawa ${i+1}: ${esc(t)}"><span>${i+1}</span></button>`).join('');
 const i=ui.win,go=S.open||S.st[1],box=$('#pass');box.classList.toggle('pic',i===1);
 box.innerHTML=i===1?`<img src="img/herbata.webp" alt="Filiżanka herbaty, koperta z lakową pieczęcią i klucz na stoliku przy oknie samolotu" width="1600" height="1000"><div><h2>${esc(C.title)}</h2><div class="meta"><span><b>Nowy Jork – Warszawa</b>rejs HY 012</span><span><b>14/15 lutego 2011</b>noc nad Atlantykiem</span><span><b>Pięć etapów</b>bardzo trudne</span></div><p class="story" style="margin-bottom:24px">${esc(C.blurb)}</p><button class="btn" data-a="open">${done?'Zajrzyj do teczki':go?'Wróć do sprawy':'Otwórz teczkę'}</button>${done?'<p class="dim" style="margin:14px 0 0">Sprawa zamknięta. Fałszywe ustalenie: 6.</p>':''}</div>`
 :`<div><h2>${esc(C.titles[i-1])}</h2><p class="story" style="margin:14px 0 0">Sprawa ${i}. Roleta jest jeszcze opuszczona, teczka w przygotowaniu.</p></div>`;
 $('#letter').innerHTML=C.letter;$('#how').innerHTML=C.how}

/* ---------- teczka ---------- */
const OK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="rozwiązane"><path d="M5 13l5 5L19 7"/></svg>';
const NAV=['Akta','I. Turbulencja','II. Rejestr','III. Zeznania','IV. Wózek nr 7','V. Raport'];
const unlocked=n=>n<=1||st(n-1).done;
function draw(){
 const box=$('#case');$('#home').hidden=!!S.open;box.hidden=!S.open;
 if(!S.open){home();return}
 const n=S.cur,y=scrollY,ty=$('.strip p')?.scrollTop;
 box.innerHTML=`<div class="bar"><div class="wrap"><button class="ico" data-a="home" aria-label="Wróć do archiwum">${UI.back}</button><h2>${esc(C.title)}</h2><button class="ico" data-a="crew" aria-label="Załoga" aria-pressed="${ui.crew}">${UI.crew}</button></div></div>
 <nav class="steps" aria-label="Etapy"><div class="wrap">${NAV.map((t,i)=>`<button data-a="go" data-i="${i}" ${i===n?'aria-current="step"':''} class="${i&&st(i).done?'ok':''}" ${unlocked(i)?'':'disabled'}>${t}${i&&st(i).done?OK:''}</button>`).join('')}</div></nav>
 <div class="sheet"><div class="wrap">${ui.crew?crew():''}${n===0?file():n===5?report():stage(n)}</div></div>`;
 scrollTo(0,y);if(ty&&$('.strip p'))$('.strip p').scrollTop=ty;
 const cur=$('.steps [aria-current]');if(cur&&cur.parentNode.scrollWidth>cur.parentNode.clientWidth)cur.parentNode.scrollLeft=cur.offsetLeft-cur.parentNode.offsetLeft-50}
const crew=(b=1)=>`<section><h3>Załoga i pasażer</h3><div class="crew">${PID.map(p=>`<div>${face(p)}<p><b>${esc(PP[p].n)}</b><em>${esc(PP[p].r)}</em>${esc(PP[p].b)}</p></div>`).join('')}</div>${b?'<button class="btn q" data-a="crew">Schowaj</button><hr style="border:0;border-top:1px solid var(--line);margin:22px 0">':''}</section>`;
const file=()=>`<div class="akta"><img class="cover" src="img/herbata.webp" alt="" width="1600" height="1000"><div><h3>${esc(C.title)}</h3><div class="story">${C.intro}</div><p style="margin-top:22px"><button class="btn" data-a="go" data-i="1">Przejdź do etapu I</button></p></div></div>${ui.crew?'':'<div style="height:44px"></div>'+crew(0)}`;

function tools(n){const s=st(n),L=s.h.length;
 const T=[['undo','Cofnij',!s.undo.length],['redo','Ponów',!s.redo.length],['hyp','Hipoteza',L>=3],['hint','Pomoc',0],...(n===1||n===4?[['auto','Auto',0,S.auto]]:[]),['clear','Wyczyść',0]];
 return `<div class="seg" role="group" aria-label="Tryb"><button data-a="mode" data-i="x" aria-pressed="${S.mode==='x'}">${UI.x}Skreślam</button><button data-a="mode" data-i="v" aria-pressed="${S.mode==='v'}">${n===1?UI.pin:UI.pen}${n===1?'Ustawiam':'Wpisuję'}</button></div>
 <div class="tools" style="--n:${T.length}">${T.map(([k,l,off,on])=>`<button data-a="${k}" ${off?'disabled':''} ${on===undefined?'':`aria-pressed="${on}"`}>${UI[k]}${l}</button>`).join('')}</div>
 ${L?`<div class="hyp" style="background:var(${LV[L]})"><span>Hipoteza ${LN[L]}: nowe znaki mają ten kolor</span><button data-a="hyes">Przyjmij</button><button data-a="hno">Odrzuć</button></div>`:''}`}
function stage(n){const D=C.st[n],s=st(n);if(ui.clue>=D.clues.length)ui.clue=0;
 const hl=ui.hint?.s&&n!==3?ui.hint.s.c:[];
 const clues=D.clues.length?`<h3 class="s">Poszlaki</h3><ol class="clues">${D.clues.map((t,i)=>`<li class="${hl.includes(i+1)?'hl':''}"><button data-a="used" data-i="${i}" class="${s.used.includes(i)?'off':''}" aria-pressed="${s.used.includes(i)}"><b>${i+1}</b><span>${esc(t)}</span></button></li>`).join('')}</ol><p class="dim" style="margin-top:10px">Dotknij poszlaki, gdy już ją wykorzystasz.</p>`:'';
 const all=M[n].vars.every(v=>val(n,v)!=null||left(n,v).length===1);
 return `<h3>${esc(D.t)}</h3><div class="heads"><details ${s.undo.length||s.done?'':'open'}><summary>Co się wydarzyło</summary><div class="story">${D.story}</div></details>
 <details ${s.undo.length||s.done?'':'open'}><summary>Zasady tej planszy</summary><ul class="rules">${D.rules.map(r=>`<li>${r}</li>`).join('')}</ul></details></div>
 ${n>1?`<details><summary>Ustalenia z poprzednich etapów</summary><ul class="facts">${[1,2,3].filter(i=>i<n).flatMap(i=>JSON.parse(dec(C.st[i].facts))).map(f=>`<li>${esc(f)}</li>`).join('')}</ul></details>`:''}
 ${s.done?doneBox(n):''}
 <div class="work"><div class="left">${n===3?witnesses():clues}</div><div class="right"><div class="stick">${s.done?'':tools(n)}${hintHTML(n)}${ui.msg?`<div class="msg ${ui.msg[0]}" role="status">${esc(ui.msg[1])}</div>`:''}${[,plan,register,unknowns,trolley][n]()}
 ${s.done?'':`<p style="margin:20px 0 0"><button class="btn" data-a="check" ${all?'':'disabled'}>Sprawdź układ</button> ${all?'':'<span class="dim" style="display:block;margin-top:8px">Dostępne, gdy każda pozycja ma jedną odpowiedź.</span>'}</p>`}</div></div></div>
 ${D.clues.length?`<div class="strip"><button class="ico" data-a="cp" aria-label="Poprzednia poszlaka">${UI.prev}</button><p><b>${ui.clue+1}.</b> ${esc(D.clues[ui.clue])}</p><button class="ico" data-a="cn" aria-label="Następna poszlaka">${UI.next}</button></div>`:''}`}
const doneBox=n=>`<div class="msg good">Układ zgadza się z aktami.</div><div class="story">${dec(C.st[n].done)}</div><p><button class="btn" data-a="go" data-i="${n+1}">Przejdź do etapu ${['','II','III','IV','V'][n]}</button></p>`;

/* I: plan kabiny */
function plan(){const n=1,p=ui.person,s=st(1);
 const pal=PID.map(q=>{const v=val(n,q),l=left(n,q).length;return `<button data-a="person" data-i="${q}" aria-pressed="${p===q}" class="${v!=null?'set':''}" aria-label="${PP[q].s}, ${v!=null?'na planie':'możliwych pól: '+l}">${face(q)}<span>${PP[q].k} ${v!=null?'✓':l}</span></button>`}).join('');
 const mv=p&&val(n,p)==null;let g='';
 for(let r=1;r<=9;r++)for(let c=0;c<9;c++){const o=r+'-'+c,z=zoneAt(r,c);if(tile(r,c)||z==='X'){g+='<span class="cell"></span>';continue}
  const who=PID.find(q=>val(n,q)===o),x=mv&&crossed(n,p,o),au=mv&&auto(n,p,o);let inner='';
  if(who)inner=face(who).replace('class="med','class="med'+(who===p?' sel':''))+(s.m[who]?.l?`<span style="position:absolute;inset:3%;border-radius:50%;box-shadow:0 0 0 3px var(${BV[s.m[who].l]})"></span>`:'');
  else if(x)inner=`<span class="x"><svg viewBox="0 0 24 24" fill="none" stroke="var(${BV[s.m[p].x[o]]})" stroke-width="2.600" stroke-linecap="round"><path d="M3 3l18 18M21 3L3 21"/></svg></span>`;
  const lab=`${cellName(o)}, ${C.zones[z].n}${'BRE'.includes(z)&&c!==2&&c!==6?', fotel':''}${P1.lamp.includes(o)?', zapalona lampka':''}`;
  g+=`<button class="cell ${x||au&&!who?'no':''}" data-a="cell" data-i="${o}" aria-label="${lab}${who?', '+PP[who].s:x?', skreślone':''}">${inner}</button>`}
 const pic=(r,c)=>`background-position:${(c+.3)/8.6*100}% ${(r-1+.3)/8.6*100}%`;
 return `<div class="pal">${pal}</div><div class="plan"><div class="lt" aria-hidden="true">${['A','B','','D','E','F','','H','K'].map(c=>`<span>${c}</span>`).join('')}</div><div class="lr" aria-hidden="true">${[1,2,3,4,5,6,7,8,9].map(r=>`<span>${r}</span>`).join('')}</div><div class="cab"><div class="pg">${g}</div></div></div>
 <div class="chips">${[...'GKBCRMEZ'].map(z=>`<span>${zn(z)}${C.zones[z].n}</span>`).join('')}</div>
 <div class="leg"><span><i style="${pic(7,0)}"></i>wolny fotel</span><span><i style="${pic(6,1)}"></i>fotel z zapaloną lampką</span><span><i style="${pic(6,3)}"></i>śpiący pasażer</span><span><i style="${pic(7,6)}"></i>wózek</span></div>`}
const zn=z=>`<i class="zn z${z}">${C.zones[z].k}</i>`;

/* wspólna komórka kandydatów i edytor */
const glyph=(n,v,o)=>n===2?`<i class="z${o}">${C.zones[o].k}</i>`:v.startsWith('os')?`<i>${PP[o].k}</i>`:v.startsWith('pl')?`<i class="sw" style="background:${C.hex[o]}"></i>`:`<i>${ICON[o]}</i>`;
function vcell(n,v,cls=''){const w=val(n,v),l=st(n).m[v]?.l,fx=M[n].fix?.(v)!=null;let inner,bg='';
 if(w!=null){inner=n===2?C.zones[w].k:v.startsWith('os')?`${face(w)}${PP[w].s}`:v.startsWith('pl')?C.cats.pl[w]:`${ICON[w]}${esc(C.short[w])}`;
  if(n===2)cls+=' big z'+w;bg=n===2?'':v.startsWith('pl')?`background:${C.hex[w]};color:${C.dark.includes(w)?'#fff':'#250f2b'}`:'background:#fff';if(l)bg+=`;box-shadow:inset 0 0 0 3px var(${LV[l]})`}
 else inner=`<span class="mini">${M[n].opts(v).map(o=>open(n,v,o)?glyph(n,v,o):'<i class="off"></i>').join('')}</span>`;
 return `<button class="vc ${cls} ${fx?'fix':''}" style="${bg}" data-a="vc" data-i="${v}" aria-pressed="${ui.cell===v}" aria-label="${esc(M[n].name(v))}${w!=null?': '+esc(M[n].on(w,v)):', możliwości: '+left(n,v).length}">${inner}</button>`}
function editor(n){const v=ui.cell;if(!v||!M[n].vars.includes(v))return `<div class="ed"><h4>Wybierz pole w tabeli, żeby skreślać lub wpisywać.</h4></div>`;
 if(M[n].fix?.(v)!=null)return `<div class="ed"><h4>${esc(M[n].name(v))}: ${esc(M[n].on(val(n,v),v))} (ustalone w etapie I)</h4></div>`;
 return `<div class="ed"><h4>${esc(M[n].name(v))}</h4><div class="opts">${M[n].opts(v).map(o=>{const w=val(n,v),no=w!=null?w!==o&&crossed(n,v,o):!open(n,v,o),x=st(n).m[v]?.x?.[o];return `<button data-a="opt" data-i="${o}" class="${w===o?'yes':no?'no':''}" ${x?`style="color:var(${LV[x]})"`:''}>${v.startsWith('os')?face(o):glyph(n,v,o)}${esc(M[n].on(o,v))}</button>`}).join('')}</div></div>`}

/* II: rejestr */
const DIAG=`<svg class="dg" viewBox="0 0 560 150" role="img" aria-label="Schemat przejść między strefami"><g stroke="#b99f92" stroke-width="3" fill="none"><path d="M45 55H515M215 55v55M215 110L305 55M305 55L375 110M375 110L425 55"/></g>${[['G',45,55],['K',125,55],['B',215,55],['C',215,112],['R',305,55],['M',375,112],['E',425,55],['Z',515,55]].map(([z,x,y])=>`<circle cx="${x}" cy="${y}" r="19" fill="var(--z${z})" stroke="#fcf9f7" stroke-width="4"/><text x="${x}" y="${y+5}" text-anchor="middle" fill="${'BCE'.includes(z)?'#fff':'#2b1223'}">${C.zones[z].k}</text><text x="${x+(y>100?26:0)}" y="${y>100?y+5:26}" text-anchor="${y>100?'start':'middle'}">${C.zones[z].h}</text>`).join('')}</svg>`;
function register(){const n=2,cols='grid-template-columns:minmax(76px,1.5fr) repeat(6,minmax(0,1fr))';
 let h=`<div class="tb" style="${cols}"><span></span>${C.times.map(t=>`<span class="ch">${t}</span>`).join('')}`;
 for(const p of PID)h+=`<span class="rh">${face(p)}${PP[p].s}</span>`+[0,1,2,3,4,5].map(t=>vcell(n,p+t)).join('');
 h+=`</div>${editor(n)}<div class="ed"><h4>Rejestr czujników</h4><p class="dim">Ile osób wpisano do strefy z tylu, ile podaje rejestr.</p><div class="tb" style="${cols}"><span></span>${C.times.map(t=>`<span class="ch">${t}</span>`).join('')}`;
 for(const z of 'GKBCRMEZ')h+=`<span class="rh zh z${z}"><b>${C.zones[z].k}</b>${C.zones[z].h}</span>`+[0,1,2,3,4,5].map(t=>{const need=+C.counts[z][t],is=PID.filter(p=>val(n,p+t)===z).length;return `<span class="cnt ${is>need?'over':is===need?'full':''}" >${is}/${need}</span>`}).join('');
 return h+`</div></div><div class="ed"><h4>Schemat przejść</h4>${DIAG}</div>`}

/* III: zeznania */
function chipset(n,v){return `<div class="ty${M[n].opts(v).length===3?' three':''}">${M[n].opts(v).map(o=>{const w=val(n,v),x=st(n).m[v]?.x?.[o],no=w!=null?w!==o:!open(n,v,o);return `<button data-a="pick" data-v="${v}" data-i="${o}" class="${w===o?'yes':no?'no':''}" ${x?`style="color:var(${LV[x]})"`:''}>${esc(M[n].on(o,v))}</button>`}).join('')}</div>`}
function witnesses(){const n=3,s=st(3),hl=ui.hint?.s?ui.hint.s.c:[];
 return `<h3 class="s">Co powiedzieli</h3>${CREW.map(p=>`<section class="wit ${hl.includes(p)?'hl':''}"><header>${face(p)}${esc(PP[p].n)}</header><ol>${C.say[p].map((t,i)=>{const k='z'+p+i,w=s.m[k]?.v;return `<li><span>„${esc(t)}”</span><span class="pf"><button data-a="pf" data-v="${k}" data-i="P" class="${w==='P'?'p':''}" aria-pressed="${w==='P'}" aria-label="prawda">P</button><button data-a="pf" data-v="${k}" data-i="F" class="${w==='F'?'f':''}" aria-pressed="${w==='F'}" aria-label="fałsz">F</button></span></li>`}).join('')}</ol>${chipset(n,'t'+p)}</section>`).join('')}`}
function unknowns(){const n=3,q={R:3,K:1,X:2,S:2};
 return `<div class="ed"><h4>Typy świadków</h4><div class="sums">${Object.keys(q).map(t=>{const k=CREW.filter(p=>val(n,'t'+p)===t).length;return `<div class="${k===q[t]?'full':''}"><b>${k}/${q[t]}</b>${C.types[t].n}</div>`}).join('')}</div></div>
 <div class="ed"><h4>Kiedy podano herbatę?</h4>${chipset(n,'H')}</div><div class="ed"><h4>Kto wziął klucz do apteczki?</h4>${chipset(n,'A')}</div><div class="ed"><h4>Kto zabrał kopertę Dahla?</h4>${chipset(n,'E')}</div>`}

/* IV: wózek */
function trolley(){const n=4;let h=`<div class="tb" style="grid-template-columns:28px repeat(4,minmax(0,1fr))"><span></span>${CAT.map(c=>`<span class="ch">${C.catn[c]}</span>`).join('')}`;
 for(let k=1;k<=8;k++)h+=`<span class="rh dn">${k}</span>`+CAT.map(c=>vcell(n,c+k)).join('');
 return h+`</div>${editor(n)}`}

/* V: raport */
function report(){const s=st(5),D=C.st[5],a=s.acc??={},f=s.fl??={};
 const sel=(k,l,o)=>`<label>${l}<select id="acc-${k}" data-k="${k}" ${s.done?'disabled':''}><option value="">wybierz</option>${o.map(([v,t])=>`<option value="${v}" ${a[k]===v?'selected':''}>${esc(t)}</option>`).join('')}</select></label>`;
 const mins=[1,2,3,4,5].reduce((x,i)=>x+st(i).ms,0)/60000,hc=[1,2,3,4].reduce((x,i)=>x+st(i).hints,0),tr=[1,2,3,4,5].reduce((x,i)=>x+st(i).tries,0);
 return `<h3>${esc(D.t)}</h3><div class="story">${D.story}</div>
 ${s.done?`<div class="msg good">Oskarżenie przyjęte. Fałszywe ustalenie: numer 6.</div><div class="story">${dec(D.done)}</div><div class="res"><div><b>${mins<90?Math.max(1,Math.round(mins))+' min':Math.floor(mins/60)+' h '+Math.round(mins%60)+' min'}</b><span>czas przy planszach</span></div><div><b>${hc}</b><span>podpowiedzi</span></div><div><b>${tr}</b><span>błędne próby</span></div></div>`:''}
 <details ${s.done?'':'open'}><summary>Ustalenia ze wszystkich etapów</summary><ul class="facts">${[1,2,3,4].flatMap(i=>JSON.parse(dec(C.st[i].facts))).map(t=>`<li>${esc(t)}</li>`).join('')}</ul></details>
 <h3 class="s" style="margin-top:26px">Siedem ustaleń inspektora</h3><ol class="find">${C.find.map((t,i)=>`<li><b>${i+1}</b><span>${esc(t)}</span><span class="pf">${['P','F'].map(x=>`<button data-a="fl" data-v="${i}" data-i="${x}" class="${f[i]===x?x.toLowerCase():''}" aria-pressed="${f[i]===x}">${x==='P'?'prawda':'fałsz'}</button>`).join('')}</span></li>`).join('')}</ol><p class="story" style="margin-top:12px"><i>${esc(C.concl)}</i></p>
 ${ui.msg?`<div class="msg ${ui.msg[0]}" role="status">${esc(ui.msg[1])}</div>`:''}
 <h3 class="s" style="margin-top:30px">Twoje oskarżenie</h3><div class="acc">${sel('who','Kto podał herbatę z kroplami?',CREW.map(p=>[p,PP[p].n]))}${sel('when','Kiedy?',C.tea.map((t,i)=>[''+i,t]))}${sel('dr','W której szufladzie ukryto filiżankę?',[1,2,3,4,5,6,7,8].map(k=>[''+k,'Szuflada '+k]))}${sel('why','Jaka tajemnica była motywem?',Object.entries(C.cats.se))}${sel('no','Które ustalenie Welca jest fałszywe?',[1,2,3,4,5,6,7].map(k=>[''+k,'Numer '+k]))}</div>
 ${s.done?'':`<button class="btn" data-a="accuse" ${['who','when','dr','why','no'].every(k=>a[k])?'':'disabled'}>Podpisuję oskarżenie</button>`}`}

/* ---------- zdarzenia ---------- */
const go=n=>{S.cur=n;ui={...ui,hint:null,msg:null,cell:null,clue:0,crew:false};save();draw();scrollTo(0,0)};
const A={
 win:i=>{ui.win=+i;home()},open:()=>{S.open=1;draw();scrollTo(0,0);save()},home:()=>{S.open=0;save();draw();scrollTo(0,0)},
 go:i=>unlocked(+i)&&go(+i),crew:()=>{ui.crew=!ui.crew;draw();if(ui.crew)scrollTo(0,0)},
 mode:i=>{S.mode=i;save();draw()},auto:()=>{S.auto=!S.auto;save();draw()},undo:()=>undo('undo','redo'),redo:()=>undo('redo','undo'),
 hyp:()=>change(()=>{const s=st(S.cur);s.h.push(JSON.stringify(s.m))}),
 hno:()=>change(()=>{const s=st(S.cur);s.m=JSON.parse(s.h.pop())}),
 hyes:()=>change(()=>{const s=st(S.cur),L=s.h.length;s.h.pop();for(const k of Object.values(s.m)){if(k.l===L)k.l=L-1;for(const o in k.x)if(k.x[o]===L)k.x[o]=L-1}}),
 clear:()=>change(()=>{const s=st(S.cur);s.m={};s.h=[]}),
 used:i=>{const u=st(S.cur).used,k=u.indexOf(+i);k<0?u.push(+i):u.splice(k,1);save();draw()},
 cp:()=>{const l=C.st[S.cur].clues.length;ui.clue=(ui.clue+l-1)%l;draw()},cn:()=>{ui.clue=(ui.clue+1)%C.st[S.cur].clues.length;draw()},
 person:i=>{ui.person=ui.person===i?null:i;draw()},
 cell:o=>{if(st(1).done)return;const w=PID.find(q=>val(1,q)===o);if(w&&w!==ui.person){ui.person=w;draw();return}if(!ui.person){ui.msg=['bad','Najpierw wybierz osobę nad planem.'];draw();return}
  if(val(1,ui.person)!=null&&!w&&S.mode==='x')return;mark(ui.person,o)},
 vc:v=>{ui.cell=ui.cell===v?null:v;draw()},opt:o=>mark(ui.cell,o),pick:(o,d)=>mark(d.v,o),
 pf:(o,d)=>change(()=>{const k=mk(3,d.v);k.v===o?delete k.v:(k.v=o,k.l=lvl())}),
 fl:(o,d)=>{const f=st(5).fl;f[d.v]===o?delete f[d.v]:f[d.v]=o;save();draw()},
 hint:()=>{const n=S.cur;ui.hint={...findHint(n),l:1};if(!ui.hint.end)st(n).hints++;save();draw()},hintx:()=>{ui.hint=null;draw()},
 hintmore:()=>{const n=S.cur,h=ui.hint;st(n).hints++;if(h.bad){if(h.l<2)h.l=2;else{change(()=>{delete st(n).m[h.bad]});return}}
  else if(h.l<3)h.l++;else{change(()=>{for(const[v,o]of h.rest)mk(n,v).x[o]=lvl()});return}save();draw()},
 check:()=>{const n=S.cur,s=st(n),T=M[n].truth;if(M[n].vars.every(v=>(val(n,v)??left(n,v)[0])===T[v])){for(const v of M[n].vars)if(val(n,v)==null)mk(n,v).v=T[v];s.done=true;s.h=[];ui.msg=null;ui.hint=null;save();draw();$('.msg.good')?.scrollIntoView({block:'center'})}
  else{s.tries++;ui.msg=['bad','Ten układ nie zgadza się z aktami. Coś w rozumowaniu trzeba cofnąć.'];save();draw()}},
 accuse:()=>{const s=st(5);if(Object.entries(SOL[5]).every(([k,v])=>s.acc[k]===v)){s.done=true;ui.msg=null;save();draw();scrollTo(0,0)}else{s.tries++;ui.msg=['bad','Oskarżenie nie trzyma się dowodów. Przynajmniej jedna z pięciu odpowiedzi jest błędna.'];save();draw()}}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const k=[b.dataset.a,b.dataset.i,b.dataset.v];A[k[0]](k[1],b.dataset);
 if(!b.isConnected){const q=[...document.querySelectorAll(`[data-a="${k[0]}"]`)].find(x=>x.dataset.i===k[1]&&x.dataset.v===k[2]);q?.focus({preventScroll:true})}});
document.addEventListener('change',e=>{const k=e.target.dataset?.k;if(k){st(5).acc[k]=e.target.value;save();draw();$('#acc-'+k)?.focus({preventScroll:true})}});
document.addEventListener('keydown',e=>{if(!S.open||S.cur<1||S.cur>4||e.target.matches('select,input'))return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();e.shiftKey?A.redo():A.undo()}});
draw();
}
