const e=`<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>CRM · Clínica de estética</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=DM+Sans:wght@400;500&display=swap" rel="stylesheet">
<style>
:root{
  --bg:#EEF1EE; --ink:#20262A; --muted:#667570; --line:#D3DAD6; --accent:#2F5D55; --price:#A8652F; --field:#F9FAF9; --warn:#A32A2A;
  --hot:#C8553A; --warm:#D9A441; --cold:#5B84A8; --none:#A3ADA9;
  box-sizing:border-box; padding-top:env(safe-area-inset-top,0px); padding-bottom:env(safe-area-inset-bottom,0px);
}
@media (prefers-color-scheme: dark){
  :root:not([data-theme="light"]){--bg:#151A19; --ink:#E9EFEC; --muted:#93A39D; --line:#2B3532; --accent:#7FC4B4; --price:#E0A36B; --field:#1D2423; --warn:#F08A8A; --hot:#E8795D; --warm:#E5B85C; --cold:#7FA8CC; --none:#6F7B77;}
}
:root[data-theme="dark"]{--bg:#151A19; --ink:#E9EFEC; --muted:#93A39D; --line:#2B3532; --accent:#7FC4B4; --price:#E0A36B; --field:#1D2423; --warn:#F08A8A; --hot:#E8795D; --warm:#E5B85C; --cold:#7FA8CC; --none:#6F7B77;}
*{box-sizing:border-box}
html{scroll-padding-top:env(safe-area-inset-top,0px)}
body{margin:0;background:var(--bg);color:var(--ink);font-family:'DM Sans',system-ui,sans-serif;font-size:16px;line-height:1.5}
main{max-width:480px;margin:0 auto;padding:28px 22px 64px}
nav{display:flex;gap:20px;overflow-x:auto;border-bottom:1px solid var(--line);margin-bottom:32px}
nav button{white-space:nowrap;background:none;border:0;border-bottom:2px solid transparent;color:var(--muted);font:inherit;font-weight:500;padding:8px 0 10px;cursor:pointer;margin-bottom:-1px}
nav button[aria-current="true"]{color:var(--ink);border-color:var(--accent)}
button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,summary:focus-visible,a:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
h1{font-family:'Cormorant Garamond',Georgia,serif;font-weight:600;font-size:34px;line-height:1.1;margin:0 0 8px;letter-spacing:-.01em}
h2{font-family:'Cormorant Garamond',Georgia,serif;font-weight:600;font-size:24px;margin:34px 0 8px}
.sub{color:var(--muted);margin:0 0 24px}
.sub::first-letter{text-transform:uppercase}
label{display:block;font-weight:500;margin-bottom:6px}
.hint{display:block;font-weight:400;color:var(--muted);font-size:14px}
.f{margin-top:16px}
.in{width:100%;border:1px solid var(--line);background:var(--field);color:var(--ink);border-radius:10px;padding:11px 14px;font:inherit;font-size:16px}
textarea.in{resize:vertical}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.btn{background:var(--accent);color:var(--bg);border:0;border-radius:10px;padding:11px 18px;font:inherit;font-weight:500;cursor:pointer;margin-top:16px}
.link{background:none;border:0;color:var(--accent);font:inherit;font-weight:500;text-decoration:underline;padding:0;cursor:pointer}
a{color:var(--accent);font-weight:500}
details{margin-top:16px;border-top:1px solid var(--line);padding-top:12px}
summary{cursor:pointer;font-weight:500;color:var(--accent)}
.note{margin-top:14px;color:var(--muted);font-size:14px}
.warn{color:var(--warn)}
.facts{display:flex;gap:24px;flex-wrap:wrap;margin-top:10px}
.facts p{margin:0;color:var(--muted);font-size:14px}
.facts strong{display:block;color:var(--ink);font-size:22px;font-weight:500}
.cr{display:grid;grid-template-columns:1fr auto;align-items:baseline;gap:2px 14px;padding:12px 0;border-top:1px solid var(--line)}
.cr span{font-weight:500}
.cr b{font-weight:500;font-size:14px;color:var(--accent);text-align:right}
.cr strong{font-family:'Cormorant Garamond',Georgia,serif;font-size:24px;font-weight:600;color:var(--price);text-align:right}
.cr em{grid-column:1/-1;font-style:normal;color:var(--muted);font-size:14px}
.pb{grid-column:1/-1;height:6px;background:var(--line);border-radius:3px;overflow:hidden;margin-top:6px}
.pb i{display:block;height:100%;background:var(--accent)}
.stack{display:flex;height:14px;border-radius:7px;overflow:hidden;background:var(--line);margin:10px 0 14px}
.stack i{display:block}
.dot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px}
.hb{display:grid;grid-template-columns:34px 1fr auto;gap:10px;align-items:center;padding:5px 0;font-size:14px}
.hb div{height:10px;background:var(--line);border-radius:5px;overflow:hidden}
.hb i{display:block;height:100%;background:var(--accent)}
.tk{padding:12px 0;border-top:1px solid var(--line)}
.tk1{display:flex;justify-content:space-between;gap:12px;align-items:baseline}
.tk2{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}
.tk2 .in{padding:8px 10px;font-size:15px}
.mini{font-size:12px;color:var(--muted);font-weight:400;margin:0}
.foot{margin-top:40px;padding-top:14px;border-top:1px solid var(--line);color:var(--muted);font-size:13px}
[hidden]{display:none!important}
</style>
</head>
<body>
<main id="app">
<nav>
  <button id="t-painel" type="button">Painel</button>
  <button id="t-cli" type="button">Clientes</button>
  <button id="t-atend" type="button">Atendimentos</button>
  <button id="t-camp" type="button">Campanhas</button>
  <button id="t-rel" type="button">Relatórios</button>
</nav>

<section id="v-painel">
  <h1 id="ph">Painel</h1>
  <p class="sub" id="psub"></p>
  <h2>Metas e prazos</h2>
  <div id="goals"></div>
  <details><summary>Nova meta</summary>
    <div class="f"><label for="g-t">O que medir</label><select id="g-t" class="in"><option value="rev">Faturamento (R$)</option><option value="vis">Atendimentos</option><option value="new">Clientes novos</option><option value="rea">Clientes reativados</option></select></div>
    <div class="f"><label for="g-m">Meta</label><input id="g-m" class="in" inputmode="decimal" placeholder="12000"></div>
    <div class="pair"><div class="f"><label for="g-a">Início</label><input id="g-a" type="date" class="in"></div><div class="f"><label for="g-b">Prazo</label><input id="g-b" type="date" class="in"></div></div>
    <button class="btn" id="g-add" type="button">Adicionar meta</button>
    <p class="note warn" id="g-msg"></p>
  </details>
  <h2>Termômetro de ativação</h2>
  <div id="thermo"></div>
  <h2>Para fazer hoje</h2>
  <div id="due"></div>
  <h2>Faturamento por mês</h2>
  <div id="revbars"></div>
  <details><summary>Ajustes</summary>
    <div class="f"><label for="cfg-name">Nome da clínica</label><input id="cfg-name" class="in"></div>
    <div class="pair">
      <div class="f"><label for="cfg-hot">Cliente quente até (dias)<span class="hint">Voltou há pouco</span></label><input id="cfg-hot" class="in" inputmode="numeric"></div>
      <div class="f"><label for="cfg-warm">Cliente morno até (dias)<span class="hint">Hora da manutenção</span></label><input id="cfg-warm" class="in" inputmode="numeric"></div>
    </div>
    <div class="f"><label for="cfg-team">Equipe<span class="hint">Nomes separados por vírgula. Aparecem como responsáveis.</span></label><input id="cfg-team" class="in" placeholder="Ana, Bruna, Carla"></div>
  </details>
</section>

<section id="v-cli" hidden>
  <h1>Clientes</h1>
  <p class="sub" id="cl-count"></p>
  <details><summary>Cadastrar cliente</summary>
    <div class="f"><label for="c-nome">Nome</label><input id="c-nome" class="in" autocomplete="off"></div>
    <div class="pair">
      <div class="f"><label for="c-tel">WhatsApp</label><input id="c-tel" class="in" inputmode="tel" placeholder="(62) 99999-9999"></div>
      <div class="f"><label for="c-nasc">Nascimento</label><input id="c-nasc" type="date" class="in"></div>
    </div>
    <div class="f"><label for="c-mail">E-mail</label><input id="c-mail" class="in" inputmode="email"></div>
    <div class="f"><label for="c-orig">Fonte do contato</label><select id="c-orig" class="in"><option value="">Não informada</option><option>Espontâneo</option><option>Tráfego pago</option><option>Indicação</option><option>Outro</option></select></div>
    <button class="btn" id="c-add" type="button">Cadastrar</button>
    <p class="note" id="c-msg"></p>
  </details>
  <details><summary>Importar base de clientes</summary>
    <p class="note" style="margin-top:10px">Envie um arquivo CSV (no Excel: Salvar como, CSV). A primeira linha deve ter os títulos das colunas: nome, telefone, email, nascimento, fonte (espontâneo, tráfego pago ou indicação) e ultimo_atendimento. Só o nome é obrigatório. Com o último atendimento preenchido, o termômetro já funciona na importação.</p>
    <div class="f"><input id="imp" type="file" accept=".csv,.txt,text/csv"></div>
    <p class="note" id="imsg"></p>
  </details>
  <div class="pair" style="margin-top:20px">
    <div><label for="cl-q">Buscar</label><input id="cl-q" class="in" placeholder="Nome ou telefone"></div>
    <div><label for="cl-f">Mostrar</label><select id="cl-f" class="in"><option value="">Todos</option><option value="q">Quentes</option><option value="m">Mornos: manutenção</option><option value="f">Frios: reativação</option><option value="s">Sem atendimento</option><option value="b">Aniversariantes do mês</option></select></div>
  </div>
  <div id="cl-list" style="margin-top:12px"></div>
</section>

<section id="v-atend" hidden>
  <h1>Atendimentos</h1>
  <p class="sub">Registre cada atendimento com a descrição do que foi feito.</p>
  <div class="f"><label for="a-cli">Cliente</label><input id="a-cli" class="in" list="dl-cli" placeholder="Comece a digitar o nome" autocomplete="off"></div>
  <div class="pair">
    <div class="f"><label for="a-data">Data</label><input id="a-data" type="date" class="in"></div>
    <div class="f"><label for="a-valor">Valor (R$)</label><input id="a-valor" class="in" inputmode="decimal" placeholder="0,00"></div>
  </div>
  <div class="f"><label for="a-proc">Procedimento</label><input id="a-proc" class="in" list="dl-proc" placeholder="Ex.: Limpeza de pele"></div>
  <div class="f"><label for="a-prof">Quem atendeu</label><select id="a-prof" class="in"></select></div>
  <div class="f"><label for="a-desc">Descrição do atendimento<span class="hint">O que foi feito e o retorno combinado. Evite dados de saúde detalhados: prontuário pede sistema próprio.</span></label><textarea id="a-desc" class="in" rows="4"></textarea></div>
  <button class="btn" id="a-add" type="button">Registrar atendimento</button>
  <p class="note" id="a-msg"></p>
  <h2>Últimos atendimentos</h2>
  <div id="a-list"></div>
  <datalist id="dl-cli"></datalist><datalist id="dl-proc"></datalist>
</section>

<section id="v-camp" hidden>
  <h1>Campanhas</h1>
  <p class="sub">Crie uma ação, escolha o público e distribua os contatos para a equipe.</p>
  <details id="k-new"><summary>Nova campanha</summary>
    <div class="f"><label for="k-nome">Nome</label><input id="k-nome" class="in" placeholder="Ex.: Black Friday"></div>
    <div class="f"><label for="k-oferta">Oferta ou mensagem<span class="hint">O que a colaboradora vai oferecer no contato</span></label><textarea id="k-oferta" class="in" rows="3"></textarea></div>
    <div class="pair">
      <div class="f"><label for="k-ini">Início</label><input id="k-ini" type="date" class="in"></div>
      <div class="f"><label for="k-fim">Fim</label><input id="k-fim" type="date" class="in"></div>
    </div>
    <div class="f"><label for="k-pub">Público</label><select id="k-pub" class="in"><option value="rea">Reativação: clientes frios e sem atendimento</option><option value="man">Manutenção: clientes mornos</option><option value="hot">Clientes quentes</option><option value="bday">Aniversariantes do mês</option><option value="all">Toda a base</option></select></div>
    <div class="f"><label for="k-own">Responsável</label><select id="k-own" class="in"></select></div>
    <button class="btn" id="k-add" type="button">Criar e gerar contatos</button>
    <p class="note warn" id="k-msg"></p>
  </details>
  <div id="k-sel-w" class="f" hidden><label for="k-sel">Campanha</label><select id="k-sel" class="in"></select></div>
  <div id="k-body" hidden>
    <div id="k-sum" style="margin-top:12px"></div>
    <div class="f"><label for="k-f">Mostrar</label><select id="k-f" class="in"><option value="">Todos os contatos</option><option value="novo">A contatar</option><option value="cont">Contatado</option><option value="resp">Respondeu</option><option value="ag">Agendou</option><option value="sem">Sem interesse</option></select></div>
    <div id="k-tasks"></div>
  </div>
</section>

<section id="v-rel" hidden>
  <h1>Relatórios</h1>
  <div class="f" style="margin-top:0"><label for="r-p">Período</label><select id="r-p" class="in"><option value="30">Últimos 30 dias</option><option value="90">Últimos 90 dias</option><option value="365">Últimos 12 meses</option><option value="0">Todo o histórico</option></select></div>
  <div id="r-kpi"></div>
  <h2>Faturamento por mês</h2><div id="r-rev"></div>
  <h2>Por procedimento</h2><div id="r-proc"></div>
  <h2>Por profissional</h2><div id="r-prof"></div>
  <h2>Maiores LTV</h2><div id="r-top"></div>
  <h2>Fonte dos contatos e LTV</h2><div id="r-orig"></div>
  <h2>Resultado das campanhas</h2><div id="r-camp"></div>
  <h2>Exportar e guardar</h2>
  <p class="note" style="margin-top:0">Exporte para planilha ou guarde uma cópia de segurança dos seus dados.</p>
  <button class="btn" data-act="exc" type="button">Clientes (CSV)</button>
  <button class="btn" data-act="exv" type="button">Atendimentos (CSV)</button>
  <button class="btn" data-act="exj" type="button">Cópia de segurança</button>
  <div class="f"><label for="rs">Restaurar cópia de segurança</label><input id="rs" type="file" accept=".json,application/json"></div>
  <p class="note" id="rmsg"></p>
</section>

<p class="foot">Os dados ficam salvos na sua conta, protegidos pelo seu login, e aparecem em qualquer aparelho em que você entrar. Vale guardar uma cópia de segurança em Relatórios de vez em quando. Prontuários e fotos exigem um sistema próprio de prontuário (LGPD).</p>
</main>

<script>
(function(){
var KEY='crm-estetica-v1',TABS=['painel','cli','atend','camp','rel'];
var $=id=>document.getElementById(id);
var D={cfg:{name:'',hot:45,warm:90,team:''},cl:[],vi:[],ca:[],go:[]},selC='',pend=null;
function load(){try{var s=JSON.parse(DAY_STORE.getItem(KEY)||'null');if(s){D.cl=s.cl||[];D.vi=s.vi||[];D.ca=s.ca||[];D.go=s.go||[];Object.assign(D.cfg,s.cfg||{})}}catch(e){}}
function save(){try{DAY_STORE.setItem(KEY,JSON.stringify(D))}catch(e){}}
var uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
var iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
var today=()=>iso(new Date());
var dn=s=>Math.round(new Date(s+'T12:00:00')/864e5);
var ago=s=>dn(today())-dn(s);
var brl=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
var money=n=>brl.format(n).replace(/\\s/g,' ');
var num=v=>{var n=parseFloat(String(v||'').replace(/\\./g,'').replace(',','.'));return isFinite(n)&&n>0?n:0};
var esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
var norm=s=>String(s||'').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,'').trim();
var nh=s=>norm(s).replace(/ /g,'');
var fdate=s=>s?s.split('-').reverse().join('/'):'';
var digits=s=>String(s||'').replace(/\\D/g,'');
var MN=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
var SS={novo:'A contatar',cont:'Contatado',resp:'Respondeu',ag:'Agendou',sem:'Sem interesse'};
var ST={q:['Quente','var(--hot)'],m:['Morno','var(--warm)'],f:['Frio','var(--cold)'],s:['Sem atendimento','var(--none)']};
var GT={rev:'Faturamento',vis:'Atendimentos',new:'Clientes novos',rea:'Clientes reativados'};
function pd(s){s=String(s||'').trim();var m=s.match(/^(\\d{1,2})[\\/\\-.](\\d{1,2})[\\/\\-.](\\d{2,4})$/);if(m)return (m[3].length===2?'20'+m[3]:m[3])+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0');m=s.match(/^(\\d{1,2})[\\/\\-.](\\d{1,2})$/);if(m)return '1900-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0');m=s.match(/^\\d{4}-\\d{2}-\\d{2}/);return m?m[0]:''}
function wa(p){var d=digits(p);if(d.length<10)return '';if(d.length<=11)d='55'+d;return 'https://wa.me/'+d}
var team=()=>D.cfg.team.split(',').map(s=>s.trim()).filter(Boolean);
var topts=(sel,first)=>'<option value="">'+first+'</option>'+team().map(t=>\`<option\${t===sel?' selected':''}>\${esc(t)}</option>\`).join('');
function lastMap(){var m={};D.vi.forEach(v=>{if(!m[v.cid]||v.date>m[v.cid])m[v.cid]=v.date});return m}
function stat(c,lm){var l=lm[c.id];if(!l)return 's';var a=ago(l);return a<=D.cfg.hot?'q':a<=D.cfg.warm?'m':'f'}
function arm(b){if(b.dataset.arm==='1')return true;b.dataset.arm='1';var t=b.textContent;b.textContent='Confirmar remoção';setTimeout(()=>{b.dataset.arm='';b.textContent=t},3000);return false}
function sumV(vs){return vs.reduce((s,v)=>s+v.value,0)}
var real=()=>D.vi.filter(v=>!v.imp);
function ltvMap(){var m={};real().forEach(v=>{var x=m[v.cid]=m[v.cid]||{v:0,n:0};x.v+=v.value;x.n++});return m}

/* ---------- Painel ---------- */
function prog(g){
  var vs=real().filter(v=>v.date>=g.from&&v.date<=g.to);
  if(g.type==='rev')return sumV(vs);
  if(g.type==='vis')return vs.length;
  if(g.type==='new')return D.cl.filter(c=>c.created>=g.from&&c.created<=g.to).length;
  return D.vi.filter(v=>v.date>=g.from&&v.date<=g.to&&!v.imp).filter(v=>{var p=D.vi.filter(x=>x.cid===v.cid&&x.date<v.date).map(x=>x.date).sort().pop();return p&&dn(v.date)-dn(p)>D.cfg.warm}).length;
}
function revBars(id,n){
  var ms=[];for(var i=n-1;i>=0;i--){var d=new Date();d.setDate(1);d.setMonth(d.getMonth()-i);ms.push(iso(d).slice(0,7))}
  var s=ms.map(m=>sumV(real().filter(v=>v.date.slice(0,7)===m))),mx=Math.max.apply(null,s.concat([1]));
  $(id).innerHTML=ms.map((m,i)=>\`<div class="hb"><span>\${MN[+m.slice(5)-1]}</span><div><i style="width:\${s[i]/mx*100}%"></i></div><b>\${money(s[i])}</b></div>\`).join('');
}
function rPainel(){
  var lm=lastMap(),c={q:0,m:0,f:0,s:0},n=D.cl.length,t0=today();
  D.cl.forEach(x=>c[stat(x,lm)]++);
  $('ph').textContent=D.cfg.name||'Painel';
  $('psub').textContent=new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
  $('goals').innerHTML=D.go.length?D.go.map((g,i)=>{
    var p=prog(g),pc=Math.min(100,Math.round(p/g.target*100)),left=dn(g.to)-dn(t0),tot=dn(g.to)-dn(g.from)+1,el=Math.max(0,Math.min(tot,dn(t0)-dn(g.from)+1));
    var fm=v=>g.type==='rev'?money(v):String(Math.round(v)),behind=pc<100&&left>=0&&pc<el/tot*100-10;
    return \`<div class="cr"><span>\${GT[g.type]}</span><strong>\${pc}%</strong><em>\${fm(p)} de \${fm(g.target)} · \${left<0?'prazo encerrado':left===0?'prazo é hoje':'faltam '+left+' dias'} (\${fdate(g.to)})\${behind?' · <span class="warn">abaixo do ritmo</span>':''} · <button class="link" data-act="delg" data-id="\${i}" type="button">Remover</button></em><div class="pb"><i style="width:\${pc}%"></i></div></div>\`}).join(''):'<p class="hint">Nenhuma meta ainda. Use Nova meta para começar.</p>';
  $('thermo').innerHTML=n?\`<div class="stack">\${['q','m','f','s'].map(k=>c[k]?\`<i style="flex:\${c[k]};background:\${ST[k][1]}"></i>\`:'').join('')}</div><div class="facts">\${['q','m','f','s'].map(k=>\`<p><strong>\${c[k]}</strong><span class="dot" style="background:\${ST[k][1]}"></span>\${ST[k][0]}</p>\`).join('')}</div><p class="note">Ativação: <b>\${Math.round((c.q+c.m)/n*100)}%</b> da base voltou nos últimos \${D.cfg.warm} dias. Quentes: até \${D.cfg.hot} dias. Mornos pedem manutenção. Frios pedem reativação.</p>\`:'<p class="hint">Cadastre ou importe clientes na aba Clientes.</p>';
  var due=[];D.ca.forEach(k=>{if(k.end&&k.end<t0)return;k.tasks.forEach(t=>{if(t.st==='novo')due.push({k:k,t:t,w:'Contatar'});else if((t.st==='cont'||t.st==='resp')&&t.fu&&t.fu<=t0)due.push({k:k,t:t,w:'Follow-up'})})});
  var cm={};D.cl.forEach(x=>cm[x.id]=x);
  $('due').innerHTML=due.length?\`<p class="note" style="margin-top:0">\${due.length} contatos pendentes em campanhas ativas.</p>\`+due.slice(0,8).map(d=>{var x=cm[d.t.cid];if(!x)return'';var w=wa(x.phone);return \`<div class="cr"><span>\${esc(x.name)}</span><b>\${d.w}</b><em>\${esc(d.k.name)}\${d.t.ow?' · '+esc(d.t.ow):''}\${w?' · <a href="'+w+'" target="_blank" rel="noopener">WhatsApp</a>':''} · <button class="link" data-act="opencamp" data-id="\${d.k.id}" type="button">Abrir campanha</button></em></div>\`}).join(''):'<p class="hint">Nada pendente. Quando houver campanhas com contatos a fazer, eles aparecem aqui.</p>';
  revBars('revbars',6);
  [['cfg-name','name'],['cfg-hot','hot'],['cfg-warm','warm'],['cfg-team','team']].forEach(p=>{if(document.activeElement!==$(p[0]))$(p[0]).value=D.cfg[p[1]]});
}

/* ---------- Clientes ---------- */
function rCli(){
  var lm=lastMap(),lv=ltvMap(),q=norm($('cl-q').value),f=$('cl-f').value,mo=new Date().getMonth()+1;
  var L=D.cl.filter(c=>{var s=stat(c,lm);
    if(f==='b'){if(!(c.birth&&+c.birth.slice(5,7)===mo))return false}else if(f&&s!==f)return false;
    return !q||norm(c.name+' '+c.phone).indexOf(q)>=0}).sort((a,b)=>a.name.localeCompare(b.name));
  $('cl-count').textContent=L.length+' de '+D.cl.length+' clientes';
  $('cl-list').innerHTML=L.slice(0,60).map(c=>{var s=stat(c,lm),l=lm[c.id],w=wa(c.phone);
    return \`<div class="cr"><span>\${esc(c.name)}</span><b><span class="dot" style="background:\${ST[s][1]}"></span>\${ST[s][0]}</b><em>\${l?'último atendimento há '+ago(l)+' dias':'nenhum atendimento'}\${lv[c.id]&&lv[c.id].v>0?' · LTV '+money(lv[c.id].v):''}\${c.origin?' · '+esc(c.origin):''}\${w?' · <a href="'+w+'" target="_blank" rel="noopener">WhatsApp</a>':''} · <button class="link" data-act="atender" data-n="\${esc(c.name)}" type="button">Atender</button> · <button class="link" data-act="delc" data-id="\${c.id}" type="button">Remover</button></em></div>\`}).join('')+(L.length>60?'<p class="hint">Mostrando 60. Use a busca para achar os outros.</p>':'');
}
function fonte(s){var n=nh(s);if(!n)return '';if(/espont|organic|direto/.test(n))return 'Espontâneo';if(/pago|trafego|anunc|ads|google|meta/.test(n))return 'Tráfego pago';if(/indic/.test(n))return 'Indicação';return 'Outro'}
function parseCSV(t){
  t=t.replace(/^\\uFEFF/,'');var first=t.split(/\\r?\\n/)[0]||'',sep=(first.match(/;/g)||[]).length>=(first.match(/,/g)||[]).length?';':',';
  var rows=[],row=[],f='',q=false;
  for(var i=0;i<t.length;i++){var ch=t[i];
    if(q){if(ch==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=ch}
    else if(ch==='"')q=true;
    else if(ch===sep){row.push(f);f=''}
    else if(ch==='\\n'||ch==='\\r'){if(ch==='\\r'&&t[i+1]==='\\n')i++;row.push(f);rows.push(row);row=[];f=''}
    else f+=ch}
  if(f||row.length){row.push(f);rows.push(row)}
  return rows.filter(r=>r.some(x=>x.trim()));
}
function importCSV(t){
  var m=$('imsg'),rows=parseCSV(t);
  if(rows.length<2){m.textContent='Não encontrei linhas. A primeira linha precisa ter os títulos das colunas.';return}
  var h=rows[0].map(nh),ix=l=>h.findIndex(x=>l.indexOf(x)>=0);
  var iN=ix(['nome','cliente','name','nomecompleto']),iP=ix(['telefone','celular','whatsapp','fone','tel','contato']),iE=ix(['email','mail']),iB=ix(['nascimento','aniversario','datanascimento','datadenascimento']),iO=ix(['fonte','origem','canal','comoconheceu']),iL=ix(['ultimoatendimento','ultimavisita','ultimaconsulta','ultimoatend']);
  if(iN<0){m.textContent='Não achei a coluna nome no cabeçalho.';return}
  var have=new Set(D.cl.map(c=>digits(c.phone)).filter(Boolean)),add=0,dup=0,g=(r,i)=>i>=0?(r[i]||'').trim():'';
  rows.slice(1).forEach(r=>{var n=g(r,iN);if(!n)return;var ph=g(r,iP),dg=digits(ph);
    if(dg&&have.has(dg)){dup++;return}if(dg)have.add(dg);
    var c={id:uid(),name:n,phone:ph,email:g(r,iE),birth:pd(g(r,iB)),origin:fonte(g(r,iO)),created:today()};D.cl.push(c);add++;
    var ld=pd(g(r,iL));if(ld&&ld.slice(0,4)!=='1900')D.vi.push({id:uid(),cid:c.id,date:ld,proc:'Importado',value:0,desc:'',prof:'',imp:true})});
  save();m.textContent='Importei '+add+' clientes'+(dup?' e pulei '+dup+' que já existiam pelo telefone':'')+'.';rCli();
}

/* ---------- Atendimentos ---------- */
function rAtend(){
  var cm={};D.cl.forEach(c=>cm[c.id]=c);
  $('dl-cli').innerHTML=D.cl.map(c=>\`<option value="\${esc(c.name)}">\`).join('');
  var ps=[];real().forEach(v=>{if(ps.indexOf(v.proc)<0)ps.push(v.proc)});
  $('dl-proc').innerHTML=ps.map(p=>\`<option value="\${esc(p)}">\`).join('');
  var sel=$('a-prof').value;$('a-prof').innerHTML=topts(sel,'Quem atendeu');
  if(!$('a-data').value)$('a-data').value=today();
  var L=real().sort((a,b)=>b.date.localeCompare(a.date)).slice(0,30);
  $('a-list').innerHTML=L.length?L.map(v=>\`<div class="cr"><span>\${esc((cm[v.cid]||{}).name||'Cliente removido')}</span><strong>\${money(v.value)}</strong><em>\${fdate(v.date)} · \${esc(v.proc)}\${v.prof?' · '+esc(v.prof):''}\${v.desc?'<br>'+esc(v.desc):''}<br><button class="link" data-act="delv" data-id="\${v.id}" type="button">Remover</button></em></div>\`).join(''):'<p class="hint">Nenhum atendimento registrado ainda.</p>';
}

/* ---------- Campanhas ---------- */
function seg(k){var lm=lastMap(),mo=new Date().getMonth()+1;return D.cl.filter(c=>{var s=stat(c,lm);
  if(k==='rea')return s==='f'||s==='s';if(k==='man')return s==='m';if(k==='hot')return s==='q';
  if(k==='bday')return c.birth&&+c.birth.slice(5,7)===mo;return true})}
function sumCamp(){
  var k=D.ca.find(x=>x.id===selC);if(!k)return;
  var n=k.tasks.length,c={};Object.keys(SS).forEach(s=>c[s]=k.tasks.filter(t=>t.st===s).length);
  $('k-sum').innerHTML=\`<p class="note" style="margin-top:0">\${esc(k.offer||'')}\${k.offer?' · ':''}\${fdate(k.start)}\${k.end?' a '+fdate(k.end):''}</p><div class="facts"><p><strong>\${n}</strong>contatos</p><p><strong>\${n-c.novo}</strong>contatados</p><p><strong>\${c.resp+c.ag}</strong>responderam</p><p><strong>\${c.ag}</strong>agendaram (\${n?Math.round(c.ag/n*100):0}%)</p></div><p class="note"><button class="link" data-act="delk" data-id="\${k.id}" type="button">Remover campanha</button></p>\`;
}
function drawCamp(){
  var k=D.ca.find(x=>x.id===selC);if(!k)return;
  var cm={};D.cl.forEach(c=>cm[c.id]=c);sumCamp();
  var f=$('k-f').value,L=k.tasks.filter(t=>!f||t.st===f);
  $('k-tasks').innerHTML=L.slice(0,80).map(t=>{var c=cm[t.cid];if(!c)return '';var w=wa(c.phone);
    return \`<div class="tk" data-cid="\${t.cid}"><div class="tk1"><strong>\${esc(c.name)}</strong>\${w?'<a href="'+w+'" target="_blank" rel="noopener">WhatsApp</a>':'<span class="hint">sem telefone</span>'}</div><div class="tk2"><select class="in" data-f="st" aria-label="Situação">\${Object.keys(SS).map(s=>\`<option value="\${s}"\${s===t.st?' selected':''}>\${SS[s]}</option>\`).join('')}</select><select class="in" data-f="ow" aria-label="Responsável">\${topts(t.ow,'Sem responsável')}</select><label class="mini">Follow-up em<input class="in" type="date" data-f="fu" value="\${t.fu||''}"></label><label class="mini">Anotação<input class="in" data-f="note" value="\${esc(t.note)}"></label></div></div>\`}).join('')+(L.length>80?'<p class="hint">Mostrando 80. Use o filtro para ver os outros.</p>':'');
}
function rCamp(){
  $('k-own').innerHTML=topts('','Sem responsável');
  if(!D.ca.find(k=>k.id===selC))selC=D.ca.length?D.ca[D.ca.length-1].id:'';
  $('k-sel').innerHTML=D.ca.map(k=>\`<option value="\${k.id}"\${k.id===selC?' selected':''}>\${esc(k.name)}</option>\`).join('');
  $('k-sel-w').hidden=$('k-body').hidden=!D.ca.length;
  if(!$('k-ini').value)$('k-ini').value=today();
  $('k-new').open=!D.ca.length;
  if(D.ca.length)drawCamp();
}

/* ---------- Relatórios ---------- */
function grp(vs,key){var m={};vs.forEach(v=>{var k=v[key]||'Sem informação';(m[k]=m[k]||{n:0,v:0});m[k].n++;m[k].v+=v.value});return Object.keys(m).map(k=>[k,m[k]]).sort((a,b)=>b[1].v-a[1].v)}
function rRel(){
  var p=+$('r-p').value,vs=real().filter(v=>!p||ago(v.date)<=p),fat=sumV(vs),n=vs.length;
  var by={};real().forEach(v=>(by[v.cid]=by[v.cid]||[]).push(v.date));var gaps=[];
  Object.keys(by).forEach(k=>{var a=by[k].sort();for(var i=1;i<a.length;i++)gaps.push(dn(a[i])-dn(a[i-1]))});
  var ret=gaps.length?Math.round(gaps.reduce((s,x)=>s+x,0)/gaps.length):0;
  var lt=ltvMap(),ks=Object.keys(lt),ltvAvg=ks.length?ks.reduce((s,k)=>s+lt[k].v,0)/ks.length:0;
  $('r-kpi').innerHTML=\`<div class="facts"><p><strong>\${money(fat)}</strong>faturamento</p><p><strong>\${n}</strong>atendimentos</p><p><strong>\${money(n?fat/n:0)}</strong>ticket médio</p><p><strong>\${new Set(vs.map(v=>v.cid)).size}</strong>clientes atendidos</p><p><strong>\${ret?ret+' dias':'—'}</strong>retorno médio</p><p><strong>\${money(ltvAvg)}</strong>LTV médio</p></div><p class="note">LTV é o quanto cada cliente já gastou na clínica desde o primeiro atendimento. O LTV médio considera todo o histórico, sem filtrar pelo período.</p>\`;
  revBars('r-rev',12);
  var rows=(g)=>g.length?g.slice(0,10).map(r=>\`<div class="cr"><span>\${esc(r[0])}</span><strong>\${money(r[1].v)}</strong><em>\${r[1].n} atendimentos · ticket \${money(r[1].v/r[1].n)}</em></div>\`).join(''):'<p class="hint">Sem dados no período.</p>';
  $('r-proc').innerHTML=rows(grp(vs,'proc'));
  $('r-prof').innerHTML=rows(grp(vs,'prof'));
  var o={};D.cl.forEach(c=>{var k=c.origin||'Não informada',x=o[k]=o[k]||{n:0,b:0,v:0};x.n++;if(lt[c.id]){x.b++;x.v+=lt[c.id].v}});
  $('r-top').innerHTML=ks.length?ks.sort((a,b)=>lt[b].v-lt[a].v).slice(0,5).map(id=>{var c=D.cl.find(x=>x.id===id);return c?\`<div class="cr"><span>\${esc(c.name)}</span><strong>\${money(lt[id].v)}</strong><em>\${lt[id].n} atendimentos\${c.origin?' · '+esc(c.origin):''}</em></div>\`:''}).join(''):'<p class="hint">Sem atendimentos registrados.</p>';
  $('r-orig').innerHTML=D.cl.length?Object.keys(o).sort((a,b)=>o[b].v-o[a].v).map(k=>{var x=o[k];return \`<div class="cr"><span>\${esc(k)}</span><strong>\${money(x.b?x.v/x.b:0)}</strong><em>LTV médio · \${x.n} contatos · \${x.b} já compraram (\${x.n?Math.round(x.b/x.n*100):0}%) · \${money(x.v)} em receita</em></div>\`}).join(''):'<p class="hint">Sem clientes cadastrados.</p>';
  $('r-camp').innerHTML=D.ca.length?D.ca.map(k=>{var t=k.tasks.length,a=k.tasks.filter(x=>x.st==='ag').length,c=k.tasks.filter(x=>x.st!=='novo').length;return \`<div class="cr"><span>\${esc(k.name)}</span><strong>\${t?Math.round(a/t*100):0}%</strong><em>\${t} contatos · \${c} contatados · \${a} agendaram</em></div>\`}).join(''):'<p class="hint">Nenhuma campanha criada.</p>';
}
var csv=rows=>'\\uFEFF'+rows.map(r=>r.map(x=>{x=String(x==null?'':x);return /[;"\\n]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x}).join(';')).join('\\r\\n');
async function dl(name,data){
  var m=$('rmsg');m.textContent='';
  try{window.DAY_STORE.download(name,data);m.textContent='Arquivo pronto. Confira os downloads do seu aparelho.'}
  catch(e){m.textContent='Não foi possível salvar o arquivo.'}
}

/* ---------- navegação ---------- */
var R={painel:rPainel,cli:rCli,atend:rAtend,camp:rCamp,rel:rRel};
function go(v){
  TABS.forEach(k=>{$('v-'+k).hidden=k!==v;$('t-'+k).setAttribute('aria-current',String(k===v))});
  try{history.replaceState(null,'','#'+v)}catch(e){}
  window.scrollTo(0,0);R[v]()
}

/* ---------- eventos ---------- */
$('app').addEventListener('click',e=>{
  var b=e.target.closest('[data-act]');if(!b)return;var a=b.dataset.act,id=b.dataset.id;
  if(a==='delc'){if(!arm(b))return;D.cl=D.cl.filter(c=>c.id!==id);D.vi=D.vi.filter(v=>v.cid!==id);D.ca.forEach(k=>{k.tasks=k.tasks.filter(t=>t.cid!==id)});save();rCli()}
  else if(a==='delv'){if(!arm(b))return;D.vi=D.vi.filter(v=>v.id!==id);save();rAtend()}
  else if(a==='delk'){if(!arm(b))return;D.ca=D.ca.filter(k=>k.id!==id);selC='';save();rCamp()}
  else if(a==='delg'){if(!arm(b))return;D.go.splice(+id,1);save();rPainel()}
  else if(a==='atender'){go('atend');$('a-cli').value=b.dataset.n}
  else if(a==='opencamp'){selC=id;go('camp')}
  else if(a==='exc'){var lm=lastMap();dl('clientes.csv',csv([['nome','telefone','email','nascimento','origem','ultimo_atendimento','situacao']].concat(D.cl.map(c=>[c.name,c.phone,c.email,c.birth&&c.birth.slice(0,4)!=='1900'?c.birth:'',c.origin,lm[c.id]||'',ST[stat(c,lm)][0]]))))}
  else if(a==='exv'){var cm={};D.cl.forEach(c=>cm[c.id]=c);dl('atendimentos.csv',csv([['data','cliente','procedimento','valor','profissional','descricao']].concat(real().sort((x,y)=>x.date.localeCompare(y.date)).map(v=>[v.date,(cm[v.cid]||{}).name||'',v.proc,String(v.value).replace('.',','),v.prof,v.desc]))))}
  else if(a==='exj'){dl('copia-crm.json',JSON.stringify(D))}
  else if(a==='rest'&&pend){D=pend;pend=null;save();$('rmsg').textContent='Cópia restaurada.';rRel()}
});
TABS.forEach(k=>{$('t-'+k).onclick=()=>go(k)});
$('cl-q').addEventListener('input',rCli);$('cl-f').addEventListener('change',rCli);$('r-p').addEventListener('change',rRel);
$('k-f').addEventListener('change',drawCamp);
$('k-sel').addEventListener('change',e=>{selC=e.target.value;drawCamp()});
[['cfg-name','name'],['cfg-hot','hot'],['cfg-warm','warm'],['cfg-team','team']].forEach(p=>$(p[0]).addEventListener('change',e=>{
  var v=e.target.value;D.cfg[p[1]]=(p[1]==='hot'||p[1]==='warm')?(num(v)||D.cfg[p[1]]):v.trim();save();rPainel()}));
$('g-add').onclick=()=>{
  var t=num($('g-m').value),a=$('g-a').value,b=$('g-b').value;
  if(!t||!a||!b||b<a){$('g-msg').textContent='Preencha a meta, o início e um prazo depois do início.';return}
  D.go.push({type:$('g-t').value,target:t,from:a,to:b});$('g-msg').textContent='';$('g-m').value='';save();rPainel()};
$('c-add').onclick=()=>{
  var n=$('c-nome').value.trim(),ph=$('c-tel').value.trim(),dg=digits(ph);
  if(!n){$('c-msg').textContent='Digite o nome.';return}
  if(dg&&D.cl.some(c=>digits(c.phone)===dg)){$('c-msg').textContent='Já existe um cliente com esse telefone.';return}
  D.cl.push({id:uid(),name:n,phone:ph,email:$('c-mail').value.trim(),birth:$('c-nasc').value,origin:$('c-orig').value.trim(),created:today()});
  ['c-nome','c-tel','c-nasc','c-mail','c-orig'].forEach(i=>$(i).value='');$('c-msg').textContent='Cliente cadastrado.';save();rCli()};
$('imp').addEventListener('change',e=>{var f=e.target.files[0];if(!f)return;
  f.arrayBuffer().then(buf=>{var t;try{t=new TextDecoder('utf-8',{fatal:true}).decode(buf)}catch(x){t=new TextDecoder('windows-1252').decode(buf)}importCSV(t)});e.target.value=''});
$('a-add').onclick=()=>{
  var n=norm($('a-cli').value),c=D.cl.find(x=>norm(x.name)===n),pr=$('a-proc').value.trim(),m=$('a-msg');
  if(!c){m.textContent='Escolha um cliente da lista. Se for novo, cadastre antes na aba Clientes.';return}
  if(!pr){m.textContent='Informe o procedimento.';return}
  D.vi.push({id:uid(),cid:c.id,date:$('a-data').value||today(),proc:pr,value:num($('a-valor').value),desc:$('a-desc').value.trim(),prof:$('a-prof').value});
  ['a-cli','a-proc','a-valor','a-desc'].forEach(i=>$(i).value='');m.textContent='Atendimento registrado.';save();rAtend()};
$('k-add').onclick=()=>{
  var n=$('k-nome').value.trim(),m=$('k-msg');if(!n){m.textContent='Dê um nome à campanha.';return}
  var L=seg($('k-pub').value);if(!L.length){m.textContent='Nenhum cliente se encaixa nesse público agora.';return}
  var k={id:uid(),name:n,offer:$('k-oferta').value.trim(),start:$('k-ini').value||today(),end:$('k-fim').value,tasks:L.map(c=>({cid:c.id,st:'novo',ow:$('k-own').value,fu:'',note:''}))};
  D.ca.push(k);selC=k.id;['k-nome','k-oferta'].forEach(i=>$(i).value='');m.textContent='';save();rCamp()};
$('k-tasks').addEventListener('change',e=>{
  var f=e.target.dataset.f;if(!f)return;var row=e.target.closest('.tk'),k=D.ca.find(x=>x.id===selC),t=k&&k.tasks.find(x=>x.cid===row.dataset.cid);if(!t)return;
  t[f]=e.target.value;
  if(f==='st'&&t.st==='cont'&&!t.fu){var d=new Date();d.setDate(d.getDate()+3);t.fu=iso(d);row.querySelector('[data-f=fu]').value=t.fu}
  save();sumCamp()});
$('rs').addEventListener('change',e=>{var f=e.target.files[0];if(!f)return;
  f.text().then(t=>{try{var j=JSON.parse(t);if(!Array.isArray(j.cl)||!Array.isArray(j.vi))throw 0;
    j.ca=j.ca||[];j.go=j.go||[];j.cfg=Object.assign({name:'',hot:45,warm:90,team:''},j.cfg||{});pend=j;
    $('rmsg').innerHTML='A cópia tem '+j.cl.length+' clientes e '+j.vi.length+' atendimentos. <button class="link" data-act="rest" type="button">Substituir meus dados atuais</button>'}
    catch(x){$('rmsg').textContent='Esse arquivo não parece uma cópia de segurança deste CRM.'}});e.target.value=''});

load();
var d0=new Date();$('g-a').value=iso(new Date(d0.getFullYear(),d0.getMonth(),1));$('g-b').value=iso(new Date(d0.getFullYear(),d0.getMonth()+1,0));
var h0=location.hash.slice(1);go(TABS.indexOf(h0)>=0?h0:'painel');
})();
<\/script>
</body>
</html>
`;export{e as default};
