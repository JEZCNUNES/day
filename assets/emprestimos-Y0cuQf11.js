const a=`<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Calculadora de empréstimos</title>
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
  <button id="t-sim" type="button">Simular</button>
  <button id="t-jur" type="button">Descobrir juros</button>
  <button id="t-cmp" type="button">Comparar</button>
</nav>

<section id="v-sim">
  <h1>Simular empréstimo</h1>
  <p class="sub">Veja a parcela e quanto o empréstimo custa de verdade.</p>
  <div class="f" style="margin-top:0"><label for="e-val">Quanto precisa</label><input id="e-val" class="in" inputmode="decimal" autocomplete="off" placeholder="10.000,00"></div>
  <div class="pair"><div class="f"><label for="e-tx">Juros (%)</label><input id="e-tx" class="in" inputmode="decimal" autocomplete="off" placeholder="2,50"></div><div class="f"><label for="e-n">Parcelas (meses)</label><input id="e-n" class="in" inputmode="numeric" autocomplete="off" placeholder="24"></div></div>
  <div class="f"><label for="e-un">Os juros são</label><select id="e-un" class="in" data-seg><option value="m">Ao mês</option><option value="a">Ao ano</option></select></div>
  <div class="f"><label for="e-sis">Tipo de parcela<span class="hint">Empréstimo pessoal costuma ser fixa. SAC aparece em financiamento de imóvel.</span></label><select id="e-sis" class="in" data-seg><option value="p">Fixa (Price)</option><option value="s">Decrescente (SAC)</option></select></div>
  <details><summary>Taxas, seguro, renda e pagamento extra</summary>
    <div class="f"><label for="e-tar">IOF e tarifas (R$)<span class="hint">Está no contrato ou na simulação do banco</span></label><input id="e-tar" class="in" inputmode="decimal" autocomplete="off" placeholder="0,00"></div>
    <div class="f"><label for="e-como">Essas taxas são</label><select id="e-como" class="in" data-seg><option value="f">Somadas à dívida</option><option value="d">Descontadas do valor</option></select></div>
    <div class="f"><label for="e-seg">Seguro por mês (R$)</label><input id="e-seg" class="in" inputmode="decimal" autocomplete="off" placeholder="0,00"></div>
    <div class="f"><label for="e-ren">Renda por mês (R$)<span class="hint">Para ver quanto a parcela pesa</span></label><input id="e-ren" class="in" inputmode="decimal" autocomplete="off" placeholder="0,00"></div>
    <div class="f"><label for="e-ext">Pagar a mais por mês (R$)<span class="hint">Mostra quanto tempo e juros você economiza</span></label><input id="e-ext" class="in" inputmode="decimal" autocomplete="off" placeholder="0,00"></div>
  </details>
  <section class="result" aria-live="polite">
    <p class="tag" id="e-tag">Parcela</p><p class="price empty" id="e-parc">R$ 0,00</p>
    <div id="e-barra"></div><div class="facts" id="e-facts"></div>
    <p class="note" id="e-nota">Preencha o valor, os juros e as parcelas.</p>
  </section>
  <div id="e-extra"></div>
  <div id="e-mais" hidden>
    <h2>E se mudar o prazo?</h2><div class="rol" id="e-prazos"></div>
    <details><summary>Ver parcela por parcela</summary><div class="rol" id="e-tab"></div></details>
    <div class="f"><label for="e-nome">Guardar para comparar</label><input id="e-nome" class="in" maxlength="40" placeholder="Ex.: Banco A"></div>
    <button class="btn" id="e-salva" type="button">Guardar simulação</button>
  </div>
</section>

<section id="v-jur" hidden>
  <h1>Descobrir os juros</h1>
  <p class="sub">A loja ou o banco só falou a parcela? Veja os juros escondidos.</p>
  <div class="f" style="margin-top:0"><label for="j-vis">Preço à vista ou valor recebido</label><input id="j-vis" class="in" inputmode="decimal" autocomplete="off" placeholder="1.500,00"></div>
  <div class="pair"><div class="f"><label for="j-n">Número de parcelas</label><input id="j-n" class="in" inputmode="numeric" autocomplete="off" placeholder="12"></div><div class="f"><label for="j-p">Valor da parcela</label><input id="j-p" class="in" inputmode="decimal" autocomplete="off" placeholder="160,00"></div></div>
  <div class="f"><label for="j-ent">Entrada (R$)<span class="hint">Opcional</span></label><input id="j-ent" class="in" inputmode="decimal" autocomplete="off" placeholder="0,00"></div>
  <div class="f"><label for="j-ini">Primeira parcela</label><select id="j-ini" class="in" data-seg><option value="1">Daqui a 1 mês</option><option value="0">Na hora</option></select></div>
  <section class="result" aria-live="polite"><p class="tag">Juros cobrados</p><p class="price empty" id="j-tx">0%</p><div class="facts" id="j-facts"></div><p class="note" id="j-nota">Preencha os campos acima.</p></section>
</section>

<section id="v-cmp" hidden>
  <h1>Comparar</h1>
  <p class="sub">As simulações que você guardou, da mais barata para a mais cara.</p>
  <div id="c-list"></div>
</section>
<p class="foot">Simulação para ajudar a decidir. O valor final é o do contrato: peça ao banco o Custo Efetivo Total (CET) por escrito antes de assinar.</p>
</main>

<script>
(function(){
var KEY='emprestimos-v1',TABS=['sim','jur','cmp'],CAMPOS=['e-val','e-tx','e-n','e-un','e-sis','e-tar','e-como','e-seg','e-ren','e-ext','j-vis','j-n','j-p','j-ent','j-ini'],atual=null;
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

// tabela de pagamento; extra = valor pago a mais todo mês, abatendo a dívida
function tabela(pv,i,n,sis,extra){
  var L=[],s=pv,pmt=i?pv*i/(1-Math.pow(1+i,-n)):pv/n,am=pv/n;
  for(var k=1;k<=n&&s>0.004;k++){var j=s*i,a=Math.min(s,(sis==='s'?am:pmt-j)+(extra||0));if(k===n)a=s;s-=a;L.push({k:k,j:j,a:a,p:j+a,s:Math.max(0,s)})}
  return L}
// taxa mensal que iguala o que entrou ao que será pago (busca por aproximação)
function taxa(liq,pg,ini){
  var vp=i=>pg.reduce((t,p,k)=>t+p/Math.pow(1+i,k+ini),0);if(!(liq>0)||vp(0)<=liq+0.005)return 0;
  var a=0,b=1;while(vp(b)>liq&&b<1e4)b*=2;for(var z=0;z<200;z++){var m=(a+b)/2;if(vp(m)>liq)a=m;else b=m}return (a+b)/2}
var soma=(L,k)=>L.reduce((t,x)=>t+x[k],0);
function sim(v,i,n,sis,tar,como,seg,ext){
  var pv=como==='f'?v+tar:v,liq=como==='f'?v:v-tar,L=tabela(pv,i,n,sis,ext),pg=L.map(x=>x.p+seg),tot=pg.reduce((a,b)=>a+b,0);
  return {L:L,pg:pg,tot:tot,liq:liq,custo:tot-liq,cet:taxa(liq,pg,1)}}
function calc(){simular();juros();comparar()}
function simular(){
  var v=num($('e-val').value),t=pct($('e-tx').value),n=Math.round(num($('e-n').value)),un=$('e-un').value,sis=$('e-sis').value,tar=num($('e-tar').value),seg=num($('e-seg').value),ren=num($('e-ren').value),ext=num($('e-ext').value),como=$('e-como').value;
  var i=un==='a'?mensal(t):t,ok=v&&n>=1&&n<=480&&$('e-tx').value.trim()!==''&&i<=1&&!(como==='d'&&tar>=v);
  $('e-mais').hidden=!ok;$('e-parc').classList.toggle('empty',!ok);$('e-extra').innerHTML='';
  if(!ok){atual=null;$('e-parc').textContent='R$ 0,00';$('e-tag').textContent='Parcela';$('e-barra').innerHTML=$('e-facts').innerHTML='';$('e-nota').textContent=n>480?'O prazo máximo é 480 meses.':i>1?'Confira os juros: passou de 100% ao mês.':como==='d'&&v&&tar>=v?'As taxas não podem ser maiores que o empréstimo.':'Preencha o valor, os juros e as parcelas.';return}
  var r=sim(v,i,n,sis,tar,como,seg,0),p=r.pg[0],u=r.pg[r.pg.length-1];
  $('e-tag').textContent=sis==='s'?'Primeira parcela':n+(n===1?' parcela de':' parcelas de');$('e-parc').textContent=money(p);
  $('e-barra').innerHTML='<div class="duas"><i style="width:'+r.liq/r.tot*100+'%;background:#dcbb9d"></i><i style="width:'+r.custo/r.tot*100+'%;background:#e0566f"></i></div><p class="leg"><span style="--c:#dcbb9d">Você recebe <b>'+money(r.liq)+'</b></span><span style="--c:#e0566f">Custo <b>'+money(r.custo)+'</b></span></p>';
  $('e-facts').innerHTML='<p><strong>'+money(r.tot)+'</strong>total pago</p><p><strong>'+money(soma(r.L,'j'))+'</strong>só de juros</p><p><strong>'+p1(r.cet)+'</strong>custo total ao mês</p><p><strong>'+p1(anual(r.cet))+'</strong>custo total ao ano</p>'+(sis==='s'?'<p><strong>'+money(u)+'</strong>última parcela</p>':'');
  $('e-nota').textContent='Para cada R$ 1,00 que você pega, devolve '+money(r.tot/r.liq)+'.';
  var h='';
  if(ren){var c=p/ren;h+='<p class="'+(c>.3?'aviso':'bom')+'">A parcela '+(sis==='s'?'inicial ':'')+'leva <b>'+p1(c,0)+'</b> da renda.'+(c>.3?' Acima de 30% costuma apertar o mês.':' Fica dentro dos 30% que se costuma usar como limite.')+'</p>'}
  if(ext){var x=sim(v,i,n,sis,tar,como,seg,ext),eco=r.tot-x.tot,m=r.L.length-x.L.length;h+='<p class="bom">Pagando <b>'+money(ext)+'</b> a mais por mês, você termina em <b>'+tempo(x.L.length)+'</b>'+(m>0?', '+m+(m===1?' mês':' meses')+' antes,':'')+' e economiza <b>'+money(eco)+'</b>. Peça ao banco para abater no prazo.</p>'}
  $('e-extra').innerHTML=h;
  var P=[...new Set([Math.round(n/2),n,Math.round(n*1.5),n*2])].filter(z=>z>=1&&z<=480);
  $('e-prazos').innerHTML='<table class="tb"><tr><th>Prazo</th><th>'+(sis==='s'?'1ª parcela':'Parcela')+'</th><th>Total pago</th></tr>'+P.map(z=>{var y=sim(v,i,z,sis,tar,como,seg,0);return '<tr'+(z===n?' style="font-weight:700"':'')+'><td>'+z+(z===1?' mês':' meses')+'</td><td>'+money(y.pg[0])+'</td><td>'+money(y.tot)+'</td></tr>'}).join('')+'</table>';
  $('e-tab').innerHTML='<table class="tb"><tr><th>Nº</th><th>Parcela</th><th>Juros</th><th>Abate</th><th>Falta</th></tr>'+r.L.map(x=>'<tr><td>'+x.k+'</td><td>'+money(x.p+seg)+'</td><td>'+money(x.j,0)+'</td><td>'+money(x.a,0)+'</td><td>'+money(x.s,0)+'</td></tr>').join('')+'</table>';
  atual={v:r.liq,n:n,sis:sis,p:p,tot:r.tot,custo:r.custo,cet:r.cet}}
$('e-salva').onclick=()=>{if(!atual)return;if(D.s.length>=20){toast('Limite de 20. Remova uma antes.');return}
  D.s.push(Object.assign({id:uid(),nome:$('e-nome').value.trim()||'Simulação '+(D.s.length+1)},atual));$('e-nome').value='';save();toast('Guardada em Comparar')};
function juros(){
  var v=num($('j-vis').value),n=Math.round(num($('j-n').value)),p=num($('j-p').value),e=num($('j-ent').value),ini=+$('j-ini').value,N=$('j-nota'),X=$('j-tx');
  var ok=v&&n>=1&&n<=480&&p&&e<v;X.classList.toggle('empty',!ok);
  if(!ok){X.textContent='0%';$('j-facts').innerHTML='';N.textContent=v&&e>=v?'A entrada precisa ser menor que o preço à vista.':'Preencha os campos acima.';return}
  var tot=e+n*p,dif=tot-v,um=n===1&&ini===0;
  var i=um?0:taxa(v-e,Array(n).fill(p),ini);
  $('j-facts').innerHTML='<p><strong>'+money(tot)+'</strong>total a prazo</p><p><strong>'+money(Math.abs(dif))+'</strong>'+(dif>=0?'a mais que à vista':'a menos que à vista')+'</p>'+(i?'<p style="grid-column:span 2"><strong>'+p1(anual(i))+'</strong>juros ao ano</p>':'');
  X.textContent=p1(i)+(i?' ao mês':'');X.style.fontSize=i?'clamp(30px,9vw,44px)':'';
  N.textContent=dif<-0.005?'A prazo saiu mais barato que à vista. Confira os números.':dif<0.01*n?'Sem juros: o total é igual ao preço à vista. Vale perguntar se tem desconto pagando na hora.':i?'Se conseguir pagar à vista, você economiza '+money(dif)+'.':'Você paga '+money(dif)+' a mais.'}
function comparar(){
  var L=D.s.slice().sort((a,b)=>a.cet-b.cet),mt=Math.min.apply(null,L.map(x=>x.tot/x.v)),mp=Math.min.apply(null,L.map(x=>x.p));
  $('c-list').innerHTML=L.length?L.map((x,k)=>'<div class="cr'+(k===0&&L.length>1?' top':'')+'"><span>'+esc(x.nome)+'</span><strong>'+money(x.p)+'</strong><em>'+money(x.v,0)+' em '+x.n+'x'+(x.sis==='s'?' decrescentes':'')+' · total '+money(x.tot)+'<br>custo total '+p1(x.cet)+' ao mês, '+p1(anual(x.cet))+' ao ano</em><div class="acts">'+(L.length>1?(k===0?'<span class="ok2">Menor custo</span>':'')+(x.tot/x.v===mt&&k?'<span class="ok2">Devolve menos</span>':'')+(x.p===mp?'<span class="ok2">Menor parcela</span>':''):'')+'<button class="act del" data-rm="'+x.id+'" type="button">Remover</button></div></div>').join('')+(L.length>1?'<p class="note">O custo total já junta juros, taxas e seguro. É o número certo para comparar bancos.</p>':'<p class="note">Guarde mais uma para comparar.</p>'):'<p class="hint">Nada guardado ainda. Em Simular, faça a conta e toque em Guardar simulação.</p>'}
var h0=location.hash.slice(1);go(TABS.indexOf(h0)>=0?h0:'sim');
})();
<\/script>
</body>
</html>
`;export{a as default};
