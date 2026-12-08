const n=`<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Calculadora de preço de serviços</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=DM+Sans:wght@400;500&display=swap" rel="stylesheet">
<style>
:root{
  --bg:#EEF1EE; --ink:#20262A; --muted:#667570; --line:#D3DAD6; --accent:#2F5D55; --price:#A8652F; --field:#F9FAF9; --warn:#A32A2A;
  box-sizing:border-box; padding-top:env(safe-area-inset-top,0px); padding-bottom:env(safe-area-inset-bottom,0px);
}
@media (prefers-color-scheme: dark){
  :root:not([data-theme="light"]){--bg:#151A19; --ink:#E9EFEC; --muted:#93A39D; --line:#2B3532; --accent:#7FC4B4; --price:#E0A36B; --field:#1D2423; --warn:#F08A8A;}
}
:root[data-theme="dark"]{--bg:#151A19; --ink:#E9EFEC; --muted:#93A39D; --line:#2B3532; --accent:#7FC4B4; --price:#E0A36B; --field:#1D2423; --warn:#F08A8A;}
*{box-sizing:border-box}
html{scroll-padding-top:env(safe-area-inset-top,0px)}
body{margin:0;background:var(--bg);color:var(--ink);font-family:'DM Sans',system-ui,sans-serif;font-size:16px;line-height:1.5}
main{max-width:440px;margin:0 auto;padding:32px 24px 64px}
nav{display:flex;gap:28px;border-bottom:1px solid var(--line);margin-bottom:36px}
nav button{background:none;border:0;border-bottom:2px solid transparent;color:var(--muted);font:inherit;font-weight:500;padding:8px 0 10px;cursor:pointer;margin-bottom:-1px}
nav button[aria-current="true"]{color:var(--ink);border-color:var(--accent)}
button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
h1{font-family:'Cormorant Garamond',Georgia,serif;font-weight:600;font-size:34px;line-height:1.1;margin:0 0 8px;letter-spacing:-.01em}
h2{font-family:'Cormorant Garamond',Georgia,serif;font-weight:600;font-size:24px;margin:36px 0 4px}
.sub{color:var(--muted);margin:0 0 28px}
label{display:block;font-weight:500;margin-bottom:6px}
.hint{display:block;font-weight:400;color:var(--muted);font-size:14px}
.f{margin-top:18px}
.in{width:100%;border:1px solid var(--line);background:var(--field);color:var(--ink);border-radius:10px;padding:11px 14px;font:inherit;font-size:17px}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.big{display:flex;align-items:baseline;border-bottom:1.5px solid var(--ink);padding-bottom:6px}
.big span{font-family:'Cormorant Garamond',Georgia,serif;font-size:28px;color:var(--muted);margin-right:10px}
.big input{flex:1;min-width:0;border:0;background:transparent;color:var(--ink);font-family:'Cormorant Garamond',Georgia,serif;font-size:40px;font-weight:500;padding:0}
.big:focus-within{border-color:var(--accent)}
.big input:focus-visible{outline:none}
.result{margin-top:40px;padding-top:26px;border-top:1px solid var(--line)}
.tag{color:var(--muted);margin:0}
.price{font-family:'Cormorant Garamond',Georgia,serif;font-weight:600;font-size:76px;line-height:1;color:var(--price);margin:6px 0 22px;letter-spacing:-.02em}
.price.empty{color:var(--line)}
.facts{display:flex;gap:28px;flex-wrap:wrap}
.facts p{margin:0;color:var(--muted);font-size:14px}
.facts strong{display:block;color:var(--ink);font-size:20px;font-weight:500}
.note{margin-top:20px;color:var(--muted);font-size:14px}
.warn{color:var(--warn)}
.sum{margin-top:20px;padding:14px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);display:flex;justify-content:space-between;gap:16px}
.sum strong{font-weight:500}
.link{background:none;border:0;color:var(--accent);font:inherit;font-weight:500;text-decoration:underline;padding:0;cursor:pointer}
.comp{margin-top:40px}
.comp h2{margin-top:0}
.cr{display:grid;grid-template-columns:1fr auto;align-items:baseline;gap:2px 16px;padding:14px 0;border-top:1px solid var(--line)}
.cr span{font-weight:500}
.cr strong{font-family:'Cormorant Garamond',Georgia,serif;font-size:28px;font-weight:600;color:var(--price);text-align:right}
.cr em{grid-column:1/-1;font-style:normal;color:var(--muted);font-size:14px}
.cr em.warn{color:var(--warn)}
nav button{white-space:nowrap}
.mr{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:10px 0;border-top:1px solid var(--line)}
.mr em{display:block;font-style:normal;color:var(--muted);font-size:14px}
.mr .q{width:76px;text-align:center;padding:8px}
@media print{nav,.noprint,#v-serv,#v-mat,#v-neg{display:none!important}body{background:#fff;color:#000}main{padding:0}}
[hidden]{display:none!important}
</style>
</head>
<body>
<main>
<nav>
  <button id="t-serv" type="button">Serviço</button>
  <button id="t-mat" type="button">Materiais</button>
  <button id="t-tab" type="button">Tabela</button>
  <button id="t-neg" type="button">Meu negócio</button>
</nav>

<section id="v-serv">
  <h1>Quanto cobrar pelo serviço</h1>
  <p class="sub">Informe o tempo e os materiais gastos. O preço cobre o seu tempo, os custos do negócio e o lucro que você quer.</p>

  <label for="dur">Tempo do atendimento (minutos)<span class="hint">Conte também preparo, limpeza e troca de material</span></label>
  <div class="big"><input id="dur" type="text" inputmode="decimal" placeholder="60" autocomplete="off"><span>min</span></div>

  <div class="f"><label>Materiais usados<span class="hint">Digite quantas vezes cada material é usado neste atendimento. Cadastre-os em <button class="link" id="ir-mat" type="button">Materiais</button>.</span></label><div id="mlist-serv"></div></div>
  <div class="f"><label for="mat">Outros materiais (R$)<span class="hint">Gastos avulsos que não estão cadastrados</span></label><input id="mat" class="in" inputmode="decimal" placeholder="0,00"></div>
  <p class="hint" id="mtotal" style="margin-top:8px"></p>
  <div class="f"><label for="arr">Arredondar o preço</label>
    <select id="arr" class="in"><option value="m5">Para cima, múltiplo de R$ 5</option><option value="c">Terminar em ,90</option><option value="n">Sem arredondar</option></select></div>

  <section class="result" aria-live="polite">
    <p class="tag">Preço do serviço</p>
    <p class="price empty" id="preco">R$ 0,00</p>
    <div class="facts">
      <p><strong id="lucro">R$ 0,00</strong>lucro por atendimento</p>
      <p><strong id="margem">0%</strong>margem líquida</p>
      <p><strong id="lh">R$ 0,00</strong>lucro por hora</p>
    </div>
    <p class="note" id="msg"></p>
  </section>

  <section class="comp" id="comp" hidden>
    <h2>Comparando com multiplicar</h2>
    <p class="hint" style="margin-bottom:14px">Materiais usados vezes 2 ou vezes 3, sem considerar o seu tempo e os custos do negócio. O lucro mostrado já desconta tudo.</p>
    <div class="cr"><span>Seu cálculo</span><strong id="c0p"></strong><em id="c0l"></em></div>
    <div class="cr"><span>Materiais × 2</span><strong id="c2p"></strong><em id="c2l"></em></div>
    <div class="cr"><span>Materiais × 3</span><strong id="c3p"></strong><em id="c3l"></em></div>
    <p class="note" id="cnote"></p>
  </section>

  <section class="comp" id="promo" hidden>
    <h2>E se fizer uma promoção?</h2>
    <p class="hint" style="margin-bottom:14px">O desconto entra sobre o preço do serviço e a conta mostra o que sobra.</p>
    <label for="desc">Desconto (%)</label>
    <input id="desc" class="in" inputmode="decimal" placeholder="10">
    <div class="cr" style="margin-top:18px"><span>Preço na promoção</span><strong id="pp"></strong><em id="ppl"></em></div>
    <p class="note" id="pnote"></p>
    <p class="note" id="pmax"></p>
  </section>

  <section class="comp" id="savebox" hidden>
    <h2>Salvar na minha tabela</h2>
    <label for="sname">Nome do serviço</label>
    <input id="sname" class="in" placeholder="Ex.: Limpeza de pele">
    <p class="note"><button class="link" id="sname-add" type="button">Salvar este preço</button> <span id="sname-ok"></span></p>
  </section>
</section>

<section id="v-mat" hidden>
  <h1>Materiais</h1>
  <p class="sub">Cadastre o que você compra e quantos atendimentos cada embalagem rende. A página calcula o custo de cada uso.</p>
  <div class="f"><label for="m-nome">Material</label><input id="m-nome" class="in" placeholder="Ex.: Esmalte, ampola, luvas"></div>
  <div class="pair">
    <div class="f"><label for="m-preco">Preço pago (R$)</label><input id="m-preco" class="in" inputmode="decimal" placeholder="0,00"></div>
    <div class="f"><label for="m-rende">Rende quantos usos</label><input id="m-rende" class="in" inputmode="decimal" placeholder="20"></div>
  </div>
  <p class="note"><button class="link" id="m-add" type="button">Adicionar material</button></p>
  <p class="note warn" id="m-msg"></p>
  <div id="mlist" style="margin-top:20px"></div>
</section>

<section id="v-tab" hidden>
  <h1>Tabela de preços</h1>
  <p class="sub">Os serviços que você salvou, prontos para imprimir ou enviar em PDF.</p>
  <label for="biz">Nome do seu espaço<span class="hint">Aparece no topo do PDF</span></label>
  <input id="biz" class="in" placeholder="Ex.: Studio Maria Souza">
  <div id="plist" style="margin-top:24px"></div>
  <p class="note noprint"><button class="link" id="pdf" type="button">Gerar PDF</button> <span id="pdf-msg"></span></p>
  <p class="hint noprint">Os preços ficam como estavam quando você salvou. Para atualizar um serviço, calcule de novo e salve com o mesmo nome.</p>
</section>

<section id="v-neg" hidden>
  <h1>Meu negócio</h1>
  <p class="sub">Preencha uma vez. Os números ficam salvos na sua conta e você só muda quando algo mudar.</p>

  <h2>Custos fixos do mês</h2>
  <p class="hint">O que você paga todo mês, atendendo ou não.</p>
  <div class="f"><label for="n-aluguel">Aluguel</label><input id="n-aluguel" class="in" inputmode="decimal" placeholder="R$ 0,00"></div>
  <div class="f"><label for="n-energia">Energia, água e internet</label><input id="n-energia" class="in" inputmode="decimal" placeholder="R$ 0,00"></div>
  <div class="f"><label for="n-prolabore">Sua retirada (pró-labore)<span class="hint">Quanto você precisa tirar por mês para viver</span></label><input id="n-prolabore" class="in" inputmode="decimal" placeholder="R$ 0,00"></div>
  <div class="f"><label for="n-salarios">Salários da equipe, com encargos<span class="hint">Se uma profissional recebe comissão por atendimento, não coloque o salário dela aqui</span></label><input id="n-salarios" class="in" inputmode="decimal" placeholder="R$ 0,00"></div>
  <div class="f"><label for="n-outros">Outros fixos<span class="hint">Contador, sistema de agenda, marketing, manutenção de equipamentos</span></label><input id="n-outros" class="in" inputmode="decimal" placeholder="R$ 0,00"></div>
  <div class="sum"><span>Total de custos fixos</span><strong id="s-fixos">R$ 0,00</strong></div>

  <h2>Sua agenda</h2>
  <div class="pair">
    <div class="f"><label for="n-prof">Profissionais atendendo</label><input id="n-prof" class="in" inputmode="decimal" placeholder="1"></div>
    <div class="f"><label for="n-dias">Dias por semana</label><input id="n-dias" class="in" inputmode="decimal" placeholder="5"></div>
    <div class="f"><label for="n-horas">Horas por dia</label><input id="n-horas" class="in" inputmode="decimal" placeholder="8"></div>
    <div class="f"><label for="n-ocup">Agenda ocupada (%)</label><input id="n-ocup" class="in" inputmode="decimal" placeholder="70"></div>
  </div>
  <p class="hint" style="margin-top:8px">Agenda ocupada é a parte do tempo em que há cliente de verdade. O resto é horário vago e intervalo.</p>
  <p class="note" id="s-hora"></p>

  <h2>Custos que variam com a venda</h2>
  <p class="hint">Em porcentagem do preço do serviço.</p>
  <div class="pair">
    <div class="f"><label for="v-imp">Imposto (%)</label><input id="v-imp" class="in" inputmode="decimal" placeholder="6"></div>
    <div class="f"><label for="v-cartao">Maquininha (%)</label><input id="v-cartao" class="in" inputmode="decimal" placeholder="4"></div>
    <div class="f"><label for="v-comissao">Comissão (%)</label><input id="v-comissao" class="in" inputmode="decimal" placeholder="0"></div>
    <div class="f"><label for="lucrodes">Lucro desejado (%)</label><input id="lucrodes" class="in" inputmode="decimal" placeholder="15"></div>
  </div>
  <div class="sum"><span>Soma das porcentagens</span><strong id="s-total">0%</strong></div>
  <p class="note" id="s-aviso"></p>
  <p class="note"><button class="link" id="ir-serv" type="button">Ir para o preço do serviço</button></p>
</section>
</main>

<script>
(function(){
  var KEY='calc-servicos-v1', WEEKS=4.33;
  var $=function(id){return document.getElementById(id)};
  var ids=['dur','mat','arr','desc','biz','n-aluguel','n-energia','n-prolabore','n-salarios','n-outros','n-prof','n-dias','n-horas','n-ocup','v-imp','v-cartao','v-comissao','lucrodes'];
  var brl=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
  var pct=function(n){return (Math.round(n*10)/10).toString().replace('.',',')+'%'};
  var money=function(n){return brl.format(n).replace(/\\s/g,' ')};
  function num(v){var n=parseFloat(String(v||'').replace(/\\./g,'').replace(',','.'));return isFinite(n)&&n>0?n:0}

  function save(){var d={mats:S.mats,qty:S.qty,procs:S.procs};ids.forEach(function(i){d[i]=$(i).value});try{DAY_STORE.setItem(KEY,JSON.stringify(d))}catch(e){}}
  function load(){
    try{var d=JSON.parse(DAY_STORE.getItem(KEY)||'null');if(!d)return;
      ids.forEach(function(i){if(d[i]!=null)$(i).value=d[i]});S.mats=d.mats||[];S.qty=d.qty||{};S.procs=d.procs||[]}catch(e){}
  }

  function neg(){
    var fixos=0;
    ['n-aluguel','n-energia','n-prolabore','n-salarios','n-outros'].forEach(function(i){fixos+=num($(i).value)});
    var np=num($('n-prof').value)||1;
    var h=np*num($('n-dias').value)*num($('n-horas').value)*WEEKS*num($('n-ocup').value)/100;
    var vp=num($('v-imp').value)+num($('v-cartao').value)+num($('v-comissao').value);
    var luc=num($('lucrodes').value);
    return {fixos:fixos,h:h,hora:h>0?fixos/h:0,vp:vp,luc:luc,tot:vp+luc,ok:fixos>0&&h>0};
  }

  function calcNeg(){
    var N=neg();
    $('s-fixos').textContent=money(N.fixos);
    $('s-hora').textContent=N.ok?'Sua agenda tem cerca de '+Math.round(N.h)+' horas vendáveis por mês. Cada hora de atendimento precisa cobrir '+money(N.hora)+' de custos fixos.':'';
    $('s-total').textContent=pct(N.tot);
    var av=$('s-aviso');
    if(N.tot>=100){av.textContent='A soma chegou a 100% ou mais, então não existe preço que feche a conta. Revise a comissão ou o lucro desejado.';av.className='note warn'}
    else if(N.fixos>0&&N.h<=0){av.textContent='Preencha dias, horas por dia e agenda ocupada para o cálculo considerar o seu tempo.';av.className='note'}
    else{av.textContent='';av.className='note'}
  }

  function calcServ(){
    var N=neg(), min=num($('dur').value), mat=matTotal();
    var el=$('preco'), msg=$('msg');
    function zero(t,warn){
      el.textContent='R$ 0,00';el.className='price empty';
      $('lucro').textContent='R$ 0,00';$('margem').textContent='0%';$('lh').textContent='R$ 0,00';
      msg.className='note'+(warn?' warn':'');msg.textContent=t||'';$('promo').hidden=true;$('savebox').hidden=true;$('comp').hidden=true;S.cur=null;
    }
    if(!N.ok){
      zero('');
      msg.innerHTML='Antes, preencha os custos e a agenda em <button class="link" id="ir-neg" type="button">Meu negócio</button>.';
      $('ir-neg').onclick=function(){go('neg')};
      return;
    }
    if(N.tot>=100){zero('As porcentagens somam '+pct(N.tot)+'. Revise em Meu negócio.',true);return}
    if(min<=0){zero('');return}
    var vp=N.vp/100, fixoServ=N.hora*min/60;
    var p=(mat+fixoServ)/(1-N.tot/100), a=$('arr').value;
    if(a==='m5')p=Math.ceil(p/5-0.0001)*5;
    else if(a==='c'){var cd=Math.floor(p)+0.90;if(cd<p-0.001)cd+=1;p=cd}
    else p=Math.round(p*100)/100;
    var lucro=p-mat-fixoServ-p*vp;
    el.textContent=money(p);el.className='price';S.cur={p:p,min:min};
    $('lucro').textContent=money(lucro);
    $('margem').textContent=pct(lucro/p*100);
    $('lh').textContent=money(lucro/(min/60));
    msg.className='note';
    msg.textContent='O seu tempo e os custos fixos entram com '+money(fixoServ)+' neste atendimento, e '+pct(N.vp)+' do preço vai para impostos, taxas e comissão.';

    $('promo').hidden=false;$('savebox').hidden=false;
    var bad=[];$('comp').hidden=!(mat>0);
    if(mat>0)[['c0',p,''],['c2',mat*2,'×2'],['c3',mat*3,'×3']].forEach(function(r){
      var v=r[1],l=v-mat-fixoServ-v*vp,e=$(r[0]+'l');
      $(r[0]+'p').textContent=money(v);
      e.textContent=(l<0?'prejuízo de '+money(-l):money(l)+' de lucro')+' · margem de '+pct(l/v*100);
      e.className=l<0?'warn':'';
      if(r[2]&&l/v*100<N.luc-0.05)bad.push(r[2]+(l<0?' (dá prejuízo)':''));
    });
    $('cnote').textContent=bad.length?'Abaixo dos '+pct(N.luc)+' de lucro que você quer: '+bad.join(' e ')+'.':'';
    var d=Math.min(num($('desc').value),99), pp=p*(1-d/100), lp=pp-mat-fixoServ-pp*vp, pe=$('ppl'), pn=$('pnote');
    $('pp').textContent=money(pp);
    if(d<=0){pe.textContent='';pe.className='';pn.textContent=''}
    else{
      pe.textContent=(lp<0?'prejuízo de '+money(-lp):money(lp)+' de lucro')+' por atendimento · margem de '+pct(lp/pp*100)+' (sem desconto: '+money(lucro)+')';
      pe.className=lp<0?'warn':'';
      var cmN=p-mat-p*vp, cmP=pp-mat-pp*vp;
      pn.textContent=cmP>0.005?'Para ganhar o mesmo total, você precisa fazer '+(cmN/cmP).toFixed(1).replace('.',',')+' vezes mais atendimentos desse serviço, e isso só cabe se houver horário vago na agenda.':'Com esse desconto, o preço não cobre nem os materiais mais impostos, taxas e comissão: cada atendimento a mais aumenta o prejuízo.';
    }
    var dm=Math.max(0,(1-((mat+fixoServ)/(1-vp))/p)*100);
    $('pmax').textContent='Desconto máximo antes de ter prejuízo: '+pct(dm)+'.';
  }

  var S={mats:[],qty:{},procs:[],cur:null};
  function uso(m){return m.price/m.uses}
  function matTotal(){var t=num($('mat').value);S.mats.forEach(function(m){t+=uso(m)*(S.qty[m.id]||0)});return t}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function drawMats(){
    $('mlist-serv').innerHTML=S.mats.length?S.mats.map(function(m){return '<div class="mr"><span>'+esc(m.name)+'<em>'+money(uso(m))+' por uso</em></span><input class="in q" data-q="'+m.id+'" inputmode="decimal" placeholder="0" value="'+String(S.qty[m.id]||'').replace('.',',')+'"></div>'}).join(''):'<p class="hint">Nenhum material cadastrado ainda.</p>';
    $('mlist').innerHTML=S.mats.map(function(m){return '<div class="cr"><span>'+esc(m.name)+'</span><strong>'+money(uso(m))+'</strong><em>por uso · pago '+money(m.price)+', rende '+m.uses+' usos · <button class="link" data-delm="'+m.id+'" type="button">Remover</button></em></div>'}).join('');
  }
  function drawProcs(){
    $('plist').innerHTML=S.procs.length?S.procs.map(function(r,i){return '<div class="cr"><span>'+esc(r.name)+'</span><strong>'+money(r.p)+'</strong><em>'+(r.min?Math.round(r.min)+' min · ':'')+'<button class="link noprint" data-delp="'+i+'" type="button">Remover</button></em></div>'}).join(''):'<p class="hint">Nenhum serviço salvo ainda. Calcule um preço na aba Serviço e use Salvar este preço.</p>';
  }
  function makePdf(){
    var J=window.jspdf&&window.jspdf.jsPDF;
    if(!J)throw new Error('pdf');
    var doc=new J({unit:'mm',format:'a4'}), W=210, M=22, y=30;
    var biz=$('biz').value.trim()||'Tabela de preços';
    doc.setFont('helvetica','bold');doc.setFontSize(22);doc.setTextColor(47,93,85);
    doc.text(doc.splitTextToSize(biz,W-2*M),M,y);
    y+=9;doc.setFont('helvetica','normal');doc.setFontSize(11);doc.setTextColor(102,117,112);
    doc.text('Tabela de serviços',M,y);y+=16;
    S.procs.forEach(function(r){
      var lines=doc.splitTextToSize(r.name,100);
      if(y>268){doc.addPage();y=30}
      doc.setFont('helvetica','normal');doc.setFontSize(12);doc.setTextColor(32,38,42);doc.text(lines,M,y);
      if(r.min){doc.setFontSize(10);doc.setTextColor(102,117,112);doc.text(Math.round(r.min)+' min',142,y)}
      doc.setFont('helvetica','bold');doc.setFontSize(12);doc.setTextColor(168,101,47);doc.text(money(r.p),W-M,y,{align:'right'});
      y+=(lines.length-1)*5.5+4;doc.setDrawColor(211,218,214);doc.line(M,y,W-M,y);y+=9;
    });
    doc.setFont('helvetica','normal');doc.setFontSize(9);doc.setTextColor(102,117,112);
    doc.text('Valores atualizados em '+new Date().toLocaleDateString('pt-BR'),M,285);
    return doc.output('blob');
  }
  async function savePdf(){
    var msg=$('pdf-msg');msg.textContent='';
    if(!S.procs.length){msg.textContent='Salve ao menos um serviço antes.';return}
    var blob=null;
    msg.textContent='Gerando PDF…';
    try{if(!(window.jspdf&&window.jspdf.jsPDF)){var JP=await window.DAY_STORE.loadPdf();window.jspdf={jsPDF:JP}}}catch(e){}
    try{blob=makePdf()}catch(e){}
    if(blob){
      try{window.DAY_STORE.download('tabela-de-precos.pdf',blob);msg.textContent='PDF pronto. Confira os downloads do seu aparelho.'}
      catch(e){window.print()}
    }else{window.print()}
  }
  function render(){calcNeg();calcServ();var mt=matTotal();$('mtotal').textContent=mt>0?'Materiais deste atendimento: '+money(mt):''}
  function onChange(){render();save()}
  function go(v){
    ['serv','mat','tab','neg'].forEach(function(k){$('v-'+k).hidden=k!==v;$('t-'+k).setAttribute('aria-current',String(k===v))});
    try{history.replaceState(null,'','#'+v)}catch(e){location.hash=v}
    window.scrollTo(0,0);
  }

  load();
  ids.forEach(function(i){$(i).addEventListener('input',onChange);$(i).addEventListener('change',onChange)});
  $('t-serv').onclick=function(){go('serv')};
  $('t-mat').onclick=function(){go('mat')};
  $('t-tab').onclick=function(){go('tab')};
  $('t-neg').onclick=function(){go('neg')};
  $('ir-mat').onclick=function(){go('mat')};
  drawMats();drawProcs();
  $('mlist-serv').addEventListener('input',function(e){var q=e.target.getAttribute('data-q');if(q){S.qty[q]=num(e.target.value);onChange()}});
  $('mlist').addEventListener('click',function(e){var id=e.target.getAttribute('data-delm');if(!id)return;S.mats=S.mats.filter(function(m){return m.id!==id});delete S.qty[id];drawMats();onChange()});
  $('plist').addEventListener('click',function(e){var i=e.target.getAttribute('data-delp');if(i===null)return;S.procs.splice(+i,1);drawProcs();save()});
  $('m-add').onclick=function(){
    var n=$('m-nome').value.trim(),pr=num($('m-preco').value),u=num($('m-rende').value);
    if(!n||pr<=0||u<=0){$('m-msg').textContent='Preencha o nome, o preço pago e quantos usos rende.';return}
    S.mats.push({id:Date.now().toString(36),name:n,price:pr,uses:u});
    $('m-nome').value='';$('m-preco').value='';$('m-rende').value='';$('m-msg').textContent='';
    drawMats();onChange();
  };
  $('sname-add').onclick=function(){
    var n=$('sname').value.trim();
    if(!n||!S.cur){$('sname-ok').textContent='Digite o nome do serviço.';return}
    var f=S.procs.filter(function(r){return r.name.toLowerCase()===n.toLowerCase()})[0];
    if(f){f.p=S.cur.p;f.min=S.cur.min}else S.procs.push({name:n,p:S.cur.p,min:S.cur.min});
    $('sname-ok').textContent='Salvo na tabela.';drawProcs();save();
  };
  $('pdf').onclick=savePdf;
  $('ir-serv').onclick=function(){go('serv')};
  window.addEventListener('hashchange',function(){var h=location.hash.slice(1);go(['mat','tab','neg'].indexOf(h)>=0?h:'serv')});
  render();
  var h0=location.hash.slice(1);go(['serv','mat','tab','neg'].indexOf(h0)>=0?h0:(!neg().ok?'neg':'serv'));
})();
<\/script>
</body>
</html>
`;export{n as default};
