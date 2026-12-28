const a=`<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Controle de gastos</title>
<style>
.foto{display:flex;width:100%;align-items:center;gap:14px;border:0;border-radius:20px;padding:20px 18px;font:inherit;text-align:left;cursor:pointer;color:#fff;background:linear-gradient(135deg,#8c1531,#520012);box-shadow:0 14px 28px -16px rgba(90,7,25,.7)}
.foto svg{width:34px;height:34px;flex:none}
.foto b{display:block;font-size:18.5px;line-height:1.25}
.foto small{display:block;font-size:13.5px;color:#F0D9CC;line-height:1.35;margin-top:2px}
.duo{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
.duo button{min-height:52px;border:1px solid var(--line);border-radius:14px;background:var(--card);font:600 14.5px/1.25 var(--sans);color:var(--accent);cursor:pointer;padding:10px}
.lendo{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:18px;margin-top:14px}
.lendo .pb{height:10px}
.lendo .pb i{transition:width .3s}
.mini-foto{display:block;max-height:230px;max-width:100%;margin:0 auto 14px;border-radius:12px;border:1px solid var(--line)}
.sel{float:right;font-size:12.5px;font-weight:600;border-radius:99px;padding:2px 10px;line-height:1.5}
.sel.ok{background:#e3f4e8;color:#14663a}.sel.lido{background:#f1e9e2;color:#6b5553}.sel.duvida{background:#fdebd2;color:#8a4b00}
.in.duvida{border-color:#d08a2c;background:#fffaf2}
.aviso{background:#fdf1df;color:#6f3d00;border-radius:14px;padding:12px 14px;font-size:14.5px;margin:14px 0 0}
</style>
</head>
<body>
<main id="app">
<nav>
  <button id="t-lan" type="button">Lançar</button>
  <button id="t-lis" type="button">Gastos</button>
  <button id="t-res" type="button">Resumo</button>
</nav>

<section id="v-lan">
  <h1>Lançar gasto</h1>
  <p class="sub">Fotografe o recibo. O site lê os dados e você só confere.</p>
  <div id="g-ini">
    <button class="foto" id="g-cam" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.500" r="3.800"/></svg><span><b>Fotografar recibo</b><small>Pegue o papel inteiro, com o QR Code, em lugar claro</small></span></button>
    <div class="duo"><button id="g-arq" type="button">Escolher foto ou PDF</button><button id="g-man" type="button">Digitar sem foto</button></div>
    <input id="f-cam" type="file" accept="image/*" capture="environment" hidden>
    <input id="f-arq" type="file" accept="image/*,application/pdf" multiple hidden>
    <p class="note warn" id="g-err" role="alert"></p>
  </div>
  <div id="g-lendo" class="lendo" hidden role="status"><b id="g-passo">Abrindo…</b><div class="pb"><i id="g-barra" style="width:3%"></i></div><p class="note" style="margin-bottom:0">Na primeira vez demora um pouco mais.</p></div>
  <div id="g-form" class="reg" style="margin-top:14px" hidden>
    <h2 id="g-t" style="margin-top:0">Confira e salve</h2>
    <img id="g-img" class="mini-foto" alt="Foto do recibo" hidden>
    <div id="g-avisos"></div>
    <div class="f"><label for="g-val">Valor<span class="sel" id="s-valor"></span></label><input id="g-val" class="in" inputmode="decimal" placeholder="0,00" autocomplete="off"></div>
    <div class="f"><label for="g-data">Data<span class="sel" id="s-data"></span></label><input id="g-data" type="date" class="in"></div>
    <div class="f"><label for="g-nome">Onde foi<span class="sel" id="s-nome"></span></label><input id="g-nome" class="in" maxlength="80" placeholder="Ex.: Mercado Central"></div>
    <div class="f"><label for="g-cat">Categoria<span class="sel" id="s-categoria"></span></label><select id="g-cat" class="in"></select></div>
    <div class="f"><label for="g-pag">Como pagou</label><select id="g-pag" class="in"></select></div>
    <div class="f"><label for="g-obs">Observação<span class="hint">Opcional</span></label><input id="g-obs" class="in" maxlength="200"></div>
    <p class="note" id="g-link" hidden></p>
    <p class="note warn" id="g-msg" role="alert"></p>
    <button class="btn" id="g-salva" type="button">Salvar gasto</button>
    <button class="btn alt" id="g-canc" type="button">Cancelar</button>
  </div>
  <div id="g-ult"></div>
</section>

<section id="v-lis" hidden>
  <h1>Gastos</h1>
  <div class="pair">
    <div class="f"><label for="l-mes">Mês</label><select id="l-mes" class="in"></select></div>
    <div class="f"><label for="l-cat">Categoria</label><select id="l-cat" class="in"></select></div>
  </div>
  <div class="f"><label for="l-q">Buscar</label><input id="l-q" class="in" type="search" placeholder="Lugar ou observação"></div>
  <p class="sum" id="l-tot"></p>
  <div id="l-list"></div>
  <button class="link" id="l-csv" type="button">Baixar em planilha</button>
</section>

<section id="v-res" hidden>
  <h1>Resumo</h1>
  <div class="f" style="margin-top:0"><label for="r-mes">Mês</label><select id="r-mes" class="in"></select></div>
  <div id="r-kpi"></div>
  <h2>Por categoria</h2><div id="r-cat"></div>
  <h2>Últimos 6 meses</h2><div id="r-6"></div>
</section>
<p class="foot">Os gastos ficam salvos na sua conta. A foto é lida no seu aparelho e não fica guardada: guarde o papel ou a foto se precisar comprovar. Para achar o nome da loja, o site consulta só o CNPJ dela em uma base pública.</p>
</main>

<script>
(function(){
var KEY='gastos-v1',TABS=['lan','lis','res'],$=id=>document.getElementById(id);
var CAT=['Mercado','Alimentação','Transporte','Casa e contas','Saúde','Beleza','Roupas','Educação','Lazer','Trabalho','Impostos e taxas','Outros'];
var PAG=['Pix','Crédito','Débito','Dinheiro','Boleto','Outro'];
var D={g:[],ap:{}},fila=[],nFila=0,lido=null,edit='',foto='',ok2='',okF='',volta='lan';
try{var s0=JSON.parse(DAY_STORE.getItem(KEY)||'null');if(s0){D.g=s0.g||[];D.ap=s0.ap||{}}}catch(e){}
function save(){try{DAY_STORE.setItem(KEY,JSON.stringify(D))}catch(e){}}
var uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
var iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),today=()=>iso(new Date());
var money=n=>Number(n).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}).replace(/\\s/g,'\\u00a0');
var num=v=>{v=String(v==null?'':v).replace(/[^\\d.,]/g,'');if(v.indexOf(',')>=0)v=v.replace(/\\./g,'').replace(',','.');else if(/^\\d{1,3}(\\.\\d{3})+$/.test(v))v=v.replace(/\\./g,'');var n=parseFloat(v);return isFinite(n)&&n>0?Math.round(n*100)/100:0};
var esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
var norm=s=>String(s||'').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().trim();
var fdate=s=>s.split('-').reverse().join('/');
var MN=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
var mesN=m=>MN[+m.slice(5)-1]+' de '+m.slice(0,4);
var soma=a=>a.reduce((s,x)=>s+Math.round(x.v*100),0)/100;
function toast(t){var o=document.querySelector('.toast');if(o)o.remove();var d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2600)}
function csv(r){return '\\ufeff'+r.map(l=>l.map(c=>{c=String(c==null?'':c);if(/^[=+\\-@]/.test(c))c="'"+c;return '"'+c.replace(/"/g,'""')+'"'}).join(';')).join('\\r\\n')}

/* ---------- leitura ---------- */
var CONF={ok:'Confirmado',lido:'Lido',duvida:'Confira'};
function selo(k,c){var e=$('s-'+k);e.className='sel '+(c||'');e.textContent=CONF[c]||'';e.hidden=!CONF[c]}
var CAMPO={valor:'g-val',data:'g-data',nome:'g-nome',categoria:'g-cat'};
function mostra(x){['ini','lendo','form'].forEach(k=>$('g-'+k).hidden=k!==x);$('g-ult').hidden=x!=='ini'}
function abreForm(v,c,t){
  ok2='';okF='';c=c||{};$('g-t').textContent=t;$('g-val').value=v.v?v.v.toFixed(2).replace('.',','):'';$('g-data').value=v.d||'';$('g-nome').value=v.n||'';
  $('g-cat').innerHTML=CAT.map(x=>\`<option\${x===(v.c||'Outros')?' selected':''}>\${x}</option>\`).join('');
  $('g-pag').innerHTML='<option value="">Não informado</option>'+PAG.map(x=>\`<option\${x===v.p?' selected':''}>\${x}</option>\`).join('');
  $('g-obs').value=v.o||'';$('g-msg').textContent='';$('g-salva').textContent='Salvar gasto';
  Object.keys(CAMPO).forEach(k=>{selo(k,c[k]);$(CAMPO[k]).classList.toggle('duvida',c[k]==='duvida')});
  $('g-img').hidden=!foto;if(foto)$('g-img').src=foto;
  $('g-avisos').innerHTML='';$('g-link').hidden=true;mostra('form');window.scrollTo(0,0);
}
function limpaFoto(){if(foto)URL.revokeObjectURL(foto);foto=''}
async function proximo(){
  limpaFoto();lido=null;
  if(!fila.length){nFila=0;mostra('ini');rUlt();return}
  var f=fila.shift(),pos=nFila>1?' ('+(nFila-fila.length)+' de '+nFila+')':'';
  mostra('lendo');$('g-barra').style.width='3%';$('g-passo').textContent='Abrindo…';window.scrollTo(0,0);
  if(/^image\\//.test(f.type))foto=URL.createObjectURL(f);
  try{
    var r=await DAY_STORE.lerRecibo(f,(t,x)=>{$('g-passo').textContent=t+pos;$('g-barra').style.width=Math.round(x*100)+'%'});
    lido=r;var ap=D.ap[r.cnpj||norm(r.nome)];
    if(ap){if(ap.n&&r.cnpj){r.nome=ap.n;r.conf.nome='ok'}if(ap.c){r.categoria=ap.c;r.conf.categoria='ok'}}
    var c=Object.assign({},r.conf);if(!r.valor)c.valor='duvida';if(!r.data)c.data='duvida';if(!r.nome)c.nome='duvida';
    abreForm({v:r.valor,d:r.data,n:r.nome,c:r.categoria,p:r.pagamento},c,'Confira e salve'+pos);
    var av=r.avisos.slice();if(!r.valor&&!r.data)av.unshift('Não consegui ler este recibo. Tente outra foto, mais perto e sem sombra, ou preencha aqui.');
    $('g-avisos').innerHTML=av.map(t=>'<p class="aviso">'+esc(t)+'</p>').join('');
    if(/^https?:\\/\\//i.test(r.url)){$('g-link').hidden=false;$('g-link').innerHTML='<a class="link" target="_blank" rel="noopener noreferrer" href="'+esc(r.url)+'">Abrir a nota no site da Sefaz</a>'}
  }catch(e){
    abreForm({d:today()},{},'Preencha os dados'+pos);$('g-avisos').innerHTML='<p class="aviso">Não consegui abrir este arquivo. Se estiver sem internet, tente de novo quando voltar, ou preencha aqui.</p>';
  }
}
function recebe(e){var L=[...e.target.files];e.target.value='';if(!L.length)return;$('g-err').textContent='';
  if(L.some(f=>f.size>25e6)){$('g-err').textContent='Um dos arquivos é grande demais. O limite é 25 MB.';return}
  if(L.length>15){$('g-err').textContent='Escolha até 15 de cada vez.';return}
  fila=L;nFila=L.length;edit='';proximo()}
$('g-cam').onclick=()=>$('f-cam').click();$('g-arq').onclick=()=>$('f-arq').click();$('f-cam').onchange=recebe;$('f-arq').onchange=recebe;
$('g-man').onclick=()=>{limpaFoto();lido=null;edit='';abreForm({d:today()},{},'Novo gasto')};
$('g-canc').onclick=()=>{if(edit){edit='';limpaFoto();mostra('ini');go(volta)}else proximo()};
Object.keys(CAMPO).forEach(k=>$(CAMPO[k]).addEventListener('input',()=>{selo(k,'');$(CAMPO[k]).classList.remove('duvida')}));
$('g-salva').onclick=()=>{
  var v=num($('g-val').value),d=$('g-data').value,n=$('g-nome').value.trim(),m=$('g-msg');m.textContent='';
  if(!v){m.textContent='Informe o valor.';$('g-val').focus();return}
  if(!d){m.textContent='Informe a data.';$('g-data').focus();return}
  if(d>today()&&okF!==d){okF=d;m.textContent='Essa data ainda não chegou. Se for o vencimento de uma conta, toque em salvar de novo.';return}
  var ch=lido&&lido.chave||'',old=D.g.find(x=>x.id===edit),k=v+'|'+d+'|'+norm(n);
  var dup=D.g.find(x=>x.id!==edit&&((ch&&x.k===ch)||(x.v===v&&x.d===d&&norm(x.n)===norm(n))));
  if(dup&&ok2!==k){ok2=k;m.textContent='Parece repetido: já existe '+money(dup.v)+' em '+fdate(dup.d)+(dup.n?', '+dup.n:'')+'. Toque de novo se quiser salvar mesmo assim.';$('g-salva').textContent='Salvar mesmo assim';return}
  var o={id:edit||uid(),v:v,d:d,n:n,c:$('g-cat').value,p:$('g-pag').value,o:$('g-obs').value.trim(),j:old?old.j:lido&&lido.cnpj||'',k:old?old.k:ch,r:old?old.r:lido?1:0};
  if(old)D.g[D.g.indexOf(old)]=o;else D.g.push(o);
  var ak=o.j||norm(n);if(ak)D.ap[ak]={n:n,c:o.c};
  save();toast('Gasto salvo');
  if(edit){edit='';mostra('ini');go(volta)}else proximo();
};
var item=x=>\`<div class="cr"><span>\${esc(x.n||'Sem nome')}</span><strong>\${money(x.v)}</strong><em>\${fdate(x.d)} · \${esc(x.c)}\${x.p?' · '+esc(x.p):''}\${x.o?' · '+esc(x.o):''}</em><div class="acts"><button class="act" data-ed="\${x.id}" type="button">Editar</button><button class="act del" data-rm="\${x.id}" type="button">Remover</button></div></div>\`;
function rUlt(){var L=D.g.slice(-3).reverse();$('g-ult').innerHTML=L.length?'<h2>Últimos lançados</h2>'+L.map(item).join(''):''}

/* ---------- lista e resumo ---------- */
function meses(){var s={};s[today().slice(0,7)]=1;D.g.forEach(x=>s[x.d.slice(0,7)]=1);return Object.keys(s).sort().reverse()}
function selMes(id,todos){var v=$(id).value,M=meses();$(id).innerHTML=(todos?'<option value="">Todos</option>':'')+M.map(m=>\`<option value="\${m}">\${mesN(m)}</option>\`).join('');$(id).value=v&&M.indexOf(v)>=0?v:$(id).dataset.ja?v:today().slice(0,7);$(id).dataset.ja=1;if($(id).selectedIndex<0)$(id).selectedIndex=todos?1:0}
function filtro(){var m=$('l-mes').value,c=$('l-cat').value,q=norm($('l-q').value);return D.g.filter(x=>(!m||x.d.slice(0,7)===m)&&(!c||x.c===c)&&(!q||norm(x.n+' '+x.o).indexOf(q)>=0)).sort((a,b)=>b.d.localeCompare(a.d))}
function dLis(){var L=filtro();$('l-tot').innerHTML='<span>'+L.length+(L.length===1?' gasto':' gastos')+'</span><strong>'+money(soma(L))+'</strong>';$('l-list').innerHTML=L.slice(0,100).map(item).join('')+(L.length>100?'<p class="hint">Mostrando 100. Use os filtros para achar os outros.</p>':'');$('l-csv').hidden=!L.length}
function rLis(){selMes('l-mes',true);var c=$('l-cat').value;$('l-cat').innerHTML='<option value="">Todas</option>'+CAT.map(x=>\`<option\${x===c?' selected':''}>\${x}</option>\`).join('');dLis()}
function rRes(){
  selMes('r-mes');var m=$('r-mes').value,L=D.g.filter(x=>x.d.slice(0,7)===m),t=soma(L);
  var ant=new Date(+m.slice(0,4),+m.slice(5)-2,1),am=iso(ant).slice(0,7),ta=soma(D.g.filter(x=>x.d.slice(0,7)===am)),dif=t-ta;
  var maior=L.slice().sort((a,b)=>b.v-a.v)[0];
  $('r-kpi').innerHTML=\`<div class="facts"><p class="gold"><strong>\${money(t)}</strong>em \${mesN(m)}</p><p><strong>\${L.length}</strong>\${L.length===1?'gasto lançado':'gastos lançados'}</p><p><strong>\${ta?(dif>0?'+':dif<0?'−':'')+money(Math.abs(dif)):'—'}</strong>comparado a \${MN[ant.getMonth()]}</p>\${maior?\`<p style="grid-column:span 2"><strong>\${money(maior.v)}</strong>maior gasto: \${esc(maior.n||maior.c)}</p>\`:''}</div>\`;
  var C=CAT.map(c=>[c,soma(L.filter(x=>x.c===c))]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]),mx=C.length?C[0][1]:1;
  $('r-cat').innerHTML=C.length?'<div class="bars">'+C.map(x=>\`<div class="hb w"><span>\${x[0]}</span><div><i style="width:\${x[1]/mx*100}%"></i></div><b>\${money(x[1])}<br><small style="font-weight:400;color:var(--muted)">\${Math.round(x[1]/t*100)}%</small></b></div>\`).join('')+'</div>':'<p class="hint">Nenhum gasto neste mês.</p>';
  var S=[];for(var i=5;i>=0;i--){var z=iso(new Date(+m.slice(0,4),+m.slice(5)-1-i,1)).slice(0,7);S.push([z,soma(D.g.filter(x=>x.d.slice(0,7)===z))])}
  var mm=Math.max.apply(null,S.map(x=>x[1]).concat([1]));
  $('r-6').innerHTML='<div class="bars">'+S.map(x=>\`<div class="hb"><span>\${MN[+x[0].slice(5)-1].slice(0,3)}</span><div><i style="width:\${x[1]/mm*100}%"></i></div><b>\${money(x[1])}</b></div>\`).join('')+'</div>';
}
var R={lan:rUlt,lis:rLis,res:rRes};
function go(v){TABS.forEach(k=>{$('v-'+k).hidden=k!==v;$('t-'+k).setAttribute('aria-current',String(k===v))});window.scrollTo(0,0);R[v]()}
TABS.forEach(k=>$('t-'+k).onclick=()=>go(k));
['l-mes','l-cat','l-q'].forEach(i=>$(i).addEventListener('input',dLis));$('r-mes').addEventListener('change',rRes);
$('l-csv').onclick=()=>DAY_STORE.download('gastos.csv',csv([['data','onde','categoria','valor','pagamento','observacao','cnpj','chave_da_nota']].concat(filtro().map(x=>[fdate(x.d),x.n,x.c,x.v.toFixed(2).replace('.',','),x.p,x.o,x.j||'',x.k?'nf '+x.k:'']))));
$('app').addEventListener('click',e=>{
  var b=e.target.closest('[data-ed],[data-rm]');if(!b)return;
  var v=TABS.find(k=>!$('v-'+k).hidden);
  if(b.dataset.ed){var x=D.g.find(z=>z.id===b.dataset.ed);volta=v;go('lan');limpaFoto();lido=null;edit=x.id;abreForm(x,{},'Editar gasto');return}
  if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Confirmar remoção';setTimeout(()=>{b.dataset.arm='';b.textContent='Remover'},3000);return}
  D.g=D.g.filter(z=>z.id!==b.dataset.rm);save();R[v]();
});
var h0=location.hash.slice(1);go(TABS.indexOf(h0)>=0?h0:'lan');
})();
<\/script>
</body>
</html>
`;export{a as default};
