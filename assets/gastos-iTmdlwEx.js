const a=`<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Finanças pessoais</title>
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
.quad{display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:center}
.tot{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:12px 0}
.tot p{margin:0;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:11px 13px;font-size:13px;color:var(--muted)}
.tot b{display:block;font-size:18.5px;color:var(--ink)}
.bom{background:#e9f6ed;color:#14532d;border-radius:14px;padding:12px 14px;font-size:14.5px;margin:12px 0 0}
.fil{display:flex;gap:8px;overflow-x:auto;padding:4px 0 8px;scrollbar-width:none}
.fil button{flex:none;min-height:42px;border:0;border-radius:99px;padding:0 15px;background:#fff;color:var(--muted);font:600 14px var(--sans);cursor:pointer}
.fil button[aria-pressed=true]{background:var(--accent);color:#fff}
.li{display:grid;grid-template-columns:44px minmax(0,1fr) auto;align-items:center;gap:0 4px;background:var(--card);border:1px solid var(--line);border-radius:14px;margin-top:8px;padding:6px 14px 6px 4px}
.li.nao{background:transparent;opacity:.72}
.li>label{display:flex;align-items:center;justify-content:center;width:44px;height:52px;margin:0;cursor:pointer}
.li input[type=checkbox]{width:23px;height:23px;accent-color:var(--accent);margin:0}
.li .ab{border:0;background:none;text-align:left;font:inherit;color:inherit;padding:8px 0;cursor:pointer;min-width:0}
.li .ab b{display:block;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.li .ab small{display:block;color:var(--muted);font-size:13px;line-height:1.4}
.li .ab u{color:var(--accent);text-underline-offset:2px}
.li strong{font-weight:700;white-space:nowrap;font-size:15.5px}
.li .ent{color:#14663a}
.li .tg{display:inline-block;background:#fdebd2;color:#8a4b00;border-radius:99px;font-size:12px;font-weight:600;padding:1px 9px;margin-top:3px}
.li .ed{grid-column:1/-1;padding:4px 0 10px 12px}
.li .ed .f{margin-top:12px}
.fixo{position:sticky;bottom:calc(var(--navh) + 8px);z-index:10;margin-top:16px}
.fixo .btn{width:100%;margin:0;box-shadow:0 12px 26px -10px rgba(67,4,15,.55)}
.dre{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:6px 16px;margin-top:12px}
.dre p{display:flex;justify-content:space-between;gap:12px;margin:0;padding:11px 0;border-bottom:1px solid var(--line);font-size:15px}
.dre p:last-child{border:0}.dre b{white-space:nowrap}.dre .t{font-weight:700}
.dre small{display:block;color:var(--muted);font-weight:400;font-size:13px}
.st{display:inline-block;border-radius:99px;font-size:12.5px;font-weight:700;padding:3px 11px;white-space:nowrap}
.st.v{background:#e3f4e8;color:#14663a}.st.a{background:#fdebd2;color:#8a4b00}.st.r{background:#fbe3e7;color:#a3203f}
.gp{background:var(--card);border-radius:20px;box-shadow:var(--sh);padding:16px 18px;margin-top:12px}
.gp h3{margin:0;font-size:16.5px;line-height:1.3}.gp h3 small{display:block;font-size:12.5px;font-weight:600;color:var(--muted)}
.gp .tp{display:flex;justify-content:space-between;align-items:flex-start;gap:10px}
.gp .vl{font-size:23px;font-weight:700;letter-spacing:-.03em;margin:8px 0 0}.gp .vl small{font-size:14px;font-weight:500;color:var(--muted);letter-spacing:0}
.gp p{margin:8px 0 0;font-size:14px;line-height:1.45}
.tr{position:relative;height:12px;border-radius:12px;background:#F3EAE2;margin-top:10px;overflow:hidden}
.tr i{position:absolute;left:0;top:0;bottom:0;border-radius:12px;background:var(--c,#8c1531)}
.tr u{position:absolute;top:0;bottom:0;background:rgba(20,102,58,.2)}
.ros{display:grid;grid-template-columns:132px minmax(0,1fr);gap:16px;align-items:center;background:var(--card);border-radius:20px;box-shadow:var(--sh);padding:16px}
.ros svg{width:132px;height:132px}.ros ul{list-style:none;margin:0;padding:0}
.ros li{font-size:13.5px;line-height:1.35;padding:5px 0 5px 18px;position:relative}
.ros li::before{content:'';position:absolute;left:0;top:10px;width:11px;height:11px;border-radius:4px;background:var(--c)}
.ros li b{display:block;font-size:15px}
.par{display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:4px 10px;align-items:center;padding:9px 0;font-size:13.5px}
.par div{height:9px;border-radius:9px;background:#F3EAE2;overflow:hidden}.par div+div{grid-column:2}.par i{display:block;height:100%;border-radius:9px}
.par b{grid-column:3;grid-row:1/3;text-align:right;font-weight:600}.par span{grid-row:1/3}
.aviso{background:#fdf1df;color:#6f3d00;border-radius:14px;padding:12px 14px;font-size:14.5px;margin:14px 0 0}
</style>
</head>
<body>
<main id="app">
<nav>
  <button id="t-lan" type="button">Lançar</button>
  <button id="t-lis" type="button">Lançamentos</button>
  <button id="t-con" type="button">Contas</button>
  <button id="t-orc" type="button">Orçamento</button>
  <button id="t-obj" type="button">Objetivos</button>
  <button id="t-res" type="button">Resumo</button>
</nav>

<section id="v-lan">
  <h1>Lançar</h1>
  <p class="sub">Mande o recibo, a nota ou o extrato. O site lê e você só confere.</p>
  <div id="g-ini">
    <button class="foto" id="g-cam" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.500" r="3.800"/></svg><span><b>Fotografar recibo</b><small>Pegue o papel inteiro, com o QR Code, em lugar claro</small></span></button>
    <div class="duo"><button id="g-arq" type="button">Importar extrato, nota ou arquivo</button><button id="g-man" type="button">Digitar</button></div>
    <p class="note">Aceita extrato e fatura do banco (PDF, OFX, Excel, CSV ou print), nota fiscal (PDF ou XML), fotos e ZIP.</p>
    <input id="f-cam" type="file" accept="image/*" capture="environment" hidden>
    <input id="f-arq" type="file" multiple hidden>
    <p class="note warn" id="g-err" role="alert"></p>
  </div>
  <div id="g-lendo" class="lendo" hidden role="status"><b id="g-passo">Abrindo…</b><div class="pb"><i id="g-barra" style="width:3%"></i></div><p class="note" style="margin-bottom:0">Na primeira vez demora um pouco mais.</p></div>
  <div id="g-senha" class="reg" style="margin-top:14px" hidden>
    <h2 style="margin-top:0">Este PDF tem senha</h2>
    <p class="note" style="margin-top:0">Muitos bancos usam os primeiros números do CPF. Ela é usada só para abrir o arquivo aqui e não fica salva.</p>
    <div class="f"><label for="p-senha">Senha do arquivo</label><input id="p-senha" class="in" type="password" autocomplete="off"></div>
    <p class="note warn" id="p-msg" role="alert"></p>
    <button class="btn" id="p-ok" type="button">Abrir</button><button class="btn alt" id="p-nao" type="button">Pular</button>
  </div>
  <div id="g-ext" hidden>
    <h2 id="x-t"></h2>
    <div id="x-av"></div><div class="tot" id="x-tot"></div>
    <div class="fil" id="x-fil" role="group" aria-label="Mostrar"></div>
    <div class="quad"><button class="link" id="x-todos" type="button"></button><span></span></div>
    <div id="x-list"></div>
    <div class="fixo"><button class="btn" id="x-salva" type="button"></button></div>
    <button class="btn alt" id="x-canc" type="button">Descartar</button><button class="link" id="x-rec" type="button" style="margin-left:8px">É um recibo só</button>
  </div>
  <div id="g-form" class="reg" style="margin-top:14px" hidden>
    <h2 id="g-t" style="margin-top:0">Confira e salve</h2>
    <img id="g-img" class="mini-foto" alt="Foto do recibo" hidden>
    <div id="g-avisos"></div>
    <div class="f"><label for="g-tipo">Tipo</label><select id="g-tipo" class="in" data-seg><option value="g">Gasto</option><option value="e">Entrada</option></select></div>
    <div class="f"><label for="g-val">Valor<span class="sel" id="s-valor"></span></label><input id="g-val" class="in" inputmode="decimal" placeholder="0,00" autocomplete="off"></div>
    <div class="f"><label for="g-data">Data<span class="sel" id="s-data"></span></label><input id="g-data" type="date" class="in"></div>
    <div class="f"><label for="g-nome"><span id="g-nome-l">Onde foi</span><span class="sel" id="s-nome"></span></label><input id="g-nome" class="in" maxlength="80" placeholder="Ex.: Mercado Central"></div>
    <div class="f"><label for="g-cat">Categoria<span class="sel" id="s-categoria"></span></label><select id="g-cat" class="in"></select></div>
    <div class="f" id="g-gr-f"><label for="g-gr">Grupo do orçamento</label><select id="g-gr" class="in"></select></div>
    <div class="f"><label for="g-pag">Como pagou</label><select id="g-pag" class="in"></select></div>
    <div class="f"><label for="g-obs">O que foi<span class="hint">Opcional. Ex.: presente da Ana, tênis, ração</span></label><input id="g-obs" class="in" maxlength="200"></div>
    <p class="note" id="g-link" hidden></p>
    <p class="note warn" id="g-msg" role="alert"></p>
    <button class="btn" id="g-salva" type="button">Salvar</button>
    <button class="btn alt" id="g-canc" type="button">Cancelar</button><button class="link" id="g-virar" type="button" style="margin-left:8px" hidden>É um extrato</button>
  </div>
  <div id="g-ult"></div>
</section>

<section id="v-lis" hidden>
  <h1>Lançamentos</h1>
  <div class="f" style="margin-top:0"><label for="l-tipo">Mostrar</label><select id="l-tipo" class="in" data-seg><option value="">Tudo</option><option value="g">Gastos</option><option value="e">Entradas</option></select></div>
  <div class="pair">
    <div class="f"><label for="l-mes">Mês</label><select id="l-mes" class="in"></select></div>
    <div class="f"><label for="l-cat">Categoria</label><select id="l-cat" class="in"></select></div>
  </div>
  <div class="f"><label for="l-q">Buscar</label><input id="l-q" class="in" type="search" placeholder="Lugar ou observação"></div>
  <p class="sum" id="l-tot"></p>
  <div id="l-list"></div>
  <button class="link" id="l-csv" type="button">Baixar em planilha</button>
</section>

<section id="v-con" hidden>
  <h1>Contas</h1>
  <p class="sub">O que você tem para pagar e para receber.</p>
  <div class="tot" id="c-tot"></div>
  <details id="c-new"><summary id="c-t">Nova conta</summary>
    <div class="f"><label for="c-tipo">Tipo</label><select id="c-tipo" class="in" data-seg><option value="g">A pagar</option><option value="e">A receber</option></select></div>
    <div class="f"><label for="c-nome" id="c-nome-l">Conta</label><input id="c-nome" class="in" maxlength="80" placeholder="Ex.: Aluguel da sala"></div>
    <div class="pair"><div class="f"><label for="c-val">Valor</label><input id="c-val" class="in" inputmode="decimal" placeholder="0,00" autocomplete="off"></div><div class="f"><label for="c-data">Vence em</label><input id="c-data" type="date" class="in"></div></div>
    <div class="f"><label for="c-cat">Categoria</label><select id="c-cat" class="in"></select></div>
    <div class="f" id="c-rep-f"><label for="c-rep">Repete</label><select id="c-rep" class="in"></select></div>
    <p class="note warn" id="c-msg" role="alert"></p>
    <button class="btn" id="c-salva" type="button">Salvar conta</button>
  </details>
  <div id="c-list"></div>
</section>

<section id="v-orc" hidden>
  <h1>Orçamento</h1>
  <p class="sub">Método dos 4 Grupos, do Neurofinanças.</p>
  <div class="pair"><div class="f" style="margin-top:0"><label for="o-mes">Mês</label><select id="o-mes" class="in"></select></div>
  <div class="f" style="margin-top:0"><label for="o-ren">Renda líquida</label><input id="o-ren" class="in" inputmode="decimal" placeholder="0,00" autocomplete="off"></div></div>
  <button class="link" id="o-usa" type="button" hidden></button>
  <div id="o-ver"></div><div id="o-gr"></div>
  <details><summary>Em que grupo entra cada categoria</summary><p class="note">Mude se para você for diferente. Em um lançamento específico, dá para trocar o grupo tocando em Editar.</p><div id="o-cat"></div></details>
</section>

<section id="v-obj" hidden>
  <h1>Objetivos</h1>
  <p class="sub">Planeje o que a empresa quer alcançar e acompanhe quanto falta.</p>
  <div id="b-res"></div>
  <details id="b-new"><summary id="b-t">Novo objetivo</summary>
    <div class="f"><label for="b-tipo">Tipo</label><select id="b-tipo" class="in"></select></div>
    <div class="f"><label for="b-nome">Nome</label><input id="b-nome" class="in" maxlength="60"></div>
    <div id="b-sug"></div>
    <div class="pair"><div class="f"><label for="b-alvo" id="b-alvo-l">Valor do objetivo</label><input id="b-alvo" class="in" inputmode="decimal" placeholder="0,00" autocomplete="off"></div>
    <div class="f"><label for="b-tem" id="b-tem-l">Já tenho</label><input id="b-tem" class="in" inputmode="decimal" placeholder="0,00" autocomplete="off"></div></div>
    <div class="f"><label for="b-prazo">Quero alcançar até</label><input id="b-prazo" type="date" class="in"></div>
    <p class="note" id="b-prev"></p>
    <p class="note warn" id="b-msg" role="alert"></p>
    <button class="btn" id="b-salva" type="button">Salvar objetivo</button>
  </details>
  <div id="b-list"></div>
</section>

<section id="v-res" hidden>
  <h1>Resumo</h1>
  <div class="f" style="margin-top:0"><label for="r-mes">Mês</label><select id="r-mes" class="in"></select></div>
  <div id="r-kpi"></div>
  <div id="r-emp"></div>
  <div id="r-ros"></div>
  <h2>Por categoria</h2><div id="r-cat"></div>
  <h2 id="r-6t">Últimos 6 meses</h2><div id="r-6"></div>
  <div id="r-pag"></div>
</section>
<p class="foot">Os lançamentos ficam salvos na sua conta. Fotos, extratos e notas são lidos no seu aparelho e não ficam guardados: guarde o original se precisar comprovar. Para achar o nome da loja, o site consulta só o CNPJ dela em uma base pública.</p>
</main>

<script>
(function(){
var EMP=false;
var KEY='gastos-v1',TABS=EMP?['lan','lis','con','obj','res']:['lan','lis','orc','res'],$=id=>document.getElementById(id);
(EMP?['orc']:['con','obj']).forEach(k=>{$('t-'+k).remove();$('v-'+k).remove()});
var CAT=['Mercado','Alimentação','Transporte','Casa e contas','Compras','Assinaturas','Saúde','Beleza','Roupas','Educação','Lazer','Trabalho','Empréstimos','Quitação de dívidas','Reserva de emergência','Investimentos','Impostos e taxas','Outros'];
var ENT=['Vendas','Salário','Recebimentos','Rendimentos','Estornos','Outras entradas'];
// versão empresa: o que varia com a venda, o que é fixo e o que não entra no lucro
var VAR=['Fornecedores e mercadorias','Material de trabalho','Taxas de cartão','Comissões','Entregas e frete'],FIX=['Equipe','Aluguel, água e luz','Internet e sistemas','Contador','Marketing','Transporte','Manutenção e equipamentos','Cursos','Empréstimos e dívidas','Tarifas e juros','Outras despesas'],RET='Retirada pessoal',INV='Investimentos';
if(EMP){CAT=VAR.concat(['Impostos'],FIX,[RET,INV]);ENT=['Vendas e serviços','Rendimentos','Estornos','Outras entradas','Dinheiro que coloquei']}
var OUT=EMP?'Outras despesas':'Outros';
var DIC=[[/contab|contador/,'Contador'],[/pro.?labore/,RET],[/salario|folha|fgts|inss|vale (transp|refei|alim)/,'Equipe'],[/\\bdas\\b|simples nac|\\bdarf\\b|\\biss\\b|\\bicms\\b|prefeitura|receita fed|imposto|\\bgps\\b/,'Impostos'],[/antecipa|taxa.*(cartao|maquin)|\\bmdr\\b|aluguel.*maquin/,'Taxas de cartão'],[/tarifa|\\btar\\b|\\biof\\b|juros|anuidade|cesta|encargo|multa/,'Tarifas e juros'],[/correios|jadlog|loggi|frete|melhor envio|transportadora|motoboy|lalamove/,'Entregas e frete'],[/comissao/,'Comissões'],[/facebk|facebook|google ?\\*? ?ads|adwords|instagram|tiktok|grafica|anuncio|publicidade/,'Marketing'],[/fornec|distribuid|industria|atacad/,'Fornecedores e mercadorias'],[/papelar|embalag|descartav|copiadora/,'Material de trabalho'],[/aluguel|condominio|energia|equatorial|\\benel\\b|cemig|cpfl|energisa|celg|saneago|sabesp|copasa|\\bagua\\b/,'Aluguel, água e luz'],[/internet|telecom|fibra|\\bvivo\\b|\\bclaro\\b|\\btim\\b|hosting|hostinger|sistema/,'Internet e sistemas']];
var DEP={'Empréstimos':'Empréstimos e dívidas','Quitação de dívidas':'Empréstimos e dívidas','Reserva de emergência':INV,Transporte:'Transporte',Assinaturas:'Internet e sistemas',Trabalho:'Internet e sistemas','Educação':'Cursos','Casa e contas':'Manutenção e equipamentos','Impostos e taxas':'Impostos','Investimentos':INV,Beleza:'Material de trabalho'};
function paraEmp(c,o,e){if(!EMP||cats(e).indexOf(c)>=0)return c;if(e)return {Vendas:'Vendas e serviços',Recebimentos:'Vendas e serviços'}[c]||(ENT.indexOf(c)>=0?c:'Outras entradas');var s=norm(o),d=DIC.find(z=>z[0].test(s));return d?d[1]:DEP[c]||OUT}
var cats=e=>e?ENT:CAT,gastos=()=>D.g.filter(x=>x.t!=='e'),entradas=()=>D.g.filter(x=>x.t==='e');
var PAG=['Pix','Crédito','Débito','Dinheiro','Boleto','Outro'];
var D={g:[],ap:{},ct:[],ob:[],cfg:{}},fila=[],nFila=0,lido=null,edit='',foto='',ok2='',okF='',X=null,arqAtual=null,modo='',volta='lan';
try{var s0=JSON.parse(DAY_STORE.getItem(KEY)||'null');if(s0){D.g=s0.g||[];D.ap=s0.ap||{};D.ct=s0.ct||[];D.cfg=s0.cfg||{};D.ob=s0.ob||[]}}catch(e){}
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
function mostra(x){['ini','lendo','form','senha','ext'].forEach(k=>$('g-'+k).hidden=k!==x);$('g-ult').hidden=x!=='ini'}
function abreForm(v,c,t){
  ok2='';okF='';c=c||{};$('g-t').textContent=t;$('g-val').value=v.v?v.v.toFixed(2).replace('.',','):'';$('g-data').value=v.d||'';$('g-nome').value=v.n||'';
  seg('g-tipo',v.t==='e'?'e':'g');opCat(v.c);opGr(v.gr);$('g-virar').hidden=true;
  $('g-pag').innerHTML='<option value="">Não informado</option>'+PAG.map(x=>\`<option\${x===v.p?' selected':''}>\${x}</option>\`).join('');
  $('g-obs').value=v.o||'';$('g-msg').textContent='';$('g-salva').textContent='Salvar';
  Object.keys(CAMPO).forEach(k=>{selo(k,c[k]);$(CAMPO[k]).classList.toggle('duvida',c[k]==='duvida')});
  $('g-img').hidden=!foto;if(foto)$('g-img').src=foto;
  $('g-avisos').innerHTML='';$('g-link').hidden=true;mostra('form');window.scrollTo(0,0);
}
function seg(id,v){$(id).value=v;var g=$(id).nextElementSibling;if(g&&g.className==='seg')[].forEach.call(g.children,b=>b.setAttribute('aria-pressed',String(b.dataset.v===v)))}
function opCat(c){var e=$('g-tipo').value==='e',L=cats(e),d=e?(EMP?ENT[0]:'Outras entradas'):OUT;$('g-cat').innerHTML=L.map(x=>\`<option\${x===(L.indexOf(c)>=0?c:d)?' selected':''}>\${x}</option>\`).join('');$('g-nome-l').textContent=e?'De quem recebeu':'Onde foi';document.querySelector('label[for="g-pag"]').textContent=e?'Como recebeu':'Como pagou'}
$('g-tipo').addEventListener('change',()=>{opCat($('g-cat').value);opGr(0)});$('g-cat').addEventListener('change',()=>opGr(0));
function opGr(g){$('g-gr-f').hidden=EMP||$('g-tipo').value==='e';if(!EMP)$('g-gr').innerHTML=GR.map((x,i)=>'<option value="'+(i+1)+'"'+(i+1===(g||grCat($('g-cat').value))?' selected':'')+'>'+x.n+'</option>').join('')}
function limpaFoto(){if(foto)URL.revokeObjectURL(foto);foto=''}
async function proximo(){
  limpaFoto();lido=null;X=null;modo='';
  if(!fila.length){nFila=0;arqAtual=null;mostra('ini');rUlt();return}
  arqAtual=fila.shift();abrir()}
async function abrir(senha){
  var f=arqAtual,pos=nFila>1?' ('+(nFila-fila.length)+' de '+nFila+')':'';
  mostra('lendo');$('g-barra').style.width='3%';$('g-passo').textContent='Abrindo…';window.scrollTo(0,0);
  try{
    var r=await DAY_STORE.lerArquivo(f,(t,x)=>{$('g-passo').textContent=t+pos;$('g-barra').style.width=Math.round(x*100)+'%'},{senha:senha,modo:modo});
    if(r.tipo==='varios'){fila=r.arquivos.concat(fila);nFila+=r.arquivos.length-1;proximo();return}
    if(r.tipo==='extrato'){abreExt(r,f.name,pos);return}
    if(/^image\\//.test(f.type)&&!foto)foto=URL.createObjectURL(f);
    r.categoria=paraEmp(r.categoria,r.nome,false);
    lido=r;var ap=D.ap[r.cnpj||norm(r.nome)];
    if(ap){if(ap.n&&r.cnpj){r.nome=ap.n;r.conf.nome='ok'}if(ap.c){r.categoria=ap.c;r.conf.categoria='ok'}}
    var c=Object.assign({},r.conf);if(!r.valor)c.valor='duvida';if(!r.data)c.data='duvida';if(!r.nome)c.nome='duvida';
    abreForm({v:r.valor,d:r.data,n:r.nome,c:r.categoria,p:r.pagamento},c,'Confira e salve'+pos);$('g-virar').hidden=!!(r.fontes&&r.fontes.xml);
    var av=r.avisos.slice();if(!r.valor&&!r.data)av.unshift('Não consegui ler este arquivo. Tente outra foto, mais perto e sem sombra, ou preencha aqui.');
    $('g-avisos').innerHTML=av.map(t=>'<p class="aviso">'+esc(t)+'</p>').join('');
    if(/^https?:\\/\\//i.test(r.url)){$('g-link').hidden=false;$('g-link').innerHTML='<a class="link" target="_blank" rel="noopener noreferrer" href="'+esc(r.url)+'">Abrir a nota no site da Sefaz</a>'}
  }catch(e){
    if(e&&e.senha){mostra('senha');$('p-senha').value='';$('p-msg').textContent=e.errada?'Senha errada. Tente de novo.':'';$('p-senha').focus();return}
    abreForm({d:today()},{},'Preencha os dados'+pos);$('g-avisos').innerHTML='<p class="aviso">'+esc(e&&e.aviso||'Não consegui abrir este arquivo. Se estiver sem internet, tente de novo quando voltar, ou preencha aqui.')+'</p>';
  }
}
$('p-ok').onclick=()=>{var v=$('p-senha').value;$('p-senha').value='';if(v)abrir(v)};$('p-senha').addEventListener('keydown',e=>{if(e.key==='Enter')$('p-ok').onclick()});$('p-nao').onclick=()=>proximo();
$('g-virar').onclick=()=>{modo='extrato';abrir()};$('x-rec').onclick=()=>{modo='recibo';abrir()};

/* ---------- extrato: conferir antes de salvar ---------- */
var chX=o=>'x:'+norm(o).replace(/[^a-z ]/g,' ').split(/\\s+/).filter(t=>t.length>1).slice(0,5).join(' ');
var dias=(a,b)=>Math.abs(Math.round((new Date(a+'T12:00')-new Date(b+'T12:00'))/864e5));
function abreExt(r,nome,pos){
  // o que já existe só pode "gastar" um lançamento do extrato: dois cafés iguais no mesmo dia continuam sendo dois
  var usados={};
  var acha=(x,fn)=>{var o=D.g.find(g=>!usados[g.id]&&g.v===x.v&&(g.t==='e')===x.e&&fn(g));if(o)usados[o.id]=1;return o};
  var L=r.itens.map(i=>{var ap=D.ap[chX(i.o)]||{};return {d:i.d,v:Math.abs(i.v),e:i.v>0,n:ap.n||i.n,c:ap.c&&cats(i.v>0).indexOf(ap.c)>=0?ap.c:paraEmp(i.c,i.o+' '+i.n,i.v>0),o:i.o,q:i.q||'',p:i.p,gr:EMP?0:i.gr||0,id:i.id,duv:i.duv,fora:i.fora,ap:!!ap.n}});
  L.forEach(x=>{x.ja=acha(x,g=>g.i&&x.id?g.i===x.id&&g.d===x.d:g.i!==undefined&&g.d===x.d&&(g.z||'')===chX(x.o))});
  L.forEach(x=>{if(!x.ja)x.ja=acha(x,g=>g.i===undefined&&dias(g.d,x.d)<=3)});
  L.forEach(x=>{x.on=!x.ja&&!x.fora&&!x.duv});
  // lançamento que corresponde a uma conta em aberto dá baixa nela
  var usC={};L.forEach(x=>{if(x.ja)return;var k=casa(x,usC);if(k){usC[k.id]=1;x.ct=k.id;x.ctn=k.n;if(k.c!==OUT)x.c=k.c}});
  X={L:L,r:r,f:'',ab:-1,max:80};
  $('x-t').textContent='Confira antes de salvar'+pos;
  var av='',nd=L.filter(x=>x.duv).length,nj=L.filter(x=>x.ja).length,nf=L.filter(x=>x.fora&&!x.ja).length;
  if(r.conferido===true)av+='<p class="bom"><b>Conferido:</b> a soma dos lançamentos bate com o saldo do extrato.</p>';
  r.avisos.forEach(a=>av+='<p class="aviso">'+esc(a)+'</p>');
  if(r.conferido===null&&(r.foto||nd))av+='<p class="aviso">Não havia saldo para conferir a soma. Compare o total com o do banco antes de salvar.</p>';
  if(nd)av+='<p class="aviso">'+nd+(nd===1?' lançamento ficou em dúvida':' lançamentos ficaram em dúvida')+' entre gasto e entrada. Toque para dizer qual é.</p>';
  if(nj||nf)av+='<p class="note">Deixei desmarcados: '+[nj?nj+(nj===1?' já lançado':' já lançados'):'',nf?nf+' que não '+(nf===1?'é gasto novo':'são gastos novos')+' (fatura, transferência sua ou dinheiro guardado)':''].filter(Boolean).join(' e ')+'.</p>';
  $('x-av').innerHTML=av;mostra('ext');dExt();window.scrollTo(0,0)}
var FX=[['','Todos',()=>true],['g','Gastos',x=>!x.e],['e','Entradas',x=>x.e],['d','Em dúvida',x=>x.duv],['n','Desmarcados',x=>!x.on]];
function vis(){return X.L.map((x,i)=>[x,i]).filter(z=>FX.find(f=>f[0]===X.f)[2](z[0]))}
function tExt(){
  var M=X.L.filter(x=>x.on),g=M.filter(x=>!x.e),e=M.filter(x=>x.e);
  $('x-tot').innerHTML='<p><b>'+money(soma(g))+'</b>'+g.length+(g.length===1?' gasto':' gastos')+'</p><p><b>'+money(soma(e))+'</b>'+e.length+(e.length===1?' entrada':' entradas')+'</p>';
  document.querySelector('.fixo').hidden=X.ab>=0;$('x-salva').disabled=!M.length;$('x-salva').textContent=M.length?'Salvar '+M.length+(M.length===1?' lançamento':' lançamentos'):'Nada marcado';
  $('x-fil').innerHTML=FX.map(f=>{var n=X.L.filter(f[2]).length;return n||!f[0]?'<button type="button" data-fx="'+f[0]+'" aria-pressed="'+(X.f===f[0])+'">'+f[1]+' ('+n+')</button>':''}).join('');
  var v=vis(),tudo=v.length&&v.every(z=>z[0].on);$('x-todos').textContent=tudo?'Desmarcar estes':'Marcar estes';$('x-todos').dataset.v=tudo?'0':'1'}
function linX(x,i){
  var tg=x.ja?'Já lançado':x.ct&&!x.duv?'Dá baixa em: '+x.ctn:x.duv?'Gasto ou entrada?':x.fora?x.fora:'';
  return '<div class="li'+(x.on?'':' nao')+'" data-i="'+i+'"><label><input type="checkbox" data-ck aria-label="Salvar '+esc(x.n)+'"'+(x.on?' checked':'')+'></label><button class="ab" type="button" data-ab aria-expanded="'+(X.ab===i)+'"><b>'+esc(x.n)+'</b><small>'+fdate(x.d).slice(0,5)+' · <u>'+esc(x.c)+'</u>'+(x.obs||x.q?' · '+esc(x.obs||x.q):'')+'</small>'+(tg?'<span class="tg">'+esc(tg)+'</span>':'')+'</button><strong class="'+(x.e?'ent':'')+'">'+(x.e?'+ ':'')+money(x.v)+'</strong>'+
  (X.ab===i?'<div class="ed"><p class="note" style="margin-top:0">No banco: '+esc(x.o)+'</p>'+
    '<div class="f"><label for="e-n">Nome<span class="hint">O site lembra na próxima vez</span></label><input class="in" id="e-n" data-e="n" maxlength="80" value="'+esc(x.n)+'"></div>'+
    '<div class="f"><label for="e-o">O que foi<span class="hint">Opcional. Ex.: presente da Ana, tênis, ração</span></label><input class="in" id="e-o" data-e="obs" maxlength="200" value="'+esc(x.obs||'')+'"></div>'+
    '<div class="f"><label for="e-c">Categoria</label><select class="in" id="e-c" data-e="c">'+cats(x.e).map(c=>'<option'+(c===x.c?' selected':'')+'>'+c+'</option>').join('')+'</select></div>'+
    '<div class="f"><label for="e-t">Tipo</label><select class="in" id="e-t" data-e="e"><option value="g">Gasto</option><option value="e"'+(x.e?' selected':'')+'>Entrada</option></select></div>'+
    (x.ct?'<p class="note">Ao salvar, a conta "'+esc(x.ctn)+'" fica como '+(x.e?'recebida':'paga')+'.</p><button class="link" type="button" data-naoct>Não é esta conta</button><br>':'')+'<button class="btn" type="button" data-pronto>Pronto</button></div>':'')+'</div>'}
function dExt(){tExt();var v=vis();$('x-list').innerHTML=v.slice(0,X.max).map(z=>linX(z[0],z[1])).join('')+(v.length>X.max?'<button class="btn alt" type="button" id="x-mais">Mostrar mais ('+(v.length-X.max)+')</button>':'')}
$('g-ext').addEventListener('click',e=>{
  var b=e.target.closest('button');if(!b||!X)return;
  if(b.dataset.fx!==undefined){X.f=b.dataset.fx;X.ab=-1;X.max=80;dExt()}
  else if(b.id==='x-mais'){X.max+=200;dExt()}
  else if(b.id==='x-todos'){var on=b.dataset.v==='1';vis().forEach(z=>z[0].on=on);dExt()}
  else if(b.hasAttribute('data-ab')){var i=+b.closest('.li').dataset.i;X.ab=X.ab===i?-1:i;dExt()}
  else if(b.hasAttribute('data-naoct')){X.L[X.ab].ct='';dExt()}
  else if(b.hasAttribute('data-pronto')){var x=X.L[X.ab];x.on=true;x.duv=false;X.ab=-1;dExt()}
});
$('x-list').addEventListener('change',e=>{
  var t=e.target,x=X.L[+t.closest('.li').dataset.i];
  if(t.hasAttribute('data-ck')){x.on=t.checked;t.closest('.li').classList.toggle('nao',!x.on);tExt();return}
  if(t.dataset.e==='e'){x.e=t.value==='e';x.duv=false;x.c=x.e?(EMP?ENT[0]:'Outras entradas'):OUT;x.mc=1;x.ct='';dExt()}
  else if(t.dataset.e==='c'){x.c=t.value;x.mc=1;x.gr=0}});
$('x-list').addEventListener('input',e=>{var t=e.target,k=t.dataset.e;if(k==='n'||k==='obs'){var x=X.L[+t.closest('.li').dataset.i];x[k]=t.value;if(k==='n')x.mn=1}});
$('x-canc').onclick=()=>proximo();
var LOJA_VARIA=/^(Mercado Livre|Shopee|Amazon|AliExpress|Temu|Magazine Luiza|Americanas)$/;
$('x-salva').onclick=()=>{
  var M=X.L.filter(x=>x.on);if(!M.length)return;
  if(D.g.length+M.length>8000){toast('Limite de 8.000 lançamentos. Remova os antigos antes.');return}
  M.forEach(x=>{
    var n=(x.n||'').trim()||'Sem nome';
    var nid=uid();if(x.ct)baixa(D.ct.find(k=>k.id===x.ct),x.d,x.v,nid);
    D.g.push({id:nid,t:x.e?'e':undefined,v:x.v,d:x.d,n:n,c:x.c,p:x.p||'',o:(x.obs||'').trim()||x.q,gr:x.gr&&!x.e&&x.gr!==grCat(x.c)?x.gr:undefined,j:'',k:'',r:1,i:x.id||'',z:chX(x.o)});
    // aprende o que a pessoa corrigiu; em loja que vende de tudo a categoria muda a cada compra
    if(x.mn||x.mc){var a=D.ap[chX(x.o)]||{};a.n=n;if(x.mc&&!LOJA_VARIA.test(x.n))a.c=x.c;D.ap[chX(x.o)]=a}
  });
  save();toast(M.length+(M.length===1?' lançamento salvo':' lançamentos salvos'));
  var ult=M.map(x=>x.d).sort().pop().slice(0,7);proximo();
  if(!fila.length&&!arqAtual){go('res');$('r-mes').value=ult;rRes()}
};
function recebe(e){var L=[...e.target.files];e.target.value='';if(!L.length)return;$('g-err').textContent='';
  if(L.some(f=>f.size>25e6)){$('g-err').textContent='Um dos arquivos é grande demais. O limite é 25 MB.';return}
  if(L.length>40){$('g-err').textContent='Escolha até 40 de cada vez.';return}
  fila=L;nFila=L.length;edit='';proximo()}
$('g-cam').onclick=()=>$('f-cam').click();$('g-arq').onclick=()=>$('f-arq').click();$('f-cam').onchange=recebe;$('f-arq').onchange=recebe;
$('g-man').onclick=()=>{limpaFoto();lido=null;edit='';abreForm({d:today()},{},'Novo lançamento')};
$('g-canc').onclick=()=>{if(edit){edit='';limpaFoto();mostra('ini');go(volta)}else proximo()};
Object.keys(CAMPO).forEach(k=>$(CAMPO[k]).addEventListener('input',()=>{selo(k,'');$(CAMPO[k]).classList.remove('duvida')}));
$('g-salva').onclick=()=>{
  var v=num($('g-val').value),d=$('g-data').value,n=$('g-nome').value.trim(),m=$('g-msg');m.textContent='';
  if(!v){m.textContent='Informe o valor.';$('g-val').focus();return}
  if(!d){m.textContent='Informe a data.';$('g-data').focus();return}
  if(d>today()&&okF!==d){okF=d;m.textContent='Essa data ainda não chegou. Se for o vencimento de uma conta, toque em salvar de novo.';return}
  var ch=lido&&lido.chave||'',old=D.g.find(x=>x.id===edit),k=v+'|'+d+'|'+norm(n);
  var e=$('g-tipo').value==='e',dup=D.g.find(x=>x.id!==edit&&(x.t==='e')===e&&((ch&&x.k===ch)||(x.v===v&&x.d===d&&norm(x.n)===norm(n))||(!edit&&x.i!==undefined&&x.v===v&&dias(x.d,d)<=3)));
  if(dup&&ok2!==k){ok2=k;m.textContent='Parece repetido: já existe '+money(dup.v)+' em '+fdate(dup.d)+(dup.n?', '+dup.n:'')+'. Toque de novo se quiser salvar mesmo assim.';$('g-salva').textContent='Salvar mesmo assim';return}
  var o={id:edit||uid(),t:e?'e':undefined,v:v,d:d,n:n,c:$('g-cat').value,p:$('g-pag').value,o:$('g-obs').value.trim(),j:old?old.j:lido&&lido.cnpj||'',k:old?old.k:ch,r:old?old.r:lido?1:0};if(old&&old.i!==undefined){o.i=old.i;o.z=old.z}
  if(!EMP&&!e&&+$('g-gr').value!==grCat(o.c))o.gr=+$('g-gr').value;
  if(old)D.g[D.g.indexOf(old)]=o;else D.g.push(o);
  var ak=o.j||norm(n);if(ak&&!e)D.ap[ak]={n:n,c:o.c};
  var kc=!old&&casa({v:v,d:d,e:e},{});if(kc)baixa(kc,d,v,o.id);
  save();toast(kc?'Salvo. '+kc.n+(e?' recebida':' paga'):'Salvo');
  if(edit){edit='';mostra('ini');go(volta)}else proximo();
};
var item=x=>\`<div class="cr"><span>\${esc(x.n||'Sem nome')}</span><strong\${x.t==='e'?' style="color:#14663a"':''}>\${x.t==='e'?'+ ':''}\${money(x.v)}</strong><em>\${fdate(x.d)} · \${esc(x.c)}\${x.p?' · '+esc(x.p):''}\${x.o?' · '+esc(x.o):''}</em><div class="acts"><button class="act" data-ed="\${x.id}" type="button">Editar</button><button class="act del" data-rm="\${x.id}" type="button">Remover</button></div></div>\`;
function rUlt(){var L=D.g.slice(-3).reverse();$('g-ult').innerHTML=L.length?'<h2>Últimos lançados</h2>'+L.map(item).join(''):''}

/* ---------- lista e resumo ---------- */
function meses(){var s={};s[today().slice(0,7)]=1;D.g.forEach(x=>s[x.d.slice(0,7)]=1);return Object.keys(s).sort().reverse()}
function selMes(id,todos){var v=$(id).value,M=meses();$(id).innerHTML=(todos?'<option value="">Todos</option>':'')+M.map(m=>\`<option value="\${m}">\${mesN(m)}</option>\`).join('');$(id).value=v&&M.indexOf(v)>=0?v:$(id).dataset.ja?v:today().slice(0,7);$(id).dataset.ja=1;if($(id).selectedIndex<0)$(id).selectedIndex=todos?1:0}
function filtro(){var m=$('l-mes').value,c=$('l-cat').value,q=norm($('l-q').value),t=$('l-tipo').value;return D.g.filter(x=>(!t||(x.t==='e')===(t==='e'))&&(!m||x.d.slice(0,7)===m)&&(!c||x.c===c)&&(!q||norm(x.n+' '+x.o).indexOf(q)>=0)).sort((a,b)=>b.d.localeCompare(a.d))}
function dLis(){var L=filtro(),sg=soma(L.filter(x=>x.t!=='e')),se=soma(L.filter(x=>x.t==='e'));$('l-tot').innerHTML='<span>'+L.length+(L.length===1?' lançamento':' lançamentos')+'</span><strong>'+(se&&sg?'+ '+money(se)+'<br>− '+money(sg):money(se||sg))+'</strong>';$('l-list').innerHTML=L.slice(0,100).map(item).join('')+(L.length>100?'<p class="hint">Mostrando 100. Use os filtros para achar os outros.</p>':'');$('l-csv').hidden=!L.length}
function rLis(){selMes('l-mes',true);var c=$('l-cat').value;$('l-cat').innerHTML='<option value="">Todas</option>'+CAT.concat(ENT).map(x=>\`<option\${x===c?' selected':''}>\${x}</option>\`).join('');dLis()}
function rRes(){
  selMes('r-mes');if(EMP){rEmp();return}var m=$('r-mes').value,L=gastos().filter(x=>x.d.slice(0,7)===m),t=soma(L),en=soma(entradas().filter(x=>x.d.slice(0,7)===m)),so=en-t;
  var ant=new Date(+m.slice(0,4),+m.slice(5)-2,1),am=iso(ant).slice(0,7),ta=soma(gastos().filter(x=>x.d.slice(0,7)===am)),dif=t-ta;
  var maior=L.slice().sort((a,b)=>b.v-a.v)[0];
  $('r-ros').innerHTML=rosca(L);
  $('r-kpi').innerHTML=\`<div class="facts">\${en?\`<p class="gold"><strong>\${(so<0?'− ':'')+money(Math.abs(so))}</strong>\${so<0?'faltou':'sobrou'} em \${mesN(m)}</p><p><strong>\${money(en)}</strong>entrou</p><p><strong>\${money(t)}</strong>gastos</p>\`:\`<p class="gold"><strong>\${money(t)}</strong>em gastos em \${mesN(m)}</p>\`}<p><strong>\${L.length}</strong>\${L.length===1?'gasto lançado':'gastos lançados'}</p><p><strong>\${ta?(dif>0?'+':dif<0?'−':'')+money(Math.abs(dif)):'—'}</strong>comparado a \${MN[ant.getMonth()]}</p>\${maior?\`<p style="grid-column:span 2"><strong>\${money(maior.v)}</strong>maior gasto: \${esc(maior.n||maior.c)}</p>\`:''}</div>\`;
  var C=CAT.map(c=>[c,soma(L.filter(x=>x.c===c))]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]),mx=C.length?C[0][1]:1;
  $('r-cat').innerHTML=C.length?'<div class="bars">'+C.map(x=>\`<div class="hb w"><span>\${x[0]}</span><div><i style="width:\${x[1]/mx*100}%"></i></div><b>\${money(x[1])}<br><small style="font-weight:400;color:var(--muted)">\${Math.round(x[1]/t*100)}%</small></b></div>\`).join('')+'</div>':'<p class="hint">Nenhum gasto neste mês.</p>';
  var S=[];for(var i=5;i>=0;i--){var z=iso(new Date(+m.slice(0,4),+m.slice(5)-1-i,1)).slice(0,7);S.push([z,soma(gastos().filter(x=>x.d.slice(0,7)===z))])}
  var mm=Math.max.apply(null,S.map(x=>x[1]).concat([1]));
  $('r-6').innerHTML='<div class="bars">'+S.map(x=>\`<div class="hb"><span>\${MN[+x[0].slice(5)-1].slice(0,3)}</span><div><i style="width:\${x[1]/mm*100}%"></i></div><b>\${money(x[1])}</b></div>\`).join('')+'</div>';
  var F=PAG.map(p=>[p,soma(L.filter(x=>x.p===p))]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]);$('r-pag').innerHTML=F.length>1?'<h2>Por forma de pagamento</h2><div class="bars">'+F.map(x=>\`<div class="hb w"><span>\${x[0]}</span><div><i style="width:\${x[1]/F[0][1]*100}%"></i></div><b>\${money(x[1])}</b></div>\`).join('')+'</div>':'';
}
/* ---------- pessoal: orçamento pelo Método dos 4 Grupos ---------- */
var GR=[{n:'Gastos Essenciais',a:.5,b:.6,c:'#6a0a1e',d:'Moradia, alimentação, saúde, educação e contas fixas'},{n:'Qualidade de Vida',a:.2,b:.3,c:'#c76b83',d:'Lazer, bem-estar, cuidados pessoais e assinaturas'},{n:'Objetivos Financeiros',a:.15,b:.2,c:'#d3a266',d:'Reserva de emergência, cursos e projetos, quitação de dívidas'},{n:'Liberdade e Futuro',c:'#5b9276',d:'Investimentos, empreendedorismo e construção de ativos'}];
var GP={Compras:2,Assinaturas:2,Beleza:2,Roupas:2,Lazer:2,'Reserva de emergência':3,'Quitação de dívidas':3,Investimentos:4,Trabalho:4};
var grCat=c=>(D.cfg.gp||{})[c]||GP[c]||1,grDe=x=>x.gr||grCat(x.c);
// a renda vale do mês informado em diante, até mudar
function valeNo(mapa,m){var k=Object.keys(mapa||{}).filter(z=>z<=m).sort().pop();return k?mapa[k]:0}
var totG=L=>GR.map((g,i)=>soma(L.filter(x=>grDe(x)===i+1)));
function orcar(m){
  var L=gastos().filter(x=>x.d.slice(0,7)===m),T=totG(L),r=valeNo(D.cfg.rd,m),t=soma(L);
  var S=T.map((v,i)=>{var g=GR[i];if(i===3){var ex=Math.max(0,Math.round((r-T[0]-T[1]-T[2])*100)/100);return {v:v,lim:ex,st:v>0?'Recursos alocados':'Sem alocação no mês',cor:v>0?(v>ex+.004?'r':'v'):'a'}}
    var mi=Math.round(r*g.a*100)/100,li=Math.round(r*g.b*100)/100,st=v>li?'Acima da meta':v<mi?'Abaixo da meta':'Dentro da meta';return {v:v,min:mi,lim:li,st:st,cor:i<2?(v>li?'r':'v'):(v<mi?'a':'v')}});
  return {L:L,T:T,r:r,t:t,S:S,passou:[0,1].filter(i=>S[i].v>S[i].lim)}}
function veredito(o,m){
  var at=m===today().slice(0,7)?' até agora':'';
  if(o.t>o.r)return ['r','Gastou mais do que ganhou: passou '+money(o.t-o.r)+' da renda.'];
  if(o.passou.length)return ['r','Fora do orçamento em '+o.passou.map(i=>GR[i].n).join(' e ')+'.'];
  if(o.S[2].v<o.S[2].min)return ['a','Os gastos estão dentro do orçamento'+at+'. Faltam '+money(o.S[2].min-o.S[2].v)+' para os Objetivos Financeiros.'];
  return ['v','Você está atingindo o orçamento'+at+'.']}
function rOrc(){
  selMes('o-mes');var m=$('o-mes').value,o=orcar(m),en=soma(entradas().filter(x=>x.d.slice(0,7)===m));
  if(document.activeElement!==$('o-ren'))$('o-ren').value=o.r?o.r.toFixed(2).replace('.',','):'';
  $('o-usa').hidden=!en||en===o.r;$('o-usa').textContent='Usar o que entrou neste mês: '+money(en);$('o-usa').dataset.v=en;
  if(!o.r){$('o-ver').innerHTML='<p class="aviso">Informe a renda líquida do mês, o que cai na conta, para ver se está dentro do orçamento.</p>'}
  else{var v=veredito(o,m);$('o-ver').innerHTML='<p class="'+(v[0]==='v'?'bom':'aviso')+'"'+(v[0]==='r'?' style="background:#fbe3e7;color:#8d1a35"':'')+'><b>'+v[1]+'</b><br>Usou '+money(o.t)+' de '+money(o.r)+' ('+Math.round(o.t/o.r*100)+'%). '+(o.r>=o.t?'Sobram '+money(o.r-o.t)+'.':'')+'</p>'}
  $('o-gr').innerHTML=GR.map((g,i)=>{var s=o.S[i],pc=o.r?s.v/o.r:0,esc1=i===3?1:Math.max(g.b*1.25,pc),msg='';
    if(o.r){if(i<2)msg=s.v>s.lim?'Passou <b>'+money(s.v-s.lim)+'</b> do limite.':'Ainda pode usar <b>'+money(s.lim-s.v)+'</b> sem passar do limite.';
      else if(i===2)msg=s.v<s.min?'Faltam <b>'+money(s.min-s.v)+'</b> para chegar ao mínimo recomendado.':s.v>s.lim?'Separou mais do que o recomendado. Ótimo, se os outros grupos estiverem em dia.':'Está separando o recomendado.';
      else msg=s.v>s.lim+.004?'Investiu <b>'+money(s.v-s.lim)+'</b> a mais do que sobrou no mês.':s.lim-s.v>0?'Ainda há <b>'+money(s.lim-s.v)+'</b> livres para o seu futuro.':'Todo o excedente já tem destino.'}
    return '<div class="gp"><div class="tp"><h3><small>Grupo 0'+(i+1)+'</small>'+g.n+'</h3>'+(o.r?'<span class="st '+s.cor+'">'+s.st+'</span>':'')+'</div><p class="vl">'+money(s.v)+(o.r?' <small>'+Math.round(pc*100)+'% da renda</small>':'')+'</p>'+(o.r?'<div class="tr" style="--c:'+g.c+'">'+(i<3?'<u style="left:'+g.a/esc1*100+'%;width:'+(g.b-g.a)/esc1*100+'%"></u>':'')+'<i style="width:'+Math.min(100,(i===3?(s.lim?s.v/s.lim:s.v?1:0):pc/esc1)*100)+'%"></i></div>':'')+'<p style="color:var(--muted)">'+(i<3?'Recomendado: '+g.a*100+'% a '+g.b*100+'%'+(o.r?', de '+money(s.min)+' a '+money(s.lim):''):'Recomendado: o que sobrar'+(o.r?', '+money(s.lim):''))+'</p>'+(msg?'<p>'+msg+'</p>':'')+'</div>'}).join('');
  $('o-cat').innerHTML=CAT.map((c,i)=>'<div class="f"><label for="oc'+i+'">'+c+'</label><select class="in" id="oc'+i+'" data-oc="'+c+'">'+GR.map((g,k)=>'<option value="'+(k+1)+'"'+(k+1===grCat(c)?' selected':'')+'>'+g.n+'</option>').join('')+'</select></div>').join('')}
function rosca(L){
  var T=totG(L),t=T.reduce((a,b)=>a+Math.round(b*100),0)/100;if(!t)return '';
  var r=44,C=2*Math.PI*r,p=0,m=$('r-mes').value,o=orcar(m),v=o.r?veredito(o,m):null;
  return '<h2>Principais modalidades</h2><div class="ros"><svg viewBox="0 0 120 120" role="img" aria-label="'+GR.map((g,i)=>g.n+' '+Math.round(T[i]/t*100)+'%').join(', ')+'"><g transform="rotate(-90 60 60)" fill="none" stroke-width="20">'+GR.map((g,i)=>{var q=T[i]/t,x=q?'<circle cx="60" cy="60" r="'+r+'" stroke="'+g.c+'" stroke-dasharray="'+Math.max(.5,q*C-(q<1?1.5:0))+' '+C+'" stroke-dashoffset="'+(-p*C)+'"/>':'';p+=q;return x}).join('')+'</g></svg><ul>'+GR.map((g,i)=>'<li style="--c:'+g.c+'"><b>'+Math.round(T[i]/t*100)+'%</b>'+g.n+'<br>'+money(T[i])+'</li>').join('')+'</ul></div>'+(v?'<p class="'+(v[0]==='v'?'bom':'aviso')+'">'+v[1]+'</p>':'')+'<button class="link" type="button" data-ir="orc">'+(v?'Ver o orçamento':'Definir a renda e ver o orçamento')+'</button>'}
if(!EMP){
  $('o-mes').addEventListener('change',rOrc);
  var gravaR=v=>{var m=$('o-mes').value;D.cfg.rd=D.cfg.rd||{};if(v)D.cfg.rd[m]=v;else delete D.cfg.rd[m];save();rOrc()};
  $('o-ren').addEventListener('change',()=>gravaR(num($('o-ren').value)));
  $('o-ren').addEventListener('keydown',e=>{if(e.key==='Enter')$('o-ren').blur()});
  $('o-usa').onclick=()=>gravaR(+$('o-usa').dataset.v);
  $('o-cat').addEventListener('change',e=>{D.cfg.gp=D.cfg.gp||{};D.cfg.gp[e.target.dataset.oc]=+e.target.value;save();var f=e.target.id;rOrc();$(f).focus()});
}

/* ---------- empresa: lucro do mês ---------- */
function dre(m){
  var L=D.g.filter(x=>x.d.slice(0,7)===m),s=(e,cs)=>soma(L.filter(x=>(x.t==='e')===e&&cs.indexOf(x.c)>=0));
  var o={L:L,fat:s(true,[ENT[0]]),out:s(true,['Rendimentos','Estornos','Outras entradas']),ap:s(true,['Dinheiro que coloquei']),imp:s(false,['Impostos']),cus:s(false,VAR),fix:s(false,FIX),ret:s(false,[RET]),inv:s(false,[INV])};
  o.luc=Math.round((o.fat+o.out-o.imp-o.cus-o.fix)*100)/100;return o}
var sg=n=>(n<0?'− ':'')+money(Math.abs(n));
function rEmp(){
  var m=$('r-mes').value,o=dre(m),am=iso(new Date(+m.slice(0,4),+m.slice(5)-2,1)).slice(0,7),a=dre(am),mg=o.fat?o.luc/o.fat*100:0,df=o.fat-a.fat;
  $('r-kpi').innerHTML='<div class="facts" style="grid-template-columns:repeat(2,minmax(0,1fr))"><p class="gold" style="grid-column:1/-1"><strong>'+sg(o.luc)+'</strong>'+(o.luc<0?'de prejuízo':'de lucro')+' em '+mesN(m)+'</p><p><strong>'+money(o.fat)+'</strong>vendas e serviços</p><p><strong>'+(o.fat?Math.round(mg)+'%':'—')+'</strong>de lucro sobre as vendas</p></div>';
  var h='<div class="dre"><p class="t"><span>Vendas e serviços'+(a.fat?'<small>'+(df>=0?'+ ':'− ')+money(Math.abs(df))+' comparado a '+MN[+am.slice(5)-1]+'</small>':'')+'</span><b>'+money(o.fat)+'</b></p>'+(o.out?'<p><span>Outras entradas</span><b>+ '+money(o.out)+'</b></p>':'')+'<p><span>Custos das vendas<small>Mercadoria, material, taxas, comissão, frete</small></span><b>− '+money(o.cus)+'</b></p><p><span>Impostos</span><b>− '+money(o.imp)+'</b></p><p><span>Despesas do mês<small>Equipe, aluguel, sistemas, marketing</small></span><b>− '+money(o.fix)+'</b></p><p class="t"><span>'+(o.luc<0?'Prejuízo':'Lucro')+'</span><b>'+sg(o.luc)+'</b></p></div>';
  if(o.ret||o.inv||o.ap){var f=Math.round((o.luc-o.ret-o.inv+o.ap)*100)/100;h+='<div class="dre">'+(o.ret?'<p><span>Retirada pessoal</span><b>− '+money(o.ret)+'</b></p>':'')+(o.inv?'<p><span>Investimentos</span><b>− '+money(o.inv)+'</b></p>':'')+(o.ap?'<p><span>Dinheiro que você colocou</span><b>+ '+money(o.ap)+'</b></p>':'')+'<p class="t"><span>'+(f<0?'Faltou no caixa':'Ficou na empresa')+'</span><b>'+sg(f)+'</b></p></div>';if(o.ret>o.luc)h+='<p class="aviso">A retirada pessoal foi maior que o lucro do mês.</p>'}
  if(o.fat){var pv=D.cfg.imp==='v',vr=o.cus+(pv?o.imp:0),fx=o.fix+(pv?0:o.imp);
    h+='<h2>Quanto vender para empatar</h2>';
    if(vr>=o.fat)h+='<p class="aviso">Os custos das vendas estão iguais ou maiores que as próprias vendas. Vale rever os preços.</p>';
    else if(!fx)h+='<p class="note">Lance as despesas do mês (aluguel, equipe, sistemas) para ver este número.</p>';
    else{var pe=fx/(1-vr/o.fat),ft=pe-o.fat;h+='<p class="'+(ft>0.005?'aviso':'bom')+'">Com os custos deste mês, a empresa empata vendendo <b>'+money(Math.ceil(pe*100-1e-6)/100)+'</b>. '+(ft>0.005?'Faltam <b>'+money(ft)+'</b>.':'Você já passou <b>'+money(-ft)+'</b> desse ponto.')+'</p>'}
    h+='<div class="f"><label for="r-imp">Seu imposto é</label><select id="r-imp" class="in"><option value="f">Valor fixo por mês (MEI)</option><option value="v"'+(pv?' selected':'')+'>Porcentagem das vendas</option></select></div>'}
  h=metaH(m,o)+h;
  h+='<p class="note">Conta a data em que o dinheiro entrou ou saiu. É para acompanhar o negócio e não substitui a contabilidade.</p>';
  $('r-emp').innerHTML=h;var ri=$('r-imp');if(ri)ri.onchange=()=>{D.cfg.imp=ri.value;save();rEmp()};
  var rm=$('r-meta');rm.onchange=()=>{var v=num(rm.value);D.cfg.mt=D.cfg.mt||{};if(v)D.cfg.mt[m]=v;else delete D.cfg.mt[m];save();setTimeout(rEmp,0)};rm.onkeydown=e=>{if(e.key==='Enter')rm.blur()};
  var G=o.L.filter(x=>x.t!=='e'),t=soma(G),C=CAT.map(c=>[c,soma(G.filter(x=>x.c===c))]).filter(x=>x[1]).sort((x,y)=>y[1]-x[1]),mx=C.length?C[0][1]:1;
  $('r-cat').innerHTML=C.length?'<div class="bars">'+C.map(x=>'<div class="hb w"><span>'+x[0]+'</span><div><i style="width:'+x[1]/mx*100+'%"></i></div><b>'+money(x[1])+'<br><small style="font-weight:400;color:var(--muted)">'+Math.round(x[1]/t*100)+'%</small></b></div>').join('')+'</div>':'<p class="hint">Nenhum gasto neste mês.</p>';
  $('r-6t').textContent='Lucro dos últimos 6 meses';var S=[];for(var i=5;i>=0;i--){var z=iso(new Date(+m.slice(0,4),+m.slice(5)-1-i,1)).slice(0,7);S.push([z,dre(z).luc])}
  var mm=Math.max.apply(null,S.map(x=>Math.abs(x[1])).concat([1]));
  $('r-6').innerHTML='<div class="bars">'+S.map(x=>'<div class="hb"><span>'+MN[+x[0].slice(5)-1].slice(0,3)+'</span><div><i style="width:'+Math.abs(x[1])/mm*100+'%'+(x[1]<0?';background:#d08a2c':'')+'"></i></div><b>'+sg(x[1])+'</b></div>').join('')+'</div>';
}

// meta de faturamento x faturamento real
function metaH(m,o){
  var mt=valeNo(D.cfg.mt,m),h='<h2>Faturamento: meta e real</h2><div class="gp" style="margin-top:0"><div class="f" style="margin-top:0"><label for="r-meta">Meta de '+mesN(m)+'</label><input id="r-meta" class="in" inputmode="decimal" placeholder="0,00" autocomplete="off" value="'+(mt?mt.toFixed(2).replace('.',','):'')+'"></div>';
  if(!mt)return h+'<p style="color:var(--muted)">Informe quanto quer faturar no mês. A meta vale para os próximos meses até você mudar.</p></div>';
  var pc=o.fat/mt,ft=Math.round((mt-o.fat)*100)/100,cm=today().slice(0,7),msg;
  if(ft<=0)msg='<b>Meta atingida.</b>'+(ft<0?' Passou '+money(-ft)+'.':'');
  else if(m===cm){var hj=new Date(),r=new Date(hj.getFullYear(),hj.getMonth()+1,0).getDate()-hj.getDate()+1;msg='Faltam <b>'+money(ft)+'</b>. Dá '+money(Math.ceil(ft/r*100)/100)+' por dia nos '+(r===1?'próximos 1 dia, contando hoje.':'próximos '+r+' dias, contando hoje.');if(r===1)msg='Faltam <b>'+money(ft)+'</b> e hoje é o último dia do mês.'}
  else msg=m<cm?'Ficou <b>'+money(ft)+'</b> abaixo da meta.':'Faltam <b>'+money(ft)+'</b>.';
  h+='<div class="tp" style="margin-top:14px"><p class="vl" style="margin:0">'+money(o.fat)+' <small>faturamento real</small></p><span class="st '+(ft<=0?'v':m<cm?'r':'a')+'">'+Math.floor(pc*100)+'% da meta</span></div><div class="tr" style="--c:'+(ft<=0?'#3f8a62':'#8c1531')+'"><i style="width:'+Math.min(100,pc*100)+'%"></i></div><p>'+msg+'</p>';
  var S=[];for(var i=5;i>=0;i--){var z=iso(new Date(+m.slice(0,4),+m.slice(5)-1-i,1)).slice(0,7);S.push([z,valeNo(D.cfg.mt,z),dre(z).fat])}
  S=S.filter(x=>x[1]||x[2]);var mx=Math.max.apply(null,S.map(x=>Math.max(x[1],x[2])));
  if(S.length>1)h+='<p style="margin-top:16px;font-weight:700">Últimos meses</p>'+S.map(x=>'<div class="par"><span>'+MN[+x[0].slice(5)-1].slice(0,3)+'</span><div><i style="width:'+x[2]/mx*100+'%;background:'+(x[1]&&x[2]>=x[1]?'#3f8a62':'#8c1531')+'"></i></div><div><i style="width:'+x[1]/mx*100+'%;background:#dcbb9d"></i></div><b>'+money(x[2])+'<br><small style="font-weight:400;color:var(--muted)">'+(x[1]?'meta '+money(x[1]):'sem meta')+'</small></b></div>').join('');
  return h+'</div>'}

/* ---------- empresa: objetivos financeiros ---------- */
var OB={exp:['Expansão','Ex.: abrir a segunda unidade'],mob:['Compra de mobiliário ou equipamento','Ex.: cadeiras novas'],div:['Resolver dívidas','Ex.: empréstimo do banco'],res:['Reserva de emergência','Reserva de emergência'],out:['Outro','Ex.: curso, reforma, estoque']};
var edB='',apB='';
var junto=b=>Math.round((b.tem+soma(b.ap))*100)/100;
var nMes=d=>{var h=today();return Math.max(1,(+d.slice(0,4)-+h.slice(0,4))*12+(+d.slice(5,7)-+h.slice(5,7))+(+d.slice(8)>=+h.slice(8)?0:-1)+(d.slice(8)===h.slice(8)?0:1))};
// média dos últimos meses fechados que têm lançamento (até 3); sem nenhum, usa o mês atual
function media(){
  var M=[],a=today().slice(0,7);for(var i=1;i<=12&&M.length<3;i++){var z=iso(new Date(+a.slice(0,4),+a.slice(5)-1-i,1)).slice(0,7),o=dre(z);if(o.L.length)M.push(o)}
  if(!M.length){var t=dre(a);if(t.L.length)M=[t]}
  return {n:M.length,sobra:M.length?M.reduce((s,o)=>s+o.luc-o.ret,0)/M.length:0,desp:M.length?M.reduce((s,o)=>s+o.fix+o.imp,0)/M.length:0}}
function ritmo(b){
  var j=junto(b),f=Math.round((b.alvo-j)*100)/100,h=today();if(f<=0)return {j:j,f:0,st:b.t==='div'?'Dívida resolvida':'Alcançado',cor:'v',mes:0};
  if(b.prazo<h)return {j:j,f:f,st:'Prazo vencido',cor:'r',mes:f};
  var tot=Math.max(1,dias(b.cr,b.prazo)),ate=Math.min(1,dias(b.cr,h)/tot),esp=b.tem+(b.alvo-b.tem)*ate,ok=j+.01>=esp-(b.alvo-b.tem)*(31/tot);
  return {j:j,f:f,st:ok?'No ritmo':'Abaixo do ritmo',cor:ok?'v':'a',mes:Math.ceil(f/nMes(b.prazo)*100)/100}}
function abreB(b){
  edB=b?b.id:'';$('b-t').textContent=b?'Editando '+b.n:'Novo objetivo';$('b-tipo').innerHTML=Object.keys(OB).map(k=>'<option value="'+k+'"'+(b&&b.t===k?' selected':'')+'>'+OB[k][0]+'</option>').join('');
  $('b-nome').value=b?b.n:'';$('b-alvo').value=b?b.alvo.toFixed(2).replace('.',','):'';$('b-tem').value=b&&b.tem?b.tem.toFixed(2).replace('.',','):'';$('b-prazo').value=b?b.prazo:'';$('b-msg').textContent='';tipoB()}
function tipoB(){
  var t=$('b-tipo').value,d=t==='div';$('b-nome').placeholder=OB[t][1];$('b-alvo-l').textContent=d?'Valor total da dívida':'Valor do objetivo';$('b-tem-l').textContent=d?'Já paguei':'Já tenho';
  var m=media(),h='';if(t==='res'){h=m.desp>0?'<p class="note">Suas despesas ficam em '+money(m.desp)+' por mês. Uma reserva comum cobre de 3 a 6 meses:</p><div class="acts">'+[3,6].map(n=>'<button class="act" type="button" data-sug="'+(Math.ceil(m.desp*n/10)*10)+'">'+n+' meses: '+money(Math.ceil(m.desp*n/10)*10)+'</button>').join('')+'</div>':'<p class="note">Uma reserva comum cobre de 3 a 6 meses de despesas. Lance as despesas da empresa e o valor aparece aqui.</p>'}
  $('b-sug').innerHTML=h;prevB()}
function prevB(){var a=num($('b-alvo').value),t=num($('b-tem').value),p=$('b-prazo').value;$('b-prev').textContent=a&&p&&p>today()&&a>t?($('b-tipo').value==='div'?'Vai precisar pagar ':'Vai precisar guardar ')+money(Math.ceil((a-t)/nMes(p)*100)/100)+' por mês.':''}
function rObj(){
  if(!$('b-tipo').options.length)abreB(null);
  var O=(D.ob=D.ob||[]).slice().sort((a,b)=>(junto(a)>=a.alvo)-(junto(b)>=b.alvo)||a.prazo.localeCompare(b.prazo)),at=O.filter(b=>junto(b)<b.alvo),pm=at.reduce((s,b)=>s+ritmo(b).mes,0),m=media();
  var h='';if(at.length){h='<div class="tot"><p><b>'+money(pm)+'</b>por mês para '+(at.length===1?'o objetivo':'os '+at.length+' objetivos')+'</p><p><b>'+(m.n?sg(m.sobra):'—')+'</b>sobra por mês, em média</p></div>';
    if(!m.n)h+='<p class="note">Lance as vendas e despesas da empresa para saber se os objetivos cabem no caixa.</p>';
    else if(m.sobra>=pm)h+='<p class="bom"><b>Cabe no caixa.</b> A empresa sobra o suficiente para os objetivos no prazo.</p>';
    else h+='<p class="aviso"><b>Ainda não cabe no caixa.</b> '+(m.sobra>0?'Faltam '+money(pm-m.sobra)+' por mês. ':'A empresa não está sobrando dinheiro. ')+'Aumente o prazo, escolha uma prioridade ou reveja custos e vendas.</p>'}
  $('b-res').innerHTML=h;
  $('b-list').innerHTML=O.map(b=>{var r=ritmo(b),d=b.t==='div',pc=Math.min(100,r.j/b.alvo*100);
    return '<div class="gp"><div class="tp"><h3><small>'+OB[b.t][0]+'</small>'+esc(b.n)+'</h3><span class="st '+r.cor+'">'+r.st+'</span></div><p class="vl">'+money(r.j)+' <small>de '+money(b.alvo)+(d?' já pagos':'')+'</small></p><div class="tr" style="--c:'+(r.f?'#8c1531':'#3f8a62')+'"><i style="width:'+pc+'%"></i></div>'+
    '<p>'+(r.f?(r.st==='Prazo vencido'?'Faltam <b>'+money(r.f)+'</b>. O prazo era '+fdate(b.prazo)+': toque em Editar para definir outro.':'Faltam <b>'+money(r.f)+'</b> até '+fdate(b.prazo)+'. '+(d?'Pague ':'Guarde ')+'<b>'+money(r.mes)+'</b> por mês.'):Math.floor(pc)+'% concluído.')+'</p>'+
    (apB===b.id?'<div class="pair"><div class="f"><label for="ap-v">'+(d?'Quanto pagou':'Quanto guardou')+'</label><input id="ap-v" class="in" inputmode="decimal" placeholder="0,00" autocomplete="off"></div><div class="f"><label for="ap-d">Data</label><input id="ap-d" type="date" class="in" max="'+today()+'" value="'+today()+'"></div></div><button class="btn" type="button" data-b="ok" data-id="'+b.id+'">Confirmar</button>':'')+
    '<div class="acts">'+(r.f?'<button class="act main" type="button" data-b="ap" data-id="'+b.id+'">'+(d?'Registrar pagamento':'Guardei dinheiro')+'</button>':'')+'<button class="act" type="button" data-b="ed" data-id="'+b.id+'">Editar</button><button class="act del" type="button" data-b="rm" data-id="'+b.id+'">Remover</button></div>'+
    (b.ap.length?'<details><summary>Histórico ('+b.ap.length+')</summary>'+b.ap.slice().reverse().map(a=>'<p style="display:flex;justify-content:space-between;align-items:center;margin:0"><span>'+fdate(a.d)+' · <b>'+money(a.v)+'</b></span><button class="act del" type="button" data-b="ra" data-id="'+b.id+'" data-a="'+a.id+'">Remover</button></p>').join('')+'</details>':'')+'</div>'}).join('')||'<p class="hint" style="margin-top:16px">Nenhum objetivo ainda. Comece pelo mais importante: resolver uma dívida, montar a reserva, comprar um equipamento ou expandir.</p>';
  if(O.length)$('b-list').innerHTML+='<p class="note">O que você registra aqui só acompanha o objetivo. Para entrar no lucro e no caixa, lance também em Lançar ou pelo extrato.</p>'}
if(EMP){
  $('b-tipo').addEventListener('change',tipoB);['b-alvo','b-tem','b-prazo'].forEach(i=>$(i).addEventListener('input',prevB));
  $('b-sug').addEventListener('click',e=>{var b=e.target.closest('[data-sug]');if(b){$('b-alvo').value=(+b.dataset.sug).toFixed(2).replace('.',',');prevB()}});
  $('b-new').addEventListener('toggle',()=>{if($('b-new').open){if(!edB)tipoB()}else if(edB)abreB(null)});
  $('b-salva').onclick=()=>{
    var t=$('b-tipo').value,n=$('b-nome').value.trim()||(t==='out'?'':OB[t][0]),a=num($('b-alvo').value),j=num($('b-tem').value),p=$('b-prazo').value,m=$('b-msg');
    if(!n){m.textContent='Dê um nome ao objetivo.';return}if(!a){m.textContent='Informe o valor.';return}if(j>=a){m.textContent='O que você já tem é igual ou maior que o objetivo. Confira os valores.';return}if(!p||p<=today()){m.textContent='Escolha uma data no futuro.';return}
    var v={t:t,n:n,alvo:a,tem:j,prazo:p},o=edB&&D.ob.find(z=>z.id===edB);
    if(o)Object.assign(o,v);else D.ob.push(Object.assign({id:uid(),cr:today(),ap:[]},v));
    save();toast('Objetivo salvo');abreB(null);$('b-new').open=false;rObj()};
  $('b-list').addEventListener('click',e=>{
    var x=e.target.closest('[data-b]');if(!x)return;var b=D.ob.find(z=>z.id===x.dataset.id),k=x.dataset.b;if(!b)return;
    if(k==='ap'){apB=apB===b.id?'':b.id;rObj();if(apB)$('ap-v').focus();return}
    if(k==='ed'){abreB(b);$('b-new').open=true;window.scrollTo(0,0);return}
    if(k==='ok'){var v=num($('ap-v').value),d=$('ap-d').value;if(!v||!d||d>today()){toast('Confira o valor e a data');return}b.ap.push({id:uid(),d:d,v:v});b.ap.sort((p,q)=>p.d.localeCompare(q.d));apB='';save();toast(junto(b)>=b.alvo?(b.t==='div'?'Dívida resolvida!':'Objetivo alcançado!'):'Registrado');rObj();return}
    if(x.dataset.arm!=='1'){x.dataset.arm='1';x.textContent='Confirmar remoção';setTimeout(()=>{x.dataset.arm='';x.textContent='Remover'},3000);return}
    if(k==='ra')b.ap=b.ap.filter(z=>z.id!==x.dataset.a);else D.ob=D.ob.filter(z=>z.id!==b.id);
    save();rObj()});
}

/* ---------- empresa: contas a pagar e a receber ---------- */
var maisMes=(d,n,dia)=>{var p=d.split('-').map(Number),u=new Date(p[0],p[1]-1+n+1,0);return iso(new Date(u.getFullYear(),u.getMonth(),Math.min(dia||p[2],u.getDate())))};
function casa(x,us){return EMP?D.ct.filter(k=>!k.ok&&!us[k.id]&&(k.t==='e')===x.e&&k.v===x.v&&dias(k.d,x.d)<=10).sort((a,b)=>dias(a.d,x.d)-dias(b.d,x.d))[0]:null}
function baixa(k,d,v,lid){if(!k||k.ok)return;k.ok=d;k.vp=v;k.lid=lid;if(k.rep){var nx={id:uid(),t:k.t,n:k.n,v:k.v,d:maisMes(k.d,1,k.dia),dia:k.dia,c:k.c,rep:1};k.nx=nx.id;D.ct.push(nx)}}
var edC='',pgC='';
function catC(c){var e=$('c-tipo').value==='e';$('c-cat').innerHTML=cats(e).map(x=>'<option'+(x===(cats(e).indexOf(c)>=0?c:e?ENT[0]:OUT)?' selected':'')+'>'+x+'</option>').join('');$('c-nome-l').textContent=e?'Quem vai pagar':'Conta';$('c-nome').placeholder=e?'Ex.: Cliente Helena':'Ex.: Aluguel da sala'}
function abreC(k){edC=k?k.id:'';$('c-t').textContent=k?'Editando '+k.n:'Nova conta';seg('c-tipo',k&&k.t==='e'?'e':'g');catC(k&&k.c);$('c-nome').value=k?k.n:'';$('c-val').value=k?k.v.toFixed(2).replace('.',','):'';$('c-data').value=k?k.d:'';$('c-rep').innerHTML='<option value="0">Só uma vez</option><option value="m">Todo mês</option>'+[2,3,4,5,6,8,10,12].map(n=>'<option value="'+n+'">Em '+n+' parcelas deste valor</option>').join('');$('c-rep').value=k&&k.rep?'m':'0';[].forEach.call($('c-rep').options,o=>o.hidden=!!k&&+o.value>1);$('c-msg').textContent=''}
function rCon(){
  if(!$('c-rep').options.length)abreC(null);
  var h=today(),l7=iso(new Date(Date.now()+7*864e5)),l30=iso(new Date(Date.now()+30*864e5)),A=D.ct.filter(k=>!k.ok).sort((a,b)=>a.d.localeCompare(b.d)),t=e=>A.filter(k=>(k.t==='e')===e&&k.d<=l30);
  $('c-tot').innerHTML='<p><b>'+money(soma(t(false)))+'</b>a pagar em 30 dias</p><p><b>'+money(soma(t(true)))+'</b>a receber em 30 dias</p>';
  var linha=k=>'<div class="cr"><span>'+esc(k.n)+'</span><strong'+(k.t==='e'?' style="color:#14663a"':'')+'>'+(k.t==='e'?'+ ':'')+money(k.ok?k.vp:k.v)+'</strong><em>'+(k.ok?(k.t==='e'?'Recebida ':'Paga ')+fdate(k.ok):(k.d<h?'Venceu ':k.d===h?'Vence hoje, ':'Vence ')+fdate(k.d))+(k.rep?' · todo mês':k.q?' · '+k.q:'')+' · '+esc(k.c)+'</em>'+(pgC===k.id?'<div class="reg" style="margin-top:12px"><div class="pair"><div class="f"><label for="k-v">Valor</label><input id="k-v" class="in" inputmode="decimal" value="'+k.v.toFixed(2).replace('.',',')+'"></div><div class="f"><label for="k-d">Data</label><input id="k-d" class="in" type="date" max="'+h+'" value="'+h+'"></div></div><button class="btn" type="button" data-k="ok" data-id="'+k.id+'">Confirmar</button></div>':'')+'<div class="acts">'+(k.ok?'<button class="act" type="button" data-k="un" data-id="'+k.id+'">Desfazer</button>':'<button class="act main" type="button" data-k="pg" data-id="'+k.id+'">'+(k.t==='e'?'Recebi':'Paguei')+'</button><button class="act" type="button" data-k="ed" data-id="'+k.id+'">Editar</button><button class="act del" type="button" data-k="rm" data-id="'+k.id+'">Remover</button>')+'</div></div>';
  var G=[['Atrasadas',A.filter(k=>k.d<h)],['Próximos 7 dias',A.filter(k=>k.d>=h&&k.d<=l7)],['Depois',A.filter(k=>k.d>l7)]],P=D.ct.filter(k=>k.ok&&k.ok.slice(0,7)===h.slice(0,7)).sort((a,b)=>b.ok.localeCompare(a.ok));
  $('c-list').innerHTML=G.filter(g=>g[1].length).map(g=>'<h2>'+g[0]+'</h2>'+g[1].slice(0,60).map(linha).join('')).join('')+(P.length?'<details><summary>Resolvidas neste mês ('+P.length+')</summary>'+P.map(linha).join('')+'</details>':'')||'<p class="hint" style="margin-top:16px">Nenhuma conta ainda. Cadastre o aluguel, o contador, os boletos e o que os clientes têm para pagar.</p>';
}
if(EMP){
  // sugere a categoria pelo nome, até a pessoa escolher outra
  var catM=false;$('c-cat').addEventListener('change',()=>catM=true);$('c-new').addEventListener('toggle',()=>catM=!!edC);
  $('c-nome').addEventListener('input',()=>{if(!catM&&$('c-tipo').value!=='e')$('c-cat').value=paraEmp('Outros',$('c-nome').value,false)});
  $('c-tipo').addEventListener('change',()=>catC($('c-cat').value));
  $('c-new').addEventListener('toggle',()=>{if(!$('c-new').open&&edC)abreC(null)});
  $('c-salva').onclick=()=>{
    var n=$('c-nome').value.trim(),v=num($('c-val').value),d=$('c-data').value,r=$('c-rep').value,m=$('c-msg');
    if(!n){m.textContent='Diga de que é a conta.';return}if(!v){m.textContent='Informe o valor.';return}if(!d){m.textContent='Informe o vencimento.';return}
    var b={t:$('c-tipo').value==='e'?'e':undefined,n:n,v:v,c:$('c-cat').value,d:d,dia:+d.slice(8),rep:r==='m'?1:0};
    if(edC)Object.assign(D.ct.find(k=>k.id===edC),b);
    else{var q=+r>1?+r:1;for(var i=0;i<q;i++)D.ct.push(Object.assign({id:uid(),q:q>1?'parcela '+(i+1)+' de '+q:''},b,{d:maisMes(d,i,+d.slice(8))}))}
    save();toast('Conta salva');abreC(null);$('c-new').open=false;rCon()};
  $('c-list').addEventListener('click',e=>{
    var b=e.target.closest('[data-k]');if(!b)return;var k=D.ct.find(z=>z.id===b.dataset.id),a=b.dataset.k;if(!k)return;
    if(a==='pg'){pgC=pgC===k.id?'':k.id;rCon();return}
    if(a==='ed'){abreC(k);$('c-new').open=true;window.scrollTo(0,0);return}
    if(a==='ok'){var v=num($('k-v').value),d=$('k-d').value;if(!v||!d||d>today()){toast('Confira o valor e a data');return}
      // se o pagamento já tinha sido lançado pelo extrato ou recibo, só liga os dois
      var us={};D.ct.forEach(z=>{if(z.lid)us[z.lid]=1});var g=D.g.find(z=>!us[z.id]&&z.v===v&&(z.t==='e')===(k.t==='e')&&dias(z.d,d)<=3),id=g?g.id:uid();
      if(!g)D.g.push({id:id,t:k.t,v:v,d:d,n:k.n,c:k.c,p:'',o:k.q||'',j:'',k:'',r:0});
      baixa(k,d,v,id);k.cri=!g;pgC='';save();toast(g?'Já estava lançado: só dei baixa':k.t==='e'?'Recebimento lançado':'Pagamento lançado');rCon();return}
    if(a==='un'){if(k.cri)D.g=D.g.filter(z=>z.id!==k.lid);if(k.nx)D.ct=D.ct.filter(z=>z.id!==k.nx||z.ok);['ok','vp','lid','nx','cri'].forEach(z=>delete k[z]);save();rCon();return}
    if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Confirmar remoção';setTimeout(()=>{b.dataset.arm='';b.textContent='Remover'},3000);return}
    D.ct=D.ct.filter(z=>z.id!==k.id);save();rCon()});
  document.title='Finanças da empresa';
  document.querySelector('label[for="g-obs"] .hint').textContent='Opcional. Ex.: nome da cliente, produto, serviço';
  $('g-nome').placeholder='Ex.: Distribuidora Silva';
  document.querySelector('#v-lan .sub').textContent='Mande o recibo, a nota ou o extrato da empresa. O site lê e você só confere.';
}
var R={lan:rUlt,lis:rLis,con:rCon,orc:()=>rOrc(),obj:()=>rObj(),res:rRes};
function go(v){TABS.forEach(k=>{$('v-'+k).hidden=k!==v;$('t-'+k).setAttribute('aria-current',String(k===v))});window.scrollTo(0,0);R[v]()}
TABS.forEach(k=>$('t-'+k).onclick=()=>go(k));
$('l-tipo').addEventListener('change',dLis);['l-mes','l-cat','l-q'].forEach(i=>$(i).addEventListener('input',dLis));$('r-mes').addEventListener('change',rRes);
$('l-csv').onclick=()=>DAY_STORE.download(EMP?'financas-empresa.csv':'gastos.csv',csv([['tipo','data','onde','categoria',EMP?'tipo_de_custo':'grupo','valor','pagamento','observacao','cnpj','chave_da_nota']].concat(filtro().map(x=>[x.t==='e'?'entrada':'gasto',fdate(x.d),x.n,x.c,x.t==='e'?'':EMP?(VAR.indexOf(x.c)>=0?'custo da venda':FIX.indexOf(x.c)>=0?'despesa do mês':x.c.toLowerCase()):GR[grDe(x)-1].n,x.v.toFixed(2).replace('.',','),x.p,x.o,x.j||'',x.k?'nf '+x.k:'']))));
$('app').addEventListener('click',e=>{
  if(e.target.closest('[data-ir]')){var mr=$('r-mes').value;selMes('o-mes');$('o-mes').value=mr;go('orc');return}
  var b=e.target.closest('[data-ed],[data-rm]');if(!b)return;
  var v=TABS.find(k=>!$('v-'+k).hidden);
  if(b.dataset.ed){var x=D.g.find(z=>z.id===b.dataset.ed);volta=v;go('lan');limpaFoto();lido=null;edit=x.id;abreForm(x,{},x.t==='e'?'Editar entrada':'Editar gasto');return}
  if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Confirmar remoção';setTimeout(()=>{b.dataset.arm='';b.textContent='Remover'},3000);return}
  D.g=D.g.filter(z=>z.id!==b.dataset.rm);
  D.ct.forEach(k=>{if(k.lid===b.dataset.rm){if(k.nx)D.ct=D.ct.filter(z=>z.id!==k.nx||z.ok);['ok','vp','lid','nx','cri'].forEach(z=>delete k[z])}});
  save();R[v]();
});
var h0=location.hash.slice(1);go(TABS.indexOf(h0)>=0?h0:'lan');
})();
<\/script>
</body>
</html>
`;export{a as default};
