const a=`<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Modelo de gestão para clínicas</title>
<style>
.etp{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 -16px 18px;padding:2px 16px}
.etp::-webkit-scrollbar{display:none}
.etp button{flex:none;min-height:44px;padding:0 16px;border:0;border-radius:99px;background:#fff;box-shadow:var(--sh);color:var(--muted);font-size:14px;font-weight:600;cursor:pointer}
.etp button[aria-current=step]{background:var(--grad);color:#fff}
.lg{display:grid;grid-template-columns:104px minmax(0,1fr);gap:14px;align-items:center;background:#fff;border-radius:20px;box-shadow:var(--sh);padding:14px}
.lg .q{width:104px;height:78px;border-radius:14px;border:1.5px dashed #D3BFB0;display:grid;place-items:center;text-align:center;font-size:12.5px;line-height:1.3;color:var(--muted);overflow:hidden;padding:6px}
.lg .q.on{border-style:solid;border-color:var(--line)}
.lg img{max-width:100%;max-height:64px;object-fit:contain}
.lg .act{position:relative;overflow:hidden}.lg input{position:absolute;inset:0;opacity:0;cursor:pointer;border:0;padding:0;height:100%}
.lg .act:focus-within{outline:2px solid var(--accent);outline-offset:2px}
.sc{background:#fff;border-radius:22px;box-shadow:var(--sh);padding:18px 16px;margin-top:14px}
.sc.off{opacity:.62}
.sc h2{margin:0}.sc .note{margin-top:4px}
.sc .in{background:#FCFAF8}
.sc textarea.in{margin-top:12px;overflow:hidden;resize:none}
.sc details{box-shadow:none;background:#FAF5F1;border-radius:16px;margin-top:8px;padding:0 14px}
.sc summary{min-height:52px;font-size:14.5px;gap:10px}
.sc details textarea.in{margin-top:0}
.ps{display:flex;gap:10px;margin-top:20px}.ps .btn{margin:0;flex:1}
.pr{height:8px;border-radius:9px;background:#F0E6DD;overflow:hidden;margin-top:8px;grid-column:1/-1}.pr i{display:block;height:100%;background:var(--grad)}
</style>
</head>
<body>
<main id="app">
<nav>
  <button id="t-doc" type="button">Documentos</button>
  <button id="t-pre" type="button">Preencher</button>
  <button id="t-pdf" type="button">PDF</button>
</nav>

<section id="v-doc"><h1>Modelo de gestão</h1><p class="sub">Um documento de governança para cada clínica, com a logo dela.</p>
  <button class="btn" id="d-novo" type="button" style="margin-top:0">Novo documento</button>
  <div id="d-list"></div>
</section>

<section id="v-pre" hidden><h1 id="p-t">Preencher</h1><p class="sub">Os textos já vêm prontos. Ajuste o que for diferente nesta clínica.</p>
  <div class="etp" id="p-etp" role="group" aria-label="Partes do documento"></div>
  <div id="p-corpo"></div>
  <div class="ps" id="p-ps"></div>
</section>

<section id="v-pdf" hidden><h1>Gerar PDF</h1><p class="sub" id="g-sub"></p>
  <div id="g-falta"></div>
  <button class="btn" id="g-gera" type="button">Gerar PDF</button>
  <p class="note warn" id="g-err" role="alert"></p>
  <div id="g-pronto" class="result" hidden></div>
</section>
<p class="foot">Os documentos ficam salvos na sua conta. Os textos são um ponto de partida: a responsável técnica e, nos temas legais, uma advogada devem revisar antes de a clínica assinar.</p>
</main>

<script>
(function(){
var KEY='gestao-v1',TABS=['doc','pre','pdf'];
var $=id=>document.getElementById(id);
var esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
var uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
var hoje=()=>{var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
var fdate=s=>s?s.split('-').reverse().join('/'):'';
function toast(t){var o=document.querySelector('.toast');if(o)o.remove();var d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2600)}

/* ---------- conteúdo do modelo ---------- */
// y: area (parágrafos), lista (um item por linha), passos (numerado), blocos, tab (tabela), cards (quadros), kpi (tabela + painel do mês), ass (assinaturas)
var c=(l,w)=>({l:l,w:w});
var MODS=[
{t:'Identidade, Cultura e Visão de Longo Prazo',c:'Identidade',s:[
 {k:'intro',l:'Introdução',y:'area',v:'Este documento reúne a forma de trabalhar da clínica: quem somos, como cuidamos de cada cliente, como tomamos decisões e aonde queremos chegar.\\nEle orienta a equipe no dia a dia, ajuda quem está chegando e mantém o mesmo padrão de atendimento quando a clínica cresce.\\nA gestão e a responsável técnica revisam o conteúdo ao menos uma vez por ano e sempre que houver mudança nos serviços, na equipe ou nas normas.'},
 {k:'hist',l:'Nossa história',y:'area',n:8,v:'',h:'Como a clínica nasceu, por que ela existe e o que já conquistou. Em branco, o PDF sai com linhas para escrever.'},
 {k:'mvv',l:'Missão, Visão e Valores',y:'blocos',v:[['Missão','Cuidar da saúde, da beleza e da autoestima de cada cliente com técnica, segurança e atendimento próximo.'],['Visão','Ser referência na região em resultados naturais, segurança e experiência de atendimento.'],['Valores','Ética e transparência\\nSegurança em primeiro lugar\\nCuidado em cada detalhe\\nEstudo constante\\nRespeito às pessoas e ao tempo delas']]},
 {k:'horiz',l:'Horizonte de 3 a 5 anos',y:'tab',cols:[c('Prazo',1),c('Onde queremos estar',2.5),c('Como saber que chegamos',2.3)],v:[['Ano 1','Processos escritos, equipe treinada e indicadores acompanhados todo mês.','Painel mensal preenchido e metas do ano revisadas a cada trimestre.'],['Ano 2','Agenda estável, clientes que voltam e serviços com margem conhecida.','Taxa de retorno e margem dentro da meta por 6 meses seguidos.'],['Ano 3','Liderança formada para a clínica funcionar bem sem depender só da dona.','Gestora de área definida e rituais acontecendo sem cobrança.'],['Anos 4 e 5','Ampliar a estrutura: novas salas, novos serviços ou segunda unidade.','Reserva financeira formada e estudo de viabilidade aprovado.']]}
]},
{t:'Governança, Compliance e Políticas',c:'Governança',s:[
 {k:'norm',l:'Normas e condutas',y:'lista',v:'Cada profissional realiza apenas os procedimentos permitidos pela sua habilitação e pelo seu conselho de classe.\\nNenhum procedimento começa sem anamnese preenchida e termo assinado.\\nProdutos e equipamentos precisam estar regularizados na Anvisa, dentro da validade e com lote registrado.\\nInformações de clientes não são comentadas fora da clínica nem enviadas em grupos de mensagens.\\nPromessa de resultado garantido não faz parte da nossa comunicação.\\nConflitos são tratados em particular, com respeito e com a gestão presente quando necessário.\\nUniforme limpo, cabelo preso e unhas curtas durante o atendimento.\\nCelular pessoal só nos intervalos e longe da área de procedimento.'},
 {k:'docs',l:'Documentação obrigatória',y:'tab',cols:[c('Documento',1.3),c('Para que serve',2.4),c('Quando usar',1.5)],v:[['Ficha de anamnese','Conhecer saúde, alergias, medicamentos, gestação e procedimentos anteriores.','Antes da avaliação. Atualizar a cada 6 meses ou se algo mudar.'],['TCLE (termo de consentimento livre e esclarecido)','Explicar o procedimento, os riscos, as alternativas, os cuidados e registrar o aceite da cliente.','Um para cada procedimento, assinado antes de começar.'],['Autorização de uso de imagem','Dizer quais fotos e vídeos podem ser usados, onde e por quanto tempo.','Separada do TCLE. Só quando a cliente quiser autorizar.'],['Termo de privacidade (LGPD)','Informar quais dados a clínica guarda, para quê e com quem compartilha.','No primeiro cadastro.'],['Prontuário','Registrar avaliação, conduta, produto, lote, validade, fotos e evolução.','Em todo atendimento, no mesmo dia.'],['Orientações pós-procedimento','Entregar por escrito os cuidados em casa e os sinais de alerta.','Ao fim de cada atendimento.'],['Orçamento e contrato','Deixar claros serviços, valores, prazos e a política de faltas.','Antes do pagamento.']]},
 {k:'lgpd',l:'Privacidade e uso de imagem',y:'lista',v:'Dados de saúde são dados sensíveis pela LGPD (Lei 13.709/2018) e só ficam acessíveis a quem precisa deles para atender.\\nCada pessoa da equipe usa o próprio login. Senha não se empresta.\\nProntuários são guardados por no mínimo 20 anos após o último registro (Lei 13.787/2018).\\nFotos de antes e depois são feitas no aparelho da clínica, nunca no celular pessoal.\\nA cliente pode retirar a autorização de imagem quando quiser. A clínica remove o conteúdo dos seus canais e registra a data.\\nA publicação também precisa respeitar as regras de publicidade do conselho de classe da profissional.'},
 {k:'falta',l:'Política de faltas e atrasos',y:'tab',nota:'Informe a cliente e colha o aceite por escrito no agendamento ou no contrato.',cols:[c('Situação',1.4),c('Regra da clínica',3)],v:[['Confirmação','A clínica confirma o horário no dia anterior. Sem resposta até o fim do dia, a vaga pode ser oferecida para a lista de espera.'],['Remarcação ou cancelamento','Sem custo quando avisado com pelo menos 24 horas de antecedência.'],['Atraso','Tolerância de 15 minutos. Depois disso, o atendimento é adaptado ao tempo que resta ou remarcado.'],['Falta sem aviso','O sinal pago fica como taxa de reserva do horário. A partir da segunda falta, novo agendamento só com sinal.'],['Imprevisto da clínica','A cliente é avisada o quanto antes e tem prioridade para escolher o novo horário.']]},
 {k:'inter',l:'Fluxo de intercorrências',y:'passos',v:'Interromper o procedimento, acolher a cliente e não deixá-la sozinha.\\nChamar a responsável técnica na hora.\\nAvaliar os sinais e seguir o protocolo clínico definido pela responsável técnica.\\nLigar para o SAMU (192) em sinais graves: falta de ar, desmaio, inchaço no rosto ou na língua, alteração da visão, dor intensa com pele pálida ou arroxeada.\\nRegistrar no prontuário: data, hora, produto, lote, sinais, fotos e conduta.\\nFalar com a cliente no mesmo dia e novamente em 24 e 48 horas, até a alta.\\nComunicar os órgãos competentes quando for exigido, como o Notivisa, da Anvisa.\\nReunir a equipe em até 7 dias para entender a causa e corrigir o processo.'},
 {k:'cont',l:'Contatos de emergência',y:'tab',cols:[c('Contato',1.6),c('Nome',1.8),c('Telefone',1.2)],v:[['Responsável técnica','',''],['Médica ou médico de referência','',''],['Hospital mais próximo','',''],['SAMU','Atendimento de urgência','192']]}
]},
{t:'Gestão de Pessoas e Experiência do Cliente',c:'Pessoas',s:[
 {k:'pap',l:'Papéis e rotinas diárias',y:'tab',cols:[c('Função',1.1),c('Responde por',2),c('Rotina do dia',2.5)],v:[['Gestão','Resultado, equipe, compras e decisões financeiras.','Conferir a agenda e o caixa. Resolver pendências. Acompanhar um indicador por dia.'],['Responsável técnica','Segurança, protocolos, documentos e qualidade dos procedimentos.','Revisar os casos do dia, validar condutas e conferir prontuários.'],['Profissional de atendimento','Avaliação, procedimento, orientação e registro.','Preparar a sala, atender no horário, preencher o prontuário e combinar o retorno.'],['Recepção','Agenda, recebimento, acolhida e primeira impressão.','Abrir a clínica, confirmar o dia seguinte, receber as clientes e fechar o caixa.'],['Comercial e relacionamento','Contatos novos, orçamentos e pós-atendimento.','Responder em até 15 minutos no horário comercial, fazer os contatos do CRM e registrar tudo.'],['Limpeza e apoio','Higiene, reposição e descarte correto.','Limpar entre atendimentos, repor materiais e preencher o controle de limpeza.']]},
 {k:'rit',l:'Rituais de gestão',y:'tab',cols:[c('Ritual',1.3),c('Quando',1.1),c('O que tratar',2.8)],v:[['Alinhamento do dia','Todo dia, 10 minutos','Agenda, clientes especiais, faltas e materiais.'],['Reunião comercial','Toda semana, 30 minutos','Contatos, orçamentos abertos, retornos e campanha em andamento.'],['Reunião de resultados','Todo mês, 1 hora','Painel de indicadores, o que funcionou e três ações com responsável e prazo.'],['Conversa individual','Todo mês, 30 minutos','Desempenho, dificuldades, desenvolvimento e combinados.'],['Treinamento técnico','Todo mês, 2 horas','Protocolos, novos produtos, segurança e casos.'],['Planejamento','A cada trimestre, meio período','Metas, campanhas, investimentos e revisão deste documento.']]},
 {k:'pad',l:'Padrão de atendimento',y:'passos',v:'Receber em pé, com sorriso e pelo nome, em até 1 minuto.\\nOferecer uma bebida do cardápio e avisar quem vai atender e em quanto tempo.\\nNa avaliação, ouvir primeiro. Perguntar o que incomoda, o que a cliente espera e o que ela já fez.\\nExplicar o plano com palavras simples, mostrar riscos e cuidados e tirar todas as dúvidas.\\nDurante o procedimento, avisar cada etapa e perguntar se está confortável.\\nNo fim, entregar as orientações por escrito e combinar o próximo passo.\\nAcompanhar até a porta e agradecer. O contato do dia seguinte já sai agendado.'},
 {k:'drk',l:'Cardápio de drinks',y:'tab',nota:'Tudo sem álcool. Pergunte sobre alergias e restrições antes de servir.',cols:[c('Bebida',1.3),c('Como é servida',2.4),c('Momento ideal',1.6)],v:[['Água aromatizada','Limão siciliano, hortelã e pepino, em jarra de vidro.','Na chegada'],['Café espresso','Xícara aquecida, com água e um biscoito pequeno.','Na chegada'],['Cappuccino da casa','Leite vaporizado e canela. Oferecer opção sem lactose.','Espera ou reunião de avaliação'],['Chá calmante','Camomila ou erva-doce, servido morno.','Antes do procedimento, se permitido'],['Suco verde','Couve, abacaxi, gengibre e hortelã, feito na hora.','Manhã'],['Soda italiana','Água com gás, xarope de frutas vermelhas e gelo.','Tarde e dias quentes'],['Espumante sem álcool','Taça gelada com morango.','Datas especiais e fim de tratamento']]},
 {k:'bio',l:'Biossegurança',y:'lista',v:'Higienizar as mãos antes e depois de cada atendimento, na frente da cliente.\\nUsar luva, máscara, touca e avental conforme o procedimento, e trocar a cada cliente.\\nLimpar e desinfetar maca, bancada e equipamentos entre um atendimento e outro.\\nMaterial de uso único nunca é reaproveitado. Os demais passam por limpeza, esterilização e registro do ciclo.\\nAgulhas e cortantes vão direto para a caixa rígida própria, sem reencapar.\\nSeguir o plano de gerenciamento de resíduos, com coleta por empresa licenciada (RDC 222/2018).\\nConferir todo dia a temperatura da geladeira de produtos e anotar na planilha.\\nBebidas e alimentos ficam fora das salas de procedimento.\\nManter em dia o alvará sanitário, a manutenção dos equipamentos e a vacinação da equipe.'}
]},
{t:'Máquina Comercial, CRM e Marketing',c:'Comercial',s:[
 {k:'abo',l:'Abordagem comercial',y:'passos',v:'Responder rápido e pelo nome. Agradecer o contato e perguntar o que a pessoa quer cuidar.\\nEntender antes de falar de preço: há quanto tempo incomoda, o que já tentou e para quando espera o resultado.\\nConvidar para a avaliação e oferecer dois horários.\\nNa avaliação, apresentar o plano ideal e, se for preciso, uma opção em etapas.\\nDizer o valor com tranquilidade e explicar o que está incluído.\\nSe ficar para depois, combinar o dia do retorno e registrar no CRM.\\nRetomar o contato em 2, 7 e 15 dias, sempre com uma informação útil e sem pressão.'},
 {k:'desc',l:'Política de descontos',y:'tab',nota:'Antes de dar desconto, ofereça condição de pagamento ou um cuidado extra. Isso protege a margem e o valor percebido.',cols:[c('Situação',2),c('Limite',1.2),c('Quem autoriza',1.4)],v:[['Pagamento à vista (Pix ou dinheiro)','Até 5%','Recepção ou comercial'],['Plano com 3 ou mais sessões','Até 10%','Comercial'],['Campanha com data para começar e acabar','Conforme a campanha','Gestão'],['Qualquer caso acima disso','Avaliar a margem','Somente a gestão']]},
 {k:'reg',l:'Régua de relacionamento no CRM',y:'tab',cols:[c('Quando',0.8),c('Objetivo',1.3),c('O que fazer',2.9),c('Quem faz',1.4)],v:[['D-1','Confirmar','Confirmar horário, enviar endereço e cuidados antes do procedimento.','Recepção'],['D0','Acolher','Entregar as orientações por escrito e combinar o próximo passo.','Profissional'],['D+1','Cuidar','Perguntar como a cliente passou e reforçar os cuidados.','Relacionamento'],['D+7','Acompanhar','Ver a evolução, tirar dúvidas e avaliar se precisa de retorno.','Profissional'],['D+15','Ouvir','Pedir a nota de 0 a 10 e um comentário sobre a experiência.','Relacionamento'],['D+30','Mostrar resultado','Registrar a evolução em foto, se autorizada, e convidar para o retorno.','Profissional'],['D+60','Manter','Enviar uma dica ligada ao tratamento e sugerir a manutenção.','Relacionamento'],['D+90','Trazer de volta','Convidar para nova avaliação e apresentar o próximo cuidado do plano.','Comercial']]},
 {k:'kit',l:'Kits de mimos',y:'cards',nota:'Confira se o conselho de classe da profissional permite brindes e em quais condições.',cols:[c('Kit'),c('Quando entregar'),c('O que tem dentro'),c('Custo máximo por kit')],v:[['Boas-vindas','No primeiro procedimento.','Cartão escrito à mão\\nNécessaire pequena com a marca\\nAmostra de protetor solar',''],['Pós-procedimento','Ao fim do atendimento.','Guia de cuidados impresso\\nCompressa de gel\\nÁgua termal pequena',''],['Aniversário','Na semana do aniversário.','Cartão com mensagem pessoal\\nVela aromática\\nConvite para um cuidado especial',''],['Cliente especial','Depois de 1 ano de clínica ou por indicação.','Caixa personalizada\\nProduto de cuidado em casa\\nHorário preferencial na agenda','']]},
 {k:'mkt',l:'Marketing',y:'lista',v:'Publicar com frequência que a equipe consegue manter: 3 posts por semana e stories todos os dias.\\nDividir os temas em quatro: educar, mostrar bastidores, contar resultados autorizados e convidar.\\nToda publicação de resultado precisa de autorização assinada e segue as regras do conselho de classe.\\nPerguntar a cada contato novo como conheceu a clínica e anotar no CRM.\\nPedir avaliação no Google a quem deu nota 9 ou 10.\\nComparar todo mês o que foi investido em anúncio com os agendamentos que vieram dele.'}
]},
{t:'Gestão Financeira e Indicadores (KPIs)',c:'Financeiro',s:[
 {k:'prc',l:'Precificação',y:'lista',v:'Preço mínimo = custo do procedimento ÷ (1 - soma das porcentagens).\\nCusto do procedimento: insumos, descartáveis e o custo da sala e da equipe pelo tempo usado.\\nPorcentagens: imposto, taxa de cartão, comissão e a margem de lucro desejada.\\nExemplo: custo de R$ 180,00 e porcentagens que somam 45%. Conta: 180 ÷ 0,55 = R$ 327,27 de preço mínimo.\\nRevisar os preços a cada 6 meses ou quando um insumo subir mais de 10%.\\nNenhum serviço entra no cardápio sem o custo calculado.'},
 {k:'parc',l:'Parcelamento',y:'tab',cols:[c('Valor da compra',1.5),c('Condição',1.8),c('Observação',2.4)],v:[['Até R$ 500','À vista ou 2 vezes','Pix com o desconto da política.'],['De R$ 501 a R$ 1.500','Até 4 vezes sem juros','A taxa do cartão já precisa estar no preço.'],['De R$ 1.501 a R$ 4.000','Até 6 vezes sem juros','Acima disso, juros por conta da cliente.'],['Acima de R$ 4.000','Até 12 vezes','Simular a taxa antes de fechar o plano.']]},
 {k:'com',l:'Comissionamento',y:'tab',nota:'Preencha as porcentagens com a contadora, porque a forma de contratação muda os encargos.',cols:[c('Função',1.4),c('Sobre o que incide',2.6),c('Porcentagem',1.2),c('Pagamento',1.3)],v:[['Profissional','Valor recebido do procedimento, sem insumos e taxa de cartão.','','Dia 5 do mês seguinte'],['Comercial','Planos fechados e pagos no mês.','','Dia 5 do mês seguinte'],['Recepção','Bônus por meta de confirmação e retorno.','','Dia 5 do mês seguinte'],['Equipe','Bônus coletivo quando a clínica bate a meta do mês.','','Dia 5 do mês seguinte']]},
 {k:'comr',l:'Regras da comissão',y:'lista',v:'A comissão é calculada sobre o que foi recebido, não sobre o que foi vendido.\\nAtendimento cancelado ou devolvido não gera comissão.\\nProntuário incompleto segura a comissão daquele atendimento até ser corrigido.\\nMudanças de regra são avisadas por escrito com 30 dias de antecedência.'},
 {k:'kpi',l:'Painel mensal de KPIs',y:'kpi',nota:'As metas são uma referência inicial. Depois de três meses de medição, ajuste para a realidade da clínica. O quadro para anotar mês a mês vem na página seguinte.',cols:[c('Indicador',1.5),c('Como calcular',2.7),c('Meta de referência',1.4)],v:[['Faturamento','Soma do que foi vendido no mês.','Definir com a gestão'],['Ticket médio','Faturamento ÷ número de atendimentos.','Crescer 5% por trimestre'],['Conversão de avaliação','Planos fechados ÷ avaliações feitas.','50% ou mais'],['Ocupação da agenda','Horas atendidas ÷ horas disponíveis.','75% ou mais'],['Taxa de faltas','Faltas ÷ horários agendados.','Até 8%'],['Taxa de retorno','Clientes que voltaram em 90 dias ÷ clientes atendidas.','50% ou mais'],['Satisfação (NPS)','% de notas 9 e 10 menos % de notas de 0 a 6.','75 ou mais'],['Custo de insumos','Gasto com insumos ÷ faturamento.','Até 25%'],['Custo por cliente nova','Investimento em marketing ÷ clientes novas.','Definir após 3 meses'],['Margem de lucro','Lucro ÷ faturamento.','20% ou mais']]}
]},
{t:'Plano Estratégico {ano}',c:'Plano',s:[
 {k:'mcp',l:'Metas de curto prazo (até 6 meses)',y:'tab',cols:[c('Meta',2.4),c('Como medir',1.7),c('Prazo',1),c('Responsável',1.2)],v:[['Colocar em uso todos os documentos do Módulo 02.','100% dos prontuários completos','60 dias',''],['Calcular o custo e a margem de todos os serviços.','Tabela de preços revisada','60 dias',''],['Rodar a régua de relacionamento no CRM.','Contatos do dia em dia','90 dias',''],['Reduzir as faltas na agenda.','Até 8% ao mês','6 meses','']]},
 {k:'mmp',l:'Metas de médio prazo (6 a 18 meses)',y:'tab',cols:[c('Meta',2.4),c('Como medir',1.7),c('Prazo',1),c('Responsável',1.2)],v:[['Formar reserva de emergência da clínica.','3 meses de despesas guardados','12 meses',''],['Aumentar a taxa de retorno.','50% ou mais em 90 dias','12 meses',''],['Preparar uma pessoa para liderar a operação.','Rituais conduzidos por ela','12 meses',''],['Avaliar novo serviço, sala ou unidade.','Estudo de viabilidade pronto','18 meses','']]},
 {k:'cal',l:'Calendário trimestral de campanhas',y:'cards',cols:[c('Trimestre'),c('Datas'),c('Campanhas'),c('Foco')],v:[['1º trimestre','Volta das férias, Carnaval e Dia da Mulher (8 de março)','Recuperação da pele depois do verão\\nSemana da Mulher','Reativar clientes que não voltaram no fim do ano.'],['2º trimestre','Dia das Mães (segundo domingo de maio) e Dia dos Namorados (12 de junho)','Vale-presente para mães\\nCuidado em dupla','Vender vale-presente e trazer clientes novas.'],['3º trimestre','Inverno, Dia dos Pais (segundo domingo de agosto) e Dia do Cliente (15 de setembro)','Tratamentos indicados para meses de menos sol\\nSemana do Cliente','Fechar planos com mais sessões e valorizar quem já é cliente.'],['4º trimestre','Outubro Rosa, Black Friday (fim de novembro) e Natal','Ação de conscientização\\nCondição especial por poucos dias\\nPreparação para as festas','Garantir caixa para janeiro e agendar retornos.']]},
 {k:'comp',l:'Compromisso',y:'area',v:'As pessoas abaixo conhecem o conteúdo deste documento, concordam com ele e assumem o compromisso de colocá-lo em prática, acompanhar os resultados e revisá-lo dentro da vigência.'},
 {k:'ass',l:'Assinaturas',y:'ass',cols:[c('Função',1),c('Nome',1)],v:[['Direção da clínica',''],['Responsável técnica','{rt}'],['Consultoria','{cons}'],['Testemunha','']]}
]}];
var SEC={};MODS.forEach(m=>m.s.forEach(s=>SEC[s.k]=s));

/* ---------- dados ---------- */
var D={docs:[]},cur='',mod=0,tab='doc',pdf=null;
try{var s0=JSON.parse(DAY_STORE.getItem(KEY)||'null');if(s0&&s0.docs)D.docs=s0.docs}catch(e){}
var save=()=>{try{DAY_STORE.setItem(KEY,JSON.stringify(D))}catch(e){}};
var doc=()=>D.docs.find(x=>x.id===cur);
var cp=v=>JSON.parse(JSON.stringify(v));
var troca=(o,t)=>typeof t==='string'?t.replace('{ano}',o.ano||'').replace('{rt}',o.rt||'').replace('{cons}',o.cons||''):t;
var val=(o,k)=>o.v[k]!==undefined?o.v[k]:SEC[k].v;
var muda=k=>{var o=doc();if(o.v[k]===undefined)o.v[k]=cp(SEC[k].v);o.em=hoje();pdf=null;return o.v[k]};
function novo(){var a=+hoje().slice(0,4)+(+hoje().slice(5,7)>=10?1:0);return {id:uid(),em:hoje(),co:'',logo:'',lw:0,lh:0,vi:a+'-01-01',vf:a+'-12-31',rt:'',rr:'',cons:'Day Costa',ver:'1.0',cid:'',ano:String(a),v:{},off:[]}}

/* ---------- telas ---------- */
function go(t){
  if(t!=='doc'&&!doc()){if(D.docs.length===1)cur=D.docs[0].id;else{if(t==='pre'&&!D.docs.length){criar();return}toast(D.docs.length?'Escolha um documento':'Crie um documento primeiro');t='doc'}}
  tab=t;TABS.forEach(k=>{$('v-'+k).hidden=k!==t;$('t-'+k).setAttribute('aria-current',String(k===t))});
  ({doc:rDoc,pre:rPre,pdf:rPdf})[t]();window.scrollTo(0,0)}
function criar(){var o=novo();D.docs.unshift(o);cur=o.id;mod=0;save();go('pre')}
function falta(o){var f=[];if(!o.co)f.push('nome da clínica');if(!o.logo)f.push('logo');if(!o.rt)f.push('responsável técnica');if(o.off.indexOf('hist')<0&&!val(o,'hist'))f.push('história da clínica');return f}
function rDoc(){
  $('d-list').innerHTML=D.docs.map(o=>'<div class="cr"><span>'+esc(o.co||'Clínica sem nome')+'</span><b>'+esc(o.ano)+'</b><em>Vigência: '+(o.vi&&o.vf?fdate(o.vi)+' a '+fdate(o.vf):'não informada')+(falta(o).length?'<br>Em branco: '+falta(o).join(', '):'')+'</em><div class="acts"><button class="act main" type="button" data-d="ab" data-id="'+o.id+'">Abrir</button><button class="act" type="button" data-d="pd" data-id="'+o.id+'">Gerar PDF</button><button class="act" type="button" data-d="du" data-id="'+o.id+'">Duplicar</button><button class="act del" type="button" data-d="rm" data-id="'+o.id+'">Remover</button></div></div>').join('')||'<p class="hint" style="margin-top:16px">Crie o primeiro documento: coloque a logo e os dados da clínica, confira os seis módulos e gere o PDF.</p>';
  if(D.docs.length)$('d-list').innerHTML+='<p class="note">Duplicar aproveita os textos que você já ajustou para outra clínica.</p>'}
$('d-novo').onclick=criar;
$('d-list').addEventListener('click',e=>{
  var b=e.target.closest('[data-d]');if(!b)return;var o=D.docs.find(x=>x.id===b.dataset.id),k=b.dataset.d;
  if(k==='rm'){if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Confirmar remoção';setTimeout(()=>{b.dataset.arm='';b.textContent='Remover'},3000);return}D.docs=D.docs.filter(x=>x!==o);if(cur===o.id)cur='';save();rDoc();return}
  if(k==='du'){
    // leva os textos ajustados; dados, logo, história e contatos são de cada clínica
    var n=novo();n.cons=o.cons;n.ano=o.ano;n.vi=o.vi;n.vf=o.vf;n.v=cp(o.v);n.off=o.off.slice();['hist','cont','ass'].forEach(z=>delete n.v[z]);D.docs.unshift(n);cur=n.id;mod=0;save();go('pre');toast('Cópia criada. Preencha os dados da nova clínica');return}
  cur=o.id;pdf=null;mod=0;go(k==='pd'?'pdf':'pre')});

var cresce=t=>{t.style.height='auto';t.style.height=t.scrollHeight+4+'px'};
function linhaT(s,r,i,n){
  var fixo=s.y==='blocos',c0=s.cols||[{},{}];
  if(fixo)return '<div class="f"><label for="x-'+s.k+i+'">'+esc(r[0])+'</label><textarea class="in" style="margin-top:0" rows="2" id="x-'+s.k+i+'" data-k="'+s.k+'" data-i="'+i+'" data-j="1">'+esc(r[1])+'</textarea></div>';
  return '<details data-row="'+i+'"><summary><span>'+esc(troca(doc(),r[0])||'Nova linha')+'</span></summary>'+c0.map((cc,j)=>'<div class="f"'+(j?'':' style="margin-top:0"')+'><label for="x-'+s.k+i+'-'+j+'">'+cc.l+'</label><textarea class="in" rows="1" id="x-'+s.k+i+'-'+j+'" data-k="'+s.k+'" data-i="'+i+'" data-j="'+j+'">'+esc(troca(doc(),r[j]))+'</textarea></div>').join('')+'<div class="acts">'+(i?'<button class="act" type="button" data-s="up" data-k="'+s.k+'" data-i="'+i+'">Subir</button>':'')+(n>1?'<button class="act del" type="button" data-s="rl" data-k="'+s.k+'" data-i="'+i+'">Remover</button>':'')+'</div></details>'}
function sec(s){
  var o=doc(),v=val(o,s.k),off=o.off.indexOf(s.k)>=0,h='<div class="sc'+(off?' off':'')+'" id="s-'+s.k+'"><h2>'+s.l+'</h2>';
  if(off)return h+'<p class="note">Fora do PDF.</p><button class="link" type="button" data-s="on" data-k="'+s.k+'">Colocar de volta</button></div>';
  if(s.h)h+='<p class="note">'+s.h+'</p>';
  if(s.y==='area'||s.y==='lista'||s.y==='passos')h+=(s.y==='area'?'':'<p class="note">Um item por linha.</p>')+'<textarea class="in" rows="3" aria-label="'+s.l+'" data-k="'+s.k+'">'+esc(v)+'</textarea>';
  else h+=v.map((r,i)=>linhaT(s,r,i,v.length)).join('');
  h+='<div class="acts">'+(s.cols?'<button class="act" type="button" data-s="ad" data-k="'+s.k+'">Adicionar '+(s.y==='cards'&&s.k==='kit'?'kit':s.y==='ass'?'assinatura':'linha')+'</button>':'')+(o.v[s.k]!==undefined?'<button class="act" type="button" data-s="vo" data-k="'+s.k+'">Voltar ao original</button>':'')+'<button class="act del" type="button" data-s="of" data-k="'+s.k+'">Tirar do PDF</button></div>';
  return h+'</div>'}
function rPre(){
  var o=doc();$('p-t').textContent=o.co||'Nova clínica';
  $('p-etp').innerHTML=['Capa'].concat(MODS.map((m,i)=>(i+1)+'. '+m.c)).map((t,i)=>'<button type="button" data-m="'+i+'"'+(i===mod?' aria-current="step"':'')+'>'+t+'</button>').join('');
  var h='';
  if(!mod){
    var f=(k,l,ph,ex)=>'<div class="f"><label for="c-'+k+'">'+l+'</label><input class="in" id="c-'+k+'" data-c="'+k+'" value="'+esc(o[k])+'" placeholder="'+(ph||'')+'" autocomplete="off" '+(ex||'maxlength="90"')+'></div>';
    h='<div class="lg"><div class="q'+(o.logo?' on':'')+'">'+(o.logo?'<img alt="Logo da clínica" src="'+o.logo+'">':'Logo da clínica')+'</div><div><div class="acts" style="margin:0"><span class="act main"><span>'+(o.logo?'Trocar logo':'Colocar logo')+'</span><input type="file" id="c-logo" accept="image/*" aria-label="Escolher a logo da clínica"></span>'+(o.logo?'<button class="act del" type="button" data-s="xl">Tirar</button>':'')+'</div><p class="note" id="c-lm">PNG com fundo transparente fica melhor.</p></div></div>'+
    f('co','Nome da clínica','Ex.: Clínica Bela Forma')+'<div class="pair">'+f('vi','Vigência de','','type="date"')+f('vf','até','','type="date"')+'</div>'+f('rt','Responsável técnica','Nome completo')+f('rr','Registro no conselho','Ex.: CRBM 00000, COREN-GO 000000')+f('cons','Consultoria')+'<div class="pair">'+f('ver','Versão')+f('ano','Ano do plano','','inputmode="numeric" maxlength="4"')+'</div>'+f('cid','Cidade','Ex.: Goiânia, aparece nas assinaturas');
  }else h=MODS[mod-1].s.map(sec).join('');
  $('p-corpo').innerHTML=h;
  $('p-ps').innerHTML=(mod?'<button class="btn alt" type="button" data-m="'+(mod-1)+'">Voltar</button>':'')+(mod<MODS.length?'<button class="btn" type="button" data-m="'+(mod+1)+'">Próximo: '+MODS[mod].c+'</button>':'<button class="btn" type="button" data-m="pdf">Gerar PDF</button>');
  [].forEach.call($('p-corpo').querySelectorAll('.sc textarea'),t=>{if(t.offsetParent)cresce(t)});
  var a=$('p-etp').children[mod];if(a)$('p-etp').scrollLeft=a.offsetLeft-60}
$('v-pre').addEventListener('click',e=>{
  var m=e.target.closest('[data-m]');if(m){if(m.dataset.m==='pdf')go('pdf');else{mod=+m.dataset.m;rPre();window.scrollTo(0,0)}return}
  var b=e.target.closest('[data-s]');if(!b)return;var a=b.dataset.s,k=b.dataset.k,o=doc(),i=+b.dataset.i,v;
  if(a==='xl'){o.logo='';pdf=null;save();rPre();return}
  if((a==='rl'||a==='vo')&&b.dataset.arm!=='1'){var t=b.textContent;b.dataset.arm='1';b.textContent='Confirmar';setTimeout(()=>{b.dataset.arm='';b.textContent=t},3000);return}
  if(a==='of')o.off.push(k);else if(a==='on')o.off=o.off.filter(x=>x!==k);else if(a==='vo')delete o.v[k];
  else{v=muda(k);if(a==='ad')v.push(SEC[k].cols.map(()=>''));else if(a==='rl')v.splice(i,1);else if(a==='up')v.splice(i-1,0,v.splice(i,1)[0])}
  pdf=null;save();var el=$('s-'+k),n=document.createElement('div');n.innerHTML=sec(SEC[k]);el.replaceWith(n.firstChild);el=$('s-'+k);
  if(a==='ad'||a==='up'){var d=el.querySelectorAll('details')[a==='ad'?v.length-1:i-1];d.open=true;if(a==='ad')d.querySelector('textarea').focus()}
  [].forEach.call(el.querySelectorAll('textarea'),t=>{if(t.offsetParent)cresce(t)})});
$('p-corpo').addEventListener('toggle',e=>{if(e.target.open)[].forEach.call(e.target.querySelectorAll('textarea'),cresce)},true);
$('p-corpo').addEventListener('input',e=>{
  var t=e.target,o=doc();
  if(t.dataset.c){o[t.dataset.c]=t.value.trim();o.em=hoje();pdf=null;if(t.dataset.c==='co')$('p-t').textContent=o.co||'Nova clínica';save();return}
  if(!t.dataset.k)return;
  if(t.dataset.i===undefined){muda(t.dataset.k);o.v[t.dataset.k]=t.value}
  else{muda(t.dataset.k)[+t.dataset.i][+t.dataset.j]=t.value;if(t.dataset.j==='0')t.closest('details').querySelector('summary span').textContent=t.value||'Nova linha'}
  cresce(t);save()});
$('p-corpo').addEventListener('change',e=>{if(e.target.id==='c-logo'&&e.target.files[0])lerLogo(e.target.files[0])});
// diminui a imagem, corta a sobra em volta e guarda na conta
function lerLogo(f){
  var o=doc(),m=$('c-lm'),u=URL.createObjectURL(f),im=new Image();m.textContent='Lendo a imagem...';m.className='note';
  im.onerror=()=>{URL.revokeObjectURL(u);m.className='note warn';m.textContent='Não consegui abrir essa imagem. Use PNG ou JPG.'};
  im.onload=()=>{
    var W=im.naturalWidth||600,H=im.naturalHeight||600,k=Math.min(1,900/Math.max(W,H));if(/svg/.test(f.type))k=900/Math.max(W,H);
    var cv=document.createElement('canvas'),x=cv.getContext('2d',{willReadFrequently:true});cv.width=Math.max(1,Math.round(W*k));cv.height=Math.max(1,Math.round(H*k));x.drawImage(im,0,0,cv.width,cv.height);URL.revokeObjectURL(u);
    var w=cv.width,h=cv.height,p=x.getImageData(0,0,w,h).data,x0=w,y0=h,x1=-1,y1=-1,claro=0,tot=0;
    for(var j=0;j<h;j++)for(var i=0;i<w;i++){var q=(j*w+i)*4,a=p[q+3];if(a>20){tot++;if(p[q]>225&&p[q+1]>225&&p[q+2]>225)claro++;else{if(i<x0)x0=i;if(i>x1)x1=i;if(j<y0)y0=j;if(j>y1)y1=j}}}
    // logo branca em fundo transparente sumiria no cartão branco: entra sobre vinho
    var branca=tot&&tot<w*h*.9&&claro/tot>.7,out=document.createElement('canvas'),g=out.getContext('2d');
    if(branca||x1<0){x0=0;y0=0;x1=w-1;y1=h-1}
    var cw=x1-x0+1,ch=y1-y0+1,z=Math.min(1,560/Math.max(cw,ch)),mg=branca?Math.round(cw*z*.06):0;out.width=Math.max(1,Math.round(cw*z)+mg*2);out.height=Math.max(1,Math.round(ch*z)+mg*2);
    g.fillStyle=branca?'#42000f':'#ffffff';g.fillRect(0,0,out.width,out.height);g.drawImage(cv,x0,y0,cw,ch,mg,mg,out.width-mg*2,out.height-mg*2);
    var png=out.toDataURL('image/png'),jpg=out.toDataURL('image/jpeg',.9);
    o.logo=png.length<160000?png:jpg;o.lb=branca?1:0;o.lw=out.width;o.lh=out.height;pdf=null;save();rPre();toast('Logo colocada')};
  im.src=u}

function rPdf(){
  var o=doc(),f=falta(o);$('g-sub').textContent=(o.co||'Clínica sem nome')+', plano '+o.ano;
  $('g-falta').innerHTML=f.length?'<p class="note" style="margin-top:0">Ainda em branco: '+f.join(', ')+'. Você pode gerar assim mesmo. O que está vazio sai com espaço para preencher à mão.</p>':'';
  $('g-err').textContent='';mostra()}
function mostra(){
  var P=$('g-pronto');P.hidden=!pdf;if(!pdf)return;var env=false;try{env=!!(navigator.canShare&&navigator.canShare({files:[arq()]}))}catch(e){}
  P.innerHTML='<p class="tag">Documento pronto</p><p style="margin:4px 0 14px;font-size:21px;font-weight:700">'+esc(doc().co||'Modelo de Gestão')+', '+pdf.n+' páginas</p><div class="acts">'+(env?'<button class="act wa" type="button" data-g="en">Enviar</button>':'')+'<button class="act" type="button" data-g="bx">Baixar PDF</button></div>'}
var arq=()=>new File([pdf.b],pdf.nome,{type:'application/pdf'});
$('g-pronto').addEventListener('click',e=>{var b=e.target.closest('[data-g]');if(!b)return;if(b.dataset.g==='bx')DAY_STORE.download(pdf.nome,pdf.b);else navigator.share({files:[arq()]}).catch(()=>{})});
$('g-gera').onclick=async()=>{
  var o=doc(),b=$('g-gera');b.disabled=true;b.textContent='Montando o documento...';$('g-err').textContent='';
  try{
    var r=await DAY_STORE.gestao({co:o.co,logo:o.logo,logoW:o.lw,logoH:o.lh,logoB:o.lb,vig:o.vi&&o.vf?fdate(o.vi)+' a '+fdate(o.vf):o.vi?'A partir de '+fdate(o.vi):o.vf?'Até '+fdate(o.vf):'',rt:o.rt,rtReg:o.rr,cons:o.cons,versao:o.ver,cidade:o.cid,ano:o.ano,
      mods:MODS.map(m=>({t:troca(o,m.t),s:m.s.filter(s=>o.off.indexOf(s.k)<0).map(s=>{var v=cp(val(o,s.k));if(Array.isArray(v))v=v.map(l=>l.map(z=>troca(o,z)));return {k:s.k,l:s.l,y:s.y,n:s.n,nota:s.nota,cols:s.cols,v:v}})})).filter(m=>m.s.length)});
    var n=(o.co||'clinica').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'clinica';
    pdf={b:r.blob,n:r.paginas,nome:'modelo-de-gestao-'+n+'.pdf'};if(cur===o.id){mostra();$('g-pronto').scrollIntoView({block:'center'})}
  }catch(e){console.error(e);$('g-err').textContent='Não consegui montar o PDF. Confira a internet e tente de novo.'}
  b.disabled=false;b.textContent='Gerar PDF'};

TABS.forEach(k=>$('t-'+k).onclick=()=>go(k));
var h0=location.hash.slice(1);if(h0==='novo')criar();else go('doc');
})();
<\/script>
</body>
</html>
`;export{a as default};
