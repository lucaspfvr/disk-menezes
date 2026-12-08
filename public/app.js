'use strict';
/* =========================================================
   Disk Menezes v2 — mesma base de dados e regras do arquivo
   Disk_Menezes_Teste_Refinamento_Visual.html, nova interface.
   ========================================================= */
const paths = {
  beer:'<path d="M6 6h10v13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2zM16 8h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-2M9 10v7m4-7v7M5 6a2.5 2.5 0 0 1 3-3A3 3 0 0 1 13 3a2.5 2.5 0 0 1 4 3z"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  list:'<path d="M9 6h11M9 12h11M9 18h11"/><rect x="3.5" y="4.5" width="3" height="3" rx=".5"/><rect x="3.5" y="10.5" width="3" height="3" rx=".5"/><rect x="3.5" y="16.5" width="3" height="3" rx=".5"/>',
  truck:'<path d="M3 6h12v12H3zM15 10h4l3 4v4h-7"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
  box:'<path d="m3 7 9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4m-9 4v10"/>',
  store:'<path d="M4 8h16l-1-4H5zM5 8v12h14V8M9 20v-6h6v6"/>',
  chart:'<path d="M3 3v18h18M8 16v-4m5 4V8m5 8V5"/>',
  history:'<path d="M3 12a9 9 0 1 1 3 7m-3-7V6m0 6h6m3-5v5l3 2"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="m10 3-1 3-3 1-3 3v4l3 1 1 3 3 3h4l1-3 3-1 3-3v-4l-3-1-1-3-3-3z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  disk:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M7 15h10m-8-7h6"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  moon:'<path d="M20 15a8.4 8.4 0 0 1-11-11 8.5 8.5 0 1 0 11 11z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  minus:'<path d="M5 12h14"/>',
  phone:'<path d="M8 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 2a12 12 0 0 1-6-6l2-2z"/>',
  chat:'<path d="M20 11a8 8 0 0 1-8 8H4l1.8-4A8 8 0 1 1 20 11zM8 11h.01M12 11h.01M16 11h.01"/>',
  pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0z"/><circle cx="12" cy="10" r="2"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  wallet:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 9h18m-8 5h4"/>',
  eye:'<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.5"/>',
  eyeOff:'<path d="m3 3 18 18M10 6.2a12 12 0 0 1 2-.2c6.5 0 10 6 10 6a15 15 0 0 1-3.2 3.5M6.2 7.9A15 15 0 0 0 2 12s3.5 6 10 6a11 11 0 0 0 4-.7"/>',
  chevronUp:'<path d="m6 15 6-6 6 6"/>',
  chevronDown:'<path d="m6 9 6 6 6-6"/>',
  chevronLeft:'<path d="m15 6-6 6 6 6"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  inbox:'<path d="M4 12 7 5h10l3 7v7H4zM4 12h5l1 3h4l1-3h5"/>',
  packed:'<path d="M4 8h16v12H4zM4 8l2-4h12l2 4m-11 6 2 2 4-4"/>',
  search:'<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  print:'<path d="M7 8V3h10v5m-10 9H4v-7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7h-3M7 14h10v7H7z"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  bottle:'<path d="M10 3h4v6l3 4v7H7v-7l3-4zM7 14h10"/>',
  download:'<path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4"/>'
};
const icon = name => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + (paths[name] || '') + '</svg>';
const $ = id => document.getElementById(id);
const mobileLayout=matchMedia('(max-width:759px)');
const narrowLayout=matchMedia('(max-width:1179px)');
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const productNameCollator = new Intl.Collator('pt-BR',{sensitivity:'base',numeric:true});
const compareProductNames = (first,second) => productNameCollator.compare(first.name,second.name);
const norm = value => String(value ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
const currency = new Intl.NumberFormat('pt-BR', {style:'currency',currency:'BRL'});
const money = cents => currency.format(cents / 100);
const cents = value => Math.round(Number(String(value).replace(',', '.')) * 100);
const decimalText = value => (value/100).toFixed(2).replace('.',',');
const sum = (rows, get) => rows.reduce((total, row) => total + get(row), 0);
const zone = 'America/Sao_Paulo';
const datefmt = new Intl.DateTimeFormat('sv-SE', {timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'});
const dateKey = (value = Date.now()) => datefmt.format(new Date(value));
const time = value => new Intl.DateTimeFormat('pt-BR',{timeZone:zone,hour:'2-digit',minute:'2-digit'}).format(new Date(value));
const fullDate = value => new Intl.DateTimeFormat('pt-BR',{timeZone:zone,dateStyle:'short',timeStyle:'short'}).format(new Date(value));
const longDate = value => new Intl.DateTimeFormat('pt-BR',{timeZone:zone,weekday:'long',day:'numeric',month:'long'}).format(new Date(value));
const dayLabel = value => value.split('-').reverse().join('/');
const cap = text => text.charAt(0).toUpperCase()+text.slice(1);
const uid = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
const code = order => '#' + String(order.number).padStart(3,'0');
const isDone = o => o.status === 'completed' || o.status === 'cancelled';
const kindLabels = {entrega:'Entrega',retirada:'Retirada',urbano:'Entrega',rural:'Entrega'};
const labels = {new:'Novo pedido',packing:'Em separação',ready:'Pronto',route:'Em rota',completed:'Concluído',cancelled:'Cancelado'};
const stageNames = {new:'Novo',packing:'Em separação',ready:'Pronto',route:'Em rota',completed:'Concluído',cancelled:'Cancelado'};
const stageOrder = ['new','packing','ready','route','completed','cancelled'];
const orderChannels = ['Telefone','WhatsApp','Balcão'];
const channelName = channel => channel==='Ligação'?'Telefone':channel;
const channelIcon = channel => ({Telefone:'phone',WhatsApp:'chat'})[channelName(channel)]||'store';
const payments = ['Pix','Dinheiro','Cartão de débito','Cartão de crédito','Fiado'];
const deliveryDriver = 'Felipe';
const modes=[['complete','Completa','Todas as seções'],['attendant','Atendente','Pedidos, estoque e histórico'],['driver','Entregador','Somente entregas prontas e em rota']];
const sections = [
  ['board','Visão geral','grid'],['orders','Pedidos','list'],['stock','Produtos e estoque','box'],
  ['history','Histórico','history'],['reports','Fechamento','wallet'],['analytics','Gráficos e comparativos','chart'],['settings','Configurações','settings']
];
const catalog = [
  ['Caixa Brahma 600 ml (24 un)','Cervejas',18500,18,5,true],['Caixa Skol 600 ml (24 un)','Cervejas',18000,12,5,true],
  ['Caixa Heineken 600 ml (24 un)','Cervejas',26000,4,5,true],['Caixa Original 600 ml (24 un)','Cervejas',21000,10,4,true],
  ['Fardo Brahma Duplo Malte (12 un)','Cervejas',4800,25,8,false],['Fardo Heineken Long Neck (6 un)','Cervejas',4200,20,6,false],
  ['Fardo Amstel Lata (12 un)','Cervejas',4400,15,6,false],['Coca-Cola 2 L','Sem álcool',1200,30,10,false],
  ['Saco de gelo 5 kg','Gelo e carvão',1500,3,8,false],['Carvão vegetal 4 kg','Gelo e carvão',2200,14,5,false]
].map(([name,category,price,stock,min,bottle],index)=>({id:'p'+(index+1),name,category,price,stock,min,bottle,active:true}));
// A operação real começa vazia. Os dados fictícios são criados separadamente.
const blank = () => ({version:2,revision:0,next:101,orders:[],products:[],drivers:[],mileage:[],closures:[],fees:{entrega:0}});
const makeItem = (p,qty) => ({productId:p.id,name:p.name,qty,price:p.price,bottle:p.bottle});
function demoData(){
  const data = blank();
  data.products = structuredClone(catalog);
  data.drivers = ['Moto 1','Moto 2'];
  const rows = [
    [101,8,'Ana Paula','urbano','Rua São Sebastião, 42 · Centro','Portão azul, perto da praça','WhatsApp','new','Pix',false,'',500,0,0,[[8,2],[9,1]]],
    [102,23,'Rafael','rural','Sítio Boa Vista','Após a ponte, primeira porteira à direita','Telefone','new','Dinheiro',false,'',1200,30000,0,[[1,1],[9,1]]],
    [103,29,'Mariana','urbano','Rua da Matriz, 18 · Centro','Entregar na casa da avó','WhatsApp','packing','Pix',true,'',500,0,1,[[3,1]]],
    [104,35,'Bruno','retirada','','','Telefone','ready','Cartão de débito',false,'',0,0,0,[[5,1],[10,1]]],
    [105,41,'Lucas','urbano','Rua do Campo, 78','Casa em frente ao campo','WhatsApp','route','Dinheiro',false,'Moto 1',500,10000,0,[[7,1],[8,2]]],
    [106,65,'Júlia','urbano','Praça da Igreja, 12','Ao lado da padaria','WhatsApp','completed','Pix',true,'Moto 2',500,0,0,[[6,1],[9,1]]],
    [107,80,'Pedro','retirada','','','Telefone','completed','Dinheiro',true,'',0,20000,1,[[2,1]]]
  ];
  data.orders = rows.map(([number,minutes,name,kind,address,reference,channel,status,payment,paid,driver,fee,cash,bottles,items]) => {
    const now = Date.now();
    const midnight = Date.parse(dateKey(now)+'T00:00:00-03:00');
    const at = Math.max(midnight,now-minutes*60000);
    const lines = items.map(([index,qty]) => makeItem(catalog[index-1],qty));
    for (const item of lines) data.products.find(p=>p.id===item.productId).stock -= item.qty;
    const trail = [{at,label:'Pedido registrado'}];
    if(status!=='new') trail.push({at:Math.min(now,at+120000),label:labels[status]});
    return {id:'demo-'+number,number,at,name,kind,address,reference,channel,status,payment,paid,driver,fee,cash,
      phone:'',notes:'',map:'',due:'',bottles,returned:0,items:lines,trail};
  });
  data.next = 108;
  return data;
}
// Mesmo prefixo da versão publicada: a v0.5.0 abre os mesmos dados salvos neste navegador.
const prefix='disk-menezes-publico-';
// Aberto direto do disco (file://), o painel usa os dados do navegador para testar sem o Worker.
const hosted=location.protocol!=='file:'&&document.querySelector('meta[name="disk-storage"]')?.content==='server';
const read = key => {try{return localStorage.getItem(prefix+key)}catch{return null}};
const savePref = (key,value) => {try{localStorage.setItem(prefix+key,value)}catch{}};
let environment=read('environment')==='real'?'real':'demo';
let theme=read('theme')==='dark'?'dark':'light';
let railPref=read('rail')==='1';
let menuTone=read('menu')==='light'?'light':'dark';
function load(which=environment){
  try {
    const raw=hosted?null:read(which);
    if(raw) return JSON.parse(raw);
  } catch {}
  return which==='demo'?demoData():blank();
}
let db=load();
let page='board', mode='complete', query='', filter='all', reportDate=dateKey(), historyDate='', analyticsPeriod='week';
let stageFilter='all', channelFilter='all', driverFilter='all';
let edit=null, dialogState=null, noticeTimer, movedTimer, justMoved=null;
const openDetails={};
let overviewCollapsed=read('overview-collapsed')==='1';
let salesVisible=false;
let serverVersion=null, serverReady=!hosted, refreshSequence=0, writing=false;

/* ---------- Gravação (igual ao sistema atual) ---------- */
function storageStatus(message=''){
  $('storage-banner').textContent=message;
  $('storage-banner').hidden=!message;
}
function signInAgain(){
  serverReady=false;
  serverVersion=null;
  salesVisible=false;
  if($('modal').open)$('modal').close();
  db=load();
  $('print').replaceChildren();
  render(true);
  storageStatus('A sessão precisa ser confirmada. ');
  const link=document.createElement('a');
  link.href='/entrar';
  link.target='_top';
  link.textContent='Entrar novamente';
  $('storage-banner').append(link);
}
function cache(next,which){
  try{localStorage.setItem(prefix+which,JSON.stringify(next));return true}
  catch{return false}
}
async function remoteWrite(next,which,expected){
  const response=await fetch('/api/state/'+which,{method:'PUT',headers:{'Content-Type':'application/json'},cache:'no-store',
    body:JSON.stringify({expected,data:next})});
  if(response.status===401||response.status===403||response.redirected){
    signInAgain();
    throw Error('Confirme a sessão para continuar.');
  }
  if(response.status===409) throw Error('Outro acesso alterou os dados. Feche esta tela, consulte a versão atual e tente novamente.');
  if(response.status===413) throw Error('O volume da base excede o limite de gravação. Exporte um backup antes de continuar.');
  if(!response.ok) throw Error('O site não confirmou a gravação. Confira a conexão e tente novamente.');
  return (await response.json()).revision;
}
async function refreshRemote({bootstrap=false}={}){
  if(!hosted||writing) return;
  const sequence=++refreshSequence, which=environment;
  if(bootstrap){
    serverReady=false;
    storageStatus('Conferindo os dados salvos no site…');
  }
  try{
    const response=await fetch('/api/state/'+which,{cache:'no-store'});
    if(sequence!==refreshSequence||which!==environment||writing)return;
    if(response.status===401||response.status===403||response.redirected){
      signInAgain();
      return;
    }
    if(!response.ok)throw Error();
    const result=await response.json();
    if(sequence!==refreshSequence||which!==environment||writing)return;
    const changed=!serverReady||serverVersion!==result.revision;
    if(changed&&$('modal').open&&!bootstrap){
      storageStatus('Há alterações em outro acesso. Feche o formulário para atualizar.');
      return;
    }
    if(changed){
      db=result.data??load(which);
      // O rascunho do novo pedido fica fora da tela e é redesenhado sem perder o que foi digitado.
      render(true);
    }
    serverVersion=result.revision;
    serverReady=true;
    storageStatus();
    updateStorageLabel();
  }catch{
    if(sequence!==refreshSequence||which!==environment)return;
    serverReady=false;
    storageStatus('Dados do site indisponíveis. Verifique a conexão para voltar a gravar.');
    updateStorageLabel();
  }
}
// A revisão evita sobrescrever uma alteração feita por outra aba ou dispositivo.
async function persist(next){
  if(writing)throw Error('Aguarde a gravação em andamento.');
  if(hosted&&!serverReady)throw Error('Aguarde a conexão com os dados do site para gravar.');
  const which=environment;
  if(!hosted){
    const latest=read(which);
    if(latest && JSON.parse(latest).revision!==db.revision){
      db=load();render(true);
      throw Error('Os dados mudaram em outra aba. Confira a versão atual antes de salvar.');
    }
    next.revision=db.revision+1;
    if(!cache(next,which))throw Error('O navegador não conseguiu salvar. Confira o espaço disponível ou abra o site online.');
    db=next;
    return;
  }
  next.revision=db.revision+1;
  refreshSequence++;
  writing=true;
  try{
    serverVersion=await remoteWrite(next,which,serverVersion);
    db=next;
  }finally{writing=false;}
}
async function mutate(fn){
  const next=structuredClone(db);
  fn(next);
  await persist(next);
}

/* ---------- Pequenos componentes ---------- */
function toast(message,label='',act=''){
  clearTimeout(noticeTimer);
  $('notice').innerHTML='<span>'+esc(message)+'</span>'+(label?'<button type="button" class="b s p" data-act="'+act+'">'+esc(label)+'</button>':'');
  $('notice').hidden=false;
  noticeTimer=setTimeout(()=>$('notice').hidden=true,label?6000:3800);
}
function pill(label, color=''){return '<span class="pill '+color+'">'+esc(label)+'</span>'}
function btn(label,act,glyph='',style='',attrs=''){
  return '<button type="button" class="b '+style+'" data-act="'+act+'" '+attrs+'>'+(glyph?icon(glyph):'')+esc(label)+'</button>';
}
function iconBtn(label,act,glyph,attrs=''){
  return '<button type="button" class="ib" data-act="'+act+'" aria-label="'+esc(label)+'" title="'+esc(label)+'" '+attrs+'>'+icon(glyph)+'</button>';
}
function searchBox(placeholder){
  return '<label class="search"><span class="sr">'+esc(placeholder)+'</span>'+icon('search')+'<input id="search" type="search" placeholder="'+esc(placeholder)+'" value="'+esc(query)+'" autocomplete="off"></label>';
}
const options=(entries, selected) => entries.map(entry => {
  const [value,label]=Array.isArray(entry)?entry:[entry,entry];
  return '<option value="'+esc(value)+'" '+(String(value)===String(selected)?'selected':'')+'>'+esc(label)+'</option>';
}).join('');
function pageHead(title,lead='',actions=''){
  return '<header class="ph"><div><h1>'+esc(title)+'</h1>'+(lead?'<p class="lead">'+lead+'</p>':'')+'</div>'+(actions?'<div class="ph-a">'+actions+'</div>':'')+'</header>';
}
function metric(label,value,note,glyph,color=''){
  return '<article class="metric"><div class="metric-top"><span class="tile '+color+'">'+icon(glyph)+'</span>'+esc(label)+'</div><strong>'+esc(value)+'</strong>'+(note?'<small>'+esc(note)+'</small>':'')+'</article>';
}
function stageBadge(status){return '<span class="bd st-'+status+'"><span class="dot"></span>'+esc(stageNames[status])+'</span>'}
function orderTotal(o){return sum(o.items,i=>i.price*i.qty)+o.fee}
function destination(o){return o.kind==='retirada'?'Retirada no balcão':o.address}
function isOverdue(o){return o.due && !isDone(o) && new Date(o.due).getTime()<Date.now()}
function match(o){
  return norm([code(o),o.name,o.address,o.reference,o.phone,o.driver,channelName(o.channel),o.payment,...o.items.map(i=>i.name)].join(' ')).includes(norm(query));
}
function actionFor(o){
  if(o.status==='new') return ['Separar','packing'];
  if(o.status==='packing') return ['Marcar pronto','ready'];
  if(o.status==='ready') return o.kind==='retirada'?['Confirmar retirada','completed']:['Despachar','route'];
  if(o.status==='route') return ['Confirmar entrega','completed'];
  return null;
}
function actionButton(o,style='k s'){
  const action=actionFor(o);
  return action?btn(action[0],'advance','',style,'data-id="'+esc(o.id)+'"'):'';
}
function canEditOrder(order){
  return Boolean(order && mode!=='driver' && ['new','packing','ready'].includes(order.status));
}
function editButton(order,style='g s'){
  return canEditOrder(order)?btn('Editar','edit','edit',style,'data-id="'+esc(order.id)+'" aria-label="Editar pedido '+code(order)+'"'):'';
}
// Mostro até três produtos no card e deixo os demais expansíveis.
function cardItems(items){
  const first=items.slice(0,3), remaining=items.slice(3);
  const list=rows=>'<ul class="items" aria-label="Itens do pedido">'+rows.map(item=>
    '<li><b>'+esc(item.qty)+'×</b><span>'+esc(item.name)+'</span></li>').join('')+'</ul>';
  if(!items.length)return '';
  return list(first)+(remaining.length?'<details><summary>Ver mais '+remaining.length+(remaining.length===1?' produto':' produtos')+'</summary>'+
    list(remaining).replace('class="items"','class="items" style="border:0;margin:0;padding:0"')+'</details>':'');
}
function pendingBottlesBadge(order){
  const pending=order.bottles-order.returned;
  if(pending<=0||order.status==='cancelled') return '';
  return '<span class="pill orange">'+icon('bottle')+(pending===1?'1 casco a recolher':pending+' cascos a recolher')+'</span>';
}
const todayOrders=()=>db.orders.filter(o=>dateKey(o.at)===dateKey());
const dayClosed=()=>latestClosures().some(c=>c.date===dateKey()&&c.state!=='open');

/* ---------- Visão geral: resumo + novo pedido ---------- */
function salesValue(orders=todayOrders()){
  if(!salesVisible)return '<span aria-hidden="true">R$ ••••</span><span class="sr">Valor oculto</span>';
  return esc(money(sum(orders.filter(o=>o.status!=='cancelled'),orderTotal)));
}
function salesEyeLabel(){return salesVisible?'Ocultar valor das vendas':'Mostrar valor das vendas'}
function overviewSummary(today,active){
  const tk=(label,value,note,cls='')=>'<div class="tk"><p class="tk-l">'+esc(label)+'</p><div class="tk-v num '+cls+'">'+value+'</div><p class="tk-n">'+esc(note)+'</p></div>';
  const todaySales=today.filter(o=>o.status!=='cancelled');
  const validOrders=db.orders.filter(o=>o.status!=='cancelled');
  const eye=iconBtn(salesEyeLabel(),'toggle-sales',salesVisible?'eyeOff':'eye','aria-controls="overview-sales-value"');
  return '<section class="tkr" id="overview-metrics" aria-label="Resumo da operação"'+(overviewCollapsed?' hidden':'')+'>'+
    (mode==='complete'?tk('Vendas hoje','<span id="overview-sales-value" aria-live="polite">'+salesValue(today)+'</span>'+eye,
      todaySales.length===1?'1 pedido registrado':todaySales.length+' pedidos registrados'):
      tk('Pedidos de hoje',todaySales.length,'Pedidos registrados no dia'))+
    tk('Pendentes',active.length,'Aguardando entrega ou retirada','acc')+
    tk('Cascos a recolher',sum(validOrders,o=>o.bottles-o.returned),'Vasilhames para recolher')+
    (mode==='complete'?tk('Fiado e a receber',esc(money(sum(validOrders.filter(o=>!o.paid),orderTotal))),'Pagamento em aberto'):
      tk('Concluídos hoje',today.filter(o=>o.status==='completed').length,'Entregas e retiradas'))+'</section>';
}
function blankDraft(){
  return {id:null,kind:'entrega',returned:0,cart:[],original:[],q:'',open:{opt:false,manual:false},
    f:{name:'',address:'',channel:'Telefone',bottles:'0',phone:'',reference:'',due:'',notes:'',payment:'Pix',cash:'',
      fee:decimalText(deliveryFeeDefault()),pstat:'pending','manual-name':'','manual-price':'','manual-qty':'1'}};
}
let draft=null;
function board(){
  if(!draft)draft=blankDraft();
  const today=todayOrders();
  const active=db.orders.filter(o=>!isDone(o));
  const fresh=active.filter(o=>o.status==='new').length;
  const closed=dayClosed();
  const lead=active.length+(active.length===1?' pedido aberto':' pedidos abertos')+' · '+fresh+(fresh===1?' novo aguardando':' novos aguardando')+' separação. '+
    '<button type="button" class="lnk" data-act="navigate" data-id="orders">Ver pedidos</button>';
  const toggle=btn(overviewCollapsed?'Mostrar resumo':'Ocultar resumo','toggle-overview',overviewCollapsed?'chevronDown':'chevronUp','g s',
    'id="overview-toggle" aria-controls="overview-metrics" aria-expanded="'+!overviewCollapsed+'"');
  return pageHead(cap(longDate(Date.now())),lead,toggle)+overviewSummary(today,active)+
    (closed?'<div class="banner">'+icon('lock')+'<span>O dia está fechado. '+(allowed('reports')?'Para registrar pedidos, <button type="button" class="lnk" data-act="navigate" data-id="reports">reabra o dia em Fechamento</button>.':'Peça a reabertura do dia em Fechamento para registrar pedidos.')+'</span></div>':'')+
    orderForm(draft,'draft',closed);
}
function orderForm(st,scope,locked=false){
  const f=st.f, isEdit=scope==='edit';
  const inp=(label,name,attrs='',cls='',type='text')=>'<label class="fl '+cls+'"><span>'+label+'</span><input name="'+name+'" type="'+type+'" data-f value="'+esc(f[name]??'')+'" '+attrs+'></label>';
  const sel=(label,name,list,cls='')=>'<label class="fl '+cls+'"><span>'+label+'</span><select name="'+name+'" data-f>'+options(list,f[name])+'</select></label>';
  const seg=(legend,name,opts,value,cls='')=>'<fieldset class="seg '+cls+'"><legend>'+legend+'</legend><div class="seg-o">'+
    opts.map(([v,l,g])=>'<label><input type="radio" name="'+name+'" value="'+v+'"'+(value===v?' checked':'')+'><span>'+(g?icon(g):'')+l+'</span></label>').join('')+'</div></fieldset>';
  const client='<section class="card of-client" aria-labelledby="'+scope+'-hc"><div class="card-h"><h2 id="'+scope+'-hc">Cliente e entrega</h2></div><div class="g2">'+
    seg('Tipo de pedido','kind',[['entrega','Entrega','truck'],['retirada','Retirada','store']],st.kind,'span2')+
    inp('Nome ou identificação','name','maxlength="90" autocomplete="off" placeholder="Nome do cliente"','span2')+
    inp('Local da entrega','address','maxlength="180" autocomplete="off" placeholder="Rua e número ou nome do sítio"','span2 js-deliv')+
    sel('Canal','channel',orderChannels)+
    inp(st.returned?'Cascos do pedido':'Cascos a recolher','bottles','min="'+(st.returned||0)+'" max="10000" step="1" inputmode="numeric"','','number')+
    sel('Pagamento','payment',payments)+
    inp('Troco para (R$)','cash','inputmode="decimal" maxlength="14" placeholder="Opcional" autocomplete="off"','js-cash')+
    inp('Taxa de entrega (R$)','fee','inputmode="decimal" maxlength="14" autocomplete="off"','js-deliv')+
    seg('Situação do pagamento','pstat',[['pending','A receber','clock'],['paid','Recebido','check']],f.pstat,'span2 pay')+
    '<details class="opt span2" data-open="opt"'+(st.open.opt?' open':'')+'><summary>Dados opcionais</summary><div class="g2">'+
    inp('Telefone para contato','phone','maxlength="24" inputmode="tel" autocomplete="off"','','tel')+
    inp('Entregar até','due','','js-deliv','datetime-local')+
    inp('Ponto de referência','reference','maxlength="280" placeholder="Ex.: portão azul, depois da ponte" autocomplete="off"','span2 js-deliv')+
    '<label class="fl span2"><span>Observações</span><textarea name="notes" data-f rows="2" maxlength="350">'+esc(f.notes)+'</textarea></label></div></details></div></section>';
  const products='<section class="card of-prod" aria-labelledby="'+scope+'-hp"><div class="card-h"><h2 id="'+scope+'-hp">Produtos</h2><span class="cnt js-count" aria-live="polite"></span></div>'+
    '<div class="of-search"><label class="search"><span class="sr">Buscar produto</span>'+icon('search')+'<input class="js-pq" type="search" placeholder="Buscar produto ou categoria" autocomplete="off" value="'+esc(st.q)+'"></label></div>'+
    '<div class="plist js-plist" role="list" aria-label="Produtos disponíveis"></div>'+
    '<details class="opt avulso" data-open="manual"'+(st.open.manual?' open':'')+'><summary>Item avulso</summary><div class="g3">'+
    inp('Nome do item','manual-name','maxlength="120" autocomplete="off"','span3')+
    inp('Unitário (R$)','manual-price','inputmode="decimal" maxlength="14" autocomplete="off"')+
    inp('Quantidade','manual-qty','inputmode="numeric" maxlength="4" autocomplete="off"')+
    '<button type="button" class="b" data-act="manual">'+icon('plus')+'Adicionar avulso</button></div></details>'+
    '<div class="sumb"><h3>Resumo do pedido</h3><div class="js-cart"></div><div class="tots js-sub"></div></div>'+
    '<p class="err js-err" role="alert" hidden></p>'+
    '<div class="of-foot"><div class="js-tot" aria-live="polite"></div><div class="of-actions">'+(isEdit?btn('Cancelar','dismiss'):btn('Limpar','clear'))+
    '<button class="b p" type="submit"'+(locked?' disabled':'')+'>'+(isEdit?'Salvar alterações':'Salvar pedido')+'</button></div></div></section>';
  return '<form class="of" data-form="order" data-of="'+scope+'" novalidate>'+client+products+'</form>';
}
const formRoot=scope=>document.querySelector('form[data-of="'+scope+'"]');
const formState=scope=>scope==='edit'?edit:draft;
function available(product,st){
  return product.stock+sum(st.original.filter(i=>i.productId===product.id),i=>i.qty);
}
const inCart=(id,st)=>sum(st.cart.filter(i=>i.productId===id),i=>Number.isInteger(i.qty)?i.qty:0);
function productList(st){
  const term=norm(st.q);
  const products=db.products.filter(p=>p.active&&norm(p.name+' '+p.category).includes(term)).sort(compareProductNames);
  return products.map(p=>{
    const qty=inCart(p.id,st), left=available(p,st)-qty;
    return '<div class="pr'+(qty?' on':'')+'" role="listitem"><div><p class="pr-t">'+esc(p.name)+'</p><p class="sm">'+money(p.price)+' · '+
      (left<=0&&!qty?'<span class="neg">Esgotado</span>':Math.max(0,left)+' em estoque')+(p.bottle?' · Retornável':'')+'</p></div>'+
      '<div class="stp"><button type="button" data-act="dec-item" data-id="'+esc(p.id)+'" aria-label="Remover um '+esc(p.name)+'"'+(qty?'':' disabled')+'>'+icon('minus')+'</button>'+
      '<output aria-label="Quantidade de '+esc(p.name)+'">'+qty+'</output>'+
      '<button type="button" data-act="add-item" data-id="'+esc(p.id)+'" aria-label="Adicionar um '+esc(p.name)+'"'+(left>0?'':' disabled')+'>'+icon('plus')+'</button></div></div>';
  }).join('')||'<p class="sm" style="padding:16px 20px">Nenhum produto encontrado. Você pode lançar um item avulso.</p>';
}
const lineValue=item=>Number.isInteger(item.qty)&&item.qty>0?item.qty*item.price:0;
function cartLines(st){
  return st.cart.map((item,index)=>'<div class="cl"><div><p>'+esc(item.name)+'</p><p class="sm">'+money(item.price)+' por un.'+(item.productId?'':' · avulso')+'</p></div>'+
    '<input class="qty" type="number" min="1" max="9999" required data-qty="'+index+'" aria-label="Quantidade de '+esc(item.name)+'" value="'+esc(item.qty)+'">'+
    '<span class="cl-v num js-lv">'+money(lineValue(item))+'</span>'+
    iconBtn('Remover '+item.name,'remove-item','close','data-id="'+index+'"')+'</div>').join('')||
    '<p class="cart-empty">Os produtos escolhidos aparecem aqui.</p>';
}
function formTotals(st){
  const subtotal=sum(st.cart,lineValue);
  const pickup=st.kind==='retirada';
  const fee=pickup?0:cents(st.f.fee)||0;
  const cash=st.f.payment==='Dinheiro'?(cents(st.f.cash)||0):0;
  return {subtotal,fee,pickup,cash,total:subtotal+fee};
}
function subtotalLines(st){
  const t=formTotals(st);
  return '<div class="tl"><span>Subtotal</span><span class="num">'+money(t.subtotal)+'</span></div>'+
    (t.pickup?'':'<div class="tl"><span>Taxa de entrega</span><span class="num">'+money(t.fee)+'</span></div>');
}
function totalLine(st){
  const t=formTotals(st);
  return '<div class="tt"><span>Total do pedido'+(t.cash&&t.cash>=t.total?'<small>Troco '+money(t.cash-t.total)+'</small>':'')+'</span><strong class="num">'+money(t.total)+'</strong></div>';
}
function refreshForm(scope,{cart=true,list=true}={}){
  const root=formRoot(scope), st=formState(scope);
  if(!root||!st)return;
  const pickup=st.kind==='retirada';
  for(const el of root.querySelectorAll('.js-deliv')){
    el.hidden=pickup;
    for(const input of el.querySelectorAll('input,textarea')) input.disabled=pickup;
  }
  root.querySelector('.js-cash').hidden=st.f.payment!=='Dinheiro';
  if(list)root.querySelector('.js-plist').innerHTML=productList(st);
  if(cart)root.querySelector('.js-cart').innerHTML=cartLines(st);
  root.querySelector('.js-sub').innerHTML=subtotalLines(st);
  root.querySelector('.js-tot').innerHTML=totalLine(st);
  const units=sum(st.cart,i=>Number.isInteger(i.qty)?i.qty:0);
  root.querySelector('.js-count').textContent=units+(units===1?' item':' itens');
}
function addItem(scope,id){
  const st=formState(scope), product=getProduct(id);
  const same=st.cart.find(i=>i.productId===id&&i.price===product.price);
  if(available(product,st)<=inCart(id,st)) throw Error('Estoque insuficiente para este produto.');
  if(same&&Number.isInteger(same.qty)) same.qty++;
  else if(same) same.qty=1;
  else st.cart.push(makeItem(product,1));
  refreshForm(scope);
}
function removeOne(scope,id){
  const st=formState(scope);
  for(let index=st.cart.length-1;index>=0;index--){
    const item=st.cart[index];
    if(item.productId!==id)continue;
    if(Number.isInteger(item.qty)&&item.qty>1)item.qty--;
    else st.cart.splice(index,1);
    break;
  }
  refreshForm(scope);
}
function addManual(scope){
  const st=formState(scope), f=st.f;
  const name=(f['manual-name']||'').trim(), value=(f['manual-price']||'').trim(), price=cents(value), qty=Number(f['manual-qty']);
  if(!name||!/^\d+(?:[,.]\d{1,2})?$/.test(value)||!Number.isSafeInteger(price)||!Number.isInteger(qty)||qty<1||qty>9999){
    throw fieldError('Preencha o nome, o valor unitário e uma quantidade válida do item avulso.','manual-name');
  }
  st.cart.push({productId:null,name,price,qty,bottle:false});
  f['manual-name']='';f['manual-price']='';f['manual-qty']='1';
  const root=formRoot(scope);
  root.elements['manual-name'].value='';root.elements['manual-price'].value='';root.elements['manual-qty'].value='1';
  refreshForm(scope);
  root.elements['manual-name'].focus();
}
const fieldError=(message,field)=>Object.assign(Error(message),{field});
async function saveOrder(scope){
  const st=formState(scope), f=st.f;
  const pickup=st.kind==='retirada';
  const items=structuredClone(st.cart);
  if(!items.length||items.some(i=>!Number.isInteger(i.qty)||i.qty<1||i.qty>9999)) throw Error('Adicione itens com quantidades válidas.');
  if(!pickup&&!(f.address||'').trim()) throw fieldError('Informe o endereço ou nome do local da entrega.','address');
  const bottles=Number(f.bottles);
  if(String(f.bottles).trim()===''||!Number.isInteger(bottles)||bottles<(st.returned||0)||bottles>10000) throw fieldError('Confira a quantidade de cascos.','bottles');
  const fee=pickup?0:cents(f.fee)||0;
  const cash=f.payment==='Dinheiro'?cents(f.cash)||0:0;
  if(!Number.isSafeInteger(fee)||!Number.isSafeInteger(cash)||fee<0||cash<0) throw Error('Confira os valores da taxa e do troco.');
  const total=sum(items,i=>i.qty*i.price)+fee;
  if(!Number.isSafeInteger(total)) throw Error('Confira o total do pedido.');
  if(cash&&cash<total) throw fieldError('O valor do troco para precisa ser igual ou maior que o total.','cash');
  const previous=st.id?getOrder(st.id):null;
  if(!previous&&!serverReady) throw Error('Aguarde a conexão com os dados para abrir um pedido.');
  if(!previous&&dayClosed()) throw Error('O dia está fechado. Use Fechamento e escolha Reabrir dia.');
  if(st.id&&!canEditOrder(previous)) throw Error('Este pedido não pode mais ser editado.');
  let due='';
  if(!pickup&&f.due){
    const parsed=new Date(f.due+'-03:00');
    if(!Number.isFinite(parsed.getTime())) throw fieldError('Confira o horário de entrega.','due');
    due=parsed.toISOString();
  }
  const paid=f.pstat==='paid';
  const order={id:previous?.id||uid(),at:previous?.at||Date.now(),number:previous?.number||db.next,
    status:previous?.status||'new',driver:pickup?'':previous?.driver||'',items,fee,cash,due,
    returned:previous?.returned||0,bottles,name:(f.name||'').trim(),kind:st.kind,
    address:pickup?'':f.address.trim(),reference:pickup?'':(f.reference||'').trim(),map:pickup?'':previous?.map||'',
    notes:(f.notes||'').trim(),phone:(f.phone||'').trim(),channel:f.channel,payment:f.payment,
    paid,trail:[...previous?.trail||[]]};
  const paidNote=previous&&previous.paid!==order.paid?(order.paid?' · Pagamento recebido':' · Recebimento desmarcado'):'';
  order.trail.push({at:Date.now(),label:previous?'Pedido atualizado'+paidNote:'Pedido registrado'+(order.paid?' · Pagamento recebido':'')});
  await mutate(data=>{
    adjustInventory(data,previous?.items||[],items);
    if(previous) data.orders[data.orders.findIndex(o=>o.id===previous.id)]=order;
    else {data.next++;data.orders.push(order);}
  });
  if(previous){
    justMoved=order.id;
    finish('Pedido '+code(order)+' atualizado.');
    focusOrder(order.id);
  }else{
    draft=blankDraft();
    render();
    window.scrollTo(0,0);
    formRoot('draft')?.elements.name.focus({preventScroll:true});
    toast('Pedido '+code(order)+' registrado.',allowed('orders')?'Ver em Pedidos':'',allowed('orders')?'go-orders':'');
  }
}
function inputTime(value){
  if(!value) return '';
  return dateKey(value)+'T'+new Intl.DateTimeFormat('en-GB',{timeZone:zone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(value));
}
// A edição abre em janela, com o mesmo formulário do novo pedido.
function editOrder(order){
  const pickup=order.kind==='retirada';
  edit={id:order.id,kind:pickup?'retirada':'entrega',returned:order.returned||0,cart:structuredClone(order.items),original:structuredClone(order.items),q:'',
    open:{opt:Boolean(order.phone||order.reference||order.due||order.notes),manual:false},
    f:{name:order.name,address:order.address,channel:channelName(order.channel),bottles:String(order.bottles||0),phone:order.phone,
      reference:order.reference,due:inputTime(order.due),notes:order.notes,payment:order.payment,cash:order.cash?decimalText(order.cash):'',
      fee:decimalText(pickup?deliveryFeeDefault():order.fee),pstat:order.paid?'paid':'pending','manual-name':'','manual-price':'','manual-qty':'1'}};
  openModal('Editar pedido '+code(order),fullDate(order.at)+' · '+stageNames[order.status],orderForm(edit,'edit'),'','','xl');
  refreshForm('edit');
  formRoot('edit').elements.name.focus();
}
const cleanLink = value => {
  if(!value) return '';
  try{const url=new URL(value);return ['http:','https:'].includes(url.protocol)?url.href:''}catch{return ''}
};
function adjustInventory(data,before,after){
  const ids=new Set([...before,...after].map(i=>i.productId).filter(Boolean));
  for(const id of ids){
    const product=data.products.find(p=>p.id===id);
    const oldQty=sum(before.filter(i=>i.productId===id),i=>i.qty);
    const newQty=sum(after.filter(i=>i.productId===id),i=>i.qty);
    if(oldQty===newQty) continue;
    if(!product || (newQty>oldQty&&(!product.active||product.stock+oldQty<newQty))){
      throw Error('Estoque insuficiente ou produto indisponível: '+(product?.name||'produto do catálogo')+'.');
    }
    product.stock+=oldQty-newQty;
  }
}

/* ---------- Pedidos ---------- */
function ordersScope(){
  const driverView=mode==='driver';
  let scope=db.orders.filter(o=>match(o));
  if(driverView) scope=scope.filter(o=>o.kind!=='retirada'&&(o.status==='ready'||o.status==='route'));
  else scope=scope.filter(o=>!isDone(o)||dateKey(o.at)===dateKey());
  if(channelFilter!=='all') scope=scope.filter(o=>channelName(o.channel)===channelFilter);
  if(driverFilter!=='all') scope=scope.filter(o=>o.driver===driverFilter);
  return scope;
}
function ordersPage(){
  const driverView=mode==='driver';
  const scope=ordersScope();
  const stages=driverView?['ready','route']:stageOrder;
  if(stageFilter!=='all'&&stageFilter!=='open'&&!stages.includes(stageFilter)) stageFilter='all';
  const list=scope.filter(o=>stageFilter==='all'||(stageFilter==='open'?!isDone(o):o.status===stageFilter));
  // A ordem depende só do horário do pedido, nunca da etapa: ao avançar, o card fica no mesmo lugar.
  // "Todos" mostra o mais recente primeiro; as etapas funcionam como fila, do mais antigo ao mais novo.
  const newestFirst=!driverView&&stageFilter==='all';
  list.sort(driverView?(a,b)=>(a.due||'9999').localeCompare(b.due||'9999')||a.at-b.at:newestFirst?(a,b)=>b.at-a.at:(a,b)=>a.at-b.at);
  const chip=(id,label,count,dot='')=>'<button type="button" class="chip'+(dot?' st-'+dot:'')+'" data-act="stage" data-id="'+id+'" aria-pressed="'+(stageFilter===id)+'">'+
    (dot?'<span class="dot"></span>':'')+label+'<span class="cnt">'+count+'</span></button>';
  const lead=driverView?'Entregas prontas para sair e em rota, pelo prazo de entrega.':
    stageFilter==='all'?'Pedidos em aberto e os finalizados hoje, do mais recente ao mais antigo.':'Fila desta etapa, do pedido mais antigo ao mais novo.';
  return pageHead('Pedidos',lead,driverView?'':btn('Novo pedido','new','plus','p'))+
    '<div class="toolbar">'+searchBox('Buscar pedido, cliente ou endereço')+
    '<label class="fl"><span>Canal</span><select id="f-channel">'+options([['all','Todos os canais'],...orderChannels],channelFilter)+'</select></label>'+
    '<label class="fl"><span>Entregador</span><select id="f-driver">'+options([['all','Todos os entregadores'],['','Sem responsável'],...db.drivers],driverFilter)+'</select></label></div>'+
    '<div class="chips" role="group" aria-label="Filtrar por etapa">'+chip('all','Todos',scope.length)+
    (driverView?'':chip('open','Em aberto',scope.filter(o=>!isDone(o)).length))+
    stages.map(s=>chip(s,stageNames[s],scope.filter(o=>o.status===s).length,s)).join('')+'</div>'+
    (list.length?'<div class="og">'+list.map(orderCard).join('')+'</div>':'<p class="empty">Nenhum pedido encontrado com estes filtros.</p>')+
    (allowed('history')?'<p class="foot-note">Pedidos finalizados em outros dias ficam no <button type="button" class="lnk" data-act="navigate" data-id="history">Histórico</button>.</p>':'');
}
function orderCard(o){
  const open=!!openDetails[o.id];
  const tags=[
    o.paid?pill('Pago','green'):pill('A receber','orange'),
    '<span class="pill">'+icon(channelIcon(o.channel))+esc(channelName(o.channel))+' · '+esc(o.payment)+'</span>',
    o.driver?'<span class="pill blue">'+icon('truck')+esc(o.driver)+'</span>':'',
    pendingBottlesBadge(o),
    o.cash&&o.status!=='cancelled'?pill('Troco '+money(o.cash-orderTotal(o))):''
  ].join('');
  const due=o.due?pill((isOverdue(o)?'Atrasado · ':'Até ')+time(o.due),isOverdue(o)?'red':''):'';
  return '<article class="oc st-'+o.status+(justMoved===o.id?' moved':'')+'" id="oc-'+esc(o.id)+'" tabindex="-1" aria-labelledby="oc-t-'+esc(o.id)+'">'+
    '<header class="oc-h">'+stageBadge(o.status)+'<span class="oc-n">'+code(o)+'</span><span class="sm num">'+time(o.at)+'</span>'+due+
    '<strong class="oc-v num">'+money(orderTotal(o))+'</strong></header>'+
    '<div class="oc-b"><h3 class="oc-t" id="oc-t-'+esc(o.id)+'">'+esc(o.name||destination(o))+'</h3>'+
    '<p class="oc-d">'+icon(o.kind==='retirada'?'store':'pin')+'<span>'+esc(destination(o))+'</span></p>'+
    (o.reference?'<p class="sm oc-r">'+esc(o.reference)+'</p>':'')+cardItems(o.items)+'<div class="tags">'+tags+'</div></div>'+
    '<footer class="oc-f">'+btn('Detalhes','details',open?'chevronUp':'chevronDown','g s','data-id="'+esc(o.id)+'" aria-expanded="'+open+'" aria-controls="det-'+esc(o.id)+'"')+
    editButton(o)+actionButton(o)+'</footer>'+(open?detailBlock(o):'')+'</article>';
}
function detailBlock(o,withAdvance=false){
  const destinationLink=o.kind==='retirada'?'':cleanLink(o.map)||('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(o.address+' Biquinhas MG'));
  const digits=o.phone.replace(/\D/g,'');
  const tel=digits.length>=10?'<a class="b s" href="tel:+'+(digits.length<=11?'55':'')+digits+'">'+icon('phone')+'Ligar</a>':'';
  const cancel=!isDone(o)&&mode!=='driver'?btn('Cancelar pedido','cancel','','s r','data-id="'+esc(o.id)+'"'):'';
  const fail=o.status==='route'?btn('Voltar para expedição','fail','','s','data-id="'+esc(o.id)+'"'):'';
  return '<div class="det" id="det-'+esc(o.id)+'">'+
    '<section><h4>Destino</h4><p class="textbreak"><strong>'+esc(destination(o))+'</strong></p>'+
    (o.reference?'<p class="textbreak">'+esc(o.reference)+'</p>':'')+(o.phone?'<p class="sm">'+esc(o.phone)+'</p>':'')+
    (o.due?'<p class="sm">Entregar até '+fullDate(o.due)+'</p>':'')+
    (destinationLink||tel?'<div class="actions">'+(destinationLink?'<a class="b s" target="_blank" rel="noopener noreferrer" href="'+esc(destinationLink)+'">'+icon('pin')+'Abrir mapa</a>':'')+tel+'</div>':'')+'</section>'+
    '<section><h4>Pagamento</h4><p>'+esc(o.payment)+' · '+(o.paid?'recebido':'a receber')+(o.cash?' · Troco '+money(o.cash-orderTotal(o)):'')+'</p>'+
    '<p class="sm">Entrega '+money(o.fee)+' · Total '+money(orderTotal(o))+'</p>'+
    (o.status!=='cancelled'&&!o.paid?'<div class="actions">'+btn('Marcar recebido','paid','check','s','data-id="'+esc(o.id)+'"')+'</div>':'')+'</section>'+
    '<section><h4>Itens</h4>'+o.items.map(i=>'<div class="itemline"><span>'+i.qty+' × '+esc(i.name)+'</span><strong class="num">'+money(i.qty*i.price)+'</strong></div>').join('')+
    (o.notes?'<p class="sm textbreak" style="margin-top:6px">'+esc(o.notes)+'</p>':'')+'</section>'+
    '<section><h4>Cascos retornáveis</h4><p>'+o.returned+' de '+o.bottles+' recolhido(s)</p>'+
    (o.status!=='cancelled'&&o.bottles>o.returned?'<div class="actions">'+btn('Registrar devolução','bottles','bottle','s','data-id="'+esc(o.id)+'"')+'</div>':'')+'</section>'+
    '<section class="span2"><h4>Movimentações</h4><ol class="timeline">'+o.trail.map(entry=>'<li>'+fullDate(entry.at)+' · '+esc(entry.label)+'</li>').join('')+'</ol></section>'+
    '<div class="det-a">'+btn('Copiar resumo','copy','copy','s','data-id="'+esc(o.id)+'"')+
    (o.kind!=='retirada'?'<a class="b s" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text='+esc(encodeURIComponent(orderText(o)))+'">'+icon('chat')+'WhatsApp</a>':'')+
    btn('Imprimir','print','print','s','data-id="'+esc(o.id)+'"')+(withAdvance?editButton(o,'s')+actionButton(o):'')+fail+cancel+'</div></div>';
}
function focusOrder(id){
  const card=document.getElementById('oc-'+id)||document.getElementById('hr-'+id);
  if(!card)return;
  (card.querySelector('[data-act="advance"]')||card).focus({preventScroll:true});
  card.scrollIntoView({block:'nearest'});
}
function markMoved(id){
  justMoved=id;
  clearTimeout(movedTimer);
  movedTimer=setTimeout(()=>{justMoved=null;document.querySelector('.oc.moved')?.classList.remove('moved')},1600);
}

/* ---------- Histórico ---------- */
function historyRows(){
  return db.orders.filter(o=>match(o)&&(!historyDate||dateKey(o.at)===historyDate)&&
    (filter==='all'||(filter==='bottles'?o.bottles>o.returned&&o.status!=='cancelled':filter==='unpaid'?!o.paid&&o.status!=='cancelled':(filter==='active'?!isDone(o):o.status===filter)))).sort((a,b)=>b.at-a.at);
}
function historyPage(){
  const orders=historyRows();
  return pageHead('Histórico','Todos os pedidos registrados, do mais recente ao mais antigo.',btn('Exportar CSV','csv','download'))+
    '<div class="toolbar">'+searchBox('Buscar no histórico')+
    '<label class="fl"><span>Situação</span><select id="filter">'+options([['all','Todas as situações'],['active','Em andamento'],...Object.entries(labels),['unpaid','A receber'],['bottles','Cascos pendentes']],filter)+'</select></label>'+
    '<label class="fl"><span>Data do pedido</span><input id="history-date" type="date" value="'+esc(historyDate)+'"></label></div>'+
    '<p class="sm" style="margin-bottom:10px">'+orders.length+' pedido(s)</p>'+
    (orders.length?'<div class="hl"><div class="hcols" aria-hidden="true"><span>Pedido e destino</span><span>Situação e data</span><span>Valor e pagamento</span><span style="text-align:right">Ações</span></div>'+orders.map(historyRow).join('')+'</div>':
      '<p class="empty">Nenhum pedido encontrado.</p>');
}
function historyRow(o){
  const open=!!openDetails[o.id], name=o.name||destination(o);
  const paymentState=o.status==='cancelled'?'':o.paid?'<span>Recebido</span>':'<span class="pill orange">'+icon('clock')+'A receber</span>';
  return '<article class="hr st-'+o.status+'" id="hr-'+esc(o.id)+'" tabindex="-1"><div class="hr-r">'+
    '<div><p class="ell" title="'+esc(name)+'"><span class="oc-n">'+code(o)+'</span> <strong>'+esc(name)+'</strong></p><p class="sm ell" title="'+esc(destination(o))+'">'+esc(destination(o))+'</p>'+pendingBottlesBadge(o)+'</div>'+
    '<div>'+stageBadge(o.status)+'<p class="sm">'+fullDate(o.at)+' · '+esc(channelName(o.channel))+'</p></div>'+
    '<div><p class="num strong">'+money(orderTotal(o))+'</p><div class="sm history-payment">'+paymentState+'<span>'+esc(o.payment)+'</span></div></div>'+
    '<div class="actions">'+btn('Detalhes','details',open?'chevronUp':'chevronDown','g s','data-id="'+esc(o.id)+'" aria-expanded="'+open+'" aria-controls="det-'+esc(o.id)+'"')+editButton(o)+'</div></div>'+
    (open?detailBlock(o,true):'')+'</article>';
}

/* ---------- Produtos e estoque ---------- */
function stock(){
  const all=db.products;
  const low=all.filter(p=>p.active&&p.stock<=p.min).length, archived=all.filter(p=>!p.active).length;
  const products=all.filter(p=>norm(p.name+' '+p.category).includes(norm(query))&&(filter==='all'||(filter==='low'?p.active&&p.stock<=p.min:!p.active))).sort(compareProductNames);
  const groups=new Map();
  for(const p of products){if(!groups.has(p.category))groups.set(p.category,[]);groups.get(p.category).push(p);}
  const chip=(id,label,count)=>'<button type="button" class="chip" data-act="stock-filter" data-id="'+id+'" aria-pressed="'+(filter===id)+'">'+label+'<span class="cnt">'+count+'</span></button>';
  const row=p=>{
    const status=!p.active?pill('Arquivado'):p.stock===0?pill('Esgotado','red'):p.stock<=p.min?pill('Estoque baixo','orange'):pill('Disponível','green');
    const level=Math.min(100,Math.round(p.stock/Math.max(1,p.min*3)*100));
    return '<div class="prow'+(p.active?'':' off')+'"><div><p class="pr-t">'+esc(p.name)+'</p><p class="sm">'+esc(p.category)+(p.bottle?' · Retornável':'')+'</p></div>'+
      '<div><p class="num strong">'+money(p.price)+'</p><p class="sm">Preço unitário</p></div>'+
      '<div><p class="lvl-t"><span class="num strong">'+p.stock+' un.</span><span class="sm">Mín. '+p.min+'</span></p><div class="bar'+(p.stock===0?' out':p.stock<=p.min?' low':'')+'" aria-hidden="true"><i style="width:'+level+'%"></i></div></div>'+
      '<div>'+status+'</div><div class="actions">'+btn('Ajustar estoque','stock-adjust','','s','data-id="'+esc(p.id)+'"')+btn('Editar','product','edit','g s','data-id="'+esc(p.id)+'" aria-label="Editar '+esc(p.name)+'"')+'</div></div>';
  };
  return pageHead('Produtos e estoque','O novo pedido usa estes saldos. Produtos arquivados não aparecem para venda.',btn('Novo produto','product','plus','p'))+
    '<div class="toolbar">'+searchBox('Buscar produto ou categoria')+'</div>'+
    '<div class="chips" role="group" aria-label="Filtrar produtos">'+chip('all','Todos os produtos',all.length)+chip('low','Estoque baixo',low)+chip('inactive','Arquivados',archived)+'</div>'+
    (products.length?[...groups].sort((a,b)=>productNameCollator.compare(a[0],b[0])).map(([category,rows])=>
      '<section class="pgrp" aria-label="'+esc(category)+'"><h2 class="gh">'+esc(category)+'<span class="cnt">'+rows.length+'</span></h2><div class="card">'+rows.map(row).join('')+'</div></section>').join(''):
      '<p class="empty">Nenhum produto encontrado.</p>');
}

/* ---------- Fechamento ---------- */
function reportOrders(){return db.orders.filter(o=>dateKey(o.at)===reportDate)}
function reportTotals(orders){
  const valid=orders.filter(o=>o.status!=='cancelled');
  const paid=valid.filter(o=>o.paid);
  return {valid,paid,unpaid:valid.filter(o=>!o.paid),cancelled:orders.length-valid.length};
}
function reports(print=false){
  const orders=reportOrders(), t=reportTotals(orders), closing=latestClosures().find(c=>c.date===reportDate);
  const closed=closing&&closing.state!=='open';
  const closureActions=closed?btn('Reabrir dia','reopen-day','','p'):btn('Fechar dia','close-day','check','p');
  const products=new Map();
  for(const order of t.valid) for(const item of order.items) products.set(item.name,(products.get(item.name)||0)+item.qty);
  const paymentsRows=payments.map(method=>[method,sum(t.paid.filter(o=>o.payment===method),orderTotal),sum(t.unpaid.filter(o=>o.payment===method),orderTotal)]);
  const byDriver=db.drivers.map(driver=>[driver,t.valid.filter(o=>o.driver===driver&&o.status==='completed').length]);
  const skipKm=(db.skipMileage||[]).includes(reportDate);
  const km=skipKm?[]:db.mileage.filter(entry=>entry.date===reportDate);
  return (print?'<h1>Disk Menezes · Fechamento</h1><p>'+dayLabel(reportDate)+'</p>':
    pageHead('Fechamento','Movimento de '+dayLabel(reportDate)+(closing?' · '+(closed?'fechado às ':'reaberto às ')+time(closing.at):'')+'.',closureActions)+
    '<div class="toolbar"><label class="fl"><span>Data do movimento</span><input id="report-date" type="date" value="'+esc(reportDate)+'"></label>'+
    (closing?pill(closed?'Fechado às '+time(closing.at):'Reaberto às '+time(closing.at),closed?'green':'orange'):'')+
    '<div class="actions" style="margin-left:auto">'+btn('Copiar resumo','copy-closing','copy')+btn('Imprimir / PDF','report-print','print')+btn('Exportar CSV','csv','download')+'</div></div>')+
    '<div class="metrics report-metrics">'+metric('Vendas registradas',money(sum(t.valid,orderTotal)),t.valid.length+' pedido(s)','box')+
    metric('Recebido',money(sum(t.paid,orderTotal)),t.paid.length+' pedido(s) pagos','wallet','green')+
    metric('A receber',money(sum(t.unpaid,orderTotal)),t.unpaid.length+' pedido(s) pendentes','clock','orange')+
    metric('Cancelados',t.cancelled,'Pedidos do dia','close','blue')+'</div>'+
    '<div class="report-grid"><section class="panel"><h2>Meios de pagamento</h2>'+paymentsRows.map(([method,paid,unpaid])=>
      '<div class="itemline"><span><strong>'+esc(method)+'</strong><br><small>A receber '+money(unpaid)+'</small></span><strong class="num">'+money(paid)+'</strong></div>').join('')+'</section>'+
    '<section class="panel"><h2>Itens vendidos</h2>'+([...products].sort((a,b)=>b[1]-a[1]).map(([name,qty])=>'<div class="itemline"><span>'+esc(name)+'</span><strong class="num">'+qty+'</strong></div>').join('')||'<p class="sm">Sem itens nesta data.</p>')+'</section>'+
    '<section class="panel"><div class="row" style="justify-content:space-between;margin-bottom:6px"><h2 style="margin:0">Entregas e quilometragem</h2>'+(print?'':'<div class="actions">'+(skipKm?'':btn('Registrar km','mileage','plus','s'))+btn(skipKm?'Ativar km':'Pular km','toggle-km','','g s')+'</div>')+'</div>'+
    (byDriver.map(([name,count])=>'<div class="itemline"><span>'+esc(name)+'</span><strong>'+count+' concluída(s)</strong></div>').join('')||'<p class="sm">Nenhum entregador cadastrado.</p>')+
    (skipKm?'<p class="sm">Quilometragem dispensada neste dia.</p>':'')+km.map(entry=>'<div class="itemline"><span>'+esc(entry.vehicle)+'<br><small>'+entry.start+' → '+entry.end+' km</small></span><strong>'+Number((entry.end-entry.start).toFixed(2))+' km</strong></div>').join('')+'</section>'+
    '<section class="panel"><h2>Taxas e retornáveis</h2><div class="itemline"><span>Taxas de entrega</span><strong class="num">'+money(sum(t.valid,o=>o.fee))+'</strong></div>'+
    '<div class="itemline"><span>Cascos pendentes neste movimento</span><strong>'+sum(t.valid,o=>o.bottles-o.returned)+'</strong></div></section></div>'+(print?'':closingHistory());
}
function latestClosures(){
  const byDate=new Map();
  for(const row of db.closures) if(!byDate.has(row.date)||byDate.get(row.date).at<=row.at)byDate.set(row.date,row);
  return [...byDate.values()].sort((a,b)=>b.date.localeCompare(a.date));
}
function dailySummary(orders){
  const t=reportTotals(orders);
  return {orders:orders.length,gross:sum(t.valid,orderTotal),received:sum(t.paid,orderTotal),open:sum(t.unpaid,orderTotal),
    cancelled:t.cancelled,bottles:sum(t.valid,o=>o.bottles-o.returned),fees:sum(t.valid,o=>o.fee)};
}
function closingHistory(){
  const history=latestClosures();
  const events=db.closures.filter(entry=>entry.date===reportDate).sort((a,b)=>b.at-a.at);
  return '<section class="panel below"><h2>Histórico de fechamentos</h2>'+
    (history.map(entry=>'<div class="itemline closure-line"><span><strong>'+dayLabel(entry.date)+'</strong><br><small>'+fullDate(entry.at)+'</small></span>'+
      '<span>'+pill(entry.state==='open'?'Reaberto':'Fechado',entry.state==='open'?'orange':'green')+
      (entry.snapshot?'<br><small>'+entry.snapshot.orders+' pedido(s) · '+money(entry.snapshot.received)+' recebido</small>':'')+'</span>'+
      btn('Ver movimento','view-day','','s','data-id="'+esc(entry.date)+'"')+'</div>').join('')||'<p class="sm">Os fechamentos registrados aparecem aqui.</p>')+
    (events.length?'<details style="margin-top:8px"><summary>Registros de '+dayLabel(reportDate)+'</summary><ol class="timeline">'+
      events.map(entry=>'<li>'+fullDate(entry.at)+' · '+(entry.state==='open'?'Reabertura':'Fechamento')+
      (entry.reason?' · '+esc(entry.reason):'')+(entry.snapshot?' · '+money(entry.snapshot.received)+' recebido':'')+'</li>').join('')+'</ol></details>':'')+'</section>';
}
function closingText(){
  const orders=reportOrders(), financial=dailySummary(orders), totals=reportTotals(orders);
  const km=(db.skipMileage||[]).includes(reportDate)?[]:db.mileage.filter(entry=>entry.date===reportDate);
  return ['DISK CERVEJA MENEZES · FECHAMENTO','(37) 9.9917-**** · Biquinhas, MG',dayLabel(reportDate),'',
    'Pedidos: '+financial.orders+' · Cancelados: '+financial.cancelled,
    'Vendas registradas: '+money(financial.gross),'Recebido: '+money(financial.received),'A receber: '+money(financial.open),
    'Taxas de entrega: '+money(financial.fees),'Cascos pendentes: '+financial.bottles,'',
    ...payments.map(method=>method+': '+money(sum(totals.paid.filter(o=>o.payment===method),orderTotal))+' recebido · '+
      money(sum(totals.unpaid.filter(o=>o.payment===method),orderTotal))+' a receber'),
    ...km.map(row=>row.vehicle+': '+Number((row.end-row.start).toFixed(2))+' km')].join('\n');
}

/* ---------- Gráficos e comparativos ---------- */
const periodChoices=[['week','Semanal'],['fortnight','Quinzenal'],['month','Mensal'],['bimester','Bimestral'],['year','Anual']];
function reportRanges(){
  const last=new Date(dateKey()+'T00:00:00Z');
  const y=last.getUTCFullYear(), m=last.getUTCMonth(), d=last.getUTCDate();
  const format=utc=>new Date(utc).toISOString().slice(0,10);
  const shift=days=>format(Date.UTC(y,m,d+days));
  if(analyticsPeriod==='month')return [format(Date.UTC(y,m-1,1)),format(Date.UTC(y,m,1)),shift(1)];
  if(analyticsPeriod==='year')return [format(Date.UTC(y-1,0,1)),format(Date.UTC(y,0,1)),shift(1)];
  const size={week:7,fortnight:15,bimester:60}[analyticsPeriod];
  return [shift(1-2*size),shift(1-size),shift(1)];
}
const billingMethods=[
  {name:'Cartão de crédito',short:'Crédito',tone:'credit'},
  {name:'Cartão de débito',short:'Débito',tone:'debit'},
  {name:'Dinheiro',short:'Dinheiro',tone:'cash'},
  {name:'Pix',short:'Pix',tone:'pix'},
  {name:'Fiado',short:'Fiado',tone:'fiado'}
];
const signedPercent=new Intl.NumberFormat('pt-BR',{style:'percent',maximumFractionDigits:1,signDisplay:'exceptZero'});
function periodVariation(current,previous){
  if(!previous) return 'Sem base anterior';
  return signedPercent.format((current-previous)/previous);
}
function billingMetric(title,current,previous,tone,parts=[]){
  const trend=current===previous||!previous?'':current>previous?'green':'red';
  return '<article class="metric billing-card '+tone+'"><h2>'+esc(title)+'</h2><div class="billing-main"><strong>'+
    money(current)+'</strong>'+pill(periodVariation(current,previous),trend)+'</div><small>Anterior '+money(previous)+'</small>'+
    (parts.length?'<div class="billing-parts">'+parts.map(part=>'<span class="'+part.tone+'">'+esc(part.short)+' <b>'+money(part.current)+'</b></span>').join('')+'</div>':'')+'</article>';
}
function chartLegend(tone){
  return '<div class="billing-legend"><span><i class="previous-bar"></i>Período anterior</span><span><i class="'+tone+'"></i>Período atual</span></div>';
}
function chartBar({name,period,value,tone,dimension,ratio}){
  const box=' class="chart-bar '+tone+'" style="'+dimension+':'+100*ratio+'%"';
  if(!ratio)return '<span'+box+' aria-hidden="true"></span>';
  return '<button type="button"'+box+' data-chart-name="'+esc(name)+'" data-chart-period="'+esc(period)+
    '" data-chart-value="'+esc(value)+'" aria-label="'+esc([name,period,value].join(' · '))+'"></button>';
}
const chartMoney=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});
function formatChartMoney(value){return value&&value<100?money(value):chartMoney.format(value/100)}
function paymentComparison(stats){
  const peak=Math.max(0,...stats.flatMap(row=>[row.current,row.previous]));
  const rough=peak/4;
  const magnitude=rough?10**Math.floor(Math.log10(rough)):100;
  const step=([1,2,5,10].find(unit=>unit*magnitude>=rough)||10)*magnitude;
  const max=step*4;
  const ticks=[4,3,2,1,0].map(n=>'<span>'+formatChartMoney(n*step)+'</span>').join('');
  const chart='<div class="billing-legend"><span><i class="previous-bar"></i>Período anterior</span><span><i class="multi-bar"></i>Período atual</span></div>'+
    '<div class="payment-chart"><div class="payment-axis" aria-hidden="true">'+ticks+'</div><div class="payment-bars">'+
    stats.map(row=>'<div class="payment-category"><div class="payment-columns">'+
      chartBar({name:row.name,period:'Período anterior',value:money(row.previous),tone:'previous-bar',dimension:'height',ratio:row.previous/max})+
      chartBar({name:row.name,period:'Período atual',value:money(row.current),tone:row.tone,dimension:'height',ratio:row.current/max})+
      '</div><span>'+esc(row.short)+'</span></div>').join('')+'</div></div>';
  const values='<dl class="payment-values">'+stats.map(row=>'<div class="'+row.tone+'"><dt><i aria-hidden="true"></i>'+esc(row.short)+
    '</dt><dd><strong>'+money(row.current)+'</strong><small>Anterior '+money(row.previous)+'</small></dd></div>').join('')+'</dl>';
  return '<section class="panel billing-panel"><h2>Faturamento por forma de pagamento</h2>'+
    (peak?chart:'<p class="empty">Sem vendas nos períodos comparados.</p>')+values+'</section>';
}
function productComparison(products){
  const shown=products.slice(0,6);
  const largest=Math.max(1,...shown.flatMap(([,row])=>[row.current,row.prev]));
  return '<section class="panel billing-panel"><h2>Consumo por produto</h2>'+
    (shown.length?chartLegend('product-bar')+'<div class="product-chart">'+shown.map(([name,row])=>
      '<div class="product-chart-row"><h3>'+esc(name)+'</h3><div class="product-chart-bars">'+
      chartBar({name,period:'Período anterior',value:row.prev+' un.',tone:'previous-bar',dimension:'width',ratio:row.prev/largest})+
      chartBar({name,period:'Período atual',value:row.current+' un.',tone:'product-bar',dimension:'width',ratio:row.current/largest})+'</div>'+
      '<p><strong>'+row.current+' un.</strong> · '+row.prev+' un. no período anterior</p></div>').join('')+'</div>':
      '<p class="empty">Sem produtos nos períodos comparados.</p>')+'</section>';
}
function comparison(print=false){
  const [prevStart,currentStart,end]=reportRanges();
  const rows=db.orders.filter(o=>o.status!=='cancelled');
  const split=(start,limit)=>rows.filter(o=>dateKey(o.at)>=start&&dateKey(o.at)<limit);
  const current=split(currentStart,end), prev=split(prevStart,currentStart);
  const stats=billingMethods.map(method=>({...method,current:sum(current.filter(o=>o.payment===method.name),orderTotal),
    previous:sum(prev.filter(o=>o.payment===method.name),orderTotal)}));
  const productStats=new Map();
  for(const [key,orders] of [['current',current],['prev',prev]])for(const order of orders)for(const item of order.items){
    const p=productStats.get(item.name)||{current:0,prev:0,gross:0};
    p[key]+=item.qty;
    if(key==='current')p.gross+=item.qty*item.price;
    productStats.set(item.name,p);
  }
  const products=[...productStats].sort((a,b)=>b[1].current-a[1].current||a[0].localeCompare(b[0],'pt-BR'));
  const [credit,debit,cash,pix,fiado]=stats;
  const group=(label,tone,parts)=>billingMetric(label,sum(parts,row=>row.current),sum(parts,row=>row.previous),tone,parts);
  const periodText='Atual '+dayLabel(currentStart)+' a '+dayLabel(dateKey())+' · Anterior '+dayLabel(prevStart)+' a '+dayLabel(new Date(Date.parse(currentStart+'T00:00:00Z')-86400000).toISOString().slice(0,10));
  return '<div class="billing-report">'+(print?'<h1>Disk Cerveja Menezes · Gráficos e comparativos</h1>':
    pageHead('Gráficos e comparativos',esc(periodText),btn('Imprimir / PDF','analytics-print','print'))+
    '<div class="toolbar"><label class="fl"><span>Período</span><select id="analytics-period">'+options(periodChoices,analyticsPeriod)+'</select></label></div>')+
    (print?'<p class="sm">'+periodText+'</p>':'')+
    '<div class="metrics billing-metrics">'+billingMetric('Faturamento no período',sum(current,orderTotal),sum(prev,orderTotal),'')+
    group('Cartão (crédito + débito)','credit',[credit,debit])+group('Dinheiro + Pix','cash',[cash,pix])+
    billingMetric('Vendas no fiado',fiado.current,fiado.previous,'fiado')+'</div>'+
    '<div class="billing-grid">'+paymentComparison(stats)+productComparison(products)+'</div>'+
    '<section class="panel below comparison-table"><h2>Variação por produto</h2>'+
    (products.length?'<table><thead><tr><th>Produto</th><th>Anterior</th><th>Atual</th><th>Variação</th><th>Vendas atuais</th></tr></thead><tbody>'+
      products.map(([name,p])=>'<tr><th scope="row">'+esc(name)+'</th><td>'+p.prev+'</td><td>'+p.current+'</td><td>'+periodVariation(p.current,p.prev)+'</td><td>'+money(p.gross)+'</td></tr>').join('')+
      '</tbody></table>':'<p class="sm">Sem vendas nos períodos comparados.</p>')+'</section></div>';
}

/* ---------- Configurações ---------- */
const deliveryFeeDefault = () => db.fees.entrega ?? db.fees.urbano ?? 0;
function settings(){
  const modePanel='<section class="panel"><h2>Modo de trabalho</h2><p class="sm">Define as seções que aparecem neste aparelho.</p><fieldset class="modes"><legend class="sr">Modo de trabalho</legend>'+
    modes.map(([id,name,note])=>'<label><input type="radio" name="mode" value="'+id+'"'+(mode===id?' checked':'')+'><span class="rd"></span><span><b>'+name+'</b><small>'+note+'</small></span></label>').join('')+'</fieldset></section>';
  const look='<section class="panel"><h2>Aparência</h2><p class="sm">Tema e menu lateral ficam salvos neste navegador. No tema escuro, o menu claro acompanha os tons da página.</p><div class="g2">'+
    '<fieldset class="seg span2"><legend>Tema</legend><div class="seg-o">'+[['light','Claro','sun'],['dark','Escuro','moon']].map(([v,l,g])=>
      '<label><input type="radio" name="theme-pick" value="'+v+'"'+(theme===v?' checked':'')+'><span>'+icon(g)+l+'</span></label>').join('')+'</div></fieldset>'+
    '<fieldset class="seg span2"><legend>Menu lateral</legend><div class="seg-o">'+[['light','Claro'],['dark','Escuro']].map(([v,l])=>
      '<label><input type="radio" name="menu-pick" value="'+v+'"'+(menuTone===v?' checked':'')+'><span>'+l+'</span></label>').join('')+'</div></fieldset>'+
    '<label class="check span2"><input type="checkbox" id="rail-pick"'+(railPref?' checked':'')+'>Manter o menu lateral recolhido em telas grandes</label></div></section>';
  if(mode!=='complete') return pageHead('Configurações','Neste modo, apenas o modo de trabalho e a aparência podem ser alterados.')+'<div class="settings-grid">'+modePanel+look+'</div>';
  return pageHead('Configurações')+
    '<div class="settings-grid">'+modePanel+look+'<section class="panel"><h2>Ambiente</h2><p class="sm">'+(environment==='demo'?
    'Você está testando com pedidos fictícios. A operação real começa com uma base separada.':'Você está na operação real. Os dados podem ser exportados em backup.')+'</p>'+
    btn(environment==='demo'?'Abrir operação real':'Abrir demonstração','environment','','p')+'</section>'+
    '<section class="panel"><h2>Entregadores</h2><p class="sm">Use nomes ou identificações como Moto 1.</p>'+
    (db.drivers.map(name=>'<div class="itemline"><span>'+esc(name)+'</span>'+btn('Remover','driver-remove','','s r','data-id="'+esc(name)+'"')+'</div>').join(''))+
    '<div class="actions" style="margin-top:10px">'+btn('Adicionar entregador','driver-add','plus')+'</div></section>'+
    '<section class="panel"><h2>Taxas sugeridas</h2><p class="sm">A taxa pode ser ajustada em cada pedido.</p><form data-form="fees" class="formgrid">'+
    field('Taxa padrão de entrega (R$)','entrega',deliveryFeeDefault()/100,'number','min="0" step="0.01" required')+
    '<div class="span2"><button class="b p">Salvar taxas</button></div></form></section>'+
    '<section class="panel"><h2>Backup</h2><p class="sm">Exporte uma cópia dos pedidos, produtos, taxas e fechamentos. A restauração substitui os dados do ambiente atual.</p><div class="actions">'+
    btn('Baixar backup','backup','download')+btn('Restaurar backup','restore')+(db.products.length?'':btn('Carregar catálogo de exemplo','sample-catalog'))+'</div></section></div>';
}

/* ---------- Navegação ---------- */
// Configurações fica sempre visível para permitir a troca de modo; o conteúdo restrito continua só no modo Completa.
function allowed(key){
  if(key==='settings') return true;
  if(mode==='driver') return key==='orders';
  if(mode==='attendant') return ['board','orders','history','stock'].includes(key);
  return true;
}
function updateStorageLabel(){
  $('local-caption').innerHTML=icon('disk')+'<span>'+(hosted?(serverReady?'Dados salvos no site':'Conexão com os dados'):'Dados neste navegador')+'</span>';
}
function navButton(key,label,glyph){
  return '<button type="button" class="nv" data-act="navigate" data-id="'+key+'" title="'+esc(label)+'"'+(page===key?' aria-current="page"':'')+'>'+icon(glyph)+'<span class="lab">'+esc(label)+'</span></button>';
}
function renderNav(){
  const activeNav=document.activeElement?.closest('.side .nv, .bnav .nv')?.dataset.id;
  $('nav').innerHTML=sections.filter(([key])=>allowed(key)&&key!=='settings').map(s=>navButton(...s)).join('');
  const modeName=modes.find(m=>m[0]===mode)[1];
  $('mode-link').innerHTML=icon('settings')+'<span class="lab">Configurações · <b>'+esc(modeName)+'</b></span>';
  $('mode-link').title='Configurações · modo '+modeName;
  if(page==='settings')$('mode-link').setAttribute('aria-current','page');else $('mode-link').removeAttribute('aria-current');
  const links=sections.filter(([key])=>['board','orders','history','reports'].includes(key)&&allowed(key));
  $('bnav').hidden=links.length<2;
  $('bnav').innerHTML=links.map(s=>navButton(...s)).join('');
  document.body.classList.toggle('has-bnav',!$('bnav').hidden);
  $('tb-sub').textContent=(sections.find(s=>s[0]===page)||[])[1]+' · '+modeName+(environment==='demo'?' · Demonstração':'');
  if(activeNav)document.querySelector('.side .nv[data-id="'+activeNav+'"], .bnav .nv[data-id="'+activeNav+'"]')?.focus({preventScroll:true});
  updateStorageLabel();
}
function applyRail(){
  const forced=narrowLayout.matches&&!mobileLayout.matches;
  document.documentElement.classList.toggle('rail',railPref||forced);
  $('rail-btn').hidden=forced;
  const label=railPref?'Expandir menu':'Recolher menu';
  $('rail-btn').innerHTML='<span class="rail-ico" style="display:inline-flex">'+icon('chevronLeft')+'</span><span class="lab">'+label+'</span>';
  $('rail-btn').title=label;
  $('rail-btn').setAttribute('aria-label',label);
}
function focusSelector(){
  const a=document.activeElement;
  if(!a||a===document.body||!$('main').contains(a))return null;
  const form=a.closest('form[data-of]');
  let selector=null;
  if(a.id) selector='#'+CSS.escape(a.id);
  else if(form&&a.dataset.qty) selector='form[data-of="'+form.dataset.of+'"] [data-qty="'+a.dataset.qty+'"]';
  else if(form&&a.classList.contains('js-pq')) selector='form[data-of="'+form.dataset.of+'"] .js-pq';
  else if(form&&a.name) selector='form[data-of="'+form.dataset.of+'"] [name="'+CSS.escape(a.name)+'"]'+(a.type==='radio'?'[value="'+CSS.escape(a.value)+'"]':'');
  else if(a.dataset.act) selector='#main [data-act="'+a.dataset.act+'"]'+(a.dataset.id!==undefined?'[data-id="'+CSS.escape(a.dataset.id)+'"]':'');
  let range=null;
  try{if(typeof a.selectionStart==='number')range=[a.selectionStart,a.selectionEnd]}catch{}
  return {selector,range};
}
// Com keep, o foco e o cursor voltam ao mesmo campo depois de redesenhar a tela.
function render(keep=false){
  hideChartTooltip();
  const focus=keep?focusSelector():null;
  renderNav();
  updateHeaderDate();
  const views={board,orders:ordersPage,history:historyPage,stock,reports,analytics:comparison,settings};
  if(!allowed(page))page=mode==='driver'?'orders':'board';
  $('main').innerHTML='<div class="page">'+views[page]()+'</div>';
  if(page==='board')refreshForm('draft');
  if(focus?.selector){
    const el=document.querySelector(focus.selector);
    if(el){el.focus({preventScroll:true});if(focus.range)try{el.setSelectionRange(...focus.range)}catch{}}
  }
}
function navigate(key){
  if(!allowed(key)) return;
  if(key!==page)salesVisible=false;
  page=key;
  query='';
  filter='all';
  historyDate='';
  stageFilter='all';channelFilter='all';driverFilter='all';
  render();
  $('main').focus({preventScroll:true});
  window.scrollTo(0,0);
}
function changeMode(next){
  salesVisible=false;
  mode=next;
  page=next==='driver'?'orders':'board';
  query='';filter='all';stageFilter='all';channelFilter='all';driverFilter='all';
  render();
  window.scrollTo(0,0);
  toast('Modo '+modes.find(m=>m[0]===next)[1]+' ativo.');
}
function updateHeaderDate(){
  const now=new Date();
  $('header-date').dateTime=dateKey(now);
  $('header-date').textContent=cap(new Intl.DateTimeFormat('pt-BR',{timeZone:zone,weekday:'short',day:'numeric',month:'long'}).format(now).replace('.',''));
  $('header-demo').hidden=environment!=='demo';
}
function applyTheme(){
  document.documentElement.dataset.theme=theme;
  document.querySelector('meta[name="theme-color"]').content=theme==='dark'?'#121111':'#f4f2f0';
  const label=theme==='light'?'Ativar tema escuro':'Ativar tema claro';
  $('theme').innerHTML=icon(theme==='light'?'moon':'sun')+'<span class="lab">'+(theme==='light'?'Tema escuro':'Tema claro')+'</span>';
  $('theme').title=label;$('theme').setAttribute('aria-label',label);
  $('theme-m').innerHTML=icon(theme==='light'?'moon':'sun');
  $('theme-m').title=label;$('theme-m').setAttribute('aria-label',label);
}
function applyMenu(){document.documentElement.dataset.menu=menuTone}
function setTheme(next){
  theme=next;
  savePref('theme',theme);
  applyTheme();
  if(page==='settings')render(true);
}
function showMobileMenu(){
  const links=sections.filter(([key])=>allowed(key)&&!['board','orders','history','reports'].includes(key)||(allowed(key)&&$('bnav').hidden));
  $('mm-links').innerHTML=links.map(([key,label,glyph])=>btn(label,'mm-link',glyph,page===key?'p':'','data-id="'+key+'"')).join('');
  $('mm').showModal();
}

/* ---------- Diálogos e ações ---------- */
const getOrder = id => db.orders.find(o=>o.id===id);
const getProduct = id => db.products.find(p=>p.id===id);
const field = (label,name,value='',type='text',attrs='',classes='') => '<label class="field '+classes+'">'+esc(label)+
  '<input name="'+name+'" type="'+type+'" value="'+esc(value)+'" '+attrs+'></label>';
const notesField = (label,name,value='',attrs='',classes='') => '<label class="field '+classes+'">'+esc(label)+
  '<textarea name="'+name+'" rows="2" '+attrs+'>'+esc(value)+'</textarea></label>';
const check = (label,name,value) => '<label class="check"><input type="checkbox" name="'+name+'" '+(value?'checked':'')+'>'+esc(label)+'</label>';
const formButton = label => '<button class="b p" type="submit">'+esc(label)+'</button>';
const dialogError = () => '<p class="error" id="dialog-error" role="alert" hidden></p>';
function openModal(title,subtitle,content,footer='',form='',cls=''){
  const d=$('modal');
  d.className=cls;
  d.innerHTML=(form?'<form data-form="'+form+'">':'')+'<header class="dialog-head"><div><h2 id="modal-title">'+esc(title)+'</h2>'+
    (subtitle?'<p class="sm">'+esc(subtitle)+'</p>':'')+'</div>'+iconBtn('Fechar','dismiss','close')+'</header>'+
    '<div class="dialog-body">'+content+dialogError()+'</div>'+(footer?'<footer class="dialog-foot">'+footer+'</footer>':'')+(form?'</form>':'');
  if(!d.open) d.showModal();
  d.querySelector('.dialog-body input:not([type=hidden]):not([type=radio]), .dialog-body select, .dialog-body textarea')?.focus();
}
function finish(message){
  $('modal').close();
  edit=null;
  dialogState=null;
  render();
  toast(message);
}
function showError(error,context){
  const message=error?.message||String(error);
  const form=context?.closest?.('form[data-of]');
  const box=form?.querySelector('.js-err')||($('modal').open&&$('modal').contains(context||document.body)?$('dialog-error'):null)||($('modal').open?$('dialog-error'):null);
  if(box){
    box.textContent=message;
    box.hidden=false;
    if(error?.field&&form){
      const target=form.elements[error.field];
      const details=target?.closest('details');
      if(details)details.open=true;
      target?.focus();
    }
    box.scrollIntoView({block:'nearest'});
  }else toast(message);
}
function log(order,label){order.trail.push({at:Date.now(),label})}
async function orderMutation(id,change){
  await mutate(data=>{
    const order=data.orders.find(o=>o.id===id);
    if(!order) throw Error('Pedido não encontrado.');
    change(order,data);
  });
}
function trackedForm(title,description,content,form,id,submit='Confirmar'){
  dialogState={id};
  openModal(title,description,content,btn('Voltar','dismiss')+formButton(submit),form);
}
async function advance(o){
  const transition=actionFor(o);
  if(!transition) return;
  const [name,to]=transition;
  if(to==='route'){
    trackedForm('Despachar '+code(o),destination(o),
      '<p>Confirmar que o pedido saiu para entrega?</p>','dispatch',o.id,'Confirmar saída');
  }else if(to==='completed'){
    const payment='<section class="delivery-payment"><div class="row" style="justify-content:space-between"><h3 style="font-size:15px">Pagamento</h3><strong>'+money(orderTotal(o))+
      ' · '+esc(o.payment)+'</strong></div>'+
      (o.paid?'<p class="delivery-paid">'+icon('check')+' Recebido</p>':
        '<fieldset class="seg pay"><legend>Situação do pagamento</legend><div class="seg-o">'+
        '<label><input type="radio" name="paid" value="pending" checked><span>'+icon('clock')+' A receber</span></label>'+
        '<label><input type="radio" name="paid" value="on"><span>'+icon('check')+' Recebido</span></label></div></fieldset>'+
        '<p class="sm">Com “A receber”, o pagamento fica em aberto após a confirmação.</p>')+'</section>';
    trackedForm(name+' '+code(o),destination(o),payment+
      (o.bottles>o.returned?field('Cascos recolhidos agora','bottles','0','number','min="0" max="'+(o.bottles-o.returned)+'" step="1" required'):''),
      'complete',o.id,name);
  }else{
    await orderMutation(o.id,order=>{order.status=to;log(order,labels[to]);});
    if($('modal').open) $('modal').close();
    markMoved(o.id);
    render();
    focusOrder(o.id);
    toast(code(o)+' · '+labels[to]+'.');
  }
}
async function doTracked(formName,values){
  const {id}=dialogState;
  await orderMutation(id,(o,data)=>{
    switch(formName){
      case 'dispatch': {
        if(o.status!=='ready'||o.kind==='retirada') throw Error('O pedido precisa estar pronto para entrega.');
        const driver=data.drivers.find(name=>norm(name)===norm(deliveryDriver))||deliveryDriver;
        if(!data.drivers.includes(driver)) data.drivers.push(driver);
        o.driver=driver; o.status='route'; log(o,'Saiu para entrega com '+driver);
        break;
      }
      case 'complete': {
        if(!(o.status==='route'||(o.status==='ready'&&o.kind==='retirada'))) throw Error('O pedido ainda não está pronto para concluir.');
        const previousPaid=o.paid;
        const recovered=Number(values.bottles||0);
        if(!Number.isInteger(recovered)||recovered<0||recovered>o.bottles-o.returned) throw Error('Confira a quantidade de cascos.');
        o.returned+=recovered;
        o.paid ||= values.paid==='on';
        o.status='completed';
        log(o,o.kind==='retirada'?'Retirada confirmada':'Entrega confirmada');
        if(!previousPaid&&o.paid) log(o,'Pagamento recebido');
        if(recovered) log(o,recovered+' casco(s) recolhido(s)');
        break;
      }
      case 'cancel': {
        if(isDone(o)) throw Error('Este pedido já foi finalizado.');
        if(!values.reason.trim()) throw Error('Informe o motivo do cancelamento.');
        if(o.paid&&values.refunded!=='on') throw Error('Confirme que o valor já foi devolvido ao cliente.');
        adjustInventory(data,o.items,[]);
        o.status='cancelled';
        if(o.paid) log(o,'Estorno confirmado no cancelamento');
        o.paid=false;
        log(o,'Cancelado · '+values.reason.trim());
        break;
      }
      case 'fail':
        if(o.status!=='route'||!values.reason.trim()) throw Error('Informe o que ocorreu na entrega.');
        o.status='ready'; o.driver=''; log(o,'Voltou para expedição · '+values.reason.trim());
        break;
      case 'bottles': {
        const quantity=Number(values.quantity);
        if(o.status==='cancelled'||!Number.isInteger(quantity)||quantity<1||quantity>o.bottles-o.returned) throw Error('Confira a quantidade de cascos.');
        o.returned+=quantity;log(o,quantity+' casco(s) recolhido(s)');
        break;
      }
    }
  });
  if(['dispatch','complete','fail'].includes(formName))markMoved(id);
  finish('Pedido '+code(getOrder(id))+' atualizado.');
  focusOrder(id);
}
function productDialog(id){
  const p=getProduct(id)||{name:'',category:'',price:0,stock:0,min:0,active:true,bottle:false};
  dialogState={id};
  const categories=[...new Set(db.products.map(row=>row.category))].sort(productNameCollator.compare);
  const content='<div class="formgrid">'+field('Nome','name',p.name,'text','required maxlength="120"','span2')+
    field('Categoria','category',p.category,'text','required maxlength="50" list="category-list"')+
    '<datalist id="category-list">'+options(categories)+'</datalist>'+
    field('Preço unitário (R$)','price',p.price/100,'number','min="0" max="9999999" step="0.01" required')+
    field('Estoque atual','stock',p.stock,'number','min="0" max="1000000" step="1" required')+
    field('Limite de estoque baixo','min',p.min,'number','min="0" max="1000000" step="1" required')+
    check('Embalagem retornável','bottle',p.bottle)+check('Disponível para venda','active',p.active)+'</div>';
  openModal(id?'Editar produto':'Novo produto','',content,btn('Voltar','dismiss')+formButton('Salvar produto'),'product');
}
function driverUsed(data,name){
  return data.orders.some(o=>o.driver===name&&!isDone(o));
}
function download(name, content, type){
  const url=URL.createObjectURL(new Blob([content],{type}));
  const link=document.createElement('a');
  link.href=url;link.download=name;link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1200);
}
function csvReport(){
  const orders=page==='reports'?reportOrders():historyRows();
  const safeCell=value=>{
    let text=String(value??'');
    if(/^[\s]*[=+\-@]/.test(text)||/^[\t\r\n]/.test(text)) text="'"+text;
    return '"'+text.replace(/"/g,'""')+'"';
  };
  const rows=[['Pedido','Data','Canal','Identificação','Destino','Referência','Entrega','Itens','Total','Taxa','Pagamento','Recebido','Entregador','Situação','Cascos pendentes'],
    ...orders.map(o=>[code(o),fullDate(o.at),channelName(o.channel),o.name,destination(o),o.reference,kindLabels[o.kind],
      o.items.map(i=>i.qty+'x '+i.name).join(' | '),money(orderTotal(o)),money(o.fee),o.payment,o.paid?'Sim':'Não',o.driver,
      labels[o.status],o.bottles-o.returned])];
  download('disk-menezes-'+(page==='reports'?reportDate:'historico')+'.csv','﻿'+rows.map(row=>row.map(safeCell).join(';')).join('\r\n'),'text/csv;charset=utf-8');
}
function orderText(o){
  return ['Disk Menezes · Pedido '+code(o),o.name?'Identificação: '+o.name:'','Destino: '+destination(o),o.reference?'Referência: '+o.reference:'',
    o.map?'Localização: '+o.map:'',o.phone?'Contato: '+o.phone:'',o.due?'Entregar até: '+fullDate(o.due):'',
    'Itens:',...o.items.map(i=>i.qty+' × '+i.name),'Taxa: '+money(o.fee),'Total: '+money(orderTotal(o)),
    'Pagamento: '+o.payment+' · '+(o.paid?'Recebido':'A receber'),o.cash?'Troco: '+money(o.cash-orderTotal(o)):'',
    o.bottles>o.returned?'Cascos a recolher: '+(o.bottles-o.returned):'',o.notes?'Observações: '+o.notes:''].filter(Boolean).join('\n');
}
async function copyText(value){
  try{
    if(!navigator.clipboard)throw Error();
    await navigator.clipboard.writeText(value);
    toast('Resumo copiado.');
  }catch{
    openModal('Copiar resumo','Selecione o texto para copiar.',notesField('Resumo','copiar',value,'readonly style="min-height:230px"'),btn('Fechar','dismiss'));
    $('modal').querySelector('textarea').select();
  }
}
function printContent(html){
  $('print').innerHTML=html;
  window.print();
  $('print').innerHTML='';
}
// Confiro o formato do arquivo antes de restaurar o ambiente aberto.
function validBackup(raw){
  const records=raw?.data;
  const integer=value=>Number.isSafeInteger(value)&&value>=0;
  const txt=value=>typeof value==='string';
  const bool=value=>typeof value==='boolean';
  const stamp=value=>integer(value)&&value<8640000000000000;
  const date=value=>txt(value)&&/^\d{4}-\d{2}-\d{2}$/.test(value);
  const arr=(value,check)=>Array.isArray(value)&&value.every(check);
  const has=(obj,key)=>Object.hasOwn(obj,key);
  const item=i=>i&&(i.productId===null||txt(i.productId))&&txt(i.name)&&integer(i.price)&&integer(i.qty)&&i.qty>0&&bool(i.bottle);
  const order=o=>o&&txt(o.id)&&integer(o.number)&&stamp(o.at)&&has(labels,o.status)&&has(kindLabels,o.kind)&&payments.includes(o.payment)&&
    ['name','address','reference','map','notes','phone','channel','driver','due'].every(k=>txt(o[k]))&&
    (!o.due||Number.isFinite(Date.parse(o.due)))&&bool(o.paid)&&['fee','cash','bottles','returned'].every(k=>integer(o[k]))&&o.returned<=o.bottles&&
    arr(o.items,item)&&o.items.length>0&&arr(o.trail,t=>t&&stamp(t.at)&&txt(t.label));
  const product=p=>p&&['id','name','category'].every(k=>txt(p[k]))&&['stock','min','price'].every(k=>integer(p[k]))&&bool(p.active)&&bool(p.bottle);
  if(raw?.schema!=='disk-menezes-backup'||records?.version!==2||!integer(records.next)||!arr(records.orders,order)||
    !arr(records.products,product)||!arr(records.drivers,txt)||!arr(records.mileage,m=>m&&date(m.date)&&txt(m.vehicle)&&
      Number.isFinite(m.start)&&Number.isFinite(m.end)&&m.start>=0&&m.end>=m.start)||
    !arr(records.closures,c=>c&&date(c.date)&&stamp(c.at))||!(integer(records.fees?.entrega)||(integer(records.fees?.urbano)&&integer(records.fees?.rural)))){
    throw Error('O arquivo não é um backup válido do Disk Menezes.');
  }
  const ids=new Set(records.products.map(p=>p.id));
  const orderIds=new Set(records.orders.map(o=>o.id));
  const numbers=new Set(records.orders.map(o=>o.number));
  if(ids.size!==records.products.length||orderIds.size!==records.orders.length||numbers.size!==records.orders.length||
      records.orders.some(o=>o.number>=records.next||o.items.some(i=>i.productId!==null&&!ids.has(i.productId)))){
    throw Error('O backup contém códigos duplicados ou referências inconsistentes.');
  }
  return records;
}
function showRestore(records,source){
  if(source==='demo'&&environment==='real') throw Error('Abra a demonstração para restaurar um backup de teste.');
  dialogState={records};
  openModal('Restaurar backup','Substitui os dados do ambiente atual.',
    '<p>O arquivo tem '+records.orders.length+' pedido(s) e '+records.products.length+' produto(s).</p>'+
    '<p>Baixe uma cópia da base atual para poder recuperá-la depois.</p>',
    btn('Voltar','dismiss')+btn('Baixar cópia atual','backup','download')+formButton('Substituir dados'),'restore');
}
async function action(button){
  const {act,id}=button.dataset;
  const o=id?getOrder(id):null;
  const scope=button.closest('form[data-of]')?.dataset.of;
  switch(act){
    case 'navigate':navigate(id);break;
    case 'go-orders':$('notice').hidden=true;navigate('orders');break;
    case 'new':
      navigate('board');
      formRoot('draft')?.elements.name.focus();
      break;
    case 'mobile-menu':showMobileMenu();break;
    case 'mm-close':$('mm').close();break;
    case 'mm-link':$('mm').close();navigate(id);break;
    case 'rail':railPref=!railPref;savePref('rail',railPref?'1':'0');applyRail();if(page==='settings')render(true);break;
    case 'stage':stageFilter=id;render();document.querySelector('[data-act="stage"][data-id="'+id+'"]')?.focus();break;
    case 'stock-filter':filter=id;render();document.querySelector('[data-act="stock-filter"][data-id="'+id+'"]')?.focus();break;
    case 'toggle-overview':
      overviewCollapsed=!overviewCollapsed;
      salesVisible=false;
      savePref('overview-collapsed',overviewCollapsed?'1':'0');
      render(true);
      $('overview-toggle').focus({preventScroll:true});
      break;
    case 'toggle-sales':
      salesVisible=!salesVisible;
      $('overview-sales-value').innerHTML=salesValue();
      button.innerHTML=icon(salesVisible?'eyeOff':'eye');
      button.title=salesEyeLabel();
      button.setAttribute('aria-label',button.title);
      break;
    case 'add-item':
      addItem(scope,id);
      (formRoot(scope).querySelector('[data-act="add-item"][data-id="'+CSS.escape(id)+'"]:not(:disabled)')||formRoot(scope).querySelector('.js-pq')).focus();
      break;
    case 'dec-item':
      removeOne(scope,id);
      (formRoot(scope).querySelector('[data-act="dec-item"][data-id="'+CSS.escape(id)+'"]:not(:disabled)')||formRoot(scope).querySelector('[data-act="add-item"][data-id="'+CSS.escape(id)+'"]:not(:disabled)')||formRoot(scope).querySelector('.js-pq')).focus();
      break;
    case 'remove-item':
      formState(scope).cart.splice(Number(id),1);
      refreshForm(scope);
      (formRoot(scope).querySelector('.js-cart .qty')||formRoot(scope).querySelector('.js-pq')).focus();
      break;
    case 'manual':addManual(scope);break;
    case 'clear':draft=blankDraft();render();formRoot('draft').elements.name.focus();break;
    case 'edit':
      if(!serverReady)throw Error('Aguarde a conexão com os dados para editar o pedido.');
      if(!canEditOrder(o))throw Error('Este pedido não pode mais ser editado.');
      editOrder(o);break;
    case 'details':
      openDetails[id]=!openDetails[id];
      render();
      document.querySelector('#main [data-act="details"][data-id="'+CSS.escape(id)+'"]')?.focus({preventScroll:true});
      break;
    case 'advance':await advance(o);break;
    case 'dismiss':$('modal').close();break;
    case 'paid':
      await orderMutation(id,order=>{if(order.status==='cancelled')throw Error('Pedido cancelado.');if(!order.paid){order.paid=true;log(order,'Pagamento recebido');}});
      render();toast('Pagamento registrado.');
      document.querySelector('#det-'+CSS.escape(id))?.closest('[tabindex]')?.focus({preventScroll:true});
      break;
    case 'cancel':
      trackedForm('Cancelar '+code(o),'Os itens serão devolvidos ao estoque e o pedido seguirá no histórico.',
        notesField('Motivo','reason','','required maxlength="250"')+(o.paid?check('Confirmo que o valor já foi devolvido ao cliente','refunded',false):''),
        'cancel',id,'Confirmar cancelamento');break;
    case 'fail':
      trackedForm('Voltar para expedição','Registre o que aconteceu na tentativa de entrega.',
        notesField('Motivo','reason','','required maxlength="250"'),'fail',id,'Registrar retorno');break;
    case 'bottles':
      trackedForm('Devolução de cascos','Pedido '+code(o),field('Quantidade recebida','quantity',o.bottles-o.returned,'number',
        'min="1" max="'+(o.bottles-o.returned)+'" step="1" required'),'bottles',id,'Registrar devolução');break;
    case 'copy':await copyText(orderText(o));break;
    case 'print':printContent('<h1>Disk Menezes</h1><p class="textbreak">'+esc(orderText(o))+'</p>');break;
    case 'report-print':printContent(reports(true));break;
    case 'copy-closing':await copyText(closingText());break;
    case 'analytics-print':printContent(comparison(true));break;
    case 'view-day':
      reportDate=id;render();$('report-date').focus();window.scrollTo(0,0);break;
    case 'reopen-day':
      openModal('Reabrir dia',dayLabel(reportDate),notesField('Motivo (opcional)','reason','','maxlength="250"'),
        btn('Voltar','dismiss')+formButton('Confirmar reabertura'),'reopen');
      break;
    case 'csv':csvReport();break;
    case 'product':productDialog(id);break;
    case 'stock-adjust': {
      const p=getProduct(id);
      dialogState={id};
      openModal('Ajustar estoque',p.name,field('Quantidade disponível','quantity',p.stock,'number','min="0" max="1000000" step="1" required'),
        btn('Voltar','dismiss')+formButton('Salvar estoque'),'stock');break;
    }
    case 'driver-add':
      openModal('Adicionar entregador','Use o nome ou a identificação da moto.',field('Nome ou identificação','name','','text','maxlength="40" required'),
        btn('Voltar','dismiss')+formButton('Adicionar'),'driver');break;
    case 'driver-remove':
      if(driverUsed(db,id)) throw Error('Há pedidos em andamento com este entregador.');
      dialogState={id};
      openModal('Remover entregador',id,'<p>Os pedidos anteriores mantêm o nome registrado.</p>',
        btn('Voltar','dismiss')+formButton('Remover entregador'),'driver-remove');break;
    case 'toggle-km':
      await mutate(data=>{
        const skipped=data.skipMileage||[];
        data.skipMileage=skipped.includes(reportDate)?skipped.filter(date=>date!==reportDate):[...skipped,reportDate];
      });
      render();break;
    case 'mileage': {
      const vehicles=[...new Set([...db.drivers,...db.mileage.map(row=>row.vehicle)])];
      openModal('Registrar quilometragem','Movimento de '+dayLabel(reportDate),'<div class="formgrid">'+
        field('Moto ou veículo','vehicle','','text','required maxlength="45" list="fleet-list" autocomplete="off"','span2')+
        '<datalist id="fleet-list">'+options(vehicles)+'</datalist>'+
        field('Km inicial','start','','number','min="0" max="9999999" step="0.01" required')+
        field('Km final','end','','number','min="0" max="9999999" step="0.01" required')+'</div>',
        btn('Voltar','dismiss')+formButton('Salvar quilometragem'),'mileage');break;
    }
    case 'close-day': {
      const t=reportTotals(reportOrders());
      openModal('Registrar fechamento',dayLabel(reportDate),
        '<p>Este registro guarda o horário do fechamento. Os pedidos, recebimentos pendentes e ajustes seguem disponíveis no histórico.</p>'+
        '<p class="row">'+pill(money(sum(t.paid,orderTotal))+' recebido','green')+pill(t.unpaid.length+' pedido(s) a receber','orange')+'</p>',
        btn('Voltar','dismiss')+formButton('Registrar fechamento'),'closing');break;
    }
    case 'environment':
      if(writing)throw Error('Aguarde a gravação em andamento.');
      salesVisible=false;
      environment=environment==='demo'?'real':'demo';
      savePref('environment',environment);
      db=load();draft=null;navigate('board');await refreshRemote({bootstrap:true});toast(environment==='demo'?'Demonstração aberta.':'Operação real aberta.');break;
    case 'backup':
      download('disk-menezes-'+environment+'-'+dateKey()+'.json',JSON.stringify({schema:'disk-menezes-backup',environment,data:db},null,2),'application/json');
      break;
    case 'restore':$('backup-file').click();break;
    case 'sample-catalog':
      if(db.products.length)throw Error('Já há produtos cadastrados.');
      await mutate(data=>{data.products=structuredClone(catalog).map(p=>({...p,stock:0}));});
      render();toast('Catálogo de exemplo carregado com estoque zerado.');break;
  }
}
async function submitForm(form){
  const name=form.dataset.form;
  const values=Object.fromEntries(new FormData(form));
  for(const input of form.querySelectorAll('input,textarea,select')){
    if(!input.checkValidity()){input.reportValidity();throw Error('Confira os campos destacados.');}
  }
  switch(name){
    case 'dispatch':case 'complete':case 'cancel':case 'fail':case 'bottles':await doTracked(name,values);break;
    case 'product': {
      const p={id:dialogState.id||uid(),name:values.name.trim(),category:values.category.trim(),price:cents(values.price),
        stock:Number(values.stock),min:Number(values.min),bottle:values.bottle==='on',active:values.active==='on'};
      if(!p.name||!p.category)throw Error('Informe o nome e a categoria.');
      await mutate(data=>{
        const index=data.products.findIndex(row=>row.id===p.id);
        if(index<0)data.products.push(p);else data.products[index]=p;
      });finish('Produto salvo.');break;
    }
    case 'stock':
      await mutate(data=>{data.products.find(p=>p.id===dialogState.id).stock=Number(values.quantity);});finish('Estoque atualizado.');break;
    case 'driver': {
      const driver=values.name.trim();
      if(!driver||db.drivers.some(row=>norm(row)===norm(driver)))throw Error('Informe um nome novo para o entregador.');
      await mutate(data=>data.drivers.push(driver));finish('Entregador adicionado.');break;
    }
    case 'driver-remove':
      await mutate(data=>{
        if(driverUsed(data,dialogState.id))throw Error('Há pedidos em andamento com este entregador.');
        data.drivers=data.drivers.filter(driver=>driver!==dialogState.id);
      });finish('Entregador removido.');break;
    case 'mileage': {
      const entry={date:reportDate,vehicle:values.vehicle.trim(),start:Number(values.start),end:Number(values.end)};
      if(!entry.vehicle||entry.end<entry.start)throw Error('Informe o veículo. O km final precisa ser maior ou igual ao inicial.');
      await mutate(data=>{
        data.mileage=data.mileage.filter(row=>!(row.date===entry.date&&norm(row.vehicle)===norm(entry.vehicle)));
        data.mileage.push(entry);
      });finish('Quilometragem registrada.');break;
    }
    case 'closing': {
      const snapshot=dailySummary(reportOrders());
      const closing=latestClosures().find(c=>c.date===reportDate);
      if(closing&&closing.state!=='open')throw Error('Este dia já está fechado.');
      await mutate(data=>data.closures.push({date:reportDate,at:Date.now(),state:'closed',snapshot}));
      finish('Fechamento registrado.');break;
    }
    case 'reopen': {
      const closing=latestClosures().find(c=>c.date===reportDate);
      if(!closing||closing.state==='open')throw Error('Este dia já está aberto.');
      await mutate(data=>data.closures.push({date:reportDate,at:Date.now(),state:'open',reason:values.reason.trim()}));
      finish('Dia reaberto. Os pedidos continuam no histórico.');break;
    }
    case 'fees':
      if(!Number.isSafeInteger(cents(values.entrega))||cents(values.entrega)<0)throw Error('Confira os valores informados.');
      await mutate(data=>{data.fees={entrega:cents(values.entrega)};});
      if(draft&&!draft.cart.length&&!draft.f.name&&!draft.f.address)draft.f.fee=decimalText(deliveryFeeDefault());
      toast('Taxas salvas.');break;
    case 'restore':
      await persist(structuredClone(dialogState.records));
      draft=null;
      finish('Backup restaurado.');break;
  }
}

/* ---------- Dica dos gráficos ---------- */
function hideChartTooltip(){$('chart-tooltip').hidden=true}
function showChartTooltip(bar){
  const tooltip=$('chart-tooltip');
  $('chart-tooltip-name').textContent=bar.dataset.chartName;
  $('chart-tooltip-value').textContent=bar.dataset.chartPeriod+' · '+bar.dataset.chartValue;
  tooltip.style.setProperty('--swatch',getComputedStyle(bar).backgroundColor);
  tooltip.hidden=false;
  const bounds=bar.getBoundingClientRect();
  const x=bounds.left+bounds.width/2-tooltip.offsetWidth/2;
  const above=bounds.top-tooltip.offsetHeight-8;
  const y=above>=8?above:bounds.top+8;
  tooltip.style.left=Math.min(Math.max(8,x),window.innerWidth-tooltip.offsetWidth-8)+'px';
  tooltip.style.top=Math.min(Math.max(8,y),window.innerHeight-tooltip.offsetHeight-8)+'px';
}
document.addEventListener('pointerover',e=>{const bar=e.target.closest('[data-chart-name]');if(bar)showChartTooltip(bar);});
document.addEventListener('pointerout',e=>{if(e.target.closest('[data-chart-name]'))hideChartTooltip();});
document.addEventListener('focusin',e=>{const bar=e.target.closest('[data-chart-name]');if(bar)showChartTooltip(bar);});
document.addEventListener('focusout',e=>{if(e.target.closest('[data-chart-name]'))hideChartTooltip();});
window.addEventListener('scroll',hideChartTooltip,true);
window.addEventListener('resize',hideChartTooltip);

/* ---------- Eventos ---------- */
$('mm-btn').innerHTML=icon('menu');
$('mm-close').innerHTML=icon('close');
$('theme').addEventListener('click',()=>setTheme(theme==='light'?'dark':'light'));
$('theme-m').addEventListener('click',()=>setTheme(theme==='light'?'dark':'light'));
mobileLayout.addEventListener('change',event=>{if(!event.matches&&$('mm').open)$('mm').close();applyRail();});
narrowLayout.addEventListener('change',applyRail);
$('modal').addEventListener('close',()=>{if(!$('modal').open){edit=null;dialogState=null;refreshRemote();}});
document.addEventListener('click',event=>{
  const bar=event.target.closest('[data-chart-name]');
  if(bar)showChartTooltip(bar);else hideChartTooltip();
  const button=event.target.closest('[data-act]');
  if(button&&!button.disabled){
    const error=$('dialog-error');if(error)error.hidden=true;
    button.closest('form[data-of]')?.querySelector('.js-err')?.setAttribute('hidden','');
    action(button).catch(error=>showError(error,button));
  }
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape')hideChartTooltip();
  // Enter na busca de produtos adiciona o primeiro produto disponível.
  if(event.key==='Enter'&&event.target.classList?.contains('js-pq')){
    event.preventDefault();
    const form=event.target.closest('form[data-of]'), scope=form.dataset.of;
    const first=form.querySelector('.js-plist [data-act="add-item"]:not([disabled])');
    if(!first)return;
    try{addItem(scope,first.dataset.id);formState(scope).q='';event.target.value='';refreshForm(scope);}
    catch(error){showError(error,form);}
    event.target.focus();
  }
});
document.addEventListener('input',event=>{
  const el=event.target;
  if(el.id==='search'){query=el.value;render(true);return;}
  const form=el.closest('form[data-of]');
  if(!form)return;
  const scope=form.dataset.of, st=formState(scope);
  if(!st)return;
  if(el.classList.contains('js-pq')){st.q=el.value;form.querySelector('.js-plist').innerHTML=productList(st);return;}
  if(el.hasAttribute('data-qty')){
    const item=st.cart[Number(el.dataset.qty)];
    item.qty=el.valueAsNumber;
    el.closest('.cl').querySelector('.js-lv').textContent=money(lineValue(item));
    refreshForm(scope,{cart:false});
    return;
  }
  if(el.hasAttribute('data-f')){
    st.f[el.name]=el.value;
    if(['fee','cash','payment'].includes(el.name))refreshForm(scope,{cart:false,list:false});
  }
});
document.addEventListener('change',event=>{
  const el=event.target;
  if(el.name==='mode'&&el.type==='radio'){changeMode(el.value);return;}
  if(el.name==='theme-pick'){setTheme(el.value);return;}
  if(el.name==='menu-pick'){menuTone=el.value;savePref('menu',menuTone);applyMenu();return;}
  if(el.id==='rail-pick'){railPref=el.checked;savePref('rail',railPref?'1':'0');applyRail();return;}
  if(el.id==='filter'){filter=el.value;render();$('filter')?.focus();}
  if(el.id==='f-channel'){channelFilter=el.value;render();$('f-channel')?.focus();}
  if(el.id==='f-driver'){driverFilter=el.value;render();$('f-driver')?.focus();}
  if(el.id==='history-date'){historyDate=el.value;render();$('history-date')?.focus();}
  if(el.form?.dataset.form==='mileage'&&el.name==='vehicle'){
    const prior=db.mileage.filter(row=>row.date<=reportDate&&norm(row.vehicle)===norm(el.value)).sort((a,b)=>b.date.localeCompare(a.date))[0];
    if(prior&&!el.form.elements.start.value)el.form.elements.start.value=prior.date===reportDate?prior.start:prior.end;
    if(prior?.date===reportDate&&!el.form.elements.end.value)el.form.elements.end.value=prior.end;
  }
  if(el.id==='analytics-period'){analyticsPeriod=el.value;render();$('analytics-period')?.focus();}
  if(el.id==='report-date'){reportDate=el.value||dateKey();render();$('report-date')?.focus();}
  const form=el.closest('form[data-of]');
  if(form){
    const scope=form.dataset.of, st=formState(scope);
    if(el.name==='kind'&&el.checked){st.kind=el.value;refreshForm(scope,{cart:false,list:false});}
    if(el.name==='pstat'&&el.checked)st.f.pstat=el.value;
  }
});
document.addEventListener('toggle',event=>{
  const details=event.target;
  const form=details.closest?.('form[data-of]');
  if(form&&details.dataset.open)formState(form.dataset.of).open[details.dataset.open]=details.open;
},true);
document.addEventListener('submit',async event=>{
  const form=event.target;
  if(!form.dataset.form)return;
  event.preventDefault();
  $('dialog-error')?.setAttribute('hidden','');
  form.querySelector('.js-err')?.setAttribute('hidden','');
  const submitter=event.submitter;
  if(submitter)submitter.disabled=true;
  try{
    if(form.dataset.form==='order')await saveOrder(form.dataset.of);
    else await submitForm(form);
  }catch(error){showError(error,form);}
  finally{if(submitter&&submitter.isConnected)submitter.disabled=false;}
});
$('backup-file').addEventListener('change',async event=>{
  const [file]=event.target.files;
  event.target.value='';
  if(!file)return;
  try{
    if(file.size>12*1024*1024)throw Error('O arquivo ultrapassa 12 MB.');
    const raw=JSON.parse(await file.text());
    showRestore(validBackup(raw),raw.environment);
  }catch(error){showError(error instanceof SyntaxError?Error('O arquivo não contém um JSON válido.'):error);}
});
window.addEventListener('storage',event=>{
  if(!hosted&&event.key===prefix+environment&&!$('modal').open){db=load();render(true);}
});
setInterval(()=>{updateHeaderDate();if((page==='board'||page==='orders')&&!$('modal').open&&document.activeElement===document.body)render(true);},60000);
window.addEventListener('focus',()=>{if(!$('modal').open)refreshRemote();});
if(hosted)setInterval(()=>{if(!document.hidden&&!$('modal').open)refreshRemote();},25000);
$('sign-out').hidden=!hosted;
if(hosted)window.addEventListener('pageshow',event=>{
  if(event.persisted){
    if($('modal').open)$('modal').close();
    db=load();
    $('print').replaceChildren();
    render(true);
    refreshRemote({bootstrap:true});
  }
});
applyTheme();
applyMenu();
applyRail();
render();
refreshRemote({bootstrap:true});
