const n=`<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Calculadora de preço</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=DM+Sans:wght@400;500&display=swap" rel="stylesheet">
<style>
:root{
  --bg:#F2EEEF; --ink:#2A2127; --muted:#7A6B73; --line:#D9CFD3; --garnet:#6E1F3A; --gold:#9A7A45; --field:#FBF9FA; --warn:#A32A2A;
  box-sizing:border-box; padding-top:env(safe-area-inset-top,0px); padding-bottom:env(safe-area-inset-bottom,0px);
}
@media (prefers-color-scheme: dark){
  :root:not([data-theme="light"]){--bg:#1E1619; --ink:#F1E9EC; --muted:#A8979F; --line:#3A2D33; --garnet:#E39AB3; --gold:#D4B27A; --field:#271D21; --warn:#F08A8A;}
}
:root[data-theme="dark"]{--bg:#1E1619; --ink:#F1E9EC; --muted:#A8979F; --line:#3A2D33; --garnet:#E39AB3; --gold:#D4B27A; --field:#271D21; --warn:#F08A8A;}
*{box-sizing:border-box}
html{scroll-padding-top:env(safe-area-inset-top,0px)}
body{margin:0;background:var(--bg);color:var(--ink);font-family:'DM Sans',system-ui,sans-serif;font-size:16px;line-height:1.5}
main{max-width:440px;margin:0 auto;padding:32px 24px 64px}
nav{display:flex;gap:28px;border-bottom:1px solid var(--line);margin-bottom:36px}
nav button{background:none;border:0;border-bottom:2px solid transparent;color:var(--muted);font:inherit;font-weight:500;padding:8px 0 10px;cursor:pointer;margin-bottom:-1px}
nav button[aria-current="true"]{color:var(--ink);border-color:var(--garnet)}
button:focus-visible,input:focus-visible{outline:2px solid var(--garnet);outline-offset:3px}
h1{font-family:'Cormorant Garamond',Georgia,serif;font-weight:600;font-size:34px;line-height:1.1;margin:0 0 8px;letter-spacing:-.01em}
h2{font-family:'Cormorant Garamond',Georgia,serif;font-weight:600;font-size:24px;margin:36px 0 4px}
.sub{color:var(--muted);margin:0 0 28px}
label{display:block;font-weight:500;margin-bottom:6px}
.hint{display:block;font-weight:400;color:var(--muted);font-size:14px}
.money{display:flex;align-items:baseline;border-bottom:1.5px solid var(--ink);padding-bottom:6px}
.money span{font-family:'Cormorant Garamond',Georgia,serif;font-size:28px;color:var(--muted);margin-right:10px}
.money input{flex:1;min-width:0;border:0;background:transparent;color:var(--ink);font-family:'Cormorant Garamond',Georgia,serif;font-size:40px;font-weight:500;padding:0}
.money:focus-within{border-color:var(--garnet)}
.money input:focus-visible{outline:none}
.f{margin-top:18px}
.in{width:100%;border:1px solid var(--line);background:var(--field);color:var(--ink);border-radius:10px;padding:11px 14px;font:inherit;font-size:17px}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.check{display:flex;align-items:center;gap:10px;margin-top:26px;font-weight:400;cursor:pointer}
.check input{width:20px;height:20px;accent-color:var(--garnet)}
.result{margin-top:40px;padding-top:26px;border-top:1px solid var(--line)}
.tag{color:var(--muted);margin:0}
.price{font-family:'Cormorant Garamond',Georgia,serif;font-weight:600;font-size:76px;line-height:1;color:var(--gold);margin:6px 0 22px;letter-spacing:-.02em}
.price.empty{color:var(--line)}
.facts{display:flex;gap:32px;flex-wrap:wrap}
.facts p{margin:0;color:var(--muted);font-size:14px}
.facts strong{display:block;color:var(--ink);font-size:20px;font-weight:500}
.note{margin-top:20px;color:var(--muted);font-size:14px}
.warn{color:var(--warn)}
.sum{margin-top:20px;padding:14px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);display:flex;justify-content:space-between;gap:16px}
.sum strong{font-weight:500}
.link{background:none;border:0;color:var(--garnet);font:inherit;font-weight:500;text-decoration:underline;padding:0;cursor:pointer}
.comp{margin-top:40px}
.comp h2{margin-top:0}
.cr{display:grid;grid-template-columns:1fr auto;align-items:baseline;gap:2px 16px;padding:14px 0;border-top:1px solid var(--line)}
.cr span{font-weight:500}
.cr strong{font-family:'Cormorant Garamond',Georgia,serif;font-size:28px;font-weight:600;color:var(--gold);text-align:right}
.cr em{grid-column:1/-1;font-style:normal;color:var(--muted);font-size:14px}
.cr em.warn{color:var(--warn)}
[hidden]{display:none!important}
</style>
</head>
<body>
<main>
<nav>
  <button id="t-peca" type="button">Preço do produto</button>
  <button id="t-loja" type="button">Minha loja</button>
</nav>

<section id="v-peca">
  <h1>Quanto cobrar pelo produto</h1>
  <p class="sub">Digite o que você pagou e veja o preço que cobre os custos da loja e deixa o lucro que você quer.</p>

  <label for="custo">Custo do produto<span class="hint">O que você pagou por uma unidade</span></label>
  <div class="money"><span>R$</span><input id="custo" type="text" inputmode="decimal" placeholder="0,00" autocomplete="off"></div>
  <div class="f"><label for="frete">Frete da compra, por unidade (R$)<span class="hint">Se pagou frete, divida pelo número de unidades. Deixe em branco se não houve.</span></label><input id="frete" class="in" inputmode="decimal" placeholder="0,00"></div>
  <label class="check"><input id="arred" type="checkbox" checked> Terminar o preço em ,90</label>

  <section class="result" aria-live="polite">
    <p class="tag">Preço de venda</p>
    <p class="price empty" id="preco">R$ 0,00</p>
    <div class="facts">
      <p><strong id="lucro">R$ 0,00</strong>lucro líquido por unidade</p>
      <p><strong id="margem">0%</strong>margem líquida</p>
    </div>
    <p class="note" id="msg"></p>
  </section>

  <section class="comp" id="comp" hidden>
    <h2>Comparando com multiplicar</h2>
    <p class="hint" style="margin-bottom:14px">Custo do produto vezes 2 ou vezes 3, sem considerar os custos da loja. O lucro mostrado já desconta esses custos.</p>
    <div class="cr"><span>Seu cálculo</span><strong id="c0p"></strong><em id="c0l"></em></div>
    <div class="cr"><span>Custo × 2</span><strong id="c2p"></strong><em id="c2l"></em></div>
    <div class="cr"><span>Custo × 3</span><strong id="c3p"></strong><em id="c3l"></em></div>
    <p class="note" id="cnote"></p>
  </section>

  <section class="comp" id="promo" hidden>
    <h2>E se fizer uma promoção?</h2>
    <p class="hint" style="margin-bottom:14px">O desconto entra sobre o preço de venda e a conta mostra o que sobra.</p>
    <label for="desc">Desconto (%)</label>
    <input id="desc" class="in" inputmode="decimal" placeholder="10">
    <div class="cr" style="margin-top:18px"><span>Preço na promoção</span><strong id="pp"></strong><em id="ppl"></em></div>
    <p class="note" id="pnote"></p>
    <p class="note" id="pmax"></p>
  </section>
</section>

<section id="v-loja" hidden>
  <h1>Minha loja</h1>
  <p class="sub">Preencha uma vez. Os números ficam salvos na sua conta e você só muda quando algo mudar.</p>

  <h2>Custos fixos do mês</h2>
  <p class="hint" style="margin:0 0 4px">O que você paga todo mês, vendendo ou não.</p>
  <div class="f"><label for="f-aluguel">Aluguel</label><input id="f-aluguel" class="in fx" inputmode="decimal" placeholder="R$ 0,00"></div>
  <div class="f"><label for="f-energia">Energia e água</label><input id="f-energia" class="in fx" inputmode="decimal" placeholder="R$ 0,00"></div>
  <div class="f"><label for="f-internet">Internet e telefone</label><input id="f-internet" class="in fx" inputmode="decimal" placeholder="R$ 0,00"></div>
  <div class="f"><label for="f-colab">Colaboradores<span class="hint">Salários mais encargos</span></label><input id="f-colab" class="in fx" inputmode="decimal" placeholder="R$ 0,00"></div>
  <div class="f"><label for="f-prolabore">Seu pró-labore</label><input id="f-prolabore" class="in fx" inputmode="decimal" placeholder="R$ 0,00"></div>
  <div class="f"><label for="f-outros">Outros fixos<span class="hint">Contador, sistema, marketing, embalagem em estoque</span></label><input id="f-outros" class="in fx" inputmode="decimal" placeholder="R$ 0,00"></div>
  <div class="sum"><span>Total de custos fixos</span><strong id="s-fixos">R$ 0,00</strong></div>

  <div class="f"><label for="fat">Faturamento mensal esperado<span class="hint">Quanto você espera vender por mês. É a estimativa que mais pesa na conta.</span></label><input id="fat" class="in" inputmode="decimal" placeholder="R$ 0,00"></div>
  <p class="note" id="s-peso"></p>

  <h2>Custos que variam com a venda</h2>
  <p class="hint" style="margin:0 0 4px">Em porcentagem do preço de venda.</p>
  <div class="pair">
    <div class="f"><label for="v-imp">Imposto (%)</label><input id="v-imp" class="in vr" inputmode="decimal" placeholder="6"></div>
    <div class="f"><label for="v-cartao">Maquininha (%)</label><input id="v-cartao" class="in vr" inputmode="decimal" placeholder="4"></div>
    <div class="f"><label for="v-comissao">Comissão (%)</label><input id="v-comissao" class="in vr" inputmode="decimal" placeholder="0"></div>
    <div class="f"><label for="emb">Embalagem por unidade (R$)</label><input id="emb" class="in" inputmode="decimal" placeholder="0,00"></div>
  </div>

  <h2>Seu lucro</h2>
  <div class="f"><label for="lucrodes">Lucro desejado (%)<span class="hint">Quanto do preço deve sobrar depois de pagar tudo</span></label><input id="lucrodes" class="in" inputmode="decimal" placeholder="15"></div>

  <div class="sum"><span>Soma das porcentagens</span><strong id="s-total">0%</strong></div>
  <p class="note" id="s-aviso"></p>
  <p class="note"><button class="link" id="ir-peca" type="button">Ir para o preço do produto</button></p>
</section>
</main>

<script>
(function(){
  var KEY='calc-semijoias-v2';
  var $=function(id){return document.getElementById(id)};
  var ids=['custo','f-aluguel','f-energia','f-internet','f-colab','f-prolabore','f-outros','fat','v-imp','v-cartao','v-comissao','emb','lucrodes','desc','frete'];
  var brl=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
  var pct=function(n){return (Math.round(n*10)/10).toString().replace('.',',')+'%'};
  var money=function(n){return brl.format(n).replace(/\\s/g,' ')};
  function num(v){var n=parseFloat(String(v||'').replace(/\\./g,'').replace(',','.'));return isFinite(n)&&n>0?n:0}

  function save(){
    var d={a:$('arred').checked};
    ids.forEach(function(i){d[i]=$(i).value});
    try{DAY_STORE.setItem(KEY,JSON.stringify(d))}catch(e){}
  }
  function load(){
    try{
      var d=JSON.parse(DAY_STORE.getItem(KEY)||'null');
      if(!d)return;
      ids.forEach(function(i){if(d[i]!=null)$(i).value=d[i]});
      $('arred').checked=d.a!==false;
    }catch(e){}
  }

  function loja(){
    var fixos=0;
    ['f-aluguel','f-energia','f-internet','f-colab','f-prolabore','f-outros'].forEach(function(i){fixos+=num($(i).value)});
    var fat=num($('fat').value);
    var fixoPct=fat>0?fixos/fat*100:0;
    var varPct=num($('v-imp').value)+num($('v-cartao').value)+num($('v-comissao').value);
    var luc=num($('lucrodes').value);
    var total=fixoPct+varPct+luc;
    return {fixos:fixos,fat:fat,fixoPct:fixoPct,varPct:varPct,luc:luc,total:total,emb:num($('emb').value)};
  }

  function calcLoja(){
    var L=loja();
    $('s-fixos').textContent=money(L.fixos);
    $('s-peso').textContent=L.fat>0&&L.fixos>0?'Os custos fixos pesam '+pct(L.fixoPct)+' em cada venda.':'';
    $('s-total').textContent=pct(L.total);
    var av=$('s-aviso');
    if(L.total>=100){av.textContent='A soma chegou a 100% ou mais, então não existe preço que feche a conta. Revise o faturamento esperado ou o lucro desejado.';av.className='note warn'}
    else if(L.fat<=0){av.textContent='Preencha o faturamento mensal esperado para o cálculo considerar os custos fixos.';av.className='note'}
    else{av.textContent='';av.className='note'}
  }

  function calcPeca(){
    var L=loja(), c=num($('custo').value)+num($('frete').value)+L.emb;
    var el=$('preco'), msg=$('msg');
    function zero(t,warn){
      el.textContent='R$ 0,00';el.className='price empty';
      $('lucro').textContent='R$ 0,00';$('margem').textContent='0%';
      msg.className='note'+(warn?' warn':'');msg.textContent=t||'';$('comp').hidden=true;$('promo').hidden=true;
    }
    if(L.fat<=0||L.fixos<=0){
      zero('',false);
      msg.innerHTML='Antes, preencha os custos da loja em <button class="link" id="ir-loja" type="button">Minha loja</button>.';
      $('ir-loja').onclick=function(){go('loja')};
      return;
    }
    if(L.total>=100){zero('As porcentagens da loja somam '+pct(L.total)+'. Revise em Minha loja.',true);return}
    if(c<=0){zero('');return}
    var p=c/(1-L.total/100);
    if($('arred').checked){var cand=Math.floor(p)+0.90;if(cand<p-0.001)cand+=1;p=cand}
    else p=Math.round(p*100)/100;
    var custosVend=p*(L.fixoPct+L.varPct)/100;
    var lucro=p-c-custosVend;
    el.textContent=money(p);el.className='price';
    $('lucro').textContent=money(lucro);
    $('margem').textContent=pct(lucro/p*100);
    msg.className='note';
    msg.textContent='Do preço, '+pct(L.fixoPct+L.varPct)+' vai para custos da loja, impostos e taxas.';
    var cp=num($('custo').value), k=(L.fixoPct+L.varPct)/100, bad=[];
    [['c0',p,''],['c2',cp*2,'×2'],['c3',cp*3,'×3']].forEach(function(r){
      var v=r[1], l=v-c-v*k, m=l/v*100, e=$(r[0]+'l');
      $(r[0]+'p').textContent=money(v);
      e.textContent=(l<0?'prejuízo de '+money(-l):money(l)+' de lucro')+' · margem de '+pct(m);
      e.className=l<0?'warn':'';
      if(r[2]&&m<L.luc-0.05)bad.push(r[2]+(l<0?' (dá prejuízo)':''));
    });
    $('cnote').textContent=bad.length?'Abaixo dos '+pct(L.luc)+' de lucro que você quer: '+bad.join(' e ')+'.':'';
    $('comp').hidden=false;
    $('promo').hidden=false;
    var d=Math.min(num($('desc').value),99), vp=L.varPct/100, fp=L.fixoPct/100;
    var pp=p*(1-d/100), lp=pp-c-pp*vp-p*fp, pe=$('ppl'), pn=$('pnote');
    $('pp').textContent=money(pp);
    if(d<=0){pe.textContent='';pe.className='';pn.textContent=''}
    else{
      pe.textContent=(lp<0?'prejuízo de '+money(-lp):money(lp)+' de lucro')+' por unidade · margem de '+pct(lp/pp*100)+' (sem desconto: '+money(lucro)+')';
      pe.className=lp<0?'warn':'';
      var cmN=p-c-p*vp, cmP=pp-c-pp*vp;
      pn.textContent=cmP>0.005?'Para ganhar o mesmo total, você precisa vender '+(cmN/cmP).toFixed(1).replace('.',',')+' vezes mais unidades desse produto.':'Com esse desconto, o preço não cobre nem o custo do produto mais impostos e taxas: cada venda a mais aumenta o prejuízo.';
    }
    var dm=Math.max(0,(1-((c+p*fp)/(1-vp))/p)*100);
    $('pmax').textContent='Desconto máximo antes de ter prejuízo: '+pct(dm)+'.';
  }

  function render(){calcLoja();calcPeca()}
  function onChange(){render();save()}

  function go(v){
    var loj=v==='loja';
    $('v-peca').hidden=loj;$('v-loja').hidden=!loj;
    $('t-peca').setAttribute('aria-current',String(!loj));
    $('t-loja').setAttribute('aria-current',String(loj));
    try{history.replaceState(null,'','#'+v)}catch(e){location.hash=v}
    window.scrollTo(0,0);
  }

  load();
  ids.forEach(function(i){$(i).addEventListener('input',onChange)});
  $('arred').addEventListener('change',onChange);
  $('t-peca').onclick=function(){go('peca')};
  $('t-loja').onclick=function(){go('loja')};
  $('ir-peca').onclick=function(){go('peca')};
  window.addEventListener('hashchange',function(){go(location.hash==='#loja'?'loja':'peca')});
  render();
  var L0=loja();
  go(location.hash==='#loja'||(L0.fat<=0&&!location.hash)?'loja':'peca');
})();
<\/script>
</body>
</html>
`;export{n as default};
