const a=`<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Calculadora de investimentos</title>
<style>
.tb{width:100%;border-collapse:collapse;font-size:13.5px;background:var(--card);border-radius:14px;overflow:hidden}
.tb th,.tb td{padding:9px 6px;text-align:right;border-bottom:1px solid var(--line);white-space:nowrap}
.tb th{font-weight:600;color:var(--muted);font-size:12.5px}.tb th:first-child,.tb td:first-child{text-align:left}
.rol{overflow-x:auto;border:1px solid var(--line);border-radius:14px}
.duas{display:flex;height:22px;border-radius:99px;overflow:hidden;background:rgba(255,255,255,.14);margin:4px 0 10px}
.duas i{display:block;height:100%}
.leg{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:13.5px;color:#F0D9CC;margin:0 0 14px}
.leg b{color:#fff}.leg span::before{content:'';display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;background:var(--c)}
.pil{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:6px;height:170px;align-items:end;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px 12px 10px}
.pil div{display:flex;flex-direction:column;justify-content:flex-end;height:100%;text-align:center;font-size:11.5px;color:var(--muted);min-width:0}
.pil i{display:block;background:#d9a9a0}.pil i.a{background:var(--accent);border-radius:0 0 4px 4px}.pil i:first-child{border-radius:4px 4px 0 0}
.pil span{margin-top:5px}
.cr.top{border-color:#8fc7a4;background:#f4fbf6}
.ok2{display:inline-block;background:#e3f4e8;color:#14663a;border-radius:99px;font-size:12.5px;font-weight:600;padding:3px 10px;align-self:center}
.aviso{background:#fdf1df;color:#6f3d00;border-radius:14px;padding:12px 14px;font-size:14.5px;margin:14px 0 0}
.bom{background:#e9f6ed;color:#14532d;border-radius:14px;padding:12px 14px;font-size:14.5px;margin:14px 0 0}
</style>
</head>
<body>
<main id="app">
<nav>
  <button id="t-sim" type="button">Quanto vou ter</button>
  <button id="t-meta" type="button">Minha meta</button>
  <button id="t-cmp" type="button">Comparar</button>
</nav>

<section id="v-sim"><h1>Quanto vou ter</h1><p class="sub">Veja o dinheiro crescer, já com o imposto descontado.</p>
  <div class="pair"><div class="f"><label for="i-ini">Começo com</label><input id="i-ini" class="in" inputmode="decimal" autocomplete="off" placeholder="1.000,00"></div><div class="f"><label for="i-mes">Guardo por mês</label><input id="i-mes" class="in" inputmode="decimal" autocomplete="off" placeholder="300,00"></div></div></section>
<section id="v-meta" hidden><h1>Minha meta</h1><p class="sub">Diga quanto quer juntar e veja quanto guardar por mês.</p>
  <div class="pair"><div class="f"><label for="m-alvo">Quero juntar</label><input id="m-alvo" class="in" inputmode="decimal" autocomplete="off" placeholder="30.000,00"></div><div class="f"><label for="m-ini">Já tenho</label><input id="m-ini" class="in" inputmode="decimal" autocomplete="off" placeholder="0,00"></div></div></section>

<div id="base">
  <div class="pair"><div class="f"><label for="i-pz">Por quanto tempo</label><input id="i-pz" class="in" inputmode="numeric" autocomplete="off" placeholder="5"></div><div class="f"><label for="i-pu">Tempo em</label><select id="i-pu" class="in"><option value="a">Anos</option><option value="m">Meses</option></select></div></div>
  <div class="f"><label for="i-un">Rendimento</label><select id="i-un" class="in" data-seg><option value="a">% ao ano</option><option value="m">% ao mês</option><option value="c">% do CDI</option></select></div>
  <div class="pair" id="b-tx"><div class="f"><label for="i-tx">Taxa (%)</label><input id="i-tx" class="in" inputmode="decimal" autocomplete="off" placeholder="10,00"></div><div class="f"><label for="i-cdi">CDI ao ano (%)</label><input id="i-cdi" class="in" inputmode="decimal" autocomplete="off" placeholder=""></div></div>
  <p class="note" id="i-dica" hidden>O CDI do dia aparece no aplicativo do seu banco ou corretora.</p>
  <div class="f"><label for="i-ir">Tipo de investimento</label><select id="i-ir" class="in"><option value="r">CDB, Tesouro ou outro com imposto</option><option value="l">LCI, LCA, CRI ou CRA</option><option value="i">Sem imposto (ex.: poupança)</option></select></div>
  <p class="note" id="i-irn"></p>
  <details><summary>Data de início e inflação</summary>
    <div class="f"><label for="i-data">Quando começa</label><input id="i-data" type="date" class="in"></div>
    <div class="f"><label for="i-inf">Inflação por ano (%)<span class="hint">Mostra quanto o dinheiro vai valer em preços de hoje</span></label><input id="i-inf" class="in" inputmode="decimal" autocomplete="off" placeholder=""></div>
  </details>
  <section class="result" aria-live="polite"><p class="tag" id="i-tag">Você terá</p><p class="price empty" id="i-tot">R$ 0,00</p><div id="i-barra"></div><div class="facts" id="i-facts"></div><p class="note" id="i-nota"></p></section>
  <div id="i-mais" hidden>
    <h2>Crescimento</h2><div class="pil" id="i-pil" role="img" aria-label="Gráfico do crescimento por período"></div>
    <p class="note"><span class="dot" style="background:#6a0a1e"></span>Dinheiro guardado &nbsp; <span class="dot" style="background:#d9a9a0"></span>Rendimento líquido</p>
    <details><summary>Ver os números do gráfico</summary><div class="rol" id="i-tab"></div></details>
    <div class="f"><label for="i-nome">Guardar para comparar</label><input id="i-nome" class="in" maxlength="40" placeholder="Ex.: CDB do banco A"></div>
    <button class="btn" id="i-salva" type="button">Guardar simulação</button>
  </div>
</div>

<section id="v-cmp" hidden><h1>Comparar</h1><p class="sub">As simulações que você guardou, da que rende mais para a que rende menos.</p><div id="c-list"></div></section>
<p class="foot">Simulação com a taxa que você informou: o rendimento real pode mudar, e isto não é recomendação de investimento. Não inclui taxas de corretora. Imposto conforme as regras para pessoa física em dezembro de 2026.</p>
</main>

<script>
(function(){
var KEY='investimentos-v1',TABS=['sim','meta','cmp'],CAMPOS=['i-ini','i-mes','m-alvo','m-ini','i-pz','i-pu','i-un','i-tx','i-cdi','i-ir','i-data','i-inf'],atual=null;
var $=id=>document.getElementById(id);
var num=v=>{v=String(v==null?'':v).replace(/[^\\d.,]/g,'');if(v.indexOf(',')>=0)v=v.replace(/\\./g,'').replace(',','.');else if(/^\\d{1,3}(\\.\\d{3})+$/.test(v))v=v.replace(/\\./g,'');var n=parseFloat(v);return isFinite(n)&&n>0?n:0};
var pct=v=>{var n=parseFloat(String(v||'').replace(/[^\\d.,]/g,'').replace(',','.'));return isFinite(n)&&n>0?n/100:0};
var money=(n,c)=>Number(n||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL',minimumFractionDigits:c===0?0:2,maximumFractionDigits:c===0?0:2}).replace(/\\s/g,'\\u00a0');
var p1=(x,c)=>(x*100).toLocaleString('pt-BR',{minimumFractionDigits:c==null?2:c,maximumFractionDigits:c==null?2:c})+'%';
var esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
var uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
var iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
var tempo=n=>{var a=Math.floor(n/12),m=n%12;return [a?a+(a===1?' ano':' anos'):'',m?m+(m===1?' mês':' meses'):''].filter(Boolean).join(' e ')};
var anual=i=>Math.pow(1+i,12)-1,mensal=a=>Math.pow(1+a,1/12)-1;
function toast(t){var o=document.querySelector('.toast');if(o)o.remove();var d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2600)}
var D={f:{},s:[]};try{var s0=JSON.parse(DAY_STORE.getItem(KEY)||'null');if(s0){D.f=s0.f||{};D.s=s0.s||[]}}catch(e){}
function save(){try{DAY_STORE.setItem(KEY,JSON.stringify(D))}catch(e){}}
CAMPOS.forEach(k=>{if(D.f[k]!=null)$(k).value=D.f[k]});
function go(v){TABS.forEach(k=>{$('v-'+k).hidden=k!==v;$('t-'+k).setAttribute('aria-current',String(k===v))});window.scrollTo(0,0);calc()}
TABS.forEach(k=>$('t-'+k).onclick=()=>go(k));
var tm;function mudou(){calc();clearTimeout(tm);tm=setTimeout(()=>{CAMPOS.forEach(k=>D.f[k]=$(k).value);save()},400)}
CAMPOS.forEach(k=>{$(k).addEventListener('input',mudou);$(k).addEventListener('change',mudou)});
$('app').addEventListener('click',e=>{var b=e.target.closest('[data-rm]');if(!b)return;
  if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Confirmar remoção';setTimeout(()=>{b.dataset.arm='';b.textContent='Remover'},3000);return}
  D.s=D.s.filter(x=>x.id!==b.dataset.rm);save();calc()});

if(!$('i-data').value||$('i-data').value<iso(new Date()))$('i-data').value=iso(new Date());
var DIA=365.25/12;
// tabela regressiva da renda fixa, pelo tempo de cada depósito
var regr=m=>{var d=m*DIA;return d<=180?.225:d<=360?.2:d<=720?.175:.15};
// LCI, LCA, CRI e CRA: isentos se emitidos até 31/12/2026; 5% depois (Lei 15.588/2026)
function aliq(tipo,ini,k,m){if(tipo==='i')return 0;if(tipo==='r')return regr(m);var p=ini.split('-'),d=new Date(+p[0],+p[1]-1+k,Math.min(+p[2],28));return d.getFullYear()<=2026?0:.05}
// depósito inicial no mês 0 e um depósito no fim de cada mês
function fim(v0,pm,i,n,tipo,ini){
  var g=v0+pm*n,b=0,ir=0;for(var k=0;k<=n;k++){var a=k===0?v0:pm;if(!a)continue;var m=n-k,x=a*Math.pow(1+i,m),r=x-a;b+=x;ir+=r*aliq(tipo,ini,k,m)}
  return {g:g,b:b,ir:ir,l:b-ir}}
function lido(){
  var t=pct($('i-tx').value),un=$('i-un').value,cdi=pct($('i-cdi').value),i=un==='m'?t:un==='a'?mensal(t):0;
  if(un==='c'&&cdi){var d=Math.pow(1+cdi,1/252)-1;i=Math.pow(1+d*t,21)-1}
  var n=Math.round(num($('i-pz').value)*($('i-pu').value==='a'?12:1));
  return {i:i,n:n,tipo:$('i-ir').value,ini:$('i-data').value||iso(new Date()),inf:pct($('i-inf').value),ok:i>0&&i<=.5&&n>=1&&n<=600}}
var aba='sim';
function calc(){
  aba=TABS.find(k=>!$('v-'+k).hidden)||'sim';$('base').hidden=aba==='cmp';
  var c=$('i-un').value==='c';$('i-cdi').closest('.f').hidden=!c;$('i-dica').hidden=!c;$('b-tx').style.gridTemplateColumns=c?'':'1fr';
  document.querySelector('label[for="i-tx"]').textContent=c?'Quanto do CDI (%)':'Taxa (%)';$('i-tx').placeholder=c?'100':'10,00';
  $('i-irn').textContent={r:'Imposto só sobre o rendimento: de 22,5% (até 6 meses) a 15% (mais de 2 anos).',l:'Sem imposto no que for aplicado até 31/12/2026. O que entrar a partir de 01/01/2027 paga 5% sobre o rendimento.',i:''}[$('i-ir').value];
  if(aba==='cmp'){comparar();return}
  var x=lido(),v0,pm,alvo=num($('m-alvo').value),ok=x.ok,msg='';
  if(aba==='sim'){v0=num($('i-ini').value);pm=num($('i-mes').value);ok=ok&&(v0||pm)}
  else{v0=num($('m-ini').value);ok=ok&&alvo;if(ok){var a=fim(v0,0,x.i,x.n,x.tipo,x.ini).l,b=fim(0,1,x.i,x.n,x.tipo,x.ini).l;pm=Math.max(0,(alvo-a)/b);pm=Math.ceil(pm*100-1e-6)/100}}
  $('i-tag').textContent=aba==='sim'?'Você terá':'Guarde por mês';$('i-mais').hidden=!ok;$('i-tot').classList.toggle('empty',!ok);
  if(!ok){atual=null;$('i-tot').textContent='R$ 0,00';$('i-barra').innerHTML=$('i-facts').innerHTML='';$('i-nota').textContent=x.n>600?'O prazo máximo é 50 anos.':x.i>.5?'Confira a taxa: está alta demais.':'Preencha os valores, o tempo e o rendimento.';return}
  var r=fim(v0,pm,x.i,x.n,x.tipo,x.ini),ren=r.l-r.g;
  $('i-tot').textContent=money(aba==='sim'?r.l:pm);
  $('i-barra').innerHTML='<div class="duas"><i style="width:'+r.g/r.l*100+'%;background:#dcbb9d"></i><i style="width:'+ren/r.l*100+'%;background:#7cc497"></i></div><p class="leg"><span style="--c:#dcbb9d">Guardado <b>'+money(r.g)+'</b></span><span style="--c:#7cc497">Rendeu <b>'+money(ren)+'</b></span></p>';
  $('i-facts').innerHTML=(aba==='meta'?'<p><strong>'+money(r.l)+'</strong>você terá no fim</p>':'<p><strong>'+money(r.b)+'</strong>antes do imposto</p>')+'<p><strong>'+money(r.ir)+'</strong>de imposto</p><p><strong>'+p1(x.i)+'</strong>rende ao mês</p><p><strong>'+p1(anual(x.i))+'</strong>rende ao ano</p>'+(x.inf?'<p style="grid-column:span 2"><strong>'+money(r.l/Math.pow(1+x.inf,x.n/12))+'</strong>vale em preços de hoje</p>':'');
  $('i-nota').textContent=aba==='meta'&&!pm?'O que você já tem chega à meta sozinho nesse prazo.':'Em '+tempo(x.n)+', '+p1(ren/r.l,0)+' do total vem do rendimento.';
  var passo=x.n<=12?1:x.n<=24?3:x.n<=120?12:Math.ceil(x.n/12/10)*12,M=[];for(var m=passo;m<x.n;m+=passo)M.push(m);M.push(x.n);
  var P=M.map(m=>[m,fim(v0,pm,x.i,m,x.tipo,x.ini)]),mx=P[P.length-1][1].l;
  $('i-pil').innerHTML=P.map(z=>'<div><i style="height:'+(z[1].l-z[1].g)/mx*84+'%"></i><i class="a" style="height:'+z[1].g/mx*84+'%"></i><span>'+(z[0]%12===0&&x.n>24?z[0]/12+'a':z[0]+'m')+'</span></div>').join('');
  $('i-tab').innerHTML='<table class="tb"><tr><th>Tempo</th><th>Guardado</th><th>Rendeu</th><th>Total</th></tr>'+P.map(z=>'<tr><td>'+tempo(z[0])+'</td><td>'+money(z[1].g,0)+'</td><td>'+money(z[1].l-z[1].g,0)+'</td><td>'+money(z[1].l,0)+'</td></tr>').join('')+'</table>';
  atual={v0:v0,pm:pm,n:x.n,i:x.i,tipo:x.tipo,g:r.g,l:r.l,ir:r.ir}}
$('i-salva').onclick=()=>{if(!atual)return;if(D.s.length>=20){toast('Limite de 20. Remova uma antes.');return}
  D.s.push(Object.assign({id:uid(),nome:$('i-nome').value.trim()||'Simulação '+(D.s.length+1)},atual));$('i-nome').value='';save();toast('Guardada em Comparar')};
var TP={r:'CDB ou Tesouro',l:'LCI ou LCA',i:'sem imposto'};
function comparar(){
  var igual=D.s.every(x=>x.n===D.s[0].n&&Math.abs(x.g-D.s[0].g)<1),L=D.s.slice().sort((a,b)=>b.l/b.g-a.l/a.g);
  $('c-list').innerHTML=L.length?L.map((x,k)=>'<div class="cr'+(k===0&&igual&&L.length>1?' top':'')+'"><span>'+esc(x.nome)+'</span><strong>'+money(x.l)+'</strong><em>'+tempo(x.n)+' · guardou '+money(x.g)+' · rendeu '+money(x.l-x.g)+'<br>'+p1(anual(x.i))+' ao ano, '+TP[x.tipo]+(x.ir?', '+money(x.ir)+' de imposto':'')+'</em><div class="acts">'+(k===0&&igual&&L.length>1?'<span class="ok2">Rende mais</span>':'')+'<button class="act del" data-rm="'+x.id+'" type="button">Remover</button></div></div>').join('')+(!igual?'<p class="aviso">Estas simulações têm valor ou prazo diferentes. Para uma comparação justa, use os mesmos em todas.</p>':L.length===1?'<p class="note">Guarde mais uma para comparar.</p>':''):'<p class="hint">Nada guardado ainda. Faça a conta e toque em Guardar simulação.</p>'}
var h0=location.hash.slice(1);go(TABS.indexOf(h0)>=0?h0:'sim');
})();
<\/script>
</body>
</html>
`;export{a as default};
