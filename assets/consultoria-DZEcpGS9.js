const e=`<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>CRM de prospecção · Day Costa</title>
</head>
<body>
<main id="app">
<nav>
  <button id="t-painel" type="button">Painel</button>
  <button id="t-ativ" type="button">Atividades</button>
  <button id="t-pros" type="button">Prospectos</button>
  <button id="t-camp" type="button">Campanhas</button>
  <button id="t-prop" type="button">Propostas</button>
</nav>

<section id="v-painel">
  <h1>Painel</h1>
  <p class="sub" id="psub"></p>
  <div class="qk"><button class="btn" data-act="novo" type="button">Novo prospecto</button><button class="btn alt" data-act="goativ" type="button">Minha fila</button></div>
  <h2>Para contatar hoje</h2><div id="due"></div>
  <h2>Seus números</h2>
  <label for="pp" class="hint">Período</label>
  <select id="pp" class="in" data-seg><option value="month">Este mês</option><option value="90">90 dias</option><option value="year" selected>Este ano</option><option value="all">Tudo</option></select>
  <div id="kpi"></div>
  <p class="note" id="kpi-n"></p>
  <h2>Meta do mês</h2><div id="goal"></div>
  <h2>Funil de conversão</h2><div id="funnel" class="bars"></div>
  <h2>Temperatura do funil</h2><div id="temp"></div>
  <h2>Prospectos por fase</h2><div id="stages" class="bars"></div>
  <h2>Vendas por mês</h2><div id="sm" class="bars"></div>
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
    <div class="quick"><span>Voltar a falar em</span><button class="act" data-q="3" type="button">3 dias</button><button class="act" data-q="7" type="button">7 dias</button><button class="act" data-q="15" type="button">15 dias</button><button class="act" data-q="30" type="button">30 dias</button></div>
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
  <div class="f" style="margin-top:12px"><label for="pl-t">Temperatura</label><select id="pl-t" class="in" data-seg></select></div>
  <button class="link" id="t-imp" type="button">Importar lista ou guardar cópia de segurança</button>
  <div id="pl-list" style="margin-top:12px"></div>
</section>

<section id="v-camp" hidden>
  <h1>Campanhas</h1>
  <p class="sub">Escolha quem vai receber, escreva a mensagem e chame um por um no WhatsApp.</p>
  <details id="k-new"><summary>Nova campanha</summary>
    <div class="f"><label for="k-nome">Nome</label><input id="k-nome" class="in" placeholder="Ex.: Palestras de janeiro"></div>
    <div class="f"><label for="k-msg-t">Mensagem<span class="hint">Escreva {nome} onde quiser o primeiro nome da pessoa</span></label><textarea id="k-msg-t" class="in" rows="5" placeholder="Oi {nome}, tudo bem? Aqui é da equipe da Day Costa..."></textarea></div>
    <div class="f"><label for="k-pub">Quem vai receber</label><select id="k-pub" class="in"><option value="all">Todos os prospectos ativos</option><option value="q">Só os quentes</option><option value="m">Só os médios</option><option value="f">Só os frios</option><option value="30">Sem contato há 30 dias ou mais</option><option value="won">Quem já comprou</option></select></div>
    <div class="f"><label for="k-fim">Terminar em<span class="hint">Opcional</span></label><input id="k-fim" type="date" class="in"></div>
    <p class="note" id="k-n"></p>
    <button class="btn" id="k-add" type="button">Criar campanha</button>
    <p class="note warn" id="k-err"></p>
  </details>
  <div id="k-sel-w" class="f" hidden><label for="k-sel">Campanha</label><select id="k-sel" class="in"></select></div>
  <div id="k-body" hidden>
    <div id="k-sum"></div>
    <div class="f"><label for="k-f">Mostrar</label><select id="k-f" class="in"><option value="">Todos</option><option value="novo">A contatar</option><option value="cont">Contatados</option><option value="resp">Responderam</option><option value="ag">Agendaram</option><option value="sem">Sem interesse</option></select></div>
    <div id="k-tasks"></div>
  </div>
</section>

<section id="v-prop" hidden>
  <h1>Propostas</h1>
  <p class="sub">Escolha a cliente e a modalidade, confira os dados e gere o PDF pronto para enviar.</p>
  <details id="o-new"><summary id="o-t">Nova proposta</summary>
    <div class="f"><label for="o-pid">Para quem</label><select id="o-pid" class="in"></select></div>
    <div class="pair">
      <div class="f"><label for="o-cli">Nome</label><input id="o-cli" class="in" maxlength="60" placeholder="Ex.: Helena Martins"></div>
      <div class="f"><label for="o-co">Negócio</label><input id="o-co" class="in" maxlength="60" placeholder="Ex.: Studio Helena"></div>
    </div>
    <div class="f"><label for="o-mod">Modalidade</label><select id="o-mod" class="in"></select></div>
    <div class="f"><label for="o-seg">Tipo de negócio<span class="hint">Muda as sugestões de desafios</span></label><select id="o-seg" class="in"></select></div>
    <div class="f"><label>O que ela quer resolver<span class="hint">Marque até 4</span></label><div id="o-des"></div>
      <input id="o-des-x" class="in" maxlength="110" aria-label="Outro desafio" placeholder="Escreva outro com as palavras dela" style="margin-top:8px"></div>
    <div class="f"><label for="o-cob">Forma de cobrança</label><select id="o-cob" class="in"><option value="m">Acompanhamento mensal</option><option value="f">Valor fechado</option></select></div>
    <div class="f"><label for="o-val" id="o-val-l">Valor cheio</label><input id="o-val" class="in" inputmode="decimal" placeholder="0,00"></div>
    <div class="pair">
      <div class="f"><label for="o-ab">Desconto<span class="hint">Opcional</span></label><input id="o-ab" class="in" inputmode="decimal" placeholder="0"></div>
      <div class="f"><label for="o-abu">Desconto em</label><select id="o-abu" class="in"><option value="r">Reais (R$)</option><option value="p">Porcentagem (%)</option></select></div>
    </div>
    <p class="sum" id="o-fim" aria-live="polite"></p>
    <div class="pair" id="o-men">
      <div class="f"><label for="o-dur">Duração</label><select id="o-dur" class="in"></select></div>
      <div class="f"><label for="o-epm">Encontros por mês</label><select id="o-epm" class="in"></select></div>
    </div>
    <p class="note warn" id="o-enc"></p>
    <div class="pair" id="o-fec">
      <div class="f"><label for="o-parc">Parcelas</label><select id="o-parc" class="in"></select></div>
      <div class="f"><label for="o-desc">Extra à vista (%)</label><input id="o-desc" class="in" inputmode="decimal" placeholder="0"></div>
    </div>
    <div class="f"><label for="o-vld">Válida até</label><input id="o-vld" type="date" class="in"></div>
    <div class="f"><label for="o-ini">Início previsto<span class="hint">Opcional</span></label><input id="o-ini" type="date" class="in"></div>
    <div id="o-diag"><h2>Gráfico de diagnóstico</h2>
      <p class="note" style="margin-top:0">Dê uma nota de 0 a 10 para hoje e para a meta, junto com a cliente. Preencha pelo menos 3 áreas, ou deixe tudo em branco e o gráfico não aparece.</p>
      <div id="o-notas"></div></div>
    <h2>Textos da proposta</h2>
    <p class="note" style="margin-top:0">Já vêm prontos. Mexa só se quiser.</p>
    <div class="f"><label for="o-tit">Título da capa</label><input id="o-tit" class="in" maxlength="80"></div>
    <div class="f"><label for="o-abr">Mensagem de abertura</label><textarea id="o-abr" class="in" rows="6" maxlength="520"></textarea></div>
    <div class="f"><label for="o-eta">Etapas<span class="hint">Uma por linha: nome | quantidade | explicação</span></label><textarea id="o-eta" class="in" rows="9"></textarea></div>
    <div class="f"><label for="o-inc">O que está incluído<span class="hint">Um item por linha, até 8</span></label><textarea id="o-inc" class="in" rows="7"></textarea></div>
    <div class="f"><label for="o-con">Condições<span class="hint">Opcional, aparece no fim</span></label><textarea id="o-con" class="in" rows="2" maxlength="260"></textarea></div>
    <button class="link" id="o-pad" type="button">Usar estes textos sempre nesta modalidade</button>
    <button class="btn" id="o-gera" type="button">Gerar PDF da proposta</button>
    <p class="note warn" id="o-err" role="alert"></p>
  </details>
  <div id="o-pronta" class="result" hidden></div>
  <div id="o-list"></div>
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

<p class="foot">Os dados ficam salvos na sua conta, protegidos pelo seu login, e aparecem em qualquer aparelho em que você entrar. Vale guardar uma cópia de segurança em Prospectos de vez em quando.</p>
</main>

<script>
(function(){
var KEY='crm-consultoria-v1',TABS=['painel','ativ','pros','camp','prop','imp'];
var $=id=>document.getElementById(id);
var D={cfg:{goal:12000},pr:[],ca:[],team:{seq:0},props:[]},selC='',pdfOk=null,editO='',cur='painel',selP='',editId='',pend=null;
function load(){try{var s=JSON.parse(DAY_STORE.getItem(KEY)||'null');if(s){D.pr=s.pr||[];D.ca=s.ca||[];D.props=s.props||[];D.team=s.team||{seq:0};Object.assign(D.cfg,s.cfg||{})}}catch(e){}}
function save(){try{DAY_STORE.setItem(KEY,JSON.stringify(D))}catch(e){}}
var uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
var iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
var today=()=>iso(new Date());
var dn=s=>Math.round(new Date(s+'T12:00:00')/864e5);
var ago=s=>dn(today())-dn(s);
var plus=n=>{var d=new Date();d.setDate(d.getDate()+n);return iso(d)};
var brl=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});
var money=n=>brl.format(n).replace(/\\s/g,' ');
var num=v=>{v=String(v==null?'':v).replace(/[^\\d.,-]/g,'');if(v.indexOf(',')>=0)v=v.replace(/\\./g,'').replace(',','.');else if(/^\\d{1,3}(\\.\\d{3})+$/.test(v))v=v.replace(/\\./g,'');var n=parseFloat(v);return isFinite(n)&&n>0?n:0};
var esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
var ini=function(n){var w=String(n||'').trim().split(/\\s+/);return ((w[0]||'?')[0]+(w.length>1?w[w.length-1][0]:'')).toUpperCase()};
var av=function(n){return '<i class="av" aria-hidden="true">'+esc(ini(n))+'</i>'};
var curto=function(v){return v>=1000?(v/1000).toFixed(v>=10000?0:1).replace('.',',').replace(',0','')+' mil':v?String(Math.round(v)):''};
var cols=function(ms,vs){var mx=Math.max.apply(null,vs.concat([1]));return '<div class="cols">'+ms.map(function(m,i){return '<div'+(i===ms.length-1?' class="on"':'')+'><b>'+curto(vs[i])+'</b><i style="height:'+Math.max(vs[i]/mx*100,vs[i]?6:2)+'%"></i><span>'+m+'</span></div>'}).join('')+'</div>'};
var ring=function(pc){return '<div class="ring" style="--p:'+pc+'"><b>'+pc+'%</b></div>'};
var norm=s=>String(s||'').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,'').trim();
var nh=s=>norm(s).replace(/ /g,'');
var fdate=s=>s?s.split('-').reverse().join('/'):'';
var digits=s=>String(s||'').replace(/\\D/g,'');
var MN=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
function toast(t){var o=document.querySelector('.toast');if(o)o.remove();var d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},2600)}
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

/* ---------- Campanhas ---------- */
var SS={novo:'A contatar',cont:'Contatado',resp:'Respondeu',ag:'Agendou',sem:'Sem interesse'};
var msgFor=(k,p)=>String(k.msg||'').replace(/\\{nome\\}/gi,String(p.name||'').trim().split(/\\s+/)[0]);
var waMsg=(k,p)=>{var w=wa(p.phone);return w&&k.msg?w+'?text='+encodeURIComponent(msgFor(k,p)):w};
function seg(v){return D.pr.filter(p=>{if(v==='won')return p.stage===4;if(p.stage>=4)return false;if(v==='30'){var l=lastD(p);return !l||ago(l)>=30}return v==='all'||p.temp===v})}
function kCount(){var a=seg($('k-pub').value),c=a.filter(p=>wa(p.phone)).length;$('k-n').textContent=c+(c===1?' pessoa vai':' pessoas vão')+' entrar na campanha'+(a.length>c?' ('+(a.length-c)+' sem WhatsApp válido ficam de fora)':'')+'.'}
function sumCamp(){
  var k=D.ca.find(x=>x.id===selC);if(!k)return;var n=k.tasks.length,c={};Object.keys(SS).forEach(z=>c[z]=k.tasks.filter(t=>t.st===z).length);
  $('k-sum').innerHTML=\`<div class="facts"><p><strong>\${n-c.novo} de \${n}</strong>contatados</p><p><strong>\${c.novo}</strong>a contatar</p><p><strong>\${c.resp+c.ag}</strong>responderam</p><p><strong>\${c.ag}</strong>agendaram</p></div>\${k.msg?'<div class="cr" style="margin-top:10px"><span>Mensagem</span><b>'+(k.end?'até '+fdate(k.end):'sem data final')+'</b><em style="white-space:pre-wrap">'+esc(k.msg)+'</em></div>':''}<div class="acts"><button class="act del" data-act="delk" data-id="\${k.id}" type="button">Remover campanha</button></div>\`;
}
function drawCamp(){
  sumCamp();var k=D.ca.find(x=>x.id===selC);if(!k)return;var m={};D.pr.forEach(p=>m[p.id]=p);
  var f=$('k-f').value,L=k.tasks.filter(t=>m[t.pid]&&(!f||t.st===f)).sort((a,b)=>(a.st!=='novo')-(b.st!=='novo'));
  $('k-tasks').innerHTML=L.slice(0,80).map(t=>{var p=m[t.pid],w=waMsg(k,p);
    return \`<div class="cr pe" data-pid="\${p.id}">\${av(p.name)}<span>\${esc(p.name)}\${p.co?'<small>'+esc(p.co)+'</small>':''}</span><b>\${SS[t.st]}</b>\${t.who?'<em>por '+esc(t.who)+'</em>':''}<div class="acts">\${w?'<a class="act wa" href="'+esc(w)+'" target="_blank" rel="noopener">Abrir WhatsApp</a>':''}\${t.st==='novo'?'<button class="act main" data-act="kst" data-v="cont" type="button">Marcar enviado</button>':'<select class="in" style="width:auto;min-height:42px;flex:1" data-kst aria-label="Situação">'+Object.keys(SS).map(z=>'<option value="'+z+'"'+(z===t.st?' selected':'')+'>'+SS[z]+'</option>').join('')+'</select>'}</div></div>\`}).join('')||'<p class="hint" style="margin-top:12px">Ninguém nesta situação.</p>';
  if(L.length>80)$('k-tasks').innerHTML+='<p class="hint" style="margin-top:12px">Mostrando 80. Conforme você marca, os próximos aparecem.</p>';
}
function rCamp(){
  if(!D.ca.find(k=>k.id===selC))selC=D.ca.length?D.ca[D.ca.length-1].id:'';
  $('k-sel').innerHTML=D.ca.map(k=>\`<option value="\${k.id}"\${k.id===selC?' selected':''}>\${esc(k.name)}</option>\`).join('');
  $('k-sel-w').hidden=D.ca.length<2;$('k-body').hidden=!D.ca.length;$('k-new').open=!D.ca.length||$('k-new').open&&!!$('k-nome').value;kCount();
  if(D.ca.length)drawCamp();
}
function setK(pid,st){
  var k=D.ca.find(x=>x.id===selC),t=k&&k.tasks.find(x=>x.pid===pid),p=D.pr.find(x=>x.id===pid);if(!t||!p)return;
  if(t.st==='novo'&&st==='cont'){p.log=p.log||[];p.log.push({d:today(),ch:'WhatsApp',n:'Campanha: '+k.name});if(!p.first)p.first=today();p.last=today();if(p.stage<4)p.next=plus(3)}
  t.st=st;delete t.who;save();drawCamp();
}

/* ---------- Trabalho da equipe (chega do banco e entra aqui sozinho) ---------- */
function applyEv(e){
  if(e.novo&&!D.pr.some(p=>p.id===e.prospect))D.pr.push({id:e.prospect,name:e.novo.name||'',co:e.novo.co||'',phone:e.novo.phone||'',email:'',origin:e.novo.origin||'',svc:e.novo.svc||'Outro',val:0,temp:'f',stage:0,max:0,first:'',next:e.next||'',closed:'',notes:'Cadastrado por '+(e.who||'equipe'),created:e.d,log:[]});
  var p=D.pr.find(x=>x.id===e.prospect);if(!p||e.novo)return;p.log=p.log||[];
  if(e.ch){if(p.log.some(x=>x.ev===e.id))return;p.log.push({d:e.d,ch:e.ch,n:e.n||'',ev:e.id,who:e.who||''});var ds=p.log.map(x=>x.d).sort();p.last=ds[ds.length-1];if(!p.first)p.first=ds[0]}
  if(e.temp)p.temp=e.temp;
  if(e.next&&p.stage<4)p.next=e.next;
  if(e.campaign&&e.st){var k=D.ca.find(x=>x.id===e.campaign),t=k&&k.tasks.find(x=>x.pid===e.prospect);if(t){t.st=e.st;t.who=e.who||''}}
}
var syncing=false;
async function syncTeam(){
  if(syncing||!DAY_STORE.team)return;syncing=true;
  try{var tot=0,rows;do{rows=await DAY_STORE.team(D.team.seq||0);rows.forEach(e=>{applyEv(e);D.team.seq=Math.max(D.team.seq||0,e.id);tot++})}while(rows.length>=200);
    if(tot){save();if(!(cur==='camp'&&/SELECT|INPUT|TEXTAREA/.test((document.activeElement||{}).tagName))&&cur!=='prop')R[cur]();toast(tot===1?'1 novidade da equipe':tot+' novidades da equipe')}}catch(e){}
  syncing=false;
}

/* ---------- Propostas ---------- */
var AX=['Liderança','Finanças','Equipe','Rotina','Vendas'];
var SEG={
 salao:['Salão de beleza',['A agenda vive cheia, mas o dinheiro não sobra','Falta clareza do que é do salão e do que é meu','A equipe depende de mim para tudo','Não sei se os meus preços pagam os custos','Profissionais entram e saem o tempo todo','Não consigo tirar um dia sem o salão parar']],
 clinica:['Clínica ou estética',['A agenda oscila muito de um mês para o outro','As clientes não voltam na hora certa','A equipe não segue o mesmo padrão de atendimento','Tenho dificuldade de cobrar o que o serviço vale','Atendo o dia inteiro e não consigo administrar','Não sei quanto a clínica lucra de verdade']],
 loja:['Loja ou comércio',['Vendo bem, mas não vejo o lucro','O estoque prende o meu dinheiro','A equipe espera eu mandar para agir','Misturo as contas da casa com as da loja','Falta rotina para acompanhar os números','Preciso resolver tudo sozinha']],
 empresa:['Empresa com equipe',['Os líderes foram promovidos sem preparo','Falta conversa clara entre as áreas','Perdemos bons profissionais com frequência','Tudo sobe para a diretoria decidir','As metas existem, mas ninguém acompanha','O clima pesa nos períodos de pressão']],
 agro:['Agro ou cooperativa',['As decisões ficam na mão de uma pessoa só','A safra entra e o dinheiro some rápido','É difícil separar a família do negócio','Falta preparar quem vai assumir depois','A equipe de campo precisa de liderança próxima','Decido no impulso quando o mercado aperta']],
 pessoa:['Profissional ou pessoa física',['Ganho bem e mesmo assim não sobra','Sinto culpa toda vez que gasto','Já tentei planilha e não consegui manter','Não tenho reserva para imprevistos','Vivo no automático e adio decisões','Tenho dificuldade de dizer não']]
};
var MOD={
 mentoria:{nome:'Mentoria Alma de Líder',svc:'Mentoria',un:'encontros',un1:'encontro',titulo:'Liderar sem carregar tudo nas costas',cam:'Da correria à clareza, um encontro por vez',inc:'Mentoria individual, feita para a sua rotina',frase:'Antes de orientar uma equipe, é preciso clareza por dentro.',
  abr:'Obrigada pela confiança na nossa conversa. Quem lidera costuma cuidar de todo mundo e deixar a própria clareza para depois. A mentoria existe para mudar essa ordem: primeiro você se organiza por dentro, depois a equipe acompanha. Anotei os pontos que mais pesam hoje e é por eles que vamos começar.',
  eta:['Diagnóstico e perfil comportamental | 1 | Entendemos como você decide, delega e reage sob pressão.','Plano de desenvolvimento individual | 1 | Metas de curto e longo prazo, com prazos que cabem na sua agenda.','Comunicação e conversas difíceis | 2 | Como falar com firmeza sem desgastar a relação.','Delegação com acompanhamento | 2 | Tirar tarefas da sua mão sem perder o controle.','Decisão e equilíbrio | 1 | Decidir com calma, mesmo nos dias cheios.','Fechamento e próximos passos | 1 | Revisão do plano e do que manter daqui para a frente.'],
  i:['Encontros individuais, on-line ou presenciais','Mapeamento do seu perfil comportamental','Plano de Desenvolvimento Individual (PDI) por escrito','Exercícios práticos entre um encontro e outro','Técnicas de comunicação assertiva e gestão de conflitos'],prim:'Primeiro encontro: o seu diagnóstico.'},
 neuro:{nome:'Método Neurofinanças',svc:'Mentoria',un:'encontros',un1:'encontro',titulo:'Paz com o dinheiro, sem sofrer com planilha',cam:'O seu dinheiro com lugar certo para ir',inc:'Um método simples de manter no dia a dia',frase:'O cérebro busca recompensa na hora. O método ajuda você a escolher com calma.',
  abr:'Obrigada por abrir esse assunto comigo. Falar de dinheiro mexe com a gente, e quase nunca o problema é falta de conta: é hábito. Por isso não começo por planilha. Começo por entender como você decide, para depois montar uma organização que você consiga manter sem culpa.',
  eta:['Diagnóstico financeiro e emocional | 1 | Onde o dinheiro vai hoje e o que dispara cada gasto.','As 3 gavetas | 1 | Sobrevivência, Futuro e Estilo de Vida, com valores reais.','Registro pelo WhatsApp | 1 | Os gastos anotados na hora, sem planilha.','Reserva e objetivos | 1 | Plano de curto, médio e longo prazo.','Ajuste e autonomia | 1 | Revisamos o que funcionou e fechamos a rotina.'],
  i:['Encontros individuais de alinhamento','Método das 3 gavetas montado com os seus números','Registro de gastos direto no WhatsApp','Plano de curto, médio e longo prazo','Planejamento da sua reserva de emergência'],prim:'Primeiro encontro: a fotografia das suas finanças.'},
 consultoria:{nome:'Consultoria de gestão e pessoas',svc:'Consultoria',un:'encontros',un1:'encontro',titulo:'Um negócio que não depende só de você',cam:'Do diagnóstico à rotina funcionando',inc:'Acompanhamento perto, com tudo registrado',frase:'Empresas são feitas de pessoas. Quando a liderança se alinha, a rotina acompanha.',
  abr:'Obrigada por me contar como o negócio funciona por dentro. Dá para ver o quanto você construiu, e também o quanto ainda depende de você todos os dias. A minha proposta é organizar isso em etapas curtas, com a equipe participando, para que cada mudança vire rotina antes de passar para a próxima.',
  eta:['Diagnóstico do negócio | 2 | Conversa com você e com a equipe, números e pontos de atrito.','Finanças e preços | 2 | Separar as contas, entender custos e margem.','Papéis e rotina da equipe | 2 | Quem faz o quê, com combinados claros.','Liderança no dia a dia | 2 | Reuniões curtas, feedback e acompanhamento.','Revisão dos resultados | 1 | O que avançou e o plano para seguir.'],
  i:['Diagnóstico completo do negócio, por escrito','Encontros de acompanhamento, on-line ou presenciais','Organização das finanças e dos preços','Rotina de feedback e avaliação da equipe','Plano de ação com responsáveis e prazos'],prim:'Primeira visita: o diagnóstico do negócio.'},
 treino:{nome:'Treinamento de equipe',svc:'Treinamento',un:'horas',un1:'hora',titulo:'Uma equipe que joga junto',cam:'Prática desde a primeira hora',inc:'Conteúdo feito para a realidade da equipe',frase:'Treinamento bom é aquele que aparece na segunda-feira.',
  abr:'Obrigada por pensar na sua equipe com esse cuidado. Preparo cada treinamento a partir do que acontece de verdade na empresa, com exemplos do dia a dia de vocês. A ideia é que cada pessoa saia sabendo o que fazer diferente já no próximo expediente.',
  eta:['Abertura e diagnóstico em grupo | 1 | Como a equipe enxerga os próprios desafios.','Autoliderança e comportamento | 1 | O que muda quando cada um assume a sua parte.','Comunicação e feedback na prática | 1 | Simulações com situações reais.','Combinados da equipe | 1 | Um plano simples, feito por eles.'],
  i:['Reunião de alinhamento antes do treinamento','Conteúdo adaptado aos objetivos da empresa','Dinâmicas e simulações com situações reais','Material complementar para os participantes','Plano de combinados construído pela equipe'],prim:'Reunião de alinhamento para personalizar o conteúdo.'},
 palestra:{nome:'Palestra',svc:'Palestra',un:'minutos',un1:'minuto',semDiag:1,mom:'que bom fazer parte disso',titulo:'Uma conversa que a equipe leva para a vida',cam:'Cada minuto com um propósito',inc:'Do alinhamento ao material final',frase:'Linguagem simples, exemplos reais e o público participando.',
  abr:'Obrigada pelo convite para fazer parte deste evento. Falo de liderança, comportamento e dinheiro de um jeito leve e direto, com histórias de quem viveu mais de 11 anos no mercado financeiro. O tema e os exemplos são ajustados ao seu público, para que a mensagem continue depois que o evento acabar.',
  eta:['Conexão com o público | 10 | Uma história para aproximar e situar o tema.','O comportamento por trás das decisões | 20 | Como a mente decide, em linguagem simples.','Na prática | 20 | Exemplos do dia a dia do seu público.','Perguntas e fechamento | 10 | Conversa aberta e um compromisso para levar.'],
  i:['Reunião de alinhamento com a organização','Tema personalizado para o objetivo do evento','Interação com o público do começo ao fim','Material complementar para os participantes','Formato adaptável, de 1 a 4 horas'],prim:'Reunião rápida para ajustar o tema ao público.'}
};
var TXT=['tit','abr','eta','inc','con'];
var tplOf=m=>{var x=MOD[m],p=(D.cfg.tpl||{})[m]||{};return {tit:p.tit||x.titulo,abr:p.abr||x.abr,eta:p.eta||x.eta.join('\\n'),inc:p.inc||x.i.join('\\n'),con:p.con||''}};
var maxCh=()=>[...document.querySelectorAll('#o-des input:checked')].map(x=>x.value);
function drawDes(sel){var L=SEG[$('o-seg').value][1].slice();(sel||[]).forEach(x=>{if(L.indexOf(x)<0)L.push(x)});
  $('o-des').innerHTML=L.map(t=>\`<label class="check" style="margin-top:4px"><input type="checkbox" value="\${esc(t)}"\${(sel||[]).indexOf(t)>=0?' checked':''}><span>\${esc(t)}</span></label>\`).join('')}
function drawNotas(v){$('o-notas').innerHTML=AX.map((a,i)=>{var n=(v||[])[i]||{};return \`<div class="mr"><span>\${a}</span><label class="mini">Hoje<select class="in" data-h="\${i}">\${['']. concat([1,2,3,4,5,6,7,8,9,10]).map(x=>\`<option\${String(n.h||'')===String(x)?' selected':''}>\${x}</option>\`).join('')}</select></label><label class="mini">Meta<select class="in" data-m="\${i}">\${[1,2,3,4,5,6,7,8,9,10].map(x=>\`<option\${(n.m||8)===x?' selected':''}>\${x}</option>\`).join('')}</select></label></div>\`}).join('')}
var notas=()=>AX.map((a,i)=>{var h=+document.querySelector('[data-h="'+i+'"]').value||0,m=+document.querySelector('[data-m="'+i+'"]').value||0;return {n:a,h:h,m:Math.max(h,m)}});
function fillTxt(m){var t=tplOf(m);TXT.forEach(k=>$('o-'+k).value=t[k]);$('o-diag').hidden=!!MOD[m].semDiag}
// valor cheio, desconto e valor final; na cobrança mensal os três são por mês
function preco(){
  var c=num($('o-val').value),v=num($('o-ab').value),ab=$('o-abu').value==='p'?c*v/100:v;ab=Math.round(ab*100)/100;
  return {cheio:c,ab:ab,fim:Math.round((c-ab)*100)/100}}
var mny=n=>n%1?n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}).replace(/\\s/g,'\\u00a0'):money(n);
function drawPreco(){
  var m=$('o-cob').value==='m',p=preco(),d=+$('o-dur').value||0;
  $('o-men').hidden=!m;$('o-fec').hidden=m;$('o-val-l').textContent=m?'Valor cheio por mês':'Valor cheio';
  var te=etapas($('o-eta').value).reduce((s,z)=>s+z.q,0),tp=d*(+$('o-epm').value||0);$('o-enc').textContent=m&&tp&&te&&te!==tp&&MOD[$('o-mod').value].un==='encontros'?'O plano dá '+tp+' encontros e as etapas somam '+te+'. Ajuste as quantidades em Etapas para bater.':'';
  $('o-fim').hidden=!p.cheio;$('o-fim').innerHTML='<span>Valor final'+(m&&d&&p.fim>0?'<br><small>'+d+' meses: '+mny(p.fim*d)+'</small>':'')+'</span><strong>'+(p.fim>0?mny(p.fim)+(m?' por mês':''):'confira o desconto')+'</strong>'}
var cobDe=m=>m==='consultoria'?'m':'f';
var valO=o=>mny(o.val)+(o.cob==='m'?' por mês':'');
function fillO(o){
  editO=o&&o.id||'';$('o-t').textContent=editO?'Editando proposta de '+o.cli:'Nova proposta';
  $('o-pid').innerHTML='<option value="">Outra pessoa (digitar)</option>'+D.pr.filter(p=>p.stage<5||(o&&o.pid===p.id)).sort((a,b)=>a.name.localeCompare(b.name)).map(p=>\`<option value="\${p.id}"\${o&&o.pid===p.id?' selected':''}>\${esc(p.name+(p.co?' · '+p.co:''))}</option>\`).join('');
  $('o-mod').innerHTML=Object.keys(MOD).map(k=>\`<option value="\${k}"\${o&&o.mod===k?' selected':''}>\${MOD[k].nome}</option>\`).join('');
  $('o-seg').innerHTML=Object.keys(SEG).map(k=>\`<option value="\${k}"\${o&&o.seg===k?' selected':''}>\${SEG[k][0]}</option>\`).join('');
  $('o-parc').innerHTML=[1,2,3,4,5,6,7,8,9,10,11,12].map(n=>\`<option value="\${n}"\${o&&o.parc===n?' selected':''}>\${n===1?'À vista':n+'x'}</option>\`).join('');
  $('o-cli').value=o&&o.cli||'';$('o-co').value=o&&o.co||'';$('o-val').value=o&&(o.cheio||o.val)?String(o.cheio||o.val).replace('.',','):'';$('o-ab').value=o&&o.abv?String(o.abv).replace('.',','):'';$('o-abu').value=o&&o.abu||'r';$('o-cob').value=o&&o.cob||(o&&o.txt?'f':cobDe($('o-mod').value));
  $('o-dur').innerHTML='<option value="0">Sem prazo fixo</option>'+[2,3,4,5,6,8,10,12].map(n=>\`<option value="\${n}"\${o&&o.dur===n?' selected':''}>\${n} meses</option>\`).join('');
  $('o-epm').innerHTML='<option value="0">Não mostrar</option>'+[1,2,3,4,5,6,8].map(n=>\`<option value="\${n}"\${o&&o.epm===n?' selected':''}>\${n}</option>\`).join('');
  $('o-desc').value=o&&o.desc?String(o.desc).replace('.',','):'';
  $('o-vld').value=o&&o.vld||plus(10);$('o-ini').value=o&&o.ini||'';$('o-des-x').value='';$('o-err').textContent='';
  drawPreco();drawDes(o&&o.des);drawNotas(o&&o.notas);fillTxt($('o-mod').value);
  if(o&&o.txt)TXT.forEach(k=>$('o-'+k).value=o.txt[k]||'');
  drawPreco();
}
var MODSVC={Palestra:'palestra',Treinamento:'treino',Workshop:'treino',Consultoria:'consultoria',Mentoria:'mentoria'};
function fromP(p){return {pid:p.id,cli:p.name,co:p.co,val:cobDe(MODSVC[p.svc])==='m'?0:p.val||0,mod:MODSVC[p.svc]||'mentoria'}}
function etapas(v){return v.split('\\n').map(l=>l.split('|').map(x=>x.trim())).filter(a=>a[0]).slice(0,6).map(a=>({nome:a[0],q:num(a[1])||1,desc:a.slice(2).join(' ')}))}
async function geraO(){
  var e=$('o-err'),b=$('o-gera'),x=$('o-des-x').value.trim(),des=maxCh();if(x&&des.indexOf(x)<0)des.push(x);e.textContent='';
  var pr=preco(),men=$('o-cob').value==='m';
  var o={id:editO||uid(),pid:$('o-pid').value,cli:$('o-cli').value.trim(),co:$('o-co').value.trim(),mod:$('o-mod').value,seg:$('o-seg').value,des:des,cob:$('o-cob').value,cheio:pr.cheio,abv:num($('o-ab').value),abu:$('o-abu').value,val:pr.fim,dur:men?+$('o-dur').value:0,epm:men?+$('o-epm').value:0,parc:men?1:+$('o-parc').value,desc:men?0:num($('o-desc').value),vld:$('o-vld').value,ini:$('o-ini').value,notas:notas(),d:today(),txt:{}};
  TXT.forEach(k=>o.txt[k]=$('o-'+k).value.trim());
  var m=MOD[o.mod],et=etapas(o.txt.eta),inc=o.txt.inc.split('\\n').map(z=>z.trim()).filter(Boolean),nt=o.notas.filter(z=>z.h>0).length;
  if(!o.cli){e.textContent='Escolha a cliente ou digite o nome.';return}
  if(!o.cheio){e.textContent='Informe o valor cheio.';return}
  if(!(o.val>0)){e.textContent='O desconto não pode ser igual ou maior que o valor.';return}
  if(des.length>4){e.textContent='Marque no máximo 4 desafios.';return}
  if(o.desc>=100){e.textContent='Confira o desconto à vista.';return}
  if(!m.semDiag&&nt>0&&nt<3){e.textContent='No gráfico, dê nota para pelo menos 3 áreas ou deixe todas em branco.';return}
  if(!et.length||!inc.length||!o.txt.tit||!o.txt.abr){e.textContent='Título, abertura, etapas e itens incluídos não podem ficar vazios.';return}
  if(inc.length>8){e.textContent='Deixe no máximo 8 itens incluídos.';return}
  b.disabled=true;b.textContent='Montando a proposta…';
  try{
    var tq=et.reduce((s,z)=>s+z.q,0),blob=await DAY_STORE.proposta({cliente:o.cli,empresa:o.co,modNome:m.nome,titulo:o.txt.tit,abertura:o.txt.abr,desafios:des,notas:m.semDiag?[]:o.notas,frase:m.frase,tituloMomento:m.mom||'',etapas:et,un:m.un,un1:m.un1,tituloCaminho:m.cam,tituloInclui:m.inc,inclui:inc,valor:o.val,cheio:o.cheio,abate:pr.ab,mensal:men,meses:o.dur,porMes:o.epm,parcelas:o.parc,desconto:o.desc,resumo:men?(m.un==='encontros'?'Acompanhamento mensal, seguindo as etapas desta proposta.':'Contratação mensal, com tudo o que está nas páginas anteriores.'):(tq+' '+(tq===1?m.un1:m.un)).replace('.',',')+(et.length>1?', em '+et.length+' etapas':'')+', com tudo o que está nas páginas anteriores.',primeiro:m.prim,inicio:fdate(o.ini),validade:fdate(o.vld),condicoes:o.txt.con,data:new Date().toLocaleDateString('pt-BR',{day:'numeric',month:'long',year:'numeric'})});
    pdfOk={id:o.id,blob:blob,name:'proposta-'+(nh(o.co||o.cli)||'cliente')+'.pdf'};
    var i=D.props.findIndex(z=>z.id===o.id);if(i>=0){o.env=D.props[i].env;D.props[i]=o}else D.props.push(o);
    var p=D.pr.find(z=>z.id===o.pid);if(p&&p.stage<4)p.val=Math.round(o.val*(o.dur||1)*100)/100;
    save();fillO(null);$('o-new').open=false;rProp();$('o-pronta').scrollIntoView({block:'center'});
  }catch(z){e.textContent='Não consegui montar o PDF. Confira a internet e tente de novo.'}
  b.disabled=false;b.textContent='Gerar PDF da proposta';
}
function rProp(){
  if(!$('o-mod').options.length)fillO(null);
  var P=$('o-pronta'),o=pdfOk&&D.props.find(z=>z.id===pdfOk.id);P.hidden=!o;
  if(o)P.innerHTML=\`<p class="tag">Proposta pronta</p><p style="margin:4px 0 14px;font-size:21px;font-weight:700">\${esc(o.co||o.cli)} · \${valO(o)}</p><div class="acts">\${canShare()?'<button class="act wa" data-act="oenv" type="button">Enviar</button>':''}<button class="act" data-act="obx" type="button">Baixar PDF</button></div>\`;
  if(!D.props.length)$('o-new').open=true;
  $('o-list').innerHTML=(D.props.length?'<h2>Propostas feitas</h2>':'')+D.props.slice().reverse().map(o=>\`<div class="cr pe">\${av(o.cli)}<span>\${esc(o.cli)}\${o.co?'<small>'+esc(o.co)+'</small>':''}</span><b>\${o.env?'Enviada '+fdate(o.env).slice(0,5):'Não enviada'}</b><em>\${MOD[o.mod].nome} · \${valO(o)} · \${fdate(o.d)}</em><div class="acts">\${o.env?'':'<button class="act main" data-act="omk" data-id="'+o.id+'" type="button">Marcar enviada</button>'}<button class="act" data-act="oed" data-id="\${o.id}" type="button">Abrir</button><button class="act" data-act="odup" data-id="\${o.id}" type="button">Copiar</button><button class="act del" data-act="odel" data-id="\${o.id}" type="button">Remover</button></div></div>\`).join('');
}
function canShare(){try{return !!(navigator.canShare&&navigator.canShare({files:[new File([pdfOk.blob],pdfOk.name,{type:'application/pdf'})]}))}catch(e){return false}}
function openO(o){go('prop');fillO(o);pdfOk=null;$('o-pronta').hidden=true;$('o-new').open=true;window.scrollTo(0,0)}
function sentO(o){
  if(o.env)return;o.env=today();var p=D.pr.find(z=>z.id===o.pid);
  if(p&&p.stage<4){p.log=p.log||[];p.log.push({d:today(),ch:'WhatsApp',n:'Proposta enviada: '+MOD[o.mod].nome+', '+valO(o)});p.last=today();if(!p.first)p.first=today();if(p.stage<2)setStage(p,2);p.next=plus(3)}
  save();rProp();toast(p?'Enviada. Retorno marcado para 3 dias':'Marcada como enviada');
}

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
  $('kpi').innerHTML=\`<div class="facts"><p class="gold"><strong>\${money(rev)}</strong>em vendas</p><p><strong>\${W.length}</strong>vendas fechadas</p><p><strong>\${conv}%</strong>conversão</p><p><strong>\${fech}%</strong>fechamento</p><p><strong>\${W.length?money(rev/W.length):'—'}</strong>ticket médio</p><p><strong>\${tot}</strong>contatos feitos</p><p><strong>\${rec}</strong>recontatos</p><p><strong>\${act.length}</strong>prospectos ativos</p><p><strong>\${dueN}</strong>para contatar hoje</p></div>\`;
  $('kpi-n').textContent='Conversão: dos prospectos contatados no período, quantos já viraram venda. Fechamento: vendas ÷ (vendas + perdidos) no período.';
  var mrev=sumV(won('month')),goal=D.cfg.goal||0,pc=goal?Math.min(100,Math.round(mrev/goal*100)):0,pipe=sumV(act.filter(p=>p.stage>=2));
  $('goal').innerHTML=goal?\`<div class="cr meta">\${ring(pc)}<span>\${money(mrev)}<small> de \${money(goal)}</small></span><em>\${mrev>=goal?'Meta batida.':'Faltam '+money(goal-mrev)+' este mês.'} Em proposta ou negociação agora: \${money(pipe)}.</em></div>\`:'<p class="hint">Defina a meta mensal em Ajustes.</p>';
  var due=act.filter(p=>p.next&&p.next<=t0).sort((a,b)=>a.next.localeCompare(b.next)||TW[b.temp]-TW[a.temp]);
  $('due').innerHTML=due.length?due.slice(0,5).map(p=>\`<div class="cr pe">\${av(p.name)}<span>\${esc(p.name)}\${p.co?'<small>'+esc(p.co)+'</small>':''}</span><b><span class="dot" style="background:\${TC[p.temp]}"></span>\${T[p.temp]}</b><em>\${p.next<t0?'atrasado há '+ago(p.next)+' dias':'hoje'}</em><div class="acts"><button class="act main" data-act="reg" data-id="\${p.id}" type="button">Registrar contato</button>\${wa(p.phone)?'<a class="act wa" href="'+wa(p.phone)+'" target="_blank" rel="noopener">WhatsApp</a>':''}</div></div>\`).join('')+(due.length>5?\`<p class="note"><button class="link" data-act="goativ" type="button">Ver os \${due.length} contatos na aba Atividades</button></p>\`:''):'<p class="hint">Nenhum contato pendente para hoje.</p>';
  var c1=coh.filter(p=>Math.max(p.max||0,p.stage===4?2:0)>=1).length,c2=coh.filter(p=>Math.max(p.max||0,p.stage===4?2:0)>=2).length,c3=cWon.length;
  $('funnel').innerHTML=coh.length?[['Contatados',coh.length],['Diagnóstico ou além',c1],['Proposta ou além',c2],['Vendas',c3]].map(r=>bar(r[0],r[1],coh.length,r[1]+' · '+Math.round(r[1]/coh.length*100)+'%',1)).join(''):'<p class="hint">Registre contatos para ver o funil.</p>';
  var tc={f:0,m:0,q:0},tv={f:0,m:0,q:0};act.forEach(p=>{tc[p.temp]++;tv[p.temp]+=p.val||0});
  $('temp').innerHTML=act.length?\`<div class="stack">\${['f','m','q'].map(k=>tc[k]?\`<i style="flex:\${tc[k]};background:\${TC[k]}"></i>\`:'').join('')}</div><div class="facts">\${['f','m','q'].map(k=>\`<p><strong>\${tc[k]}</strong><span class="dot" style="background:\${TC[k]}"></span>\${T[k]} · \${money(tv[k])}</p>\`).join('')}</div>\`:'<p class="hint">Cadastre prospectos para ver a temperatura.</p>';
  var sc=[0,1,2,3].map(i=>act.filter(p=>p.stage===i)),mx=Math.max.apply(null,sc.map(a=>a.length).concat([1]));
  $('stages').innerHTML=sc.map((a,i)=>bar(S[i],a.length,mx,a.length+' · '+money(sumV(a)),1)).join('')+\`<div class="hb w"><span>Ganho</span><div></div><b>\${W.length}</b></div><div class="hb w"><span>Perdido</span><div></div><b>\${lost.length}</b></div>\`;
  var ms=[];for(var i=5;i>=0;i--){var d=new Date();d.setDate(1);d.setMonth(d.getMonth()-i);ms.push(iso(d).slice(0,7))}
  var sm=ms.map(m=>sumV(D.pr.filter(p=>p.stage===4&&p.closed&&p.closed.slice(0,7)===m))),mm=Math.max.apply(null,sm.concat([1]));
  $('sm').innerHTML=cols(ms.map(m=>MN[+m.slice(5)-1]),sm);
  var g={};W.forEach(p=>{var k=p.svc||'Outro';(g[k]=g[k]||{n:0,v:0});g[k].n++;g[k].v+=p.val||0});
  $('ss').innerHTML=Object.keys(g).length?Object.keys(g).sort((a,b)=>g[b].v-g[a].v).map(k=>\`<div class="cr"><span>\${esc(k)}</span><strong>\${money(g[k].v)}</strong><em>\${g[k].n} \${g[k].n>1?'vendas':'venda'} · ticket \${money(g[k].v/g[k].n)}</em></div>\`).join(''):'<p class="hint">Nenhuma venda no período.</p>';
  if(document.activeElement!==$('cfg-goal'))$('cfg-goal').value=D.cfg.goal||'';
}

/* ---------- Atividades ---------- */
function aRow(p){
  var t0=today(),w=wa(p.phone),l=lastD(p);
  var when=!p.next?'sem data de próximo contato':p.next<t0?'atrasado há '+ago(p.next)+' dias':p.next===t0?'hoje':fdate(p.next);
  return \`<div class="cr pe">\${av(p.name)}<span>\${esc(p.name)}\${p.co?'<small>'+esc(p.co)+'</small>':''}</span><b><span class="dot" style="background:\${TC[p.temp]}"></span>\${T[p.temp]} · \${S[p.stage]}</b><em>\${when}\${l?' · último contato '+fdate(l):' · ainda sem contato'}</em><div class="acts"><button class="act main" data-act="reg" data-id="\${p.id}" type="button">Registrar contato</button>\${w?'<a class="act wa" href="'+w+'" target="_blank" rel="noopener">WhatsApp</a>':''}</div></div>\`;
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
function hist(p){var L=(p.log||[]).slice().sort((a,b)=>b.d.localeCompare(a.d)).slice(0,8);return L.length?'<h2>Histórico</h2>'+L.map(x=>\`<div class="cr"><span>\${fdate(x.d)}</span><b>\${esc(x.ch)}\${x.who?' · '+esc(x.who):''}</b>\${x.n?'<em>'+esc(x.n)+'</em>':''}</div>\`).join(''):''}

/* ---------- Prospectos ---------- */
function rPros(){
  var q=norm($('pl-q').value),f=$('pl-f').value,t=$('pl-t').value;
  var L=D.pr.filter(p=>(f===''||p.stage===+f)&&(!t||p.temp===t)&&(!q||norm(p.name+' '+p.co).indexOf(q)>=0));
  L.sort((a,b)=>(a.stage>=4)-(b.stage>=4)||(a.next||'9999').localeCompare(b.next||'9999'));
  $('p-count').textContent=L.length+' de '+D.pr.length+' prospectos';
  $('pl-list').innerHTML=L.slice(0,60).map(p=>{var w=wa(p.phone);
    return \`<div class="cr pe">\${av(p.name)}<span>\${esc(p.name)}\${p.co?'<small>'+esc(p.co)+'</small>':''}</span><b>\${S[p.stage]}</b><em><span class="dot" style="background:\${TC[p.temp]}"></span>\${T[p.temp]}\${p.svc?' · '+esc(p.svc):''}\${p.val?' · '+money(p.val):''}\${p.stage<4&&p.next?' · próximo contato '+fdate(p.next):''}\${p.stage>=4&&p.closed?' · fechado em '+fdate(p.closed):''}</em><div class="acts">\${p.stage<4?'<button class="act main" data-act="reg" data-id="'+p.id+'" type="button">Registrar</button>':''}\${w?'<a class="act wa" href="'+w+'" target="_blank" rel="noopener">WhatsApp</a>':''}\${p.stage<4?'<button class="act" data-act="pprop" data-id="'+p.id+'" type="button">Proposta</button>':''}<button class="act" data-act="edit" data-id="\${p.id}" type="button">Editar</button><button class="act del" data-act="delp" data-id="\${p.id}" type="button">Remover</button></div></div>\`}).join('')+(L.length>60?'<p class="hint">Mostrando 60. Use a busca ou os filtros.</p>':'');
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
var R={painel:rPainel,ativ:rAtiv,pros:rPros,camp:rCamp,prop:rProp,imp:()=>{}};
function go(v){
  cur=v;
  TABS.forEach(k=>{$('v-'+k).hidden=k!==v;$('t-'+k).setAttribute('aria-current',String(k===v||(k==='pros'&&v==='imp')))});
  try{history.replaceState(null,'','#'+v)}catch(e){}
  window.scrollTo(0,0);R[v]()
}

/* ---------- eventos ---------- */
$('app').addEventListener('click',e=>{
  var q=e.target.closest('[data-q]');if(q){$('r-next').value=plus(+q.dataset.q);return}
  var b=e.target.closest('[data-act]');if(!b)return;var a=b.dataset.act,id=b.dataset.id;
  if(a==='reg')openReg(id);
  else if(a==='novo'){editId='';fillForm(null);go('pros');$('pf').open=true}
  else if(a==='goativ')go('ativ');
  else if(a==='edit'){var p=D.pr.find(x=>x.id===id);editId=id;fillForm(p);$('pf').open=true;window.scrollTo(0,0)}
  else if(a==='delp'){if(!arm(b))return;D.pr=D.pr.filter(p=>p.id!==id);D.ca.forEach(k=>{k.tasks=k.tasks.filter(t=>t.pid!==id)});save();rPros()}
  else if(a==='pprop')openO(fromP(D.pr.find(x=>x.id===id)));
  else if(a==='oed')openO(D.props.find(x=>x.id===id));
  else if(a==='odup')openO(Object.assign({},D.props.find(x=>x.id===id),{id:'',pid:'',cli:'',co:'',vld:'',ini:'',notas:[],des:[]}));
  else if(a==='odel'){if(!arm(b))return;D.props=D.props.filter(x=>x.id!==id);save();rProp()}
  else if(a==='omk')sentO(D.props.find(x=>x.id===id));
  else if(a==='obx')DAY_STORE.download(pdfOk.name,pdfOk.blob);
  else if(a==='oenv')navigator.share({files:[new File([pdfOk.blob],pdfOk.name,{type:'application/pdf'})]}).then(()=>{var o=D.props.find(x=>x.id===pdfOk.id);if(o)sentO(o)}).catch(()=>{});
  else if(a==='delk'){if(!arm(b))return;D.ca=D.ca.filter(k=>k.id!==id);selC='';save();rCamp()}
  else if(a==='kst')setK(b.closest('[data-pid]').dataset.pid,b.dataset.v);
  else if(a==='tpl')dl('modelo-importacao.csv',csv([['nome','empresa','telefone','email','origem','servico','valor','temperatura','fase','primeiro_contato','proximo_contato','observacoes'],['Maria Souza','Cooperativa Exemplo','(62) 99999-9999','maria@exemplo.com.br','Indicação','Palestra','1100','Frio','Primeiro contato','','','']]));
  else if(a==='exc')dl('prospectos.csv',csv([['nome','empresa','telefone','email','origem','servico','valor','temperatura','fase','primeiro_contato','ultimo_contato','proximo_contato','fechado_em','contatos','observacoes']].concat(D.pr.map(p=>[p.name,p.co,p.phone,p.email,p.origin,p.svc,String(p.val||'').replace('.',','),T[p.temp],S[p.stage],p.first,lastD(p),p.next,p.closed,(p.log||[]).length,p.notes]))));
  else if(a==='exj')dl('copia-crm-consultoria.json',JSON.stringify(D));
  else if(a==='rest'&&pend){pend.team=D.team;pend.ca=pend.ca||[];pend.props=pend.props||[];D=pend;pend=null;save();$('xmsg').textContent='Cópia restaurada.'}
});
TABS.forEach(k=>{$('t-'+k).onclick=()=>go(k)});
$('pp').addEventListener('change',rPainel);
$('cfg-goal').addEventListener('change',e=>{D.cfg.goal=num(e.target.value);save();rPainel()});
['pl-q','pl-f','pl-t'].forEach(i=>$(i).addEventListener(i==='pl-q'?'input':'change',rPros));
$('o-gera').onclick=geraO;
$('o-new').addEventListener('toggle',()=>{if(!$('o-new').open&&editO)fillO(null)});
$('o-pid').addEventListener('change',e=>{var p=D.pr.find(x=>x.id===e.target.value);if(!p)return;var f=fromP(p);$('o-cli').value=f.cli;$('o-co').value=f.co||'';if(f.val&&$('o-cob').value==='f')$('o-val').value=String(f.val).replace('.',',');if(MODSVC[p.svc]&&f.mod!==$('o-mod').value){$('o-mod').value=f.mod;fillTxt(f.mod);$('o-cob').value=cobDe(f.mod)}drawPreco()});
['o-val','o-ab','o-abu','o-cob','o-dur','o-epm','o-eta'].forEach(i=>$(i).addEventListener('input',drawPreco));
$('o-mod').addEventListener('change',e=>{fillTxt(e.target.value);$('o-cob').value=cobDe(e.target.value);drawPreco()});
$('o-seg').addEventListener('change',()=>drawDes([]));
$('o-pad').onclick=()=>{var t={};TXT.forEach(k=>t[k]=$('o-'+k).value.trim());D.cfg.tpl=D.cfg.tpl||{};D.cfg.tpl[$('o-mod').value]=t;save();toast('Salvo como padrão desta modalidade')};
$('k-pub').addEventListener('change',kCount);$('k-f').addEventListener('change',drawCamp);
$('k-sel').addEventListener('change',e=>{selC=e.target.value;drawCamp()});
$('k-tasks').addEventListener('change',e=>{if(e.target.matches('[data-kst]'))setK(e.target.closest('[data-pid]').dataset.pid,e.target.value)});
$('k-add').onclick=()=>{
  var n=$('k-nome').value.trim(),L=seg($('k-pub').value).filter(p=>wa(p.phone)),m=$('k-err');
  if(!n){m.textContent='Dê um nome à campanha.';return}
  if(!L.length){m.textContent='Ninguém com WhatsApp se encaixa nesse público.';return}
  var k={id:uid(),name:n,msg:$('k-msg-t').value.trim(),start:today(),end:$('k-fim').value,tasks:L.map(p=>({pid:p.id,st:'novo'}))};
  D.ca.push(k);selC=k.id;['k-nome','k-msg-t','k-fim'].forEach(i=>$(i).value='');m.textContent='';$('k-new').open=false;$('k-f').value='';save();rCamp();toast('Campanha criada')};
$('r-cancel').onclick=()=>{selP='';$('reg').hidden=true};
$('r-save').onclick=()=>{
  var p=D.pr.find(x=>x.id===selP);if(!p)return;
  var dt=$('r-data').value||today(),idx=+$('r-stage').value,v=num($('r-val').value);
  if(idx===4&&!(v||p.val)){$('r-msg').textContent='Informe o valor da venda.';return}
  if(v)p.val=v;
  p.log=p.log||[];p.log.push({d:dt,ch:$('r-canal').value,n:$('r-nota').value.trim()});
  var ds=p.log.map(x=>x.d).sort();p.last=ds[ds.length-1];if(!p.first)p.first=ds[0];
  p.temp=$('r-temp').value;setStage(p,idx,dt);if(idx<4)p.next=$('r-next').value;
  selP='';save();rAtiv();window.scrollTo(0,0);toast('Contato registrado')};
$('p-save').onclick=()=>{
  var n=$('p-nome').value.trim(),m=$('p-msg');if(!n){m.textContent='Digite o nome.';return}
  var idx=+$('p-stage').value,val=num($('p-val').value),ph=$('p-tel').value.trim(),em=$('p-mail').value.trim().toLowerCase();
  if(idx===4&&!val){m.textContent='Informe o valor da venda.';return}
  if(!editId&&D.pr.some(x=>(digits(ph)&&digits(x.phone)===digits(ph))||(em&&(x.email||'').toLowerCase()===em))){m.textContent='Já existe um prospecto com esse telefone ou e-mail.';return}
  var p=editId?D.pr.find(x=>x.id===editId):null;
  if(!p){p={id:uid(),created:today(),log:[],max:0,stage:0,closed:''};D.pr.push(p)}
  p.name=n;p.co=$('p-co').value.trim();p.phone=ph;p.email=$('p-mail').value.trim();p.origin=$('p-orig').value.trim();p.svc=$('p-svc').value;p.val=val;p.temp=$('p-temp').value;p.notes=$('p-notes').value.trim();p.first=$('p-first').value;p.next=$('p-next').value;
  if(idx!==p.stage||(idx>=4&&!p.closed)){var nx=p.next;setStage(p,idx,today());if(idx<4)p.next=nx}
  editId='';fillForm(null);$('pf').open=false;save();rPros();toast('Prospecto salvo')};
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
syncTeam();setInterval(()=>{if(!document.hidden)syncTeam()},60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncTeam()});
})();
<\/script>
</body>
</html>
`;export{e as default};
