/* Matemática Computacional · motor comum dos slides interativos
   ---------------------------------------------------------------
   Cada baralho (slides/<nome>/index.html) tem os diapositivos em <main id="stage">, carrega este ficheiro
   e depois um <script> com os seus widgets (W.<nome>), as suas perguntas (MCQS, BANCOS) e a chamada start().
   Um <section class="slide"> usa um widget através de data-w="<nome>".
   É o motor dos slides de Álgebra Linear e Aplicações, com os utilitários de números complexos desta UC. */
'use strict';
window.MathJax={
  tex:{inlineMath:[['\\(','\\)']],displayMath:[['\\[','\\]']],packages:{'[+]':['html']},
    macros:{' ':'\\;',C:'\\mathbb{C}',R:'\\mathbb{R}',N:'\\mathbb{N}',Z:'\\mathbb{Z}',Re:'\\operatorname{Re}',Im:'\\operatorname{Im}',
      Arg:'\\operatorname{Arg}',Log:'\\operatorname{Log}',sen:'\\operatorname{sen}',senh:'\\operatorname{senh}',tgi:'\\tan^{-1}',Res:'\\operatorname{Res}',Ind:'\\operatorname{Ind}',
      conj:['\\overline{#1}',1],pd:['\\frac{\\partial #1}{\\partial #2}',2],pdd:['\\frac{\\partial^2#1}{\\partial #2^2}',2],
      /* cores com significado: parte real/u, parte imaginária/v, caminho/módulo, argumento/ponto, certo */
      az:['\\class{bl}{#1}',1],rx:['\\class{pu}{#1}',1],tq:['\\class{tl}{#1}',1],lr:['\\class{pp}{#1}',1],vd:['\\class{gr}{#1}',1],vm:['\\class{rd}{#1}',1],cz:['\\class{cz}{#1}',1]}},
  svg:{fontCache:'global'},
  options:{enableMenu:false},
  startup:{typeset:true,pageReady:function(){return MathJax.startup.defaultPageReady().then(function(){document.documentElement.classList.add('mj-ok');var l=document.getElementById('loading');if(l)l.classList.add('off')})}}
};

/* ---------- temas da unidade curricular (ordem da matéria) ---------- */
const TEMAS=[
  ['numeros-complexos','Números complexos'],
  ['funcoes-complexas','Funções complexas'],
  ['diferenciabilidade','Diferenciabilidade'],
  ['integracao','Integração complexa'],
  ['series-potencias','Séries de potências'],
  ['residuos','Séries de Laurent e resíduos'],
  ['edo','Equações diferenciais ordinárias'],
  ['fourier','Equação do calor e séries de Fourier']];
const TEMA=+document.body.dataset.tema||0;
if(TEMA)document.body.style.setProperty('--tema','"'+TEMA+'."');
/* endereços relativos ao baralho; nas cópias isoladas, data-site aponta para o site publicado */
const SITE=document.body.dataset.site||'../../';
const urlTema=(n,id)=>SITE+'slides/'+TEMAS[n-1][0]+'/index.html'+(id?'#'+id:'');

/* ---------- barras, índice e diapositivo final (iguais em todos os baralhos) ---------- */
(function(){
  const ic=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>';
  const casa=ic('M3 11l9-8 9 8M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5M10 21v-6h4v6');
  document.body.insertAdjacentHTML('afterbegin',
    '<header class="topbar"><div class="tb-in"><a class="brand" href="'+SITE+'index.html" title="Página inicial">Matemática Computacional <i>·</i> 2026/2027</a><span class="sec" id="secLbl"></span><span class="ttl" id="ttlLbl"></span></div><div class="prog"><i id="progBar"></i></div></header>');
  document.body.insertAdjacentHTML('beforeend',
    '<nav class="bottombar" aria-label="Navegação"><div class="bb-in">'
    +'<button class="nbtn round" id="bPrev" aria-label="Anterior">'+ic('M15 18l-6-6 6-6')+'</button><span class="counter" id="counter"></span><button class="nbtn round" id="bNext" aria-label="Seguinte">'+ic('M9 18l6-6-6-6')+'</button><span class="sp"></span>'
    +'<a class="nbtn" href="'+SITE+'index.html" aria-label="Página inicial">'+casa+'<span class="lb">Página inicial</span></a>'
    +'<button class="nbtn" id="bIdx" aria-label="Índice">'+ic('M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01')+'<span class="lb">Índice</span></button>'
    +'<button class="nbtn" id="bStudy" aria-pressed="false" aria-label="Modo estudo: mostrar todos os passos">'+ic('M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z')+'<span class="lb">Modo estudo</span></button>'
    +'<button class="nbtn" id="bFs" aria-label="Ecrã inteiro">'+ic('M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3')+'<span class="lb">Ecrã inteiro</span></button></div></nav>'
    +'<div class="idx" id="idx" hidden><div class="idx-in" role="dialog" aria-label="Índice"><div class="idx-cab"><div class="idx-top"><h3>Índice</h3><a class="btn" href="'+SITE+'index.html">'+casa+'Página inicial</a><button class="btn" id="idxClose">Fechar</button></div>'
    +'<div class="temas" aria-label="Temas">'+TEMAS.map((t,i)=>i+1===TEMA?'<span aria-current="page" title="'+t[1]+'">Tema '+(i+1)+'</span>':'<a href="'+urlTema(i+1)+'" title="'+t[1]+'">Tema '+(i+1)+'</a>').join('')+'</div></div>'
    +'<div id="idxList"></div></div></div><div class="toast" id="toast"></div>');
  if(TEMA){
    const cartao=(n,rot,cor)=>'<a class="card linkcard" style="--c:var(--'+cor+')" href="'+urlTema(n)+'"><p class="kicker">'+rot+'</p><h3>Tema '+n+' · '+TEMAS[n-1][1]+'</h3></a>';
    document.getElementById('stage').insertAdjacentHTML('beforeend',
      '<section class="slide" data-id="continuar" data-title="E a seguir?" data-sec="Explorar em casa"><div class="wrap"><h2>E a seguir?</h2><p class="lead">Fim do Tema '+TEMA+', '+TEMAS[TEMA-1][1]+'.</p>'
      +'<div class="cols3 seguir">'+(TEMA<TEMAS.length?cartao(TEMA+1,'Tema seguinte','teal'):'')+(TEMA>1?cartao(TEMA-1,'Tema anterior','blue'):'')
      +'<a class="card linkcard" style="--c:var(--accent)" href="'+SITE+'index.html"><p class="kicker">Página inicial</p><h3>Todos os temas</h3></a></div>'
      +'<div class="box nota"><span class="k">Antes de avançar</span>Volte a <a data-go="flashcards" href="#flashcards">baralhar os flashcards</a>, reveja o <a data-go="resumo" href="#resumo">resumo</a> e tente os exercícios de <a data-go="para-casa" href="#para-casa">Para casa</a> sem olhar para as respostas.</div></div></section>')}
})();

/* ---------- utilitários ---------- */
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const NS='http://www.w3.org/2000/svg';
function S(tag,at,par){const e=document.createElementNS(NS,tag);if(at)for(const k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e}
function T(par,x,y,txt,cls,extra){const t=S('text',Object.assign({x:x,y:y},cls?{class:cls}:{},extra||{}),par);t.textContent=txt;return t}
const rnd=n=>Math.floor(Math.random()*n), pick=a=>a[rnd(a.length)];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}return null}
const AH='M0 0 L-11 -6 L-11 6Z';
function arrowAt(el,x,y,deg){el.setAttribute('transform','translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+deg.toFixed(1)+')')}

/* ---------- MathJax ---------- */
let mjQ=Promise.resolve();
function mjReady(){return new Promise(res=>{let n=0;(function poll(){const M=window.MathJax;if(M&&M.startup&&M.startup.promise&&M.typesetPromise){M.startup.promise.then(res,res)}else if(n++<500)setTimeout(poll,50);else res()})()})}
/* o visto ✓ fica na mesma linha da igualdade que confirma */
function juntarVisto(root){$$('mjx-container:not([display="true"])',root).forEach(m=>{const n=m.nextSibling;if(!n||n.nodeType!==3||m.parentElement.classList.contains('nw'))return;const r=/^\s*✓/.exec(n.data);if(!r)return;
  n.data=n.data.slice(r[0].length);const s=document.createElement('span');s.className='nw';m.replaceWith(s);s.append(m,' ✓')})}
/* fórmulas mais largas do que o espaço (telemóvel): encolhem até 70 %; se ainda assim não couberem, deslizam dentro da caixa */
function encolher(m,pw){const sv=m.firstElementChild;if(m._fs===undefined)m._fs=m.style.fontSize;m.style.fontSize=m._fs;if(!sv||!(pw>0))return false;
  const w=sv.getBoundingClientRect().width;if(w<=pw+1)return false;const r=pw/w;if(r<.7)return true;
  m.style.fontSize=(.985*r*parseFloat(getComputedStyle(m).fontSize)/parseFloat(getComputedStyle(m.parentElement).fontSize)).toFixed(3)+'em';return false}
function fixWide(root){juntarVisto(root);
  $$('mjx-container',root).forEach(m=>{if(m.getAttribute('display')==='true'){m.classList.remove('wide');m.classList.toggle('wide',encolher(m,m.clientWidth));return}
    let p=m.parentElement;while(p&&getComputedStyle(p).display==='inline')p=p.parentElement;if(!p)return;const c=getComputedStyle(p);
    m.classList.remove('wide');m.classList.toggle('wide',encolher(m,p.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight)))});
  $$('.cad>span',root).forEach(e=>{e.classList.remove('larga');e.classList.toggle('larga',e.scrollWidth>e.clientWidth+1)});
  /* grupos sem quebra que não cabem na linha: deixam de estar presos */
  $$('.nw',root).forEach(n=>{n.style.whiteSpace='';let p=n.parentElement;while(p&&getComputedStyle(p).display==='inline')p=p.parentElement;if(p&&p.clientWidth&&n.getBoundingClientRect().right>p.getBoundingClientRect().right+1)n.style.whiteSpace='normal'})}
function typeset(els){mjQ=mjQ.then(mjReady).then(()=>{if(window.MathJax&&MathJax.typesetPromise)return MathJax.typesetPromise(els)}).then(()=>{(els||[document]).forEach(e=>fixWide(e))}).catch(e=>console.warn('MathJax',e));return mjQ}
/* a pontuação a seguir a uma fórmula não pode passar sozinha para a linha seguinte */
const PONT=/(^|[^\\])(\\\((?:[^\\]|\\[^)])*\\\)[.,;:?!)»]+)/g;
const colaP=h=>h.replace(PONT,'$1<span class="nw">$2</span>');
function colaDOM(raiz){const w=document.createTreeWalker(raiz,NodeFilter.SHOW_TEXT),L=[];while(w.nextNode()){const n=w.currentNode;if(n.nodeValue.includes('\\)')&&!/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)&&!n.parentNode.classList.contains('nw'))L.push(n)}
  L.forEach(n=>{const v=n.nodeValue;let k=0,f=null;v.replace(PONT,(m,a,b,p)=>{f=f||document.createDocumentFragment();f.append(v.slice(k,p+a.length));const e=document.createElement('span');e.className='nw';e.textContent=b;f.append(e);k=p+m.length});if(f){f.append(v.slice(k));n.replaceWith(f)}})}
function setTeX(el,html){html=colaP(html);try{if(window.MathJax&&MathJax.typesetClear)MathJax.typesetClear([el])}catch(e){}el.innerHTML=html;return typeset([el])}

/* ---------- números ---------- */
/* LaTeX em template sem escapar as barras; separa uma macro da letra seguinte (\to + i dá «\to i», não «\toi») */
const TX=(s,...v)=>{let r=s.raw[0];const junta=y=>{r+=(/\\[a-zA-Z]+$/.test(r)&&/^[a-zA-Z]/.test(y)?' ':'')+y};v.forEach((x,i)=>{x=String(x);junta(x);x===''?junta(s.raw[i+1]):r+=s.raw[i+1]});return r};
function fx(x,d){if(d==null)d=4;if(!isFinite(x))return '—';if(Math.abs(x)<0.5*Math.pow(10,-d))x=0;return x.toFixed(d).replace('-','−').replace('.',',')}

/* ---------- aritmética exata (racionais) ---------- */
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){const t=a%b;a=b;b=t}return a}
function lcm(a,b){return a/gcd(a,b)*b}
function Q(n,d){if(d===undefined)d=1;if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;return{n:n/g,d:d/g}}
const qadd=(a,b)=>Q(a.n*b.d+b.n*a.d,a.d*b.d), qsub=(a,b)=>Q(a.n*b.d-b.n*a.d,a.d*b.d);
const qmul=(a,b)=>Q(a.n*b.n,a.d*b.d), qdiv=(a,b)=>Q(a.n*b.d,a.d*b.n);

/* ---------- motor dos diapositivos ---------- */
const slides=$$('.slide'), W={};
const stage=$('#stage'), secLbl=$('#secLbl'), ttlLbl=$('#ttlLbl'), counter=$('#counter'), progBar=$('#progBar');
let cur=-1, study=false;
{const v=store('mc-study');study=v===null?window.innerWidth<760:v==='1'}
function setStudy(v){study=v;document.body.classList.toggle('study',v);$('#bStudy').setAttribute('aria-pressed',String(v));store('mc-study',v?'1':'0')}
const steps=s=>$$('.step',s);
/* em ecrãs baixos, reduz um pouco a letra quando o diapositivo quase cabe; se faltar muito, fica com deslocamento vertical */
function ajustar(s){s.style.fontSize='';if(window.innerWidth<900)return;const H=s.clientHeight,falta=()=>s.scrollHeight-H;
  if(!H||falta()<=2||falta()>.25*H)return;const f=parseFloat(getComputedStyle(s).fontSize);
  for(const k of [.97,.94,.91,.88,.85,.82]){const px=f*k;if(px<13.5)break;s.style.fontSize=px.toFixed(2)+'px';if(falta()<=2)return}
  s.style.fontSize=''}
function restartDraw(s){$$('.draw',s).forEach(p=>{p.classList.remove('run');void p.getBoundingClientRect();p.classList.add('run')})}
function go(n,mode){n=clamp(n,0,slides.length-1);if(n===cur)return;
  const old=slides[cur];if(old){old.classList.remove('active');if(old._leave)old._leave();const w=W[old.dataset.w];if(w&&w.leave)w.leave(old)}
  slides.forEach((s,i)=>s.classList.toggle('past',i<n));
  const s=slides[n];cur=n;steps(s).forEach(e=>e.classList.toggle('on',mode==='end'));
  ajustar(s);s.classList.add('active');s.scrollTop=0;restartDraw(s);
  secLbl.textContent=rotSec(s.dataset.sec||'');ttlLbl.textContent=s.dataset.title||'';
  counter.textContent=(n+1)+' / '+slides.length;progBar.style.width=(100*(n+1)/slides.length)+'%';
  const id=s.dataset.id;if(location.hash.slice(1)!==id){try{history.replaceState(null,'','#'+id)}catch(e){try{location.hash=id}catch(_){}}}
  if(s._enter)s._enter();{const w=W[s.dataset.w];if(w&&w.enter)w.enter(s)}
  $$('#idxList li').forEach(li=>li.classList.toggle('cur',+li.dataset.i===n));
}
function next(){const s=slides[cur];if(!study){const h=steps(s).find(e=>!e.classList.contains('on'));if(h){h.classList.add('on');try{h.scrollIntoView({block:'nearest',behavior:RM?'auto':'smooth'})}catch(e){}return}}go(cur+1,'start')}
function prev(){const s=slides[cur];if(!study){const on=steps(s).filter(e=>e.classList.contains('on'));if(on.length){on[on.length-1].classList.remove('on');return}}go(cur-1,'end')}
const idxOf=id=>slides.findIndex(s=>s.dataset.id===id);

/* diapositivos de secção: lista dos diapositivos de cada secção e trilho das secções */
function buildSecs(){const secs=slides.filter(s=>s.classList.contains('secao'));
  secs.forEach((s,k)=>{const i0=slides.indexOf(s);let h='';
    for(let i=i0+1;i<slides.length&&!slides[i].classList.contains('secao');i++){const t=slides[i],tt=t.dataset.title||'';
      const tg=/^(Exercício (aleatório|interativo)|Perguntas rápidas)/.test(tt)?'<i class="tg">exercício</i>':'';
      h+='<li data-go="'+t.dataset.id+'"><span>'+(i+1)+'</span><b>'+tt+'</b>'+tg+'</li>'}
    const nu=$('.sec-num',s),kk=$('.kicker',s);if(nu)nu.textContent=numSec(k);if(kk)kk.textContent='Tema '+TEMA+' · Secção '+(k+1)+' de '+secs.length;
    const l=$('[data-out=seclist]',s);if(l)l.innerHTML=h;
    const tr=$('[data-out=sectrack]',s);if(tr)tr.innerHTML='<span class="tiny muted" style="margin-right:.3em">Secções</span>'+secs.map((x,j)=>'<button data-go="'+x.dataset.id+'" title="'+x.dataset.title+'"'+(j===k?' aria-current="true"':'')+'>'+numSec(j)+'</button>').join('')})}
/* numeração das secções: tema.secção */
const numSec=k=>(TEMA?TEMA+'.':'')+(k+1);
const secoes=slides.filter(s=>s.classList.contains('secao')).map(s=>s.dataset.sec);
const rotSec=x=>{const k=secoes.indexOf(x);return k<0?(TEMA?'Tema '+TEMA:''):numSec(k)+' '+x};

/* índice */
const idx=$('#idx');
function buildIdx(){let h='',sec=null;slides.forEach((s,i)=>{const sc=s.dataset.sec||'Início';if(sc!==sec){if(sec!==null)h+='</ol>';h+='<h4>'+(secoes.includes(sc)?rotSec(sc):sc)+'</h4><ol>';sec=sc}h+='<li data-i="'+i+'"><button data-i="'+i+'"><span>'+(i+1)+'</span>'+s.dataset.title+'</button></li>'});$('#idxList').innerHTML=h+'</ol>'}
function openIdx(){idx.hidden=false;const c=$('#idxList li.cur button');if(c)c.focus()}
function closeIdx(){idx.hidden=true}
$('#idxList').addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(b){go(+b.dataset.i,'start');closeIdx()}});
idx.addEventListener('click',e=>{if(e.target===idx)closeIdx()});
$('#idxClose').addEventListener('click',closeIdx);

/* toast e ecrã inteiro */
let toastT=0;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2200)}
function fullscreen(){const d=document,el=d.documentElement;try{if(d.fullscreenElement){d.exitFullscreen().catch(()=>{})}else if(el.requestFullscreen){el.requestFullscreen().catch(()=>toast('O ecrã inteiro não está disponível aqui.'))}else toast('O ecrã inteiro não está disponível aqui.')}catch(e){toast('O ecrã inteiro não está disponível aqui.')}}

/* botões e teclado */
$('#bPrev').addEventListener('click',prev);$('#bNext').addEventListener('click',next);
$('#bIdx').addEventListener('click',()=>idx.hidden?openIdx():closeIdx());
$('#bStudy').addEventListener('click',()=>{setStudy(!study);toast(study?'Modo estudo: todos os passos visíveis.':'Modo aula: os passos aparecem um a um.')});
$('#bFs').addEventListener('click',fullscreen);
document.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&e.detail>0)b.blur();const g=e.target.closest('[data-go]');if(g){e.preventDefault();const i=idxOf(g.dataset.go);if(i>=0)go(i,'start')}});
/* teclado e apontadores de apresentação (que costumam enviar PageDown/PageUp ou ↓/↑, por vezes F5/Esc) */
const NEXTK=['ArrowRight','ArrowDown','PageDown'],PREVK=['ArrowLeft','ArrowUp','PageUp'];
document.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  const k=e.key,tg=e.target;
  if(tg.closest&&tg.closest('input,textarea,select')){if(k==='Escape'){tg.blur();return}
    if(k==='PageDown'||k==='PageUp'||k==='ArrowDown'||k==='ArrowUp'){tg.blur()}else return}
  if(!idx.hidden){if(k==='Escape'||k==='i'||k==='I'){closeIdx();e.preventDefault()}return}
  const onBtn=tg.closest&&tg.closest('button');
  if(NEXTK.includes(k)||(k===' '&&!e.shiftKey&&!onBtn)){e.preventDefault();next()}
  else if(PREVK.includes(k)||(k===' '&&e.shiftKey&&!onBtn)){e.preventDefault();prev()}
  else if(k==='Home'){e.preventDefault();go(0,'start')}else if(k==='End'){e.preventDefault();go(slides.length-1,'start')}
  else if(k==='F5'){e.preventDefault();if(!document.fullscreenElement)fullscreen()}
  else if(k==='f'||k==='F'){fullscreen()}else if(k==='e'||k==='E'){$('#bStudy').click()}else if(k==='i'||k==='I'){openIdx()}
});
/* gestos */
let tx=null,ty=null;
stage.addEventListener('touchstart',e=>{const t=e.target;if(e.touches.length!==1||t.closest('input,button,canvas,.nosw,.seg,.opts')){tx=null;return}const mj=t.closest('mjx-container');if(mj&&mj.scrollWidth>mj.clientWidth+2){tx=null;return}tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
stage.addEventListener('touchend',e=>{if(tx===null)return;const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;tx=null;if(Math.abs(dx)>60&&Math.abs(dx)>1.6*Math.abs(dy)){dx<0?next():prev()}},{passive:true});
window.addEventListener('hashchange',()=>{const i=idxOf(location.hash.slice(1));if(i>=0)go(i,'start')});

/* segmentos que alternam pilhas (genérico) */
function bindSegs(){$$('.seg[data-stack]').forEach(seg=>{const name=seg.dataset.stack,slide=seg.closest('.slide'),bs=$$('button',seg);
  const set=i=>{bs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));$$('[data-stackof="'+name+'"]',slide).forEach(st=>Array.from(st.children).forEach((c,j)=>c.classList.toggle('on',i===j)));seg.dispatchEvent(new CustomEvent('segchange',{detail:i}))};
  bs.forEach((b,i)=>b.addEventListener('click',()=>set(i)));set(0)})}

/* passos dos exercícios aleatórios */
function stepper(box,bN,bA){let k=0;
  function upd(scroll){const xs=$$('.xstep',box);xs.forEach((x,i)=>{x.classList.toggle('on',i<k);x.classList.toggle('last',i===k-1&&!x.classList.contains('fin'))});const done=k>=xs.length;bN.disabled=done;bA.disabled=done;
    const sl=box.closest('.slide');if(sl&&(scroll?sl.scrollHeight>sl.clientHeight+2:sl.style.fontSize)&&sl.classList.contains('active'))ajustar(sl);
    if(scroll&&k>0){const l=xs[Math.min(k,xs.length)-1];try{l.scrollIntoView({block:'nearest',behavior:RM?'auto':'smooth'})}catch(e){}}}
  bN.addEventListener('click',()=>{k++;upd(true)});bA.addEventListener('click',()=>{k=999;upd(true)});
  return{set(html){k=0;const p=setTeX(box,html);upd(false);return p.then(()=>upd(false))}}}
/* linhas umas por baixo das outras, com folga entre elas (para fórmulas altas, como matrizes e frações) */
const folga=L=>L.map(x=>'<div class="folga">'+x+'</div>').join('');
const XS=(k,body,fin)=>'<div class="xstep'+(fin?' fin':'')+'"><span class="xs-k">'+k+'</span>'+body+'</div>';

/* ======================================================================
   Números complexos: valores numéricos {re, im}
   ====================================================================== */
const C=(re,im)=>({re:re,im:im||0});
const cadd=(a,b)=>C(a.re+b.re,a.im+b.im), csub=(a,b)=>C(a.re-b.re,a.im-b.im);
const cmul=(a,b)=>C(a.re*b.re-a.im*b.im,a.re*b.im+a.im*b.re);
const cdiv=(a,b)=>{const d=b.re*b.re+b.im*b.im;return C((a.re*b.re+a.im*b.im)/d,(a.im*b.re-a.re*b.im)/d)};
const cabs=a=>Math.hypot(a.re,a.im), carg=a=>Math.atan2(a.im,a.re);
const cexp=a=>C(Math.exp(a.re)*Math.cos(a.im),Math.exp(a.re)*Math.sin(a.im));
const csin=a=>C(Math.sin(a.re)*Math.cosh(a.im),Math.cos(a.re)*Math.sinh(a.im));
const ccos=a=>C(Math.cos(a.re)*Math.cosh(a.im),-Math.sin(a.re)*Math.sinh(a.im));
const clog=a=>C(Math.log(cabs(a)),carg(a));
const cis=t=>C(Math.cos(t),Math.sin(t)), cpol=(r,t)=>C(r*Math.cos(t),r*Math.sin(t));
function cpow(a,n){let r=C(1,0);for(let i=0;i<n;i++)r=cmul(r,a);return r}
/* texto simples de a+bi com d casas decimais */
function fc(re,im,d){if(d==null)d=4;const t=0.5*Math.pow(10,-d);if(Math.abs(im)<t)return fx(re,d);if(Math.abs(re)<t)return fx(im,d)+'i';return fx(re,d)+(im<0?' − ':' + ')+fx(Math.abs(im),d)+'i'}
const fC=(z,d)=>fc(z.re,z.im,d==null?2:d);
/* integrais pela regra de Simpson: ∫f(γ(t))γ′(t)dt e integral real */
function cint(f,g,dg,t0,t1,N){const h=(t1-t0)/N;let sr=0,si=0;for(let j=0;j<=N;j++){const t=t0+j*h,w=(j===0||j===N)?1:(j%2?4:2);const v=cmul(f(g(t)),dg(t));sr+=w*v.re;si+=w*v.im}return C(sr*h/3,si*h/3)}
function rint(f,a,b,N){const h=(b-a)/N;let s=0;for(let j=0;j<=N;j++){const w=(j===0||j===N)?1:(j%2?4:2);s+=w*f(a+j*h)}return s*h/3}

/* ---------- complexos exatos, com partes real e imaginária racionais ---------- */
function G(re,im){if(im===undefined)im=0;return{re:typeof re==='object'?re:Q(re),im:typeof im==='object'?im:Q(im)}}
const gadd=(a,b)=>G(qadd(a.re,b.re),qadd(a.im,b.im)), gsub=(a,b)=>G(qsub(a.re,b.re),qsub(a.im,b.im));
const gmul=(a,b)=>G(qsub(qmul(a.re,b.re),qmul(a.im,b.im)),qadd(qmul(a.re,b.im),qmul(a.im,b.re)));
const gconj=a=>G(a.re,Q(-a.im.n,a.im.d)), gneg=a=>G(Q(-a.re.n,a.re.d),Q(-a.im.n,a.im.d));
const gabs2=a=>qadd(qmul(a.re,a.re),qmul(a.im,a.im));
function gdiv(a,b){const d=gabs2(b),n=gmul(a,gconj(b));return G(qdiv(n.re,d),qdiv(n.im,d))}
const gzero=a=>a.re.n===0&&a.im.n===0;
const gnum=a=>C(a.re.n/a.re.d,a.im.n/a.im.d);
const gscale=(a,k)=>G(qmul(a.re,typeof k==='object'?k:Q(k)),qmul(a.im,typeof k==='object'?k:Q(k)));

/* ---------- TeX de números ---------- */
/* racional */
const qT=a=>{a=typeof a==='object'?a:Q(a);return a.d===1?String(a.n):(a.n<0?'-':'')+'\\frac{'+Math.abs(a.n)+'}{'+a.d+'}'};
/* p+qi com p e q inteiros */
function giT(p,q){if(q===0)return String(p);const qa=Math.abs(q),qi=(qa===1?'':qa)+'i';if(p===0)return(q<0?'-':'')+qi;return p+(q<0?'-':'+')+qi}
/* complexo racional numa só fração */
function cT(z){const L=lcm(z.re.d,z.im.d),p=z.re.n*(L/z.re.d),q=z.im.n*(L/z.im.d);
  if(L===1)return giT(p,q);
  if(q===0)return(p<0?'-':'')+'\\frac{'+Math.abs(p)+'}{'+L+'}';
  if(p===0)return(q<0?'-':'')+'\\frac{'+(Math.abs(q)===1?'':Math.abs(q))+'i}{'+L+'}';
  if(p<0&&q<0)return'-\\frac{'+giT(-p,-q)+'}{'+L+'}';
  return'\\frac{'+giT(p,q)+'}{'+L+'}'}
function par(t){return /^[0-9]+$|^[0-9]*i$|^\\frac\{[^{}]*\}\{[0-9]+\}$/.test(t)?t:'\\left('+t+'\\right)'}
function parPow(t){return /^[0-9]+$|^i$/.test(t)?t:'('+t+')'}
function parSub(t){return /^[0-9]+$|^[0-9]*i$/.test(t)?t:'('+t+')'}
/* w·π, com w complexo racional */
function piT(w){if(gzero(w))return'0';const L=lcm(w.re.d,w.im.d),p=w.re.n*(L/w.re.d),q=w.im.n*(L/w.im.d);
  const one=(c,sy)=>{const a=Math.abs(c);return(c<0?'-':'')+(L===1?(a===1?'':a)+sy:'\\frac{'+(a===1?'':a)+sy+'}{'+L+'}')};
  if(q===0)return one(p,'\\pi');if(p===0)return one(q,'\\pi i');
  return L===1?'('+giT(p,q)+')\\pi':'\\frac{('+giT(p,q)+')\\pi}{'+L+'}'}
/* (n/d)·π em TeX e em texto simples */
const angT=(n,d)=>piT(G(Q(n,d)));
function angX(n,d){const a=Q(n,d===undefined?1:d);if(a.n===0)return'0';const m=Math.abs(a.n);return(a.n<0?'−':'')+(m===1?'':m)+'π'+(a.d===1?'':'/'+a.d)}
/* fatores z-a, (z-a)^m e denominadores */
function zm(a){if(gzero(a))return'z';const t=cT(gneg(a));return'z'+(t[0]==='-'?t:'+'+t)}
function zpow(a,m){if(gzero(a))return m===1?'z':'z^{'+m+'}';return m===1?'('+zm(a)+')':'('+zm(a)+')^{'+m+'}'}
function zden(a,m){return m===1?zm(a):zpow(a,m)}
function pz(t){return t==='z'?'z':'('+t+')'}
function txt(z){return cT(z).replace(/-/g,'−')}
function sqrtT(d2){const r=Math.round(Math.sqrt(d2));return r*r===d2?String(r):'\\sqrt{'+d2+'}\\approx '+fx(Math.sqrt(d2),2).replace(',','{,}')}
/* √n simplificada: [a,b] com √n = a√b, e o TeX correspondente */
function sqrtParts(n){let a=1,b=n;for(let k=2;k*k<=b;k++)while(b%(k*k)===0){b/=k*k;a*=k}return[a,b]}
function raizT(n){const[a,b]=sqrtParts(n);return b===1?String(a):(a===1?'':a)+'\\sqrt{'+b+'}'}
/* polinómio de 2.º grau s·v²+p·v+q */
function polyT(s,p,q,v){const parts=[];if(s)parts.push((s===1?'':s===-1?'-':s)+v+'^2');
  if(p)parts.push((p<0?'-':(parts.length?'+':''))+(Math.abs(p)===1?'':Math.abs(p))+v);
  if(q)parts.push((q<0?'-':(parts.length?'+':''))+Math.abs(q));return parts.length?parts.join(''):'0'}
/* soma de parcelas [[coeficiente inteiro ou racional, símbolo], …]: [[2,'x'],[-1,'y']] → 2x-y */
function somaT(L){let s='';L.forEach(([a,v])=>{a=typeof a==='object'?a:Q(a);if(a.n===0)return;const m=Q(Math.abs(a.n),a.d),co=v===''?qT(m):(m.n===1&&m.d===1?'':qT(m));s+=(a.n<0?'-':(s?'+':''))+co+v});return s||'0'}
const clean=t=>t.replace(/\+-/g,'-');
/* número com sinal para juntar a uma expressão: 3 → +3, -2 → -2 */
const sg=a=>a<0?String(a):'+'+a;
const pn=a=>a<0?'('+a+')':String(a);

/* ---------- arcos notáveis: seno e cosseno exatos de n·π/12 com n múltiplo de 2 ou 3 ---------- */
const NOT={0:['1','0'],2:['\\frac{\\sqrt3}{2}','\\frac12'],3:['\\frac{\\sqrt2}{2}','\\frac{\\sqrt2}{2}'],4:['\\frac12','\\frac{\\sqrt3}{2}'],6:['0','1']};
/* [cos, sen] em TeX de n·π/12 */
function csT(n){n=((n%24)+24)%24;const q=Math.floor(n/6),r=n%6;let c,s;const inv=a=>a==='0'?'0':(a[0]==='-'?a.slice(1):'-'+a);
  if(n<=6){[c,s]=NOT[n]}else if(n<=12){const t=NOT[12-n];c=inv(t[0]);s=t[1]}else if(n<=18){const t=NOT[n-12];c=inv(t[0]);s=inv(t[1])}else{const t=NOT[24-n];c=t[0];s=inv(t[1])}return[c,s]}

/* ---------- complexos notáveis: módulo c√B e argumento n·π/12 (n múltiplo de 2 ou de 3) ---------- */
/* a√b em TeX, sem sinal; suf = 'i' na parte imaginária */
function radT(a,b,suf){const m=Q(Math.abs(a.n),a.d),s=b===1?'':'\\sqrt{'+b+'}',um=m.n===1&&m.d===1;
  if(m.d===1)return(um&&(s||suf)?'':String(m.n))+s+(suf?(s?'\\,':'')+suf:'');
  return'\\frac{'+((m.n===1&&s?'':m.n)+s)+'}{'+m.d+'}'+(suf||'')}
const COS12={0:[Q(1),1],2:[Q(1,2),3],3:[Q(1,2),2],4:[Q(1,2),1],6:[Q(0),1]};
/* cosseno de n·π/12 como [a,b] = a√b */
function cos12(n){n=((n%24)+24)%24;if(n>12)n=24-n;const neg=n>6;if(neg)n=12-n;const[a,b]=COS12[n];return[Q(neg?-a.n:a.n,a.d),b]}
const notavel12=n=>n%2===0||n%3===0;
/* c√B·e^{inπ/12} na forma cartesiana: {t: TeX, re:[a,b], im:[a,b], v: valor} */
function cartP(c,B,n){c=typeof c==='object'?c:Q(c);const f=([a,b])=>{const[k,r]=sqrtParts(B*b);const q=qmul(qmul(a,c),Q(k));return[q,q.n===0?1:r]};
  const x=f(cos12(n)),y=f(cos12(n-6));let t='';if(x[0].n)t+=(x[0].n<0?'-':'')+radT(x[0],x[1]);if(y[0].n)t+=(y[0].n<0?'-':(t?'+':''))+radT(y[0],y[1],'i');
  const nv=([q,b])=>q.n/q.d*Math.sqrt(b);return{t:t||'0',re:x,im:y,v:C(nv(x),nv(y))}}
/* argumento principal, em múltiplos de π/12, no intervalo ]-12,12] */
const princ=n=>{n=((n%24)+24)%24;return n>12?n-24:n};
/* complexo notável com fator inteiro k: eixos (módulo k), diagonais (k√2), ângulos de π/6 e π/3 (2k) */
function notavel(n,k){n=princ(n);const c=n%6===0?k:n%3===0?k:2*k,B=n%3===0&&n%6!==0?2:1,r=cartP(c,B,n);
  return{n:n,c:c,B:B,r2:c*c*B,rT:raizT(c*c*B),aT:angT(n,12),z:r.t,re:r.re,im:r.im,v:r.v}}
/* forma polar em TeX: r·e^{iθ}, com θ = (p/q)π */
const angE=(p,q)=>{const a=Q(p,q),m=Math.abs(a.n);return(a.n<0?'-':'')+'i'+(m===1?'':m)+'\\pi'+(a.d===1?'':'/'+a.d)};
function polT(rT,p,q){return p===0?rT:(rT==='1'?'':rT+'\\,')+'e^{'+angE(p,q)+'}'}
/* potência inteira de r=√r2: devolve [c,B] com r^m = c√B */
function potR(r2,m){const h=Math.floor(m/2);let c=Math.pow(r2,h);if(m%2===0)return[c,1];const[a,b]=sqrtParts(r2);return[c*a,b]}
const quadr=v=>v.re>0?(v.im>0?1:4):(v.im>0?2:3);
/* passo «argumento principal» de um complexo notável */
function argPasso(w){const a=w.re[0].n,b=w.im[0].n;
  if(b===0)return'\\(z\\) está no semieixo real '+(a>0?'positivo':'negativo')+', logo \\(\\Arg z='+w.aT+'\\).';
  if(a===0)return'\\(z\\) está no semieixo imaginário '+(b>0?'positivo':'negativo')+', logo \\(\\Arg z='+w.aT+'\\).';
  const q=quadr(w.v),t=princ(w.n)-(q===2?12:q===3?-12:0),tg={2:'\\frac{\\sqrt3}{3}',3:'1',4:'\\sqrt3','-2':'-\\frac{\\sqrt3}{3}','-3':'-1','-4':'-\\sqrt3'}[t];
  return'\\(z\\) está no '+q+'.º quadrante e \\(\\frac ba='+tg+'\\), logo<br>\\(\\Arg z=\\tgi\\!\\left('+tg+'\\right)'+(q===2?'+\\pi':q===3?'-\\pi':'')+(q===1||q===4?'':'='+angT(t,12)+(q===2?'+\\pi':'-\\pi'))+'='+w.aT+'\\).'}

/* soma de parcelas com coeficientes complexos racionais: [[G(1,2),'z'],[G(0,1),'']] → (1+2i)z+i */
function gsT(L){let s='';L.forEach(([g,y])=>{if(gzero(g))return;const re=g.im.n===0,im=g.re.n===0;let t=cT(g);
  if(y){if(t==='1')t='';else if(t==='-1')t='-';else if(!re&&!im&&g.re.d===1&&g.im.d===1)t='('+t+')'}
  s+=(s&&t[0]!=='-'?'+':'')+t+y});return s||'0'}

/* ---------- animação ---------- */
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const f2=x=>fx(x,2);
function animate(dur,step,done){let raf=0;const t0=performance.now();const D=RM?1:dur;const f=now=>{const u=Math.min(1,(now-t0)/D);step(u);if(u<1)raf=requestAnimationFrame(f);else{raf=0;done&&done()}};raf=requestAnimationFrame(f);return()=>cancelAnimationFrame(raf)}
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1),x=a[i];a[i]=a[j];a[j]=x}return a};

/* ======================================================================
   Vista 3D em SVG (projeção simples, arrastar para rodar)
   ====================================================================== */
function View3D(svg,U,opt){opt=opt||{};let az=opt.az!=null?opt.az:-2.3,el=opt.el!=null?opt.el:.38,spin=!RM&&opt.spin!==false,drag=null,raf=0;const g=S('g',{},svg);const V={g:g,U:U,draw:()=>{}};
  V.pr=p=>{const ca=Math.cos(az),sa=Math.sin(az),x1=p[0]*ca-p[1]*sa,y1=p[0]*sa+p[1]*ca;return[200+U*x1,200-U*(y1*Math.sin(el)+p[2]*Math.cos(el))]};
  V.depth=p=>{const ca=Math.cos(az),sa=Math.sin(az);return -(p[0]*sa+p[1]*ca)*Math.cos(el)+p[2]*Math.sin(el)};
  V.clear=()=>{g.innerHTML=''};
  V.ln=(p,q,st,par)=>{const a=V.pr(p),b=V.pr(q);return S('line',{x1:a[0].toFixed(1),y1:a[1].toFixed(1),x2:b[0].toFixed(1),y2:b[1].toFixed(1),style:st},par||g)};
  V.poly=(ps,st,par)=>S('polygon',{points:ps.map(V.pr).map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' '),style:st},par||g);
  V.path=(ps,st,par)=>S('polyline',{points:ps.map(V.pr).map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' '),style:st,fill:'none'},par||g);
  V.txt=(p,t,col,dx,dy)=>{const q=V.pr(p);return T(g,q[0]+(dx||0),q[1]+(dy||0),t,'m',{style:'fill:'+col})};
  V.arr=(p,col,w,lab,from,dash)=>{from=from||[0,0,0];const a=V.pr(from),b=V.pr(p),dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);if(L<2)return;const ux=dx/L,uy=dy/L,h=Math.min(11,L*.6);
    S('line',{x1:a[0].toFixed(1),y1:a[1].toFixed(1),x2:(b[0]-ux*h*.8).toFixed(1),y2:(b[1]-uy*h*.8).toFixed(1),style:'stroke:'+col+';stroke-width:'+w+';stroke-linecap:round'+(dash?';stroke-dasharray:6 5':'')},g);
    S('polygon',{points:[[b[0],b[1]],[b[0]-ux*h-uy*h*.5,b[1]-uy*h+ux*h*.5],[b[0]-ux*h+uy*h*.5,b[1]-uy*h-ux*h*.5]].map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' '),style:'fill:'+col},g);
    if(lab)T(g,b[0]+ux*14-6,b[1]+uy*14+5,lab,'m',{style:'fill:'+col})};
  V.axes=(r,lab)=>{[[1,0,0,'x'],[0,1,0,'y'],[0,0,1,'z']].forEach(([a,b,c,l])=>{V.ln([-r*.75*a,-r*.75*b,-r*.75*c],[r*a,r*b,r*c],'stroke:var(--muted);stroke-width:1.2;opacity:.5');if(lab!==false){const q=V.pr([(r+.18)*a,(r+.18)*b,(r+.18)*c]);T(g,q[0]-4,q[1]+5,l,'m',{style:'fill:var(--muted)'})}})};
  V.dot=(p,col,r)=>{const q=V.pr(p);return S('circle',{cx:q[0].toFixed(1),cy:q[1].toFixed(1),r:r||4,style:'fill:'+col},g)};
  function loop(){if(spin&&!drag){az+=.0035;V.draw()}raf=requestAnimationFrame(loop)}
  svg.style.cursor='grab';svg.style.touchAction='none';
  svg.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('.handle'))return;drag={x:e.clientX,y:e.clientY};svg.style.cursor='grabbing';try{svg.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
  svg.addEventListener('pointermove',e=>{if(!drag)return;const k=360/Math.max(200,svg.getBoundingClientRect().width);az+=(e.clientX-drag.x)*.01*k;el=clamp(el+(e.clientY-drag.y)*.01*k,-.3,1.45);drag={x:e.clientX,y:e.clientY};V.draw()});
  ['pointerup','pointercancel'].forEach(k=>svg.addEventListener(k,()=>{drag=null;svg.style.cursor='grab'}));
  V.setSpin=v=>{spin=v&&!RM;if(opt.btn)opt.btn.setAttribute('aria-pressed',String(spin))};
  V.toggleSpin=()=>V.setSpin(!spin);
  V.start=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)};V.stop=()=>cancelAnimationFrame(raf);
  if(opt.btn){opt.btn.addEventListener('click',V.toggleSpin);V.setSpin(spin)}
  return V}

/* diagramas: setas entre as caixas [data-n], a partir das indicadas em data-de; a seta desenha-se quando a caixa aparece */
W.diag={init(s){const D=$('[data-diag]',s),sv=$('svg.lig',D),qu=D.classList.contains('quadro'),N={},L=[];$$('[data-n]',D).forEach(e=>{N[e.dataset.n]=e});
  $$('[data-de]',D).forEach(e=>e.dataset.de.split(' ').forEach(a=>L.push({a:N[a],b:e,g:S('g',{class:'li'},sv)})));
  const R=e=>({x:e.offsetLeft,y:e.offsetTop,w:e.offsetWidth,h:e.offsetHeight,c:e.offsetLeft+e.offsetWidth/2});
  function sync(){const st=document.body.classList.contains('study');L.forEach(l=>l.g.classList.toggle('on',st||!l.b.classList.contains('step')||l.b.classList.contains('on')))}
  function dr(){if(!D.offsetWidth)return;sv.setAttribute('viewBox','0 0 '+D.offsetWidth+' '+D.offsetHeight);L.forEach(({a,b,g})=>{const p=R(a),q=R(b);let d,x=q.c,y=q.y-3,an=90,lx,ly;
      if(!qu){const e=Math.sign(q.c-p.c),x0=p.c+e*p.w*.22,y0=p.y+p.h+4;x=q.c-e*q.w*.18;d='M'+x0+' '+y0+'L'+x+' '+y;an=Math.atan2(y-y0,x-x0)*180/Math.PI}
      else if(q.y<p.y+p.h&&p.y<q.y+q.h){x=q.x-3;y=(Math.max(p.y,q.y)+Math.min(p.y+p.h,q.y+q.h))/2;an=0;d='M'+(p.x+p.w)+' '+y+'H'+x;lx=(p.x+p.w+x)/2;ly=y-7}
      else if(q.c>p.x&&q.c<p.x+p.w){d='M'+q.c+' '+(p.y+p.h)+'V'+y;lx=q.c+20;ly=(p.y+p.h+y)/2+4}
      else if('baixo' in b.dataset)d='M'+p.c+' '+(p.y+p.h)+'V'+(p.y+p.h+q.y)/2+'H'+q.c+'V'+y;
      else{const e=q.c<p.x,x0=e?p.x:p.x+p.w,y0=p.y+p.h/2;d='M'+x0+' '+y0+'H'+q.c+'V'+y;lx=(x0+q.c)/2;ly=y0-6}
      g.innerHTML='';S('path',{class:'fio',d:d,pathLength:1},g);const h=S('path',{class:'pt',d:AH},g);arrowAt(h,x,y,an);if(b.dataset.r&&lx)T(g,lx,ly,b.dataset.r,'',{'text-anchor':'middle'})})}
  sync();dr();new MutationObserver(sync).observe(D,{attributes:true,subtree:true,attributeFilter:['class']});new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
  if(window.ResizeObserver){const o=new ResizeObserver(dr);o.observe(D);Object.values(N).forEach(e=>o.observe(e))}}};

/* ======================================================================
   Widgets genéricos: perguntas rápidas e flashcards
   ====================================================================== */
W.mcq={init(s){const nn=$('[data-out=n]',s),q=$('[data-out=q]',s),ops=$('[data-out=opts]',s),fb=$('[data-out=fb]',s),sc=$('[data-out=score]',s);
  const MCQ=MCQS[s.dataset.set];let i=0;const st=MCQ.map(()=>null);
  function show(){const it=MCQ[i];nn.textContent='Pergunta '+(i+1)+' de '+MCQ.length;ops.innerHTML='';
    it[1].forEach((o,j)=>{const b=document.createElement('button');b.innerHTML='<b>'+'ABCD'[j]+')</b> '+o;b.addEventListener('click',()=>ans(j));ops.appendChild(b)});
    setTeX(q,it[0]);typeset([ops]);paint()}
  function paint(){const it=MCQ[i],a=st[i];$$('button',ops).forEach((b,j)=>{b.disabled=a!==null;b.className=a===null?'':(j===it[2]?'right':(j===a?'wrong':''))});
    if(a===null){fb.innerHTML='<span class="muted small">Escolha uma opção.</span>'}else setTeX(fb,(a===it[2]?'<span class="good">Certo!</span> ':'<span class="bad">Não está certo.</span> ')+it[3]);
    const ok=st.filter((x,j)=>x===MCQ[j][2]).length,tot=st.filter(x=>x!==null).length;sc.textContent='acertos: '+ok+' / '+tot}
  function ans(j){if(st[i]!==null)return;st[i]=j;paint()}
  $('[data-act=next]',s).addEventListener('click',()=>{i=(i+1)%MCQ.length;show()});$('[data-act=prev]',s).addEventListener('click',()=>{i=(i-1+MCQ.length)%MCQ.length;show()});show()}};
W.flash={init(s){const box=$('[data-out=cards]',s),cards=()=>$$('.flash',box);
  box.addEventListener('click',e=>{const f=e.target.closest('.flash');if(f)f.classList.toggle('virado')});
  box.addEventListener('keydown',e=>{const f=e.target.closest('.flash');if(f&&e.key==='Enter'){f.classList.toggle('virado');e.preventDefault()}});
  $('[data-act=flipall]',s).addEventListener('click',()=>{const cs=cards(),any=cs.some(c=>!c.classList.contains('virado'));cs.forEach(c=>c.classList.toggle('virado',any))});
  $('[data-act=shuffle]',s).addEventListener('click',()=>{const cs=shuf(cards());cs.forEach(c=>{c.classList.remove('virado');box.appendChild(c)})})}};
/* barra de etapas genérica: <div class="stagebar" data-out="sb"> + texto [data-out=st] */
function stageBar(sb,labels,onSet){const bs=labels.map((l,i)=>{const b=document.createElement('button');b.innerHTML=l;b.addEventListener('click',()=>set(i));sb.appendChild(b);return b});
  function set(i){bs.forEach((b,j)=>b.classList.toggle('on',j===i));onSet(i)}typeset([sb]);return{set:set,n:labels.length}}

/* ======================================================================
   Plano em SVG com janela [x0,x1]×[y0,y1] (quadrada) e setas entre pontos
   ====================================================================== */
let clipB=0;
function PlaneB(svg,box,opt){opt=opt||{};const[x0,x1,y0,y1]=box,U=400/(x1-x0),X=x=>(x-x0)*U,Y=y=>400-(y-y0)*U,id='cb'+(clipB++);
  S('defs',{},svg).innerHTML='<clipPath id="'+id+'"><rect x="0" y="0" width="400" height="400" rx="12"/></clipPath>';
  const root=S('g',{'clip-path':'url(#'+id+')'},svg),base=S('g',{},root),dyn=S('g',{},root),top=S('g',{},svg);
  if(!opt.noGrid){for(let k=Math.ceil(x0);k<=x1;k++)S('line',{x1:X(k),y1:0,x2:X(k),y2:400,class:'g0'},base);for(let k=Math.ceil(y0);k<=y1;k++)S('line',{x1:0,y1:Y(k),x2:400,y2:Y(k),class:'g0'},base)}
  if(!opt.noAx){S('line',{x1:0,y1:Y(0),x2:400,y2:Y(0),class:'ax0'},base);S('line',{x1:X(0),y1:0,x2:X(0),y2:400,class:'ax0'},base)}
  const P={U:U,X:X,Y:Y,box:box,dyn:dyn,top:top,base:base,svg:svg,
    clear(){dyn.innerHTML='';top.innerHTML=''},
    seg(p,q,st,par){return S('line',{x1:X(p[0]).toFixed(1),y1:Y(p[1]).toFixed(1),x2:X(q[0]).toFixed(1),y2:Y(q[1]).toFixed(1),style:st||''},par||dyn)},
    path(pts,st,par,closed){return S(closed?'polygon':'polyline',{points:pts.map(p=>X(p[0]).toFixed(1)+','+Y(p[1]).toFixed(1)).join(' '),style:st||'',fill:closed?undefined:'none'},par||dyn)},
    line(d,st,par,through){/* reta que passa por through (ou pela origem) com direção d */const L=Math.hypot(d[0],d[1]);if(L<1e-9)return;const u=[d[0]/L,d[1]/L],c=through||[0,0],R=3*(x1-x0);return P.seg([c[0]-R*u[0],c[1]-R*u[1]],[c[0]+R*u[0],c[1]+R*u[1]],st,par)},
    arrow(p,q,col,w,label,par,lo){par=par||dyn;const ax=X(p[0]),ay=Y(p[1]),bx=X(q[0]),by=Y(q[1]),L=Math.hypot(bx-ax,by-ay);if(L<2)return;const ux=(bx-ax)/L,uy=(by-ay)/L,sh=Math.max(0,L-9);
      S('line',{x1:ax.toFixed(1),y1:ay.toFixed(1),x2:(ax+ux*sh).toFixed(1),y2:(ay+uy*sh).toFixed(1),style:'stroke:'+col+';stroke-width:'+(w||3)+';stroke-linecap:round'},par);
      const h=S('path',{d:AH,style:'fill:'+col},par);arrowAt(h,bx,by,Math.atan2(uy,ux)*180/Math.PI);
      if(label){const o=lo||[0,0];T(par,bx+ux*15-7+o[0],by+uy*15+7+o[1],label,'m',{style:'fill:'+col+';font-size:22px'})}},
    dot(p,col,r,par){return S('circle',{cx:X(p[0]).toFixed(1),cy:Y(p[1]).toFixed(1),r:r||4,style:'fill:'+col},par||dyn)},
    txt(p,t,col,dx,dy,par,cls){cls=cls==null?'m':cls;return T(par||dyn,X(p[0])+(dx||0),Y(p[1])+(dy||0),t,cls,{style:'fill:'+(col||'var(--ink)')+';font-size:'+(cls==='m'?20:16)+'px'})},
    arc(a1,a2,r,col,par){/* arco centrado na origem, de a1 a a2 (radianos, sentido positivo), raio em px */let d=a2-a1;while(d<0)d+=2*Math.PI;while(d>2*Math.PI)d-=2*Math.PI;
      const cx=X(0),cy=Y(0),p1=[cx+r*Math.cos(a1),cy-r*Math.sin(a1)],p2=[cx+r*Math.cos(a1+d),cy-r*Math.sin(a1+d)];
      return S('path',{d:'M'+p1[0].toFixed(1)+' '+p1[1].toFixed(1)+' A'+r+' '+r+' 0 '+(d>Math.PI?1:0)+' 0 '+p2[0].toFixed(1)+' '+p2[1].toFixed(1),style:'fill:none;stroke:'+col+';stroke-width:2'},par||dyn)},
    right(p,d1,d2,col,par){/* marca de ângulo reto no ponto p entre as direções d1 e d2 */const s=12/U,n=v=>{const L=Math.hypot(v[0],v[1])||1;return[v[0]/L*s,v[1]/L*s]};const a=n(d1),b=n(d2);
      return P.path([[p[0]+a[0],p[1]+a[1]],[p[0]+a[0]+b[0],p[1]+a[1]+b[1]],[p[0]+b[0],p[1]+b[1]]],'stroke:'+(col||'var(--muted)')+';stroke-width:1.5;fill:none',par)},
    handle(p,cls){return S('circle',{cx:X(p[0]).toFixed(1),cy:Y(p[1]).toFixed(1),r:9,class:'handle'+(cls?' '+cls:'')},top)},
    toWorld(e){const m=svg.getScreenCTM();if(!m)return[0,0];const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform(m.inverse());return[q.x/U+x0,(400-q.y)/U+y0]}};
  return P}
/* arrastar pontos num PlaneB: pts = [{get(),set(p)}], devolve índice arrastado */
function dragPts(P,pts,onMove,snap){let d=-1;const svg=P.svg;
  svg.addEventListener('pointerdown',e=>{const p=P.toWorld(e);let best=-1,bd=1e9;pts.forEach((h,i)=>{if(h.off&&h.off())return;const q=h.get(),dd=Math.hypot(p[0]-q[0],p[1]-q[1])*P.U;if(dd<bd){bd=dd;best=i}});if(best<0||bd>30)return;d=best;try{svg.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
  svg.addEventListener('pointermove',e=>{if(d<0)return;let p=P.toWorld(e);const[x0,x1,y0,y1]=P.box,m=.25;p=[clamp(p[0],x0+m,x1-m),clamp(p[1],y0+m,y1-m)];
    if(snap!==false){const s=snap||.5,q=[Math.round(p[0]/s)*s,Math.round(p[1]/s)*s];if(Math.hypot(p[0]-q[0],p[1]-q[1])<.16)p=q}
    pts[d].set([Math.round(p[0]*100)/100,Math.round(p[1]*100)/100]);onMove(d)});
  ['pointerup','pointercancel'].forEach(k=>svg.addEventListener(k,()=>{d=-1}))}

/* ======================================================================
   Plano complexo: PlaneB com nomes dos eixos, marcas, curvas e sentido de percurso
   ====================================================================== */
function PlanoC(svg,box,opt){opt=opt||{};const P=PlaneB(svg,box,opt),[x0,x1,y0,y1]=box,nm=opt.eixos||['Re','Im'];
  if(!opt.noAx&&nm){T(P.base,394,clamp(P.Y(0)-7,16,392),nm[0],'eix',{'text-anchor':'end'});T(P.base,clamp(P.X(0)+7,6,370),16,nm[1],'eix')}
  if(opt.marcas){const d=opt.marcas===true?1:opt.marcas;for(let k=Math.ceil(x0/d)*d;k<=x1-.35*d;k+=d)if(Math.abs(k)>1e-9&&k>x0+.2*d)T(P.base,P.X(k),clamp(P.Y(0)+15,14,396),String(k).replace('-','−').replace('.',','),'mrc',{'text-anchor':'middle'});
    for(let k=Math.ceil(y0/d)*d;k<=y1-.35*d;k+=d)if(Math.abs(k)>1e-9&&k>y0+.2*d)T(P.base,clamp(P.X(0)-6,16,396),P.Y(k)+4,(Math.abs(k)===1?(k<0?'−':''):String(k).replace('-','−').replace('.',','))+'i','mrc',{'text-anchor':'end'})}
  const A=z=>Array.isArray(z)?z:[z.re,z.im];
  /* os pontos podem ser [x,y] ou {re,im} */
  P.pt=(z,col,r,par)=>P.dot(A(z),col,r,par);
  P.vet=(z,col,w,lab,par,lo)=>P.arrow([0,0],A(z),col,w,lab,par,lo);
  P.rot=(z,t,col,dx,dy,par,cls)=>P.txt(A(z),t,col,dx,dy,par,cls);
  /* curva f(t), t de a até b */
  P.curva=(f,a,b,st,n,par)=>{const L=[];n=n||120;for(let k=0;k<=n;k++)L.push(A(f(a+(b-a)*k/n)));return P.path(L,st,par)};
  /* seta na curva, no sentido em que t cresce */
  P.seta=(f,t,col,par,h)=>{h=h||1e-3;const p=A(f(t-h)),q=A(f(t+h)),m=A(f(t)),e=S('path',{d:'M7 0 L-6 -6.5 L-6 6.5Z',style:'fill:'+col},par||P.dyn);arrowAt(e,P.X(m[0]),P.Y(m[1]),Math.atan2(-(q[1]-p[1]),q[0]-p[0])*180/Math.PI);return e};
  P.circ=(c,r,st,par)=>{c=A(c);return S('circle',{cx:P.X(c[0]).toFixed(1),cy:P.Y(c[1]).toFixed(1),r:(r*P.U).toFixed(1),style:st},par||P.dyn)};
  return P}
/* cursor com rótulo: <label>…<input type="range" data-in="k"><b data-out="k"></b></label> */
function cursor(s,k,on,fmt){const e=$('[data-in="'+k+'"]',s),o=$('[data-out="v'+k+'"]',s),f=()=>{const v=+e.value;if(o)o.textContent=fmt?fmt(v):fx(v,2);on(v)};e.addEventListener('input',f);return{get:()=>+e.value,set:v=>{e.value=v;f()},f:f,el:e}}
/* valor lido no gráfico, sem MathJax (atualiza a cada movimento) */
const lerH=(n,v,c)=>'<span class="lh"'+(c?' style="color:var(--'+c+')"':'')+'>'+n+' = <b>'+v+'</b></span>';
/* figuras fixas: <svg class="pl" data-fig="nome"> desenhado por FIGS.nome(svg) */
const FIGS={};
/* arco de ângulo com centro em c (coordenadas do plano), de a1 a a2 radianos, raio r em px */
function arcoEm(P,c,a1,a2,r,st,par){const L=[],n=40;for(let k=0;k<=n;k++){const a=a1+(a2-a1)*k/n;L.push([c[0]+r/P.U*Math.cos(a),c[1]+r/P.U*Math.sin(a)])}return P.path(L,st,par)}

/* ======================================================================
   Peças comuns dos exercícios e dos treinos
   ====================================================================== */
/* botões de escolha: ops = [[chave, rótulo], …]; devolve a função que escolhe */
function segBtns(seg,ops,on,ini){const bs=ops.map(([k,l])=>{const b=document.createElement('button');b.type='button';b.innerHTML=l;b.addEventListener('click',()=>set(k));seg.appendChild(b);return b});
  function set(k){ops.forEach((o,i)=>bs[i].setAttribute('aria-pressed',String(o[0]===k)));on(k)}
  ops.forEach((o,i)=>bs[i].setAttribute('aria-pressed',String(o[0]===(ini===undefined?ops[0][0]:ini))));typeset([seg]);return set}
/* exercício aleatório com resolução passo a passo: gen(tipo) devolve {en, h, fim} */
function exAleat(s,tipos,gen){const en=$('[data-out=enun]',s),sp=stepper($('[data-out=steps]',s),$('[data-act=next]',s),$('[data-act=all]',s)),seg=$('[data-out=tseg]',s);let tp=tipos?tipos[0][0]:null;
  function nw(){let r=null;for(let i=0;i<20&&!r;i++)r=gen(tp);if(!r)return;setTeX(en,r.en);sp.set(r.h);if(r.fim)r.fim()}
  if(tipos&&seg)segBtns(seg,tipos,k=>{tp=k;nw()});
  $('[data-act=new]',s).addEventListener('click',nw);nw()}
/* exercícios de classificação com itens por ordem aleatória: BANCOS[set] = {ops:[…], it:[[enunciado, índice certo, explicação], …]} ou {ops, gen()} */
const MCQS={},BANCOS={};
W.banco={init(s){const B=BANCOS[s.dataset.set],q=$('[data-out=q]',s),ops=$('[data-out=opts]',s),fb=$('[data-out=fb]',s),sc=$('[data-out=score]',s);let fila=[],it=null,ok=0,tot=0,done=false;
  function nq(){if(B.gen)it=B.gen();else{if(!fila.length)fila=shuf(B.it.slice());it=fila.pop()}
    done=false;const O=it[3]||B.ops;ops.innerHTML='';O.forEach((o,j)=>{const b=document.createElement('button');b.type='button';b.innerHTML=o;b.addEventListener('click',()=>ans(j,b));ops.appendChild(b)});typeset([ops]);
    setTeX(q,'<div>'+it[0]+'</div>');fb.innerHTML='<span class="muted small">Escolha uma opção.</span>'}
  function ans(j,b){if(done)return;done=true;tot++;const c=j===it[1];if(c)ok++;$$('button',ops).forEach((x,i)=>{x.disabled=true;if(i===it[1])x.classList.add('right')});if(!c)b.classList.add('wrong');
    setTeX(fb,(c?'<span class="good">Certo!</span> ':'<span class="bad">Não está certo.</span> ')+it[2]);sc.textContent='acertos: '+ok+' / '+tot}
  $('[data-act=new]',s).addEventListener('click',nq);nq();sc.textContent='acertos: 0 / 0'}};

/* ---------- arranque: chamar no fim do script de cada baralho ---------- */
function start(){colaDOM($('#stage')||document.body);buildIdx();buildSecs();bindSegs();
  $$('svg[data-fig]').forEach(v=>{try{FIGS[v.dataset.fig](v)}catch(e){console.error('figura '+v.dataset.fig,e)}});
  slides.forEach(s=>{const k=s.dataset.w;if(k&&W[k]){try{W[k].init(s)}catch(e){console.error('widget '+k,e)}}else if(k)console.error('widget em falta: '+k)});
  setStudy(study);const i0=idxOf(location.hash.slice(1));go(i0>=0?i0:0,'start');
  setTimeout(()=>{const l=$('#loading');if(l)l.classList.add('off')},9000);
  mjReady().then(()=>{fixWide(document);if(slides[cur])ajustar(slides[cur])});
  let rzT=0;window.addEventListener('resize',()=>{clearTimeout(rzT);rzT=setTimeout(()=>{fixWide(document);if(slides[cur])ajustar(slides[cur])},200)})}
