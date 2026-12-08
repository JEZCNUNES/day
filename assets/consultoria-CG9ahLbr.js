const e=`<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>CRM de prospecção · Day Costa</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=DM+Sans:wght@400;500&display=swap" rel="stylesheet">
<style>
:root{
  --bg:#F6F0E6; --ink:#2A1F22; --muted:#7A6A6C; --line:#E0D5C4; --accent:#6B1F33; --gold:#A98749; --field:#FCF9F3; --warn:#B3261E;
  --hot:#C4572D; --warm:#C9973A; --cold:#5B7FA3;
  box-sizing:border-box; padding-top:env(safe-area-inset-top,0px); padding-bottom:env(safe-area-inset-bottom,0px);
}
@media (prefers-color-scheme: dark){
  :root:not([data-theme="light"]){--bg:#1B1416; --ink:#F2E9E4; --muted:#A8979A; --line:#35282B; --accent:#E39AB3; --gold:#D4B27A; --field:#241A1D; --warn:#F28B82; --hot:#E8795D; --warm:#E3B55C; --cold:#7FA8CC;}
}
:root[data-theme="dark"]{--bg:#1B1416; --ink:#F2E9E4; --muted:#A8979A; --line:#35282B; --accent:#E39AB3; --gold:#D4B27A; --field:#241A1D; --warn:#F28B82; --hot:#E8795D; --warm:#E3B55C; --cold:#7FA8CC;}
*{box-sizing:border-box}
html{scroll-padding-top:env(safe-area-inset-top,0px)}
body{margin:0;background:var(--bg);color:var(--ink);font-family:'DM Sans',system-ui,sans-serif;font-size:16px;line-height:1.5}
main{max-width:480px;margin:0 auto;padding:24px 22px 64px}
header{display:flex;align-items:center;gap:12px;margin-bottom:22px}
.mono{font-family:'Cormorant Garamond',Georgia,serif;font-weight:600;font-size:20px;color:var(--gold);border:1.5px solid var(--gold);border-radius:50%;width:42px;height:42px;display:grid;place-items:center;letter-spacing:.02em}
header small{display:block;color:var(--muted);font-size:13px;line-height:1.3}
header strong{font-family:'Cormorant Garamond',Georgia,serif;font-size:19px;font-weight:600;line-height:1.2}
nav{display:flex;gap:22px;overflow-x:auto;border-bottom:1px solid var(--line);margin-bottom:30px}
nav button{white-space:nowrap;background:none;border:0;border-bottom:2px solid transparent;color:var(--muted);font:inherit;font-weight:500;padding:8px 0 10px;cursor:pointer;margin-bottom:-1px}
nav button[aria-current="true"]{color:var(--ink);border-color:var(--accent)}
button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,summary:focus-visible,a:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
h1{font-family:'Cormorant Garamond',Georgia,serif;font-weight:600;font-size:34px;line-height:1.1;margin:0 0 6px;letter-spacing:-.01em}
h2{font-family:'Cormorant Garamond',Georgia,serif;font-weight:600;font-size:24px;margin:34px 0 8px}
.sub{color:var(--muted);margin:0 0 22px}
.sub::first-letter{text-transform:uppercase}
label{display:block;font-weight:500;margin-bottom:6px}
.hint{display:block;font-weight:400;color:var(--muted);font-size:14px}
.f{margin-top:16px}
.in{width:100%;border:1px solid var(--line);background:var(--field);color:var(--ink);border-radius:10px;padding:11px 14px;font:inherit;font-size:16px}
textarea.in{resize:vertical}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.btn{background:var(--accent);color:var(--bg);border:0;border-radius:10px;padding:11px 18px;font:inherit;font-weight:500;cursor:pointer;margin-top:16px;margin-right:6px}
.btn.alt{background:none;color:var(--accent);border:1px solid var(--accent)}
.link{background:none;border:0;color:var(--accent);font:inherit;font-weight:500;text-decoration:underline;padding:0;cursor:pointer}
a{color:var(--accent);font-weight:500}
details{margin-top:16px;border-top:1px solid var(--line);padding-top:12px}
summary{cursor:pointer;font-weight:500;color:var(--accent)}
.note{margin-top:14px;color:var(--muted);font-size:14px}
.warn{color:var(--warn)}
.facts{display:flex;gap:22px;flex-wrap:wrap;margin-top:10px}
.facts p{margin:0;color:var(--muted);font-size:14px}
.facts strong{display:block;color:var(--ink);font-family:'Cormorant Garamond',Georgia,serif;font-size:30px;font-weight:600;line-height:1.15}
.facts .gold strong{color:var(--gold)}
.cr{display:grid;grid-template-columns:1fr auto;align-items:baseline;gap:2px 14px;padding:12px 0;border-top:1px solid var(--line)}
.cr span{font-weight:500}
.cr span small{font-weight:400;color:var(--muted);font-size:14px}
.cr b{font-weight:500;font-size:14px;color:var(--accent);text-align:right}
.cr strong{font-family:'Cormorant Garamond',Georgia,serif;font-size:24px;font-weight:600;color:var(--gold);text-align:right}
.cr em{grid-column:1/-1;font-style:normal;color:var(--muted);font-size:14px}
.pb{grid-column:1/-1;height:6px;background:var(--line);border-radius:3px;overflow:hidden;margin-top:6px}
.pb i{display:block;height:100%;background:var(--accent)}
.stack{display:flex;height:14px;border-radius:7px;overflow:hidden;background:var(--line);margin:10px 0 14px}
.stack i{display:block}
.dot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px}
.hb{display:grid;grid-template-columns:34px 1fr auto;gap:10px;align-items:center;padding:5px 0;font-size:14px}
.hb.w{grid-template-columns:118px 1fr auto}
.hb span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hb div{height:10px;background:var(--line);border-radius:5px;overflow:hidden}
.hb i{display:block;height:100%;background:var(--accent)}
.hb b{font-weight:500;text-align:right}
.reg{margin-bottom:26px;padding-bottom:22px;border-bottom:1px solid var(--line)}
.quick{margin-top:8px;font-size:14px;color:var(--muted)}
.foot{margin-top:40px;padding-top:14px;border-top:1px solid var(--line);color:var(--muted);font-size:13px}
[hidden]{display:none!important}
</style>
</head>
<body>
<main id="app">
<header><span class="mono">DC</span><div><strong>Liderança &amp; Negócios</strong><small>Impacto que transforma</small></div></header>
<nav>
  <button id="t-painel" type="button">Painel</button>
  <button id="t-ativ" type="button">Atividades</button>
  <button id="t-pros" type="button">Prospectos</button>
  <button id="t-imp" type="button">Importar</button>
</nav>

<section id="v-painel">
  <h1>Painel</h1>
  <p class="sub" id="psub"></p>
  <label for="pp">Período</label>
  <select id="pp" class="in"><option value="month">Este mês</option><option value="90">Últimos 90 dias</option><option value="year" selected>Este ano</option><option value="all">Todo o histórico</option></select>
  <div id="kpi"></div>
  <p class="note" id="kpi-n"></p>
  <h2>Meta do mês</h2><div id="goal"></div>
  <h2>Para contatar hoje</h2><div id="due"></div>
  <h2>Funil de conversão</h2><div id="funnel"></div>
  <h2>Temperatura do funil</h2><div id="temp"></div>
  <h2>Prospectos por fase</h2><div id="stages"></div>
  <h2>Vendas por mês</h2><div id="sm"></div>
  <h2>Vendas por serviço</h2><div id="ss"></div>
  <details><summary>Ajustes</summary>
    <div class="f"><label for="cfg-goal">Meta de faturamento mensal (R$)</label><input id="cfg-goal" class="in" inputmode="decimal" placeholder="12000"></div>
  </details>
</section>

<section id="v-ativ" hidden>
  <div id="reg" class="reg" hidden>
    <h1>Registrar contato</h1>
    <p class="sub" id="r-quem"></p>
    <div class="pair">
      <div class="f" style="margin-top:0"><label for="r-data">Data</label><input id="r-data" type="date" class="in"></div>
      <div class="f" style="margin-top:0"><label for="r-canal">Canal</label><select id="r-canal" class="in"></select></div>
    </div>
    <div class="f"><label for="r-nota">O que foi conversado</label><textarea id="r-nota" class="in" rows="3"></textarea></div>
    <div class="pair">
      <div class="f"><label for="r-stage">Fase</label><select id="r-stage" class="in"></select></div>
      <div class="f"><label for="r-temp">Temperatura</label><select id="r-temp" class="in"></select></div>
    </div>
    <div class="pair">
      <div class="f"><label for="r-next">Próximo contato</label><input id="r-next" type="date" class="in"></div>
      <div class="f"><label for="r-val">Valor (R$)</label><input id="r-val" class="in" inputmode="decimal" placeholder="0,00"></div>
    </div>
    <p class="quick">Próximo contato em <button class="link" data-q="3" type="button">3 dias</button> · <button class="link" data-q="7" type="button">7 dias</button> · <button class="link" data-q="15" type="button">15 dias</button> · <button class="link" data-q="30" type="button">30 dias</button></p>
    <button class="btn" id="r-save" type="button">Salvar contato</button><button class="btn alt" id="r-cancel" type="button">Cancelar</button>
    <p class="note warn" id="r-msg"></p>
    <div id="r-hist"></div>
  </div>
  <h1>Atividades</h1>
  <p class="sub" id="a-sub"></p>
  <div id="a-list"></div>
</section>

<section id="v-pros" hidden>
  <h1>Prospectos</h1>
  <p class="sub" id="p-count"></p>
  <details id="pf"><summary id="pf-t">Novo prospecto</summary>
    <div class="f"><label for="p-nome">Nome</label><input id="p-nome" class="in" autocomplete="off"></div>
    <div class="f"><label for="p-co">Empresa</label><input id="p-co" class="in"></div>
    <div class="pair">
      <div class="f"><label for="p-tel">WhatsApp</label><input id="p-tel" class="in" inputmode="tel"></div>
      <div class="f"><label for="p-mail">E-mail</label><input id="p-mail" class="in" inputmode="email"></div>
    </div>
    <div class="f"><label for="p-orig">Origem</label><input id="p-orig" class="in" placeholder="Indicação, cooperativa, Instagram, evento"></div>
    <div class="pair">
      <div class="f"><label for="p-svc">Interesse</label><select id="p-svc" class="in"></select></div>
      <div class="f"><label for="p-val">Valor estimado (R$)</label><input id="p-val" class="in" inputmode="decimal" placeholder="0,00"></div>
    </div>
    <div class="pair">
      <div class="f"><label for="p-temp">Temperatura</label><select id="p-temp" class="in"></select></div>
      <div class="f"><label for="p-stage">Fase</label><select id="p-stage" class="in"></select></div>
    </div>
    <div class="pair">
      <div class="f"><label for="p-first">Data do contato</label><input id="p-first" type="date" class="in"></div>
      <div class="f"><label for="p-next">Próximo contato</label><input id="p-next" type="date" class="in"></div>
    </div>
    <div class="f"><label for="p-notes">Observações</label><textarea id="p-notes" class="in" rows="3"></textarea></div>
    <button class="btn" id="p-save" type="button">Salvar prospecto</button><button class="btn alt" id="p-cancel" type="button">Limpar</button>
    <p class="note warn" id="p-msg"></p>
    <div id="p-hist"></div>
  </details>
  <div class="pair" style="margin-top:20px">
    <div><label for="pl-q">Buscar</label><input id="pl-q" class="in" placeholder="Nome ou empresa"></div>
    <div><label for="pl-f">Fase</label><select id="pl-f" class="in"></select></div>
  </div>
  <div class="f" style="margin-top:12px"><label for="pl-t">Temperatura</label><select id="pl-t" class="in"></select></div>
  <div id="pl-list" style="margin-top:12px"></div>
</section>

<section id="v-imp" hidden>
  <h1>Importar base</h1>
  <p class="sub">Traga sua lista de contatos e distribua as atividades dos próximos dias.</p>
  <p class="note" style="margin-top:0">Envie um arquivo CSV (no Excel ou Google Planilhas: salvar como CSV). A primeira linha deve ter os títulos das colunas: nome, empresa, telefone, email, origem, servico, valor, temperatura, fase, primeiro_contato, proximo_contato e observacoes. Só o nome é obrigatório. Quem vier sem data de próximo contato entra na fila de atividades.</p>
  <button class="btn alt" data-act="tpl" type="button">Baixar modelo</button>
  <div class="pair">
    <div class="f"><label for="i-dia">Contatos por dia<span class="hint">Dias úteis</span></label><input id="i-dia" class="in" inputmode="numeric" value="10"></div>
    <div class="f"><label for="i-ini">Começar em</label><input id="i-ini" type="date" class="in"></div>
  </div>
  <div class="f"><input id="imp" type="file" accept=".csv,.txt,text/csv"></div>
  <p class="note" id="imsg"></p>
  <h2>Exportar e guardar</h2>
  <p class="note" style="margin-top:0">Exporte para planilha ou guarde uma cópia de segurança dos seus dados.</p>
  <button class="btn" data-act="exc" type="button">Prospectos (CSV)</button><button class="btn" data-act="exj" type="button">Cópia de segurança</button>
  <div class="f"><label for="rs">Restaurar cópia de segurança</label><input id="rs" type="file" accept=".json,application/json"></div>
  <p class="note" id="xmsg"></p>
</section>

<p class="foot">Os dados ficam salvos na sua conta, protegidos pelo seu login, e aparecem em qualquer aparelho em que você entrar. Vale guardar uma cópia de segurança em Importar de vez em quando.</p>
</main>

<script>
(function(){
var KEY='crm-consultoria-v1',TABS=['painel','ativ','pros','imp'];
var $=id=>document.getElementById(id);
var D={cfg:{goal:12000},pr:[]},selP='',editId='',pend=null;
function load(){try{var s=JSON.parse(DAY_STORE.getItem(KEY)||'null');if(s){D.pr=s.pr||[];Object.assign(D.cfg,s.cfg||{})}}catch(e){}}
function save(){try{DAY_STORE.setItem(KEY,JSON.stringify(D))}catch(e){}}
var uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
var iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
var today=()=>iso(new Date());
var dn=s=>Math.round(new Date(s+'T12:00:00')/864e5);
var ago=s=>dn(today())-dn(s);
var plus=n=>{var d=new Date();d.setDate(d.getDate()+n);return iso(d)};
var brl=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});
var money=n=>brl.format(n).replace(/\\s/g,' ');
var num=v=>{var n=parseFloat(String(v||'').replace(/\\./g,'').replace(',','.'));return isFinite(n)&&n>0?n:0};
var esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
var norm=s=>String(s||'').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,'').trim();
var nh=s=>norm(s).replace(/ /g,'');
var fdate=s=>s?s.split('-').reverse().join('/'):'';
var digits=s=>String(s||'').replace(/\\D/g,'');
var MN=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
var S=['Primeiro contato','Diagnóstico','Proposta','Negociação','Ganho','Perdido'];
var T={f:'Frio',m:'Médio',q:'Quente'},TC={f:'var(--cold)',m:'var(--warm)',q:'var(--hot)'},TW={q:3,m:2,f:1};
var SV=['Palestra','Treinamento','Workshop','Consultoria','Mentoria','Outro'];
var CH=['WhatsApp','Ligação','E-mail','Reunião','Instagram','Presencial'];
function wa(p){var d=digits(p);if(d.length<10)return '';if(d.length<=11)d='55'+d;return 'https://wa.me/'+d}
var opts=(arr,sel)=>arr.map((x,i)=>\`<option value="\${i}"\${i===sel?' selected':''}>\${esc(x)}</option>\`).join('');
var tOpts=sel=>Object.keys(T).map(k=>\`<option value="\${k}"\${k===sel?' selected':''}>\${T[k]}</option>\`).join('');
function arm(b){if(b.dataset.arm==='1')return true;b.dataset.arm='1';var t=b.textContent;b.textContent='Confirmar remoção';setTimeout(()=>{b.dataset.arm='';b.textContent=t},3000);return false}
function setStage(p,idx,dt){
  idx=+idx;p.stage=idx;
  if(idx<4){p.max=Math.max(p.max||0,idx);p.closed=''}
  else{if(idx===4)p.max=Math.max(p.max||0,2);p.closed=dt||today();p.next=''}
}
function inP(d,per){
  if(!d)return false;var t=today();
  if(per==='all')return true;if(per==='month')return d.slice(0,7)===t.slice(0,7);
  if(per==='year')return d.slice(0,4)===t.slice(0,4);return ago(d)>=0&&ago(d)<=90;
}
var won=per=>D.pr.filter(p=>p.stage===4&&inP(p.closed,per));
var sumV=a=>a.reduce((s,p)=>s+(p.val||0),0);
var bar=(l,v,mx,t,w)=>\`<div class="hb\${w?' w':''}"><span>\${esc(l)}</span><div><i style="width:\${mx?v/mx*100:0}%"></i></div><b>\${t}</b></div>\`;
function lastD(p){return (p.log||[]).map(x=>x.d).sort().pop()||''}

/* ---------- Painel ---------- */
function rPainel(){
  var per=$('pp').value,t0=today(),W=won(per),rev=sumV(W);
  $('psub').textContent=new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
  var lost=D.pr.filter(p=>p.stage===5&&inP(p.closed,per));
  var coh=D.pr.filter(p=>(p.log||[]).some(x=>inP(x.d,per)));
  var cWon=coh.filter(p=>p.stage===4);
  var tot=0,rec=0;D.pr.forEach(p=>{(p.log||[]).slice().sort((a,b)=>a.d.localeCompare(b.d)).forEach((x,i)=>{if(inP(x.d,per)){tot++;if(i>0)rec++}})});
  var conv=coh.length?Math.round(cWon.length/coh.length*100):0,fech=W.length+lost.length?Math.round(W.length/(W.length+lost.length)*100):0;
  var act=D.pr.filter(p=>p.stage<4),dueN=act.filter(p=>p.next&&p.next<=t0).length;
  $('kpi').innerHTML=\`<div class="facts"><p class="gold"><strong>\${money(rev)}</strong>em vendas</p><p><strong>\${W.length}</strong>vendas fechadas</p><p><strong>\${conv}%</strong>conversão</p><p><strong>\${fech}%</strong>fechamento</p><p><strong>\${W.length?money(rev/W.length):'—'}</strong>ticket médio</p></div><div class="facts"><p><strong>\${tot}</strong>contatos feitos</p><p><strong>\${rec}</strong>recontatos</p><p><strong>\${act.length}</strong>prospectos ativos</p><p><strong>\${dueN}</strong>para contatar hoje</p></div>\`;
  $('kpi-n').textContent='Conversão: dos prospectos contatados no período, quantos já viraram venda. Fechamento: vendas ÷ (vendas + perdidos) no período.';
  var mrev=sumV(won('month')),goal=D.cfg.goal||0,pc=goal?Math.min(100,Math.round(mrev/goal*100)):0,pipe=sumV(act.filter(p=>p.stage>=2));
  $('goal').innerHTML=goal?\`<div class="cr"><span>\${money(mrev)} de \${money(goal)}</span><strong>\${pc}%</strong><em>\${mrev>=goal?'Meta batida.':'Faltam '+money(goal-mrev)+' este mês.'} Em proposta ou negociação agora: \${money(pipe)}.</em><div class="pb"><i style="width:\${pc}%"></i></div></div>\`:'<p class="hint">Defina a meta mensal em Ajustes.</p>';
  var due=act.filter(p=>p.next&&p.next<=t0).sort((a,b)=>a.next.localeCompare(b.next)||TW[b.temp]-TW[a.temp]);
  $('due').innerHTML=due.length?due.slice(0,5).map(p=>\`<div class="cr"><span>\${esc(p.name)}\${p.co?' <small>· '+esc(p.co)+'</small>':''}</span><b><span class="dot" style="background:\${TC[p.temp]}"></span>\${T[p.temp]}</b><em>\${p.next<t0?'atrasado há '+ago(p.next)+' dias':'hoje'} · <button class="link" data-act="reg" data-id="\${p.id}" type="button">Registrar contato</button></em></div>\`).join('')+(due.length>5?\`<p class="note"><button class="link" data-act="goativ" type="button">Ver os \${due.length} contatos na aba Atividades</button></p>\`:''):'<p class="hint">Nenhum contato pendente para hoje.</p>';
  var c1=coh.filter(p=>Math.max(p.max||0,p.stage===4?2:0)>=1).length,c2=coh.filter(p=>Math.max(p.max||0,p.stage===4?2:0)>=2).length,c3=cWon.length;
  $('funnel').innerHTML=coh.length?[['Contatados',coh.length],['Diagnóstico ou além',c1],['Proposta ou além',c2],['Vendas',c3]].map(r=>bar(r[0],r[1],coh.length,r[1]+' · '+Math.round(r[1]/coh.length*100)+'%',1)).join(''):'<p class="hint">Registre contatos para ver o funil.</p>';
  var tc={f:0,m:0,q:0},tv={f:0,m:0,q:0};act.forEach(p=>{tc[p.temp]++;tv[p.temp]+=p.val||0});
  $('temp').innerHTML=act.length?\`<div class="stack">\${['f','m','q'].map(k=>tc[k]?\`<i style="flex:\${tc[k]};background:\${TC[k]}"></i>\`:'').join('')}</div><div class="facts">\${['f','m','q'].map(k=>\`<p><strong>\${tc[k]}</strong><span class="dot" style="background:\${TC[k]}"></span>\${T[k]} · \${money(tv[k])}</p>\`).join('')}</div>\`:'<p class="hint">Cadastre prospectos para ver a temperatura.</p>';
  var sc=[0,1,2,3].map(i=>act.filter(p=>p.stage===i)),mx=Math.max.apply(null,sc.map(a=>a.length).concat([1]));
  $('stages').innerHTML=sc.map((a,i)=>bar(S[i],a.length,mx,a.length+' · '+money(sumV(a)),1)).join('')+\`<div class="hb w"><span>Ganho</span><div></div><b>\${W.length}</b></div><div class="hb w"><span>Perdido</span><div></div><b>\${lost.length}</b></div>\`;
  var ms=[];for(var i=5;i>=0;i--){var d=new Date();d.setDate(1);d.setMonth(d.getMonth()-i);ms.push(iso(d).slice(0,7))}
  var sm=ms.map(m=>sumV(D.pr.filter(p=>p.stage===4&&p.closed&&p.closed.slice(0,7)===m))),mm=Math.max.apply(null,sm.concat([1]));
  $('sm').innerHTML=ms.map((m,i)=>bar(MN[+m.slice(5)-1],sm[i],mm,money(sm[i]))).join('');
  var g={};W.forEach(p=>{var k=p.svc||'Outro';(g[k]=g[k]||{n:0,v:0});g[k].n++;g[k].v+=p.val||0});
  $('ss').innerHTML=Object.keys(g).length?Object.keys(g).sort((a,b)=>g[b].v-g[a].v).map(k=>\`<div class="cr"><span>\${esc(k)}</span><strong>\${money(g[k].v)}</strong><em>\${g[k].n} \${g[k].n>1?'vendas':'venda'} · ticket \${money(g[k].v/g[k].n)}</em></div>\`).join(''):'<p class="hint">Nenhuma venda no período.</p>';
  if(document.activeElement!==$('cfg-goal'))$('cfg-goal').value=D.cfg.goal||'';
}

/* ---------- Atividades ---------- */
function aRow(p){
  var t0=today(),w=wa(p.phone),l=lastD(p);
  var when=!p.next?'sem data de próximo contato':p.next<t0?'atrasado há '+ago(p.next)+' dias':p.next===t0?'hoje':fdate(p.next);
  return \`<div class="cr"><span>\${esc(p.name)}\${p.co?' <small>· '+esc(p.co)+'</small>':''}</span><b><span class="dot" style="background:\${TC[p.temp]}"></span>\${T[p.temp]} · \${S[p.stage]}</b><em>\${when}\${l?' · último contato '+fdate(l):' · ainda sem contato'}\${w?' · <a href="'+w+'" target="_blank" rel="noopener">WhatsApp</a>':''} · <button class="link" data-act="reg" data-id="\${p.id}" type="button">Registrar contato</button></em></div>\`;
}
function rAtiv(){
  var t0=today(),A=D.pr.filter(p=>p.stage<4),cmp=(a,b)=>a.next.localeCompare(b.next)||TW[b.temp]-TW[a.temp];
  var due=A.filter(p=>p.next&&p.next<=t0).sort(cmp),soon=A.filter(p=>p.next&&p.next>t0&&dn(p.next)-dn(t0)<=7).sort(cmp),nod=A.filter(p=>!p.next);
  $('a-sub').textContent=due.length+' para hoje ou atrasados · '+soon.length+' nos próximos 7 dias';
  var blk=(h,L)=>L.length?\`<h2>\${h} (\${L.length})</h2>\`+L.slice(0,30).map(aRow).join('')+(L.length>30?'<p class="hint">Mostrando 30.</p>':''):'';
  $('a-list').innerHTML=(blk('Hoje e atrasados',due)+blk('Próximos 7 dias',soon)+blk('Sem data de próximo contato',nod))||'<p class="hint">Nenhuma atividade. Importe uma base ou cadastre prospectos.</p>';
  $('reg').hidden=!selP;
}
function openReg(id){
  var p=D.pr.find(x=>x.id===id);if(!p)return;selP=id;
  go('ativ');
  $('r-quem').textContent=p.name+(p.co?' · '+p.co:'');
  $('r-data').value=today();$('r-canal').innerHTML=CH.map(c=>\`<option>\${c}</option>\`).join('');$('r-nota').value='';
  $('r-stage').innerHTML=opts(S,p.stage);$('r-temp').innerHTML=tOpts(p.temp);
  $('r-next').value=p.stage<4?plus(7):'';$('r-val').value='';$('r-val').placeholder=p.val?String(p.val).replace('.',','):'0,00';$('r-msg').textContent='';
  $('r-hist').innerHTML=hist(p);$('reg').hidden=false;window.scrollTo(0,0);
}
function hist(p){var L=(p.log||[]).slice().sort((a,b)=>b.d.localeCompare(a.d)).slice(0,8);return L.length?'<h2>Histórico</h2>'+L.map(x=>\`<div class="cr"><span>\${fdate(x.d)}</span><b>\${esc(x.ch)}</b>\${x.n?'<em>'+esc(x.n)+'</em>':''}</div>\`).join(''):''}

/* ---------- Prospectos ---------- */
function rPros(){
  var q=norm($('pl-q').value),f=$('pl-f').value,t=$('pl-t').value;
  var L=D.pr.filter(p=>(f===''||p.stage===+f)&&(!t||p.temp===t)&&(!q||norm(p.name+' '+p.co).indexOf(q)>=0));
  L.sort((a,b)=>(a.stage>=4)-(b.stage>=4)||(a.next||'9999').localeCompare(b.next||'9999'));
  $('p-count').textContent=L.length+' de '+D.pr.length+' prospectos';
  $('pl-list').innerHTML=L.slice(0,60).map(p=>{var w=wa(p.phone);
    return \`<div class="cr"><span>\${esc(p.name)}\${p.co?' <small>· '+esc(p.co)+'</small>':''}</span><b>\${S[p.stage]}</b><em><span class="dot" style="background:\${TC[p.temp]}"></span>\${T[p.temp]}\${p.svc?' · '+esc(p.svc):''}\${p.val?' · '+money(p.val):''}\${p.stage<4&&p.next?' · próximo contato '+fdate(p.next):''}\${p.stage>=4&&p.closed?' · fechado em '+fdate(p.closed):''}\${w?' · <a href="'+w+'" target="_blank" rel="noopener">WhatsApp</a>':''}<br>\${p.stage<4?'<button class="link" data-act="reg" data-id="'+p.id+'" type="button">Registrar contato</button> · ':''}<button class="link" data-act="edit" data-id="\${p.id}" type="button">Editar</button> · <button class="link" data-act="delp" data-id="\${p.id}" type="button">Remover</button></em></div>\`}).join('')+(L.length>60?'<p class="hint">Mostrando 60. Use a busca ou os filtros.</p>':'');
}
function fillForm(p){
  $('p-nome').value=p?p.name:'';$('p-co').value=p?p.co:'';$('p-tel').value=p?p.phone:'';$('p-mail').value=p?p.email:'';$('p-orig').value=p?p.origin:'';
  $('p-svc').innerHTML=SV.map(s=>\`<option\${p&&p.svc===s?' selected':''}>\${s}</option>\`).join('');
  $('p-val').value=p&&p.val?String(p.val).replace('.',','):'';$('p-temp').innerHTML=tOpts(p?p.temp:'f');$('p-stage').innerHTML=opts(S,p?p.stage:0);
  $('p-first').value=p?p.first:'';$('p-next').value=p?p.next:'';$('p-notes').value=p?p.notes:'';
  $('pf-t').textContent=p?'Editando '+p.name:'Novo prospecto';$('p-hist').innerHTML=p?hist(p):'';$('p-msg').textContent='';
}

/* ---------- Importação ---------- */
function parseCSV(t){
  t=t.replace(/^\\uFEFF/,'');var first=t.split(/\\r?\\n/)[0]||'',c=(r)=>(first.match(r)||[]).length,sep=c(/;/g)>=c(/,/g)?';':',';
  var rows=[],row=[],f='',q=false;
  for(var i=0;i<t.length;i++){var ch=t[i];
    if(q){if(ch==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=ch}
    else if(ch==='"')q=true;else if(ch===sep){row.push(f);f=''}
    else if(ch==='\\n'||ch==='\\r'){if(ch==='\\r'&&t[i+1]==='\\n')i++;row.push(f);rows.push(row);row=[];f=''}
    else f+=ch}
  if(f||row.length){row.push(f);rows.push(row)}
  return rows.filter(r=>r.some(x=>x.trim()));
}
function pd(s){s=String(s||'').trim();var m=s.match(/^(\\d{1,2})[\\/\\-.](\\d{1,2})[\\/\\-.](\\d{2,4})$/);if(m)return (m[3].length===2?'20'+m[3]:m[3])+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0');m=s.match(/^\\d{4}-\\d{2}-\\d{2}/);return m?m[0]:''}
function importCSV(t){
  var m=$('imsg'),rows=parseCSV(t);
  if(rows.length<2){m.textContent='Não encontrei linhas. A primeira linha precisa ter os títulos das colunas.';return}
  var h=rows[0].map(nh),ix=l=>h.findIndex(x=>l.indexOf(x)>=0);
  var iN=ix(['nome','contato','name','nomecompleto']),iC=ix(['empresa','company','organizacao']),iP=ix(['telefone','celular','whatsapp','fone','tel']),iE=ix(['email','mail']),iO=ix(['origem','canal']),iS=ix(['servico','interesse','produto']),iV=ix(['valor','valorestimado']),iT=ix(['temperatura','temp']),iF=ix(['fase','etapa','estagio']),iA=ix(['primeirocontato','datadocontato','datacontato']),iX=ix(['proximocontato','proximo']),iB=ix(['observacoes','obs','notas']);
  if(iN<0){m.textContent='Não achei a coluna nome no cabeçalho.';return}
  var per=Math.max(1,Math.round(num($('i-dia').value))||10),st=new Date(($('i-ini').value||today())+'T12:00:00'),k=0;
  var slot=i=>{var d=new Date(st),n=Math.floor(i/per);while(d.getDay()===0||d.getDay()===6)d.setDate(d.getDate()+1);while(n>0){d.setDate(d.getDate()+1);if(d.getDay()!==0&&d.getDay()!==6)n--}return iso(d)};
  var have=new Set();D.pr.forEach(p=>{if(digits(p.phone))have.add(digits(p.phone));if(p.email)have.add(p.email.toLowerCase())});
  var g=(r,i)=>i>=0?(r[i]||'').trim():'',add=0,dup=0;
  rows.slice(1).forEach(r=>{var n=g(r,iN);if(!n)return;var ph=g(r,iP),em=g(r,iE).toLowerCase(),dg=digits(ph);
    if((dg&&have.has(dg))||(em&&have.has(em))){dup++;return}if(dg)have.add(dg);if(em)have.add(em);
    var tn=nh(g(r,iT)),tp=tn==='quente'?'q':(tn==='medio'||tn==='morno')?'m':'f',fn=nh(g(r,iF)),si=S.findIndex(x=>nh(x)===fn);
    if(si<0)si=/ganh|vend|fecha/.test(fn)?4:/perd/.test(fn)?5:0;
    var sv=SV.find(x=>nh(x)===nh(g(r,iS)))||'Outro';
    var p={id:uid(),name:n,co:g(r,iC),phone:ph,email:g(r,iE),origin:g(r,iO),svc:sv,val:num(g(r,iV)),temp:tp,stage:0,max:0,first:pd(g(r,iA)),next:pd(g(r,iX)),closed:'',notes:g(r,iB),created:today(),log:[]};
    setStage(p,si,today());
    if(si<4&&!p.next){p.next=slot(k);k++}
    D.pr.push(p);add++});
  save();m.textContent='Importei '+add+' prospectos'+(dup?' e pulei '+dup+' que já existiam':'')+'. Eles já aparecem na aba Atividades.';
}
var csv=rows=>'\\uFEFF'+rows.map(r=>r.map(x=>{x=String(x==null?'':x);return /[;"\\n]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x}).join(';')).join('\\r\\n');
async function dl(name,data){
  var m=$('xmsg');m.textContent='';
  try{window.DAY_STORE.download(name,data);m.textContent='Arquivo pronto. Confira os downloads do seu aparelho.'}
  catch(e){m.textContent='Não foi possível salvar o arquivo.'}
}

/* ---------- navegação ---------- */
var R={painel:rPainel,ativ:rAtiv,pros:rPros,imp:()=>{}};
function go(v){
  TABS.forEach(k=>{$('v-'+k).hidden=k!==v;$('t-'+k).setAttribute('aria-current',String(k===v))});
  try{history.replaceState(null,'','#'+v)}catch(e){}
  window.scrollTo(0,0);R[v]()
}

/* ---------- eventos ---------- */
$('app').addEventListener('click',e=>{
  var q=e.target.closest('[data-q]');if(q){$('r-next').value=plus(+q.dataset.q);return}
  var b=e.target.closest('[data-act]');if(!b)return;var a=b.dataset.act,id=b.dataset.id;
  if(a==='reg')openReg(id);
  else if(a==='goativ')go('ativ');
  else if(a==='edit'){var p=D.pr.find(x=>x.id===id);editId=id;fillForm(p);$('pf').open=true;window.scrollTo(0,0)}
  else if(a==='delp'){if(!arm(b))return;D.pr=D.pr.filter(p=>p.id!==id);save();rPros()}
  else if(a==='tpl')dl('modelo-importacao.csv',csv([['nome','empresa','telefone','email','origem','servico','valor','temperatura','fase','primeiro_contato','proximo_contato','observacoes'],['Maria Souza','Cooperativa Exemplo','(62) 99999-9999','maria@exemplo.com.br','Indicação','Palestra','1100','Frio','Primeiro contato','','','']]));
  else if(a==='exc')dl('prospectos.csv',csv([['nome','empresa','telefone','email','origem','servico','valor','temperatura','fase','primeiro_contato','ultimo_contato','proximo_contato','fechado_em','contatos','observacoes']].concat(D.pr.map(p=>[p.name,p.co,p.phone,p.email,p.origin,p.svc,String(p.val||'').replace('.',','),T[p.temp],S[p.stage],p.first,lastD(p),p.next,p.closed,(p.log||[]).length,p.notes]))));
  else if(a==='exj')dl('copia-crm-consultoria.json',JSON.stringify(D));
  else if(a==='rest'&&pend){D=pend;pend=null;save();$('xmsg').textContent='Cópia restaurada.'}
});
TABS.forEach(k=>{$('t-'+k).onclick=()=>go(k)});
$('pp').addEventListener('change',rPainel);
$('cfg-goal').addEventListener('change',e=>{D.cfg.goal=num(e.target.value);save();rPainel()});
['pl-q','pl-f','pl-t'].forEach(i=>$(i).addEventListener(i==='pl-q'?'input':'change',rPros));
$('r-cancel').onclick=()=>{selP='';$('reg').hidden=true};
$('r-save').onclick=()=>{
  var p=D.pr.find(x=>x.id===selP);if(!p)return;
  var dt=$('r-data').value||today(),idx=+$('r-stage').value,v=num($('r-val').value);
  if(idx===4&&!(v||p.val)){$('r-msg').textContent='Informe o valor da venda.';return}
  if(v)p.val=v;
  p.log=p.log||[];p.log.push({d:dt,ch:$('r-canal').value,n:$('r-nota').value.trim()});
  var ds=p.log.map(x=>x.d).sort();p.last=ds[ds.length-1];if(!p.first)p.first=ds[0];
  p.temp=$('r-temp').value;setStage(p,idx,dt);if(idx<4)p.next=$('r-next').value;
  selP='';save();rAtiv()};
$('p-save').onclick=()=>{
  var n=$('p-nome').value.trim(),m=$('p-msg');if(!n){m.textContent='Digite o nome.';return}
  var idx=+$('p-stage').value,val=num($('p-val').value),ph=$('p-tel').value.trim(),em=$('p-mail').value.trim().toLowerCase();
  if(idx===4&&!val){m.textContent='Informe o valor da venda.';return}
  if(!editId&&D.pr.some(x=>(digits(ph)&&digits(x.phone)===digits(ph))||(em&&(x.email||'').toLowerCase()===em))){m.textContent='Já existe um prospecto com esse telefone ou e-mail.';return}
  var p=editId?D.pr.find(x=>x.id===editId):null;
  if(!p){p={id:uid(),created:today(),log:[],max:0,stage:0,closed:''};D.pr.push(p)}
  p.name=n;p.co=$('p-co').value.trim();p.phone=ph;p.email=$('p-mail').value.trim();p.origin=$('p-orig').value.trim();p.svc=$('p-svc').value;p.val=val;p.temp=$('p-temp').value;p.notes=$('p-notes').value.trim();p.first=$('p-first').value;p.next=$('p-next').value;
  if(idx!==p.stage||(idx>=4&&!p.closed)){var nx=p.next;setStage(p,idx,today());if(idx<4)p.next=nx}
  editId='';fillForm(null);$('pf').open=false;save();rPros()};
$('p-cancel').onclick=()=>{editId='';fillForm(null)};
$('imp').addEventListener('change',e=>{var f=e.target.files[0];if(!f)return;
  f.arrayBuffer().then(buf=>{var t;try{t=new TextDecoder('utf-8',{fatal:true}).decode(buf)}catch(x){t=new TextDecoder('windows-1252').decode(buf)}importCSV(t)});e.target.value=''});
$('rs').addEventListener('change',e=>{var f=e.target.files[0];if(!f)return;
  f.text().then(t=>{try{var j=JSON.parse(t);if(!Array.isArray(j.pr))throw 0;j.cfg=Object.assign({goal:12000},j.cfg||{});pend=j;
    $('xmsg').innerHTML='A cópia tem '+j.pr.length+' prospectos. <button class="link" data-act="rest" type="button">Substituir meus dados atuais</button>'}
    catch(x){$('xmsg').textContent='Esse arquivo não parece uma cópia de segurança deste CRM.'}});e.target.value=''});

load();
$('pl-f').innerHTML='<option value="">Todas</option>'+opts(S,-1);
$('pl-t').innerHTML='<option value="">Todas</option>'+tOpts('');
$('i-ini').value=today();fillForm(null);
var h0=location.hash.slice(1);go(TABS.indexOf(h0)>=0?h0:'painel');
})();
<\/script>
</body>
</html>
`;export{e as default};
