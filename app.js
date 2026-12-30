/* =========================================================
   El testamento del Año Viejo — SSOECUADOR
   Encuesta anónima de cualidades, contada con la tradición
   ecuatoriana del Año Viejo: Don 2026 le hereda a cada quien un SSOperpoder.
   Datos: config/general · participantes · etiquetas · conteos/total
   Anonimato: solo se guarda la SUMA de todo el grupo (conteos/total).
   Nunca se escribe un documento por persona que responde.
   ========================================================= */
const $ = s => document.querySelector(s);

/* Cuatro SSOperpoderes, con los colores de la marca */
const FAM = {
  azul:    {nombre:'COMPROMISSO', frase:'Lo que promete, lo cumple', c:'#1D71B8', t:'#ffffff'},
  verde:   {nombre:'CARIÑOSSO',   frase:'Cuida a su gente',          c:'#95C11F', t:'#1D2600'},
  amarillo:{nombre:'CONTAGIOSSO', frase:'Prende a todo el equipo',   c:'#F5E000', t:'#2B2800'},
  rojo:    {nombre:'VALEROSSO',   frase:'Da el paso adelante',       c:'#E30613', t:'#ffffff'}
};
/* palabras para el 2027: siempre terminan mostrando el SSO */
const PALABRAS = ['LUMINOSSO','GRANDIOSSO','ASOMBROSSO','MARAVILLOSSO','VICTORIOSSO','AMBICIOSSO','CURIOSSO','GENEROSSO','PODEROSSO','VALIOSSO','FABULOSSO','ARMONIOSSO','INGENIOSSO','TALENTOSSO','ESPLENDOROSSO'];
const FK = Object.keys(FAM);

/* cualidad sugerida: emoji, texto, familia, pictograma */
const SUGERIDAS = [
  ['🤝','Trabaja en equipo','verde','users'], ['🙋','Siempre dispuesto/a','verde','hand'],
  ['😄','Buen sentido del humor','amarillo','laugh'], ['🧭','Lidera con el ejemplo','rojo','compass'],
  ['🗂️','Organizado/a','azul','folder-check'], ['💡','Creativo/a','amarillo','lightbulb'],
  ['❤️','Empático/a','verde','heart-handshake'], ['🛠️','Resuelve problemas','rojo','wrench'],
  ['⏰','Puntual','azul','alarm-clock'], ['🧘','Transmite calma','verde','leaf'],
  ['🔥','Motiva al grupo','amarillo','flame'], ['🛡️','Confiable','azul','shield-check'],
  ['🗣️','Comunica claro','rojo','megaphone'], ['🔍','Detallista','azul','search'],
  ['☀️','Actitud positiva','amarillo','sun'], ['👂','Sabe escuchar','verde','ear'],
  ['🚀','Da la milla extra','azul','rocket'], ['🎓','Enseña a otros','rojo','graduation-cap'],
  ['🧩','Piensa diferente','amarillo','puzzle'], ['⚖️','Justo/a y respetuoso/a','azul','scale'],
  ['🦺','Cuida la seguridad','verde','hard-hat'], ['🌱','Siempre mejora','rojo','trending-up']
];
/* versos del testamento (originales de esta página) */
const VERSO = {
  'Trabaja en equipo':['Te dejo la minga entera:','contigo la carga es ligera.'],
  'Siempre dispuesto/a':['Te dejo mi «¡ya mismo voy!»;','el tuyo sí es para hoy.'],
  'Buen sentido del humor':['Te dejo mis cachos mejores:','alegran hasta los lunes peores.'],
  'Lidera con el ejemplo':['Te dejo mi bastón de guía:','tu ejemplo abre la vía.'],
  'Organizado/a':['Te dejo mi archivo sin par,','con cada cosa en su lugar.'],
  'Creativo/a':['Te dejo un foco prendido:','lo tuyo a nadie se le ha ocurrido.'],
  'Empático/a':['Te dejo mi poncho abrigado:','nadie se enfría a tu lado.'],
  'Resuelve problemas':['Te dejo mi caja de herramientas:','contigo se calman las tormentas.'],
  'Puntual':['Te dejo un reloj sin retraso:','la hora ecuatoriana no es tu caso.'],
  'Transmite calma':['Te dejo una agüita de canela:','tu calma a todos consuela.'],
  'Motiva al grupo':['Te dejo mi chispa encendida:','tú la mantienes con vida.'],
  'Confiable':['Te dejo mi llave y candado:','contigo todo está bien cuidado.'],
  'Comunica claro':['Te dejo mi megáfono fiel:','tu mensaje llega sin papel.'],
  'Detallista':['Te dejo mi lupa de oro:','tu ojo vale un tesoro.'],
  'Actitud positiva':['Te dejo el sol de la mitad del mundo:','contigo alumbra cada segundo.'],
  'Sabe escuchar':['Te dejo mi oreja atenta:','contigo cualquiera cuenta.'],
  'Da la milla extra':['Te dejo mi maleta viajera:','tú das otra vuelta entera.'],
  'Enseña a otros':['Te dejo mi cuaderno de apuntes:','enseñas aunque no te pregunten.'],
  'Piensa diferente':['Te dejo la ficha faltante:','tú le hallas sitio al instante.'],
  'Justo/a y respetuoso/a':['Te dejo mi balanza pareja:','contigo nadie se queja.'],
  'Cuida la seguridad':['Te dejo mi sexto sentido:','contigo nadie sale herido.'],
  'Siempre mejora':['Te dejo una uva por meta:','tú dejas la lista completa.']
};
const verso = e => VERSO[e.txt] || ['Te dejo esta luz encendida:','que te acompañe en la subida.'];

/* avatares del equipo; si alguien nuevo coincide con un archivo, aparece solo */
const AVA = new Set('alisson-ortiz anahi-soria andre-jimenez bis-salgado camila-villagomez camila-gomez carlos-velastegui darwin-tipan estefy-procel lenin-mendez vanessa-morales maria-angeles-larrea mateo-espinosa michael-avecillas yamilex-sanchez ochung-huerta santiago-acosta rudy-herrera silvia-quijije veronica-guevara victor-robalino'.split(' '));
const ALIAS = {'bismarck-salgado':'bis-salgado','estefany-procel':'estefy-procel','mateo-espinoza':'mateo-espinosa','caridad-huerta':'ochung-huerta','monserrate-mendoza':'maria-monserrate-mendoza','ruddy-herrera':'rudy-herrera'};
const avaDe = p => { const k=slug(p.nombre).toLowerCase(), a=ALIAS[k]||k; return AVA.has(a) ? 'av/'+a+'.webp' : null; };
const cara = (p, cls) => { const f=avaDe(p); return f ? el('img',{cls:'cara '+(cls||''),src:f,alt:'',loading:'lazy'}) : el('span',{cls:'cara ini '+(cls||''),txt:iniciales(p.nombre)}); };
const POR_TXT = Object.fromEntries(SUGERIDAS.map(s => [s[1], s]));

const CFG_DEF = {
  titulo:'El testamento del Año Viejo',
  subtitulo:'Don 2026 se despide y reparte sus SSOperpoderes. Ayúdale a decidir cuál le deja a cada compañero.',
  maxEtiquetas:1, abierta:true, resultadosPublicos:false, minEnvios:5
};

const S = {vista:'cargando', db:null, modoLocal:false, listo:false, cfg:{...CFG_DEF},
  participantes:[], etiquetas:[], total:{envios:0,p:{}},
  yo:null, orden:[], idx:0, seleccion:{},   // yo: solo en memoria, jamás se guarda
  guardando:false, error:null, adminTab:'personas', editor:false, escribe:null, r:0, rAbierta:false};

const LS = {k:'sso_senales',
  leer(){ try{ return JSON.parse(localStorage.getItem(this.k)||'{}'); }catch(e){ return {}; } },
  esc(o){ try{ localStorage.setItem(this.k, JSON.stringify({...this.leer(), ...o})); }catch(e){} }};

/* ---------- utilidades ---------- */
function el(tag, attrs, hijos){
  const n = document.createElement(tag);
  for(const k in (attrs||{})){
    const v = attrs[k];
    if(v===null||v===undefined||v===false) continue;
    if(k==='txt') n.textContent = v;
    else if(k==='cls') n.className = v;
    else if(k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v===true?'':String(v));
  }
  [].concat(hijos||[]).forEach(h => { if(h) n.append(h); });
  return n;
}
const btn = (txt, cls, onclick, mas) => el('button', {type:'button', cls:cls==='link'?'link':'btn '+cls, txt, onclick, ...mas});
const uid = () => crypto.randomUUID ? crypto.randomUUID() : 'id'+Date.now()+Math.random().toString(16).slice(2);
const iniciales = n => (n||'?').trim().split(/\s+/).slice(0,2).map(p=>p[0]||'').join('').toUpperCase();
const escX = s => String(s).replace(/[&<>"']/g, c => '&#'+c.charCodeAt(0)+';');
const espera = ms => new Promise(r => setTimeout(r, ms));
const mezclar = a => { a=[...a]; for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const et = id => S.etiquetas.find(e => e.id===id);
const famDe = e => e && FAM[e.fam] ? e.fam : (e && POR_TXT[e.txt] ? POR_TXT[e.txt][2] : 'verde');
const max = () => S.cfg.maxEtiquetas||1;
let tT; function toast(t){ const n=$('#toast'); n.textContent=t; n.classList.remove('hid'); clearTimeout(tT); tT=setTimeout(()=>n.classList.add('hid'),3600); }
/* confirmación en dos toques (los cuadros del navegador no funcionan dentro de un artefacto) */
function doble(txt, aviso, cls, fn){
  let armado=false; const b = btn(txt, cls, ()=>{ if(armado) return fn(); armado=true; b.textContent=aviso; setTimeout(()=>{ armado=false; b.textContent=txt; },4000); });
  return b;
}

/* marca(): resalta el SSO escondido en una palabra */
function marca(t){ const n=document.createDocumentFragment(); String(t).split('SSO').forEach((x,i)=>{ if(i) n.append(el('span',{cls:'sso',txt:'SSO'})); n.append(x); }); return n; }

/* ---------- ficha de poder en SVG (sirve para pantalla, PNG y PDF) ---------- */
function svgSenal(e){
  const F = FAM[famDe(e)], s = e && POR_TXT[e.txt], ico = ICO[(e&&e.ico)||(s&&s[3])];
  const dib = ico ? `<g transform="translate(24.8 24.8) scale(2.1)" fill="none" stroke="${F.t}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ico}</g>`
    : `<text x="50" y="65" font-size="42" text-anchor="middle">${escX((e&&e.emo)||'★')}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="600" height="600"><path d="M50 5L89 27.500V72.500L50 95L11 72.500V27.500Z" fill="${F.c}" stroke="${F.c}" stroke-width="8" stroke-linejoin="round"/><path d="M50 3L91 27L50 50L9 27Z" fill="#fff" opacity=".24"/><path d="M50 50L91 27V73L50 97Z" fill="#000" opacity=".13"/><path d="M50 7L87 28.500V71.500L50 93L13 71.500V28.500Z" fill="none" stroke="#fff" stroke-width="1.800" stroke-linejoin="round" opacity=".75"/>${dib}</svg>`;
}
function senal(e, estilo){ const n = el('span',{cls:'senal','aria-hidden':'true',style:estilo}); n.innerHTML = svgSenal(e); return n; }
const EJ = {azul:'Confiable',verde:'Empático/a',amarillo:'Motiva al grupo',rojo:'Lidera con el ejemplo'};
const ejemplo = f => ({txt:EJ[f], fam:f});

/* =========================================================
   Persistencia
   ========================================================= */
function initLocal(){
  const d = LS.leer().local || {};
  S.modoLocal = true; S.editor = true;
  S.cfg = {...CFG_DEF, ...d.cfg};
  S.participantes = d.participantes || (window.SSO_PARTICIPANTES||[]).map((nombre,i)=>({id:'p'+i,nombre,orden:i}));
  S.etiquetas = d.etiquetas && d.etiquetas.length ? d.etiquetas : SUGERIDAS.map((s,i)=>({id:'q'+i, emo:s[0], txt:s[1], fam:s[2], orden:i}));
  S.total = d.total || {envios:0,p:{}};
  listo();
}
function guardarLocal(){ LS.esc({local:{cfg:S.cfg, participantes:S.participantes, etiquetas:S.etiquetas, total:S.total}}); }
function listo(){ S.listo = true; if(S.vista==='cargando') S.vista='inicio'; render(); }
/* mientras alguien responde o se proyecta la revelación, los datos nuevos no redibujan la pantalla */
function llego(){ if(!S.listo) return listo(); if(!['encuesta','identidad','revision','revelar','fin','quema','gala'].includes(S.vista)) render(); }

function initDb(db){
  S.db = db; S.modoLocal = false; S.editor = false;
  const ordenar = q => q.docs.map(d=>({id:d.id, ...d.data()})).sort((a,b)=>(a.orden||0)-(b.orden||0));
  const falla = () => { S.error='No se pudo leer la información compartida. Recarga la página.'; llego(); };
  const vistos = new Set(), ok = k => { vistos.add(k); if(S.listo||vistos.size===4) llego(); };
  db.doc('config/general').onSnapshot(s=>{ S.cfg={...CFG_DEF, ...(s.exists?s.data():{})}; ok('c'); }, falla);
  db.collection('participantes').onSnapshot(q=>{ S.participantes=ordenar(q); ok('p'); }, falla);
  db.collection('etiquetas').onSnapshot(q=>{ S.etiquetas=ordenar(q); ok('e'); }, falla);
  db.doc('conteos/total').onSnapshot(s=>{ S.total = s.exists ? {envios:0,p:{},...s.data()} : {envios:0,p:{}}; ok('t'); }, falla);
  setTimeout(()=>{ if(!S.listo){ S.error='La información compartida está tardando en responder.'; listo(); } },10000);
  if(window.claude) window.claude.use('user').then(async u=>{
    if(!u) return;
    S.editor = await u.canEdit(); S.escribe = await u.can('data.write'); llego();
  }).catch(()=>{});
}
async function escribirCfg(p){
  S.cfg = {...S.cfg, ...p};
  if(S.modoLocal){ guardarLocal(); return render(); }
  try{ await S.db.doc('config/general').set(S.cfg); toast('Cambios guardados'); }catch(e){ S.error='No se pudo guardar: solo quien edita la página puede cambiar los ajustes.'; }
  render();
}
async function agregar(col, datos){
  const id = uid();
  if(S.modoLocal){ S[col]=[...S[col],{id,...datos}]; guardarLocal(); return render(); }
  try{ await S.db.doc(col+'/'+id).set(datos); }catch(e){ S.error='No se pudo guardar: solo quien edita la página puede cambiar la lista.'; render(); }
}
async function borrar(col, id){
  if(S.modoLocal){ S[col]=S[col].filter(x=>x.id!==id); guardarLocal(); return render(); }
  try{ await S.db.doc(col+'/'+id).delete(); }catch(e){ S.error='No se pudo quitar.'; render(); }
}
function sumar(base, sel, sello){
  const p = JSON.parse(JSON.stringify(base.p||{}));
  for(const pid in sel) for(const id of sel[pid]){ p[pid]=p[pid]||{}; p[pid][id]=(p[pid][id]||0)+1; }
  return {envios:(base.envios||0)+1, p, sello};
}
/* suma las respuestas al total del grupo, un envío a la vez (turno corto con acquire) */
async function sumarEnBase(sel){
  if(S.db.enviar) return S.db.enviar(sel);   // versión GitHub
  const ref = S.db.doc('conteos/total'), sello = uid(), fin = Date.now()+90000;
  let intento = 0;
  while(Date.now()<fin){
    try{
      const t = await ref.acquire({holder:sello, ttlMs:6000});
      if(t.acquired){
        const s = await ref.get(), d = s.exists ? s.data() : {};
        if(d.sello===sello) return;                 // ya quedó en un intento anterior
        await ref.set(sumar(d, sel, sello));
        ref.acquire({holder:sello, ttlMs:1000}).catch(()=>{});  // libera pronto el turno
        return;
      }
    }catch(e){ if(e && e.code!=='unavailable' && e.code!=='resource_exhausted') throw e; if(++intento>6) throw e; }
    await espera(700+Math.random()*1300);
  }
  throw new Error('ocupado');
}

/* =========================================================
   Piezas y navegación
   ========================================================= */
function ir(v){ S.vista=v; S.error=null; render(); scrollTo(0,0); }
const topbar = () => el('div',{cls:'topbar'}, el('div',{cls:'wrap'},[
  el('img',{cls:'logo',src:'img/logo.png',alt:'SSOECUADOR · Servicios y Soluciones Óptimas'}),
  ['inicio','admin'].includes(S.vista) ? el('span',{cls:'estado'+(S.cfg.abierta?'':' no'),txt:S.cfg.abierta?'Abierta':'Cerrada'}) : null]));
const pie = () => el('div',{cls:'pie'},[el('div',{txt:'Cierre 2026 · SSOECUADOR ® · Servicios y Soluciones Óptimas'}), el('div',{txt:'Respuestas anónimas: no se registra quién responde'})]);
const anio = () => el('div',{cls:'anio','aria-label':'Del 2026 al 2027'},[el('span',{cls:'v',txt:'2026'}),el('i',{cls:'f'}),el('span',{cls:'n',txt:'2027'})]);
const aviso = (t, c) => el('div',{cls:'aviso '+(c||''),txt:t});
const avisos = v => { if(S.error) v.append(aviso(S.error,'err'));
  if(S.modoLocal) v.append(aviso('Modo local: las respuestas se quedan solo en este dispositivo. '+(window.SSO_PARTICIPANTES?'Todos deben responder en este mismo equipo, por turnos.':'Para sumar con el equipo, abre el enlace con tu cuenta de Claude de la empresa o responde en la estación compartida.'),'ale')); };
const faltan = () => Math.max(0,(S.cfg.minEnvios||1)-(S.total.envios||0));

const COSTUMBRES = [
  ['grape','verde','Doce uvas, doce metas','Una por campanada. La primera: celebrar más seguido lo que sale bien.'],
  ['luggage','azul','La maleta a la calle','Una vuelta a la manzana y el 2027 llega con más rutas, más visitas y más historias.'],
  ['sun','amarillo','Algo amarillo','Para la abundancia. Nosotros jugamos con ventaja: ya viene en el cubo.'],
  ['flame','rojo','La quema','Se va el «así siempre se ha hecho». Se queda todo lo que nos hizo crecer.'],
  ['heart-handshake','verde','El abrazo de las doce','Sin agenda, sin formato y sin firma de responsabilidad.'],
  ['car-front','azul','El brindis','Por lo que construimos juntos. Quien brinda, no maneja.']
];
function don(){ const d=el('div',{cls:'don'}); d.innerHTML='<div class="mono">'+DON+'</div><i class="cerco"></i>'; return d; }

/* ---------- inicio ---------- */
function vistaInicio(){
  const v = el('div',{cls:'vista'}), ls = LS.leer(), bloqueado = S.escribe===false;
  const tx = el('div',{},[anio(), el('h1',{txt:S.cfg.titulo||CFG_DEF.titulo}), el('p',{cls:'lead',txt:S.cfg.subtitulo})]);
  avisos(tx);
  if(!S.participantes.length) tx.append(aviso('Aún no se cargan los nombres. Pide al facilitador que los agregue.','ale'));
  if(bloqueado) tx.append(aviso('Tu cuenta puede ver la dinámica, pero no enviar respuestas. Pide acceso de colaborador al facilitador o responde en la estación compartida.','ale'));
  if(ls.enviado && !ls.estacion) tx.append(aviso('Ya se enviaron respuestas desde este dispositivo. ¡Gracias por participar!'));
  tx.append(el('div',{cls:'fila',style:'margin-top:20px'},[
    btn(ls.enviado&&!ls.estacion?'Responder otra vez':'Abrir el testamento','oro',()=>{ S.idx=0; S.seleccion={}; S.yo=null; ir('identidad'); },{disabled:!S.cfg.abierta||!S.participantes.length||bloqueado}),
    S.cfg.resultadosPublicos||S.editor ? btn('Ver resultados','sec',()=>ir('resultados')) : null]));
  if(!S.cfg.abierta) tx.append(el('p',{cls:'mini',style:'margin-top:10px',txt:'La dinámica está cerrada por el facilitador.'}));
  v.append(el('div',{cls:'hero'},[don(), tx]));
  const her = S.participantes.filter(avaDe);
  if(her.length) v.append(el('h2',{style:'margin-top:40px;text-align:center',txt:'Los herederos'}), el('div',{cls:'foto','aria-hidden':'true'},her.map(p=>cara(p))));
  const paso=(n,b,t)=>el('div',{cls:'card'},[el('b',{txt:b}),el('span',{txt:t})]);
  v.append(el('div',{cls:'pasos'},[paso(1,'Hereda',max()===1?'Verás a cada compañero. Toca la cualidad que mejor lo describe y pasas al siguiente.':'Verás a cada compañero. Elige hasta '+max()+' cualidades que lo describan.'),
    paso(2,'Firma','Revisas tu parte del testamento y la envías una sola vez, de forma anónima.'),
    paso(3,'Quema','Metes al monigote lo que no va al 2027, lo enciendes y descubres tu palabra del año.')]));
  v.append(el('h2',{style:'margin-top:38px',txt:'La herencia: cuatro SSOperpoderes'}));
  v.append(el('div',{cls:'fams'},FK.map(f=>el('div',{cls:'fam'},[senal(ejemplo(f)),el('div',{},[el('b',{cls:'pod'},marca(FAM[f].nombre)),el('div',{txt:FAM[f].frase}),el('span',{cls:'mini',txt:S.etiquetas.filter(e=>famDe(e)===f).map(e=>e.txt).join(', ')})])]))));
  v.append(el('h2',{style:'margin-top:38px',txt:'Las cábalas, versión SSOECUADOR'}), el('div',{cls:'fams tres'},COSTUMBRES.map(([ico,fam,b,t])=>el('div',{cls:'fam'},[senal({ico,fam}),el('div',{},[el('b',{txt:b}),el('span',{cls:'mini',txt:t})])]))));
  v.append(aviso('Es anónimo. Tus elecciones se suman al total del grupo y no se guarda ninguna respuesta individual, ni tu nombre, ni tu correo.'));
  if(S.editor||S.pideClave) v.append(el('div',{style:'text-align:center'},btn('Panel del facilitador','link',()=>ir('admin'))));
  v.append(pie()); return v;
}

/* ---------- identificación (solo en memoria) ---------- */
function vistaIdentidad(){
  const empezar = id => { S.yo=id; S.idx=0; S.seleccion={}; S.orden=mezclar(S.participantes.filter(p=>p.id!==id).map(p=>p.id)); ir('encuesta'); };
  const v = el('div',{cls:'vista'},[el('h2',{txt:'¿Quién eres?'}), el('p',{cls:'lead',txt:'Solo para que no aparezcas en tu propia lista. No se guarda ni viaja con tus respuestas.'})]);
  const lista = el('div',{cls:'card'}), buscar = el('input',{type:'text',id:'buscar',placeholder:'Busca tu nombre','aria-label':'Busca tu nombre',autocomplete:'off'});
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const filas = S.participantes.map(p=>{ const f=el('div',{cls:'item'},[cara(p,'ch'),el('span',{cls:'nom',txt:p.nombre}),btn('Soy yo','sec sm',()=>empezar(p.id),{'aria-label':'Soy '+p.nombre})]); lista.append(f); return [f,norm(p.nombre)]; });
  const nada = el('div',{cls:'vacio hid',txt:'Ningún nombre coincide.'}); lista.append(nada);
  buscar.addEventListener('input',()=>{ const q=norm(buscar.value.trim()); let n=0; filas.forEach(([f,k])=>{ const ok=k.includes(q); f.classList.toggle('hid',!ok); n+=ok; }); nada.classList.toggle('hid',n>0); });
  v.append(el('div',{cls:'campo'},buscar), lista, el('div',{cls:'fila',style:'margin-top:16px'},[btn('No estoy en la lista o prefiero no decirlo','sec',()=>empezar(null)), btn('Volver','link',()=>ir('inicio'))]));
  return v;
}

/* ---------- encuesta ---------- */
let avanzando=false;
function vistaEncuesta(){
  const lista = S.orden.map(id=>S.participantes.find(p=>p.id===id)).filter(Boolean), v = el('div',{cls:'vista'});
  if(!lista.length){ v.append(el('div',{cls:'vacio',txt:'No hay compañeros en la lista.'}),btn('Volver','link',()=>ir('inicio'))); return v; }
  S.idx = Math.min(S.idx, lista.length-1);
  const p = lista[S.idx], m = max(), sel = S.seleccion[p.id]||[], completo = lista.every(q=>(S.seleccion[q.id]||[]).length), ultimo = S.idx===lista.length-1;
  const sigue = () => { avanzando=false; const falta=lista.findIndex(q=>!(S.seleccion[q.id]||[]).length); if(falta<0) ir('revision'); else if(ultimo){ S.idx=falta; render(); scrollTo(0,0); } else { S.idx++; render(); scrollTo(0,0); } };
  v.append(el('div',{cls:'bt',style:'margin-bottom:7px;font-weight:700'},[el('span',{txt:'Compañero '+(S.idx+1)+' de '+lista.length}), el('span',{txt:m===1?'':sel.length+' de '+m})]),
    el('div',{cls:'uvas',role:'progressbar','aria-valuenow':S.idx,'aria-valuemax':lista.length,'aria-label':'Avance en doce uvas'},Array.from({length:12},(_,i)=>el('i',{cls:i<Math.floor(S.idx/lista.length*12+.001)?'si':''}))));
  const quien = el('div',{cls:'card quien'},[el('div',{cls:'retrato'},[cara(p,'gr2'), sel.length?senal(et(sel[sel.length-1])):null]), el('div',{cls:'dat'},[el('div',{cls:'mini',txt:'¿Qué le deja Don 2026 a'}), el('div',{cls:'nom',txt:p.nombre+'?'}), el('div',{cls:'ver',txt:sel.length?verso(et(sel[sel.length-1])).join(' '):''})])]);
  const ops = el('div',{cls:'ops'});
  FK.forEach(f=>{ const q=S.etiquetas.filter(e=>famDe(e)===f); if(!q.length) return;
    ops.append(el('section',{cls:'gr',style:'--c:'+FAM[f].c+';--t:'+FAM[f].t},[el('header',{},[el('b',{cls:'pod'},marca(FAM[f].nombre)),el('span',{txt:FAM[f].frase})]),
      el('div',{},q.map(e=>{ const on=sel.includes(e.id);
        return el('button',{type:'button',cls:'op','aria-pressed':on?'true':'false',disabled:m>1&&!on&&sel.length>=m,onclick:()=>{
          if(avanzando) return;
          if(m===1){ S.seleccion[p.id]=on?[]:[e.id]; if(!on){ avanzando=true; setTimeout(sigue,900); } }
          else S.seleccion[p.id]=on?sel.filter(x=>x!==e.id):[...sel,e.id];
          render();
        }},[senal(e),el('span',{txt:e.txt})]); }))])); });
  v.append(el('div',{cls:'enc'},[quien,ops]));
  const tras = fn => ()=>{ if(!avanzando) fn(); };
  v.append(el('div',{cls:'nav'},[
    btn(S.idx?'Anterior':'Salir','link',tras(()=>{ if(!S.idx) return ir('inicio'); S.idx--; render(); scrollTo(0,0); })),
    sel.length ? btn(completo?'Revisar y enviar':'Siguiente','oro',tras(sigue)) : null]));
  return v;
}

/* ---------- revisión y envío ---------- */
function vistaRevision(){
  const con = S.orden.filter(id=>(S.seleccion[id]||[]).length), v = el('div',{cls:'vista'},[el('h2',{txt:'Tu parte del testamento'}),el('p',{cls:'lead',txt:'Toca a una persona para cambiar su herencia. Después de enviar no se puede editar, porque nadie sabe cuál fue tu respuesta.'})]);
  avisos(v);
  if(!con.length) v.append(el('div',{cls:'vacio',txt:'Todavía no elegiste ninguna cualidad.'}));
  v.append(el('div',{cls:'tablero'},con.map(id=>{ const p=S.participantes.find(x=>x.id===id), es=S.seleccion[id].map(et).filter(Boolean), F=FAM[famDe(es[0])];
    return el('button',{type:'button',cls:'placa',style:'cursor:pointer;--c:'+F.c+';--t:'+F.t,disabled:S.guardando,onclick:()=>{ S.idx=S.orden.indexOf(id); ir('encuesta'); }},[el('div',{cls:'pic'},[p?cara(p,'gr2'):null,senal(es[0])]),el('div',{cls:'nom',txt:p?p.nombre:''}),el('div',{cls:'cu',txt:es.map(e=>e.txt).join(' · ')})]); })));
  const om = S.orden.filter(id=>S.participantes.some(p=>p.id===id)).length-con.length;   // nadie se queda sin herencia
  if(om>0) v.append(aviso(om===1?'Falta 1 compañero por recibir su herencia.':'Faltan '+om+' compañeros por recibir su herencia.','ale'));
  v.append(el('div',{cls:'fila',style:'margin-top:18px'},[btn(S.guardando?'Enviando…':'Firmar y enviar','oro',enviar,{disabled:S.guardando||!con.length||om>0}), btn('Volver a la lista','link',()=>{ if(!S.guardando){ S.idx=Math.max(0,S.orden.findIndex(id=>!(S.seleccion[id]||[]).length)); ir('encuesta'); } })]));
  return v;
}
async function enviar(){
  if(S.guardando) return;
  S.guardando=true; S.error=null; render();
  const sel={}; for(const k in S.seleccion) if(S.seleccion[k].length) sel[k]=S.seleccion[k];
  try{
    if(S.modoLocal){ S.total=sumar(S.total,sel,uid()); guardarLocal(); } else await sumarEnBase(sel);
    LS.esc({enviado:true}); S.guardando=false; S.seleccion={}; S.yo=null; S.orden=[]; ir('fin');
  }catch(e){ S.guardando=false; S.error = e&&e.aviso ? e.aviso : e&&e.code==='invalid_argument' ? 'Tu cuenta no tiene permiso para enviar respuestas en esta página. Pide acceso de colaborador al facilitador.' : 'No se pudo enviar. Revisa tu conexión y vuelve a intentar: tus elecciones siguen aquí.'; render(); }
}
let tFin;
const QUEMABLES = ['Los «para ayer»','El estrés','Las reuniones eternas','El Excel sin guardar','El tráfico','Los pendientes','El miedo a equivocarse','El «así siempre se ha hecho»'];
/* la quema: al terminar de responder (individual) o al cerrar la revelación (grupo). Nada de esto se guarda. */
function vistaFin(){
  const grupo = S.vista==='quema', est = LS.leer().estacion, v = el('div',{cls:'vista quema'}), m = don(), mono = m.querySelector('.mono'), cv = el('canvas',{cls:'fuego','aria-hidden':'true'}), n = el('div',{cls:'cuenta','aria-live':'assertive'});
  m.append(cv,n);
  const h = el('h1',{txt:grupo?'¡Ahora sí, a quemar el año!':'Testamento firmado'}), p = el('p',{cls:'lead',txt:grupo?'¿Qué no queremos ver en el 2027? Toquen todo lo que se va con Don 2026.':'Tu parte ya se sumó de forma anónima. Ahora mete en el monigote lo que no quieres llevar al 2027.'});
  const ops = el('div',{cls:'fila',style:'justify-content:center;margin:14px 0 18px'}), pie1 = el('div',{cls:'fila',style:'justify-content:center'});
  QUEMABLES.forEach((t,i)=>{ const b=btn(t,'sec sm',()=>{ if(b.disabled) return; b.disabled=true; mono.append(el('span',{cls:'nota',txt:t,style:`left:${[8,56,30,60,4,40,16,52][i]}%;top:${[52,46,66,72,78,38,88,58][i]}%;--g:${[-8,7,-4,9,5,-6,3,-9][i]}deg`})); }); ops.append(b); });
  const enciende = btn('Encender el Año Viejo','oro',async()=>{
    pie1.replaceChildren(); ops.remove(); p.textContent='Todos juntos, en voz alta…';
    for(const k of [5,4,3,2,1]){ n.textContent=k; n.style.animation='none'; void n.offsetWidth; n.style.animation=''; await espera(850); if(!v.isConnected) return; }
    n.textContent=''; h.textContent='¡Adiós, 2026!'; p.textContent='Que el fuego se lleve lo que pesó y nos deje lo aprendido.'; fiesta(5);
    let q=0; const apaga = quieto ? ()=>{} : llamas(cv,()=>1-q*.55); mono.classList.add('arde');
    for(let i=0;i<=60;i++){ q=i/60; mono.style.clipPath=`inset(${Math.max(0,q*1.05-.05)*100}% -20% -5% -20%)`; await espera(quieto?5:80); if(!v.isConnected) return apaga(); }
    apaga(); mono.style.visibility='hidden'; m.append(el('img',{cls:'renace',src:'img/cubo.png',alt:'Cubo SSOECUADOR'})); fiesta(10);
    h.textContent='¡Feliz 2027!'; p.textContent=grupo?'Y nuestro 2027 será…':'Y tu 2027 será…';
    const pal = el('div',{cls:'palabra','aria-live':'polite'}); m.after(pal);
    const gira = async()=>{ const fin=mezclar(PALABRAS); for(let i=0;i<(quieto?1:17);i++){ pal.classList.remove('ya'); pal.replaceChildren(marca(fin[i%fin.length])); await espera(quieto?0:55+i*i*.9); if(!v.isConnected) return; } void pal.offsetWidth; pal.classList.add('ya'); fiesta(14); confeti(150); };
    await gira(); if(!v.isConnected) return;
    const otra = btn('Otra palabra','sec',async()=>{ otra.disabled=true; await gira(); otra.disabled=false; });
    if(est&&!grupo){ pie1.replaceChildren(btn('Siguiente participante','oro',()=>ir('inicio')),otra); clearTimeout(tFin); tFin=setTimeout(()=>{ if(S.vista==='fin'&&v.isConnected) ir('inicio'); },25000); }
    else pie1.replaceChildren(...[grupo||S.cfg.resultadosPublicos?btn('Ver el testamento completo','oro',()=>ir('resultados')):null,otra,btn('Volver al inicio','sec',()=>ir('inicio'))].filter(Boolean));
  });
  pie1.append(enciende, btn(est&&!grupo?'Siguiente participante':'Terminar sin quemar','link',()=>ir('inicio')));
  v.append(h,p,m,ops,pie1); return v;
}

/* =========================================================
   Resultados
   ========================================================= */
function datos(){
  const personas = S.participantes.map(p=>{
    const pares = Object.entries(S.total.p[p.id]||{}).map(([id,n])=>({e:et(id),n})).filter(x=>x.e&&x.n>0).sort((a,b)=>b.n-a.n||(a.e.orden||0)-(b.e.orden||0));
    return {p, pares, votos:pares.reduce((s,x)=>s+x.n,0)}; });
  const g = {}, fam = {azul:0,verde:0,amarillo:0,rojo:0};
  personas.forEach(d=>d.pares.forEach(x=>{ g[x.e.id]=(g[x.e.id]||0)+x.n; fam[famDe(x.e)]+=x.n; }));
  const glob = Object.entries(g).map(([id,n])=>({e:et(id),n})).sort((a,b)=>b.n-a.n);
  return {personas, glob, fam, tot:glob.reduce((s,x)=>s+x.n,0), con:personas.filter(d=>d.votos)};
}
const plural = (n,a,b) => n+' '+(n===1?a:b);

function cuerpoResultados(){
  const c = el('div'), D = datos(), env = S.total.envios||0;
  c.append(el('h2',{txt:'El testamento de Don 2026'}));
  if(!env){ c.append(el('div',{cls:'vacio',txt:'Todavía no hay respuestas registradas.'})); return c; }
  if(faltan()){ c.append(el('p',{cls:'lead',txt:'Van '+plural(env,'participación','participaciones')+'. Los resultados se muestran desde '+S.cfg.minEnvios+', para que nadie pueda deducir quién eligió qué.'}), el('div',{cls:'prog'},el('i',{style:'width:'+env/S.cfg.minEnvios*100+'%'}))); return c; }
  c.append(el('p',{cls:'lead',txt:'Cada heredero recibe la cualidad que más veces eligieron sus compañeros.'}));
  c.append(el('div',{cls:'fila'},[btn('Leer el testamento en pantalla completa','oro',()=>{ S.r=-1; S.rAbierta=false; ir('revelar'); }), btn('Empezar la premiación','oro',abrirGala), btn('Descargar PDF','sec',e=>pdf(e.currentTarget)), btn('Descargar CSV','sec',csv), btn('Copiar resumen','sec',copiar)]));
  const mx = Math.max(...Object.values(D.fam),1);
  c.append(el('div',{cls:'dos'},[
    el('div',{cls:'card'},[el('h3',{txt:'De qué está hecho el equipo'}), el('div',{cls:'mapa'},FK.map(f=>el('div',{style:'--c:'+FAM[f].c},[senal(ejemplo(f)),el('div',{},[el('div',{cls:'bt'},[el('b',{cls:'pod'},marca(FAM[f].nombre)),el('span',{txt:Math.round(D.fam[f]/D.tot*100)+' %'})]),el('div',{cls:'tr'},el('i',{style:'width:'+D.fam[f]/mx*100+'%'}))])])))]),
    el('div',{cls:'card'},[el('div',{cls:'fila',style:'gap:30px;margin-bottom:18px'},[[env,'participaciones'],[D.tot,'reconocimientos']].map(([n,t])=>el('div',{},[el('div',{cls:'num',txt:n}),el('div',{cls:'mini',txt:t})]))),
      el('h3',{txt:'Lo que más se repite'}), el('div',{cls:'nube'},D.glob.slice(0,14).map(x=>el('span',{style:'font-size:'+(15+Math.round(x.n/D.glob[0].n*17))+'px;color:'+{azul:'#1D71B8',verde:'#587410',amarillo:'#7A6A00',rojo:'#C10510'}[famDe(x.e)],txt:x.e.txt})))])]));
  c.append(el('div',{cls:'tablero'},D.con.map(d=>{ const e=d.pares[0].e,F=FAM[famDe(e)];
    return el('div',{cls:'placa',style:'--c:'+F.c+';--t:'+F.t},[el('div',{cls:'pic'},[cara(d.p,'gr2'),senal(e)]),el('div',{cls:'nom',txt:d.p.nombre}),el('div',{cls:'cu'},[el('div',{txt:e.txt}),el('small',{txt:verso(e).join(' ')})]),btn('Descargar','link',()=>png(d),{'aria-label':'Descargar la herencia de '+d.p.nombre})]); })));
  c.append(cuadroHonor());
  const sin = D.personas.filter(d=>!d.votos);
  if(sin.length && S.editor) c.append(aviso('Aún sin herencia: '+sin.map(d=>d.p.nombre).join(', ')+'. No aparecen en la lectura ni en el tablero.','ale'));
  c.append(el('div',{cls:'card',style:'margin-top:16px'},[el('h3',{txt:'Detalle por persona'}),el('div',{cls:'cols'},D.con.map(d=>el('div',{cls:'pers'},[el('b',{txt:d.p.nombre}),
    ...d.pares.slice(0,6).map(x=>el('div',{style:'margin-top:7px;--c:'+FAM[famDe(x.e)].c},[el('div',{cls:'bt'},[el('span',{txt:x.e.txt}),el('b',{txt:x.n})]),el('div',{cls:'tr',style:'height:8px'},el('i',{style:'width:'+x.n/d.pares[0].n*100+'%'}))]))])))]));
  return c;
}
function vistaResultados(){ return el('div',{cls:'vista'},[cuerpoResultados(), el('div',{style:'text-align:center;margin-top:14px'},btn('Volver al inicio','link',()=>ir('inicio'))), pie()]); }

/* ---------- revelación (tótem, pizarra o proyector) ---------- */
function vistaRevelar(){
  const D = datos(), n = D.con.length, ini = S.r<0, fin = S.r>=n, d = D.con[S.r];
  const mov = k => {
    if(k>0){ if(fin) return abrirGala(); if(ini){ S.r=0; S.rAbierta=false; } else if(!S.rAbierta){ S.rAbierta=true; fiesta(4); confeti(50); } else { S.r++; S.rAbierta=false; if(S.r>=n){ fiesta(10); confeti(140); } } }
    else { if(ini) return; S.r--; S.rAbierta=S.r>=0; }
    render(); };
  vistaRevelar.mov = mov;
  let ct;
  if(ini) ct = el('div',{cls:'ct lado'},[don(), el('div',{cls:'papel'},[el('b',{txt:'Testamento'}), el('p',{txt:'Yo, Don 2026, en pleno uso de mis facultades y con el sombrero bien puesto, antes de que me quemen reparto mis SSOperpoderes entre este equipo. Uno para cada quien, ganado a pulso.'}), el('p',{cls:'firma',txt:'Don 2026'})])]);
  else if(fin){ const top = FK.slice().sort((a,b)=>D.fam[b]-D.fam[a]);
    ct = el('div',{cls:'ct'},[el('div',{cls:'n',txt:'Esto somos juntos'}), el('div',{style:'display:flex;gap:3vw;flex-wrap:wrap;justify-content:center;align-items:end'},top.map(f=>el('div',{},[senal(ejemplo(f),'width:min(18vh,34vw);height:min(18vh,34vw);margin:auto'),el('div',{cls:'c',style:'margin-top:1.4vh',txt:Math.round(D.fam[f]/D.tot*100)+' %'}),el('div',{cls:'f pod'},marca(FAM[f].nombre))]))), el('div',{cls:'foto','aria-hidden':'true'},D.con.map(x=>x.p).filter(avaDe).map(p=>cara(p)))]);
  } else { const e = d.pares[0].e;
    ct = el('div',{cls:'ct lado'},[el('div',{cls:'escenario'},[cara(d.p,'gr3'), S.rAbierta?senal(e):el('button',{type:'button',cls:'tapa',txt:'?','aria-label':'Revelar la herencia de '+d.p.nombre,onclick:()=>mov(1)})]),
      el('div',{cls:'txt'},[el('div',{cls:'f',txt:'A'}), el('div',{cls:'n',txt:d.p.nombre}), S.rAbierta?el('div',{cls:'c'},[document.createTextNode(e.txt),el('div',{cls:'f pod',style:'margin-top:1vh'},marca(FAM[famDe(e)].nombre))]):el('div',{cls:'c',txt:'le dejo…'}),
        S.rAbierta?el('div',{cls:'papel chico'},[...verso(e).map(t=>el('div',{txt:t})), d.pares[1]?el('small',{txt:'También le reconocen: '+d.pares.slice(1,3).map(x=>x.e.txt.toLowerCase()).join(' y ')+'.'}):null]):null])]); }
  return el('div',{cls:'rev'},[el('div',{cls:'cab'},[el('img',{src:'img/logo.png',alt:'SSOECUADOR'}),el('span',{txt:ini||fin?'':(S.r+1)+' de '+n})]), ct,
    el('div',{cls:'bot'},[ini?null:btn('Anterior','sec',()=>mov(-1)), btn(ini?'Empezar la lectura':fin?'Pasar a la premiación':S.rAbierta?'Siguiente':'Revelar','oro',()=>mov(1)), btn('Salir','sec',()=>{ if(document.fullscreenElement) document.exitFullscreen(); ir('resultados'); }),
      document.fullscreenEnabled&&!document.fullscreenElement?btn('Pantalla completa','sec',()=>document.documentElement.requestFullscreen().then(render).catch(()=>toast('Este equipo no permite la pantalla completa.'))):null])]);
}
addEventListener('keydown',e=>{ if(!['revelar','gala'].includes(S.vista)) return; const V = S.vista==='gala'?vistaGala:vistaRevelar;
  if(['ArrowRight','PageDown'].includes(e.key)||(e.key===' '&&e.target.tagName!=='BUTTON')){ e.preventDefault(); V.mov(1); }
  if(['ArrowLeft','PageUp'].includes(e.key)){ e.preventDefault(); V.mov(-1); }
  if(e.key==='Escape'){ callar(); ir('resultados'); } });

/* =========================================================
   Exportaciones
   ========================================================= */
async function guardar(filename, data){
  try{
    const d = window.claude ? await window.claude.use('downloads') : null;
    if(d){ await d.save({filename,data}); return toast('Archivo listo: '+filename); }
    if(window.claude) return toast('La descarga no está disponible en esta vista.');
    const a = el('a',{href:URL.createObjectURL(data instanceof Blob?data:new Blob([data])),download:filename}); document.body.append(a); a.click(); a.remove();
  }catch(e){ if(e&&e.code!=='declined') toast('No se pudo descargar. Inténtalo de nuevo.'); }
}
function slug(s){ return  s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9]+/g,'-'); }
function csv(){
  const q = s => '"'+String(s).replace(/"/g,'""').replace(/^([=+\-@])/,"'$1")+'"'; let o = 'Persona;Cualidad;SSOperpoder;Menciones\n';
  datos().personas.forEach(d=>{ if(!d.pares.length) o+=q(d.p.nombre)+';'+q('(sin respuestas)')+';;0\n'; d.pares.forEach(x=>o+=q(d.p.nombre)+';'+q(x.e.txt)+';'+q(FAM[famDe(x.e)].nombre)+';'+x.n+'\n'); });
  guardar('testamento-ano-viejo-ssoecuador.csv','\ufeff'+o);
}
async function copiar(){
  let o = (S.cfg.titulo||CFG_DEF.titulo)+' — SSOECUADOR\n\n';
  datos().con.forEach(d=>o+=d.p.nombre+': '+d.pares.map(x=>x.e.txt+' ('+x.n+')').join(', ')+'\n');
  try{ await navigator.clipboard.writeText(o); toast('Resumen copiado'); }catch(e){ toast('El navegador no permitió copiar.'); }
}
const imagen = src => new Promise((r,x)=>{ const i=new Image(); i.onload=()=>r(i); i.onerror=x; i.src=src; });
const cacheS = {}; const imgSenal = e => cacheS[e.txt+famDe(e)] ||= imagen('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svgSenal(e)));
const lienzo = (w,h) => { const c=document.createElement('canvas'); c.width=w; c.height=h; const x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,w,h); x.textBaseline='alphabetic'; return [c,x]; };
const fuente = (p,t) => p+' '+t+"px 'Core Sans',Montserrat,'Segoe UI',sans-serif";
function texto(x,t,px,py,w,peso,tam,color,al){ x.fillStyle=color; x.textAlign=al||'left'; do{ x.font=fuente(peso,tam); }while(x.measureText(t).width>w && --tam>14); x.fillText(t,px,py); }
function cinta(x,px,py,w,h){ ['#F5E000','#1D71B8','#E30613'].forEach((c,i)=>{ x.fillStyle=c; x.fillRect(px+w/3*i,py,w/3+1,h); }); }
async function placa(x,d,px,py,w,h){
  const e=d.pares[0].e,F=FAM[famDe(e)],V=verso(e),av=avaDe(d.p),corte=h*.555,s=w*.36;
  x.save(); x.beginPath(); x.roundRect(px,py,w,h,w*.04); x.fillStyle='#fff'; x.fill(); x.clip();
  const g=x.createLinearGradient(0,py,0,py+corte); g.addColorStop(0,'#FFF4D6'); g.addColorStop(1,'#FFD9A0'); x.fillStyle=g; x.fillRect(px,py,w,corte);
  if(av){ const i=await imagen(av), k=h*.52/i.height; x.drawImage(i,px-w*.035,py+corte-i.height*k,i.width*k,i.height*k); }
  else texto(x,iniciales(d.p.nombre),px+w*.34,py+corte*.62,w*.5,800,w*.3,'#3C3C3B','center');
  x.drawImage(await imgSenal(e),px+w-s-w*.05,py+w*.05,s,s);
  x.fillStyle='#3C3C3B'; x.fillRect(px,py+corte,w,h*.115); texto(x,d.p.nombre,px+w/2,py+h*.632,w*.92,800,w*.084,'#fff','center');
  x.fillStyle=F.c; x.fillRect(px,py+h*.67,w,h*.34);
  texto(x,F.nombre,px+w/2,py+h*.725,w*.92,800,w*.047,F.t,'center'); texto(x,e.txt,px+w/2,py+h*.8,w*.92,800,w*.08,F.t,'center'); const t=w*.05; texto(x,V[0],px+w/2,py+h*.875,w*.94,600,t,F.t,'center'); texto(x,V[1],px+w/2,py+h*.93,w*.94,600,t,F.t,'center');
  x.restore(); x.beginPath(); x.roundRect(px,py,w,h,w*.04); x.lineWidth=w*.007; x.strokeStyle='#3C3C3B'; x.stroke();
}
async function png(d){
  await document.fonts.ready; const [c,x]=lienzo(1080,1350), logo=await imagen('img/logo.png');
  x.fillStyle='#1A1A18'; x.fillRect(0,0,1080,1350); cinta(x,0,0,1080,34); cinta(x,0,1316,1080,34);
  await placa(x,d,90,96,900,980); x.drawImage(logo,290,1122,500,500*logo.height/logo.width);
  texto(x,'Herencia de Don 2026 · Feliz 2027',540,1296,900,600,27,'#FFDE7A','center');
  c.toBlob(b=>guardar('herencia-'+slug(d.p.nombre)+'.png',b),'image/png');
}
/* PDF A4 en blanco: resumen, señales recortables y detalle */
async function pdf(b){
  b.disabled=true; b.textContent='Preparando PDF…';
  try{
    await document.fonts.ready;
    const W=1654,H=2339,M=110,D=datos(),logo=await imagen('img/logo.png'),pg=[];
    const nueva=(t,s)=>{ const [c,x]=lienzo(W,H); x.fillStyle='#3C3C3B'; x.fillRect(0,0,W,210); x.drawImage(logo,M,50,430,430*logo.height/logo.width); cinta(x,0,210,W,20);
      texto(x,t,W-M,112,900,800,46,'#fff','right'); texto(x,s,W-M,162,900,600,28,'#FFDE7A','right'); pg.push([c,x]); return x; };
    let x=nueva(S.cfg.titulo||CFG_DEF.titulo,'Cierre 2026'), y=350;
    texto(x,'De qué está hecho el equipo',M,y,1400,800,52,'#3C3C3B'); y+=50;
    texto(x,plural(S.total.envios,'participación','participaciones')+' · '+plural(D.tot,'reconocimiento','reconocimientos'),M,y,1400,600,30,'#575756'); y+=60;
    const mx=Math.max(...Object.values(D.fam),1);
    for(const f of FK){ const F=FAM[f]; x.drawImage(await imgSenal(ejemplo(f)),M,y,130,130);
      texto(x,F.nombre,M+170,y+42,700,800,36,'#3C3C3B'); texto(x,Math.round(D.fam[f]/D.tot*100)+' %',W-M,y+42,200,800,36,'#3C3C3B','right'); texto(x,F.frase,M+170,y+78,900,600,25,'#575756');
      x.fillStyle='#ECEEE6'; x.fillRect(M+170,y+96,W-2*M-170,28); x.fillStyle=F.c; x.fillRect(M+170,y+96,(W-2*M-170)*D.fam[f]/mx,28); y+=172; }
    y+=60; texto(x,'Lo que más se repite',M,y,1400,800,52,'#3C3C3B'); y+=36;
    const g0=D.glob[0].n; for(const q of D.glob.slice(0,10)){ const F=FAM[famDe(q.e)]; x.drawImage(await imgSenal(q.e),M,y,62,62); texto(x,q.e.txt,M+86,y+42,440,700,30,'#3C3C3B'); x.fillStyle=F.c; x.fillRect(M+550,y+14,780*q.n/g0,36); texto(x,String(q.n),M+568+780*q.n/g0,y+43,90,800,30,'#3C3C3B'); y+=86; }
    x=nueva('Premios GRANDIOSSO','Un premio por persona'); y=290;
    const PR=premios().slice().reverse().flatMap(q=>q.gana.map(g=>[q,g])), paso=Math.min(88,(H-120-y)/PR.length);
    for(const [q,g] of PR){ const t=await imagen('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svgTrofeo(q.e))), a=paso*.86; x.drawImage(t,M,y,a/1.5,a); texto(x,g.d.p.nombre,M+90,y+paso*.42,560,800,32,'#3C3C3B'); texto(x,q.e.txt,M+90,y+paso*.78,560,600,24,'#575756'); texto(x,premio(q.e)[0],W-M,y+paso*.58,680,700,32,'#8A5C12','right'); y+=paso; x.fillStyle='#DFE1D9'; x.fillRect(M,y-4,W-2*M,2); }
    const cw=450,ch=610,gx=(W-2*M-3*cw)/2;
    for(let i=0;i<D.con.length;i++){ const k=i%9; if(!k) x=nueva('La herencia de cada quien','Lista para imprimir y recortar'); await placa(x,D.con[i],M+(k%3)*(cw+gx),290+Math.floor(k/3)*(ch+38),cw,ch); }
    y=1e9; for(const d of D.con){ const h=64+Math.ceil(d.pares.length/2)*42+22; if(y+h>H-120){ x=nueva('Detalle por persona','Número de menciones de cada cualidad'); y=310; }
      texto(x,d.p.nombre,M,y+34,1400,800,33,'#3C3C3B'); y+=64;
      d.pares.forEach((q,i)=>{ const px=M+(i%2)*720; x.fillStyle=FAM[famDe(q.e)].c; x.fillRect(px,y-4+Math.floor(i/2)*42,22,22); texto(x,q.e.txt+': '+q.n,px+36,y+17+Math.floor(i/2)*42,660,600,27,'#3C3C3B'); });
      y+=h-64; x.fillStyle='#DFE1D9'; x.fillRect(M,y-10,W-2*M,2); y+=8; }
    pg.forEach(([,x],i)=>{ texto(x,'SSOECUADOR ® · Servicios y Soluciones Óptimas',M,H-50,900,600,24,'#575756'); texto(x,(i+1)+' / '+pg.length,W-M,H-50,200,600,24,'#575756','right'); });
    await guardar('testamento-ano-viejo-ssoecuador.pdf', await unirPdf(pg.map(p=>p[0])));
  }catch(e){ console.error(e); toast('No se pudo preparar el PDF.'); }
  b.disabled=false; b.textContent='Descargar PDF';
}
async function unirPdf(cs){
  const enc=new TextEncoder(), partes=[], pos=[]; let n=0; const mete=d=>{ d=typeof d==='string'?enc.encode(d):d; partes.push(d); n+=d.length; }, obj=(i,...d)=>{ pos[i]=n; mete(i+' 0 obj\n'); d.forEach(mete); mete('\nendobj\n'); };
  mete('%PDF-1.4\n'); obj(1,'<</Type/Catalog/Pages 2 0 R>>'); obj(2,'<</Type/Pages/Count '+cs.length+'/Kids['+cs.map((_,i)=>(3+i*3)+' 0 R').join(' ')+']>>');
  for(let i=0;i<cs.length;i++){ const j=new Uint8Array(await (await new Promise(r=>cs[i].toBlob(r,'image/jpeg',.9))).arrayBuffer()), k=3+i*3, t='q 595 0 0 842 0 0 cm /I Do Q';
    obj(k,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</I ${k+2} 0 R>>>>/Contents ${k+1} 0 R>>`); obj(k+1,`<</Length ${t.length}>>stream\n${t}\nendstream`);
    obj(k+2,`<</Type/XObject/Subtype/Image/Width ${cs[i].width}/Height ${cs[i].height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>stream\n`,j,'\nendstream'); }
  const x=n; mete('xref\n0 '+pos.length+'\n0000000000 65535 f \n'+pos.slice(1).map(p=>String(p).padStart(10,'0')+' 00000 n \n').join('')+`trailer<</Size ${pos.length}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);
  return new Blob(partes,{type:'application/pdf'});
}

/* =========================================================
   Panel del facilitador
   ========================================================= */
function vistaAdmin(){
  if(!S.editor&&S.pideClave) return S.pideClave();
  const v = el('div',{cls:'vista'},[el('h2',{txt:'Panel del facilitador'}),el('p',{cls:'lead',txt:S.pideClave?'Solo entra quien tiene la clave.':'Solo lo ve quien puede editar esta página.'})]);
  avisos(v);
  v.append(el('div',{cls:'tabs'},[['personas','Participantes'],['cualidades','Cualidades'],['ajustes','Ajustes'],['resultados','Resultados']].map(([k,t])=>btn(t,(S.adminTab===k?'oro':'sec')+' sm',()=>{ S.adminTab=k; render(); },{'aria-pressed':S.adminTab===k?'true':'false'}))));
  v.append({personas:adminPersonas,cualidades:adminCualidades,ajustes:adminAjustes,resultados:cuerpoResultados}[S.adminTab]());
  v.append(el('div',{style:'text-align:center;margin-top:14px'},btn('Volver al inicio','link',()=>ir('inicio')))); return v;
}
const sigOrden = a => a.reduce((m,x)=>Math.max(m,(x.orden||0)+1),0);
const enter = (i,fn) => i.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); fn(); } });
function adminPersonas(){
  const inp = el('input',{type:'text',id:'a-nom',placeholder:'Nombre y apellido','aria-label':'Nombre y apellido',maxlength:60}), ta = el('textarea',{id:'a-lista',rows:3,placeholder:'O pega varios nombres, uno por línea','aria-label':'Varios nombres, uno por línea'});
  const add = ()=>{ const n=inp.value.trim(); if(!n) return; inp.value=''; agregar('participantes',{nombre:n,orden:sigOrden(S.participantes)}); }; enter(inp,add);
  return el('div',{cls:'card'},[el('h3',{txt:'Participantes ('+S.participantes.length+')'}), el('div',{cls:'fila campo',style:'flex-wrap:nowrap'},[inp,btn('Agregar','oro sm',add)]),
    el('div',{cls:'campo'},[ta,btn('Agregar lista','sec sm',async()=>{ const l=ta.value.split('\n').map(s=>s.trim()).filter(Boolean), o=sigOrden(S.participantes); ta.value=''; for(let i=0;i<l.length;i++) await agregar('participantes',{nombre:l[i],orden:o+i}); },{style:'margin-top:8px'})]),
    ...S.participantes.map(p=>el('div',{cls:'item'},[cara(p,'ch'),el('span',{cls:'nom',txt:p.nombre}),doble('Quitar','Toca otra vez para quitar','pel sm',()=>borrar('participantes',p.id))]))]);
}
function adminCualidades(){
  const emo = el('input',{type:'text',id:'a-emo',placeholder:'🙂','aria-label':'Emoji',maxlength:4,style:'width:70px;text-align:center'}), txt = el('input',{type:'text',id:'a-txt',placeholder:'Nueva cualidad','aria-label':'Nueva cualidad',maxlength:40}), fam = el('select',{id:'a-fam','aria-label':'SSOperpoder'},FK.map(f=>el('option',{value:f,txt:FAM[f].nombre})));
  const add = ()=>{ const t=txt.value.trim(); if(!t) return; const d={txt:t,emo:emo.value.trim(),fam:fam.value,orden:sigOrden(S.etiquetas)}; txt.value=''; emo.value=''; agregar('etiquetas',d); }; enter(txt,add);
  const fal = SUGERIDAS.filter(s=>!S.etiquetas.some(e=>e.txt===s[1]));
  return el('div',{cls:'card'},[el('h3',{txt:'Cualidades ('+S.etiquetas.length+')'}), el('div',{cls:'fila campo'},[emo,el('div',{style:'flex:1 1 180px'},txt),el('div',{style:'flex:0 1 170px'},fam),btn('Agregar','oro sm',add)]),
    fal.length?btn('Cargar las sugeridas que faltan ('+fal.length+')','sec sm',async()=>{ let o=sigOrden(S.etiquetas); for(const s of fal) await agregar('etiquetas',{emo:s[0],txt:s[1],fam:s[2],orden:o++}); }):null,
    ...S.etiquetas.map(e=>el('div',{cls:'item'},[senal(e,'width:40px;height:40px'),el('div',{cls:'nom'},[document.createTextNode(e.txt),el('div',{cls:'mini pod'},marca(FAM[famDe(e)].nombre))]),doble('Quitar','Toca otra vez para quitar','pel sm',()=>borrar('etiquetas',e.id))]))]);
}
function adminAjustes(){
  const ls = LS.leer(), tit = el('input',{type:'text',id:'j-tit',value:S.cfg.titulo,maxlength:60}), sub = el('input',{type:'text',id:'j-sub',value:S.cfg.subtitulo,maxlength:140});
  const lista = (id,ops,val,f) => el('select',{id},ops.map(n=>el('option',{value:n,txt:f(n),selected:n===val})));
  const mx = lista('j-max',[1,2,3],max(),n=>plural(n,'cualidad','cualidades')), mn = lista('j-min',[3,5,8,10],S.cfg.minEnvios||5,n=>n+' participaciones');
  const campo = (l,i) => el('div',{cls:'campo'},[el('label',{for:i.id,txt:l}),i]);
  const inter = (t,d,b) => el('div',{cls:'item'},[el('div',{cls:'nom'},[document.createTextNode(t),el('div',{cls:'mini',txt:d})]),b]);
  return el('div',{cls:'card'},[el('h3',{txt:'Ajustes'}), campo('Título',tit), campo('Subtítulo',sub), campo('Cualidades por persona',mx), campo('Mostrar resultados desde',mn),
    btn('Guardar cambios','oro sm',()=>escribirCfg({titulo:tit.value.trim()||CFG_DEF.titulo,subtitulo:sub.value.trim(),maxEtiquetas:+mx.value,minEnvios:+mn.value})),
    el('div',{style:'height:14px'}),
    inter('Dinámica abierta',S.cfg.abierta?'El equipo puede responder.':'Nadie puede responder.',btn(S.cfg.abierta?'Cerrar':'Abrir','sec sm',()=>escribirCfg({abierta:!S.cfg.abierta}))),
    inter('Resultados para todos',S.cfg.resultadosPublicos?'Todo el equipo los ve.':'Solo los ve el facilitador.',btn(S.cfg.resultadosPublicos?'Ocultar':'Mostrar','sec sm',()=>escribirCfg({resultadosPublicos:!S.cfg.resultadosPublicos}))),
    inter('Estación compartida en este equipo',ls.estacion?'Activa: al terminar uno, vuelve al inicio para el siguiente.':'Actívala en el tótem o en una tableta para que respondan por turnos.',btn(ls.estacion?'Desactivar':'Activar','sec sm',()=>{ LS.esc({estacion:!ls.estacion}); render(); })),
    inter('Participaciones: '+(S.total.envios||0),'Pon el conteo en cero después de hacer pruebas.',doble('Reiniciar conteo','Toca otra vez para borrar','pel sm',async()=>{ const z={envios:0,p:{}}; if(S.modoLocal){ S.total=z; guardarLocal(); } else try{ await S.db.doc('conteos/total').set(z); }catch(e){ S.error='No se pudo reiniciar.'; } LS.esc({enviado:false}); render(); })),
    aviso('Sobre el anonimato: solo se guarda la suma del grupo. Aun así, quien edita la página podría notar a qué hora llegó una participación; por eso los resultados se ocultan hasta el mínimo elegido.','ale')]);
}

/* ---------- confeti ---------- */
function confeti(N=90){
  if(quieto) return;
  const cv=$('#confeti'),x=cv.getContext('2d'),W=cv.width=innerWidth,H=cv.height=innerHeight,C=['#95C11F','#F5E000','#1D71B8','#E7B93F','#E30613','#fff'],t0=performance.now(),id=confeti.id=(confeti.id||0)+1; cv.classList.remove('hid');
  const ps=Array.from({length:N},()=>({x:Math.random()*W,y:-Math.random()*H*.4,w:6+Math.random()*7,h:9+Math.random()*9,vy:2.4+Math.random()*4,vx:(Math.random()-.5)*2.4,r:Math.random()*3,vr:(Math.random()-.5)*.22,c:C[Math.random()*C.length|0]}));
  requestAnimationFrame(function paso(t){ if(id!==confeti.id) return; const k=(t-t0)/4200; x.clearRect(0,0,W,H); if(k>=1) return cv.classList.add('hid'); x.globalAlpha=Math.max(0,Math.min(1,1-k));
    ps.forEach(p=>{ p.x+=p.vx; p.y+=p.vy; p.r+=p.vr; x.save(); x.translate(p.x,p.y); x.rotate(p.r); x.fillStyle=p.c; x.fillRect(-p.w/2,-p.h/2,p.w,p.h); x.restore(); }); requestAnimationFrame(paso); });
}

/* =========================================================
   Render y arranque
   ========================================================= */
let vistaPrev;
function render(){
  const app=$('#app'), y=scrollY, foco=document.activeElement&&document.activeElement.id, misma=vistaPrev===S.vista+S.adminTab+S.idx, campos={};
  if(misma) app.querySelectorAll('input[id],textarea[id],select[id]').forEach(i=>campos[i.id]=i.value);
  const f={cargando:()=>el('div',{cls:'vista',style:'text-align:center;padding-top:22vh'},[el('img',{src:'img/cubo.png',alt:'',style:'width:90px'}),el('p',{cls:'mini',txt:'Cargando la dinámica…'})]),
    inicio:vistaInicio,identidad:vistaIdentidad,encuesta:vistaEncuesta,revision:vistaRevision,fin:vistaFin,quema:vistaFin,gala:vistaGala,resultados:vistaResultados,admin:vistaAdmin,revelar:vistaRevelar}[S.vista];
  if(S.vista==='resultados' && !S.cfg.resultadosPublicos && !S.editor){ S.vista='inicio'; return render(); }
  if(vistaPrev!==undefined&&!vistaPrev.startsWith(S.vista)&&['revelar','gala','fin','quema'].includes(S.vista)&&!mudo) Musica.evento();
  document.body.className='v-'+S.vista; const v=f(); if(misma && !['fin','quema'].includes(S.vista)) v.style.animation='none';
  app.replaceChildren(...(['revelar','gala'].includes(S.vista)?[v]:[S.vista==='cargando'?'':topbar(),el('div',{cls:'wrap'},v)]));
  if(misma){ for(const id in campos){ const n=document.getElementById(id); if(n) n.value=campos[id]; } if(foco&&document.getElementById(foco)) document.getElementById(foco).focus({preventScroll:true}); scrollTo(0,y); }
  vistaPrev=S.vista+S.adminTab+S.idx;
}
function arrancar(previo){
  if(previo && previo.vista==='encuesta') Object.assign(S,previo);   // si la página se actualiza a mitad de la encuesta, no se pierde el avance
  render(); let ok=false; const t=setTimeout(()=>{ if(!ok) initLocal(); },15000);
  const usar=db=>{ ok=true; clearTimeout(t); db?initDb(db):initLocal(); };
  if(window.SSO_REMOTO) return usar(window.SSO_REMOTO());
  window.claude&&window.claude.use ? window.claude.use('db').then(usar,()=>usar(null)) : usar(null);
}
const hot = window.claude&&window.claude.hot;
if(hot&&hot.snapshot) hot.snapshot(()=>({vista:S.vista,orden:S.orden,idx:S.idx,seleccion:S.seleccion}));
hot&&hot.ready ? hot.ready(arrancar) : arrancar(hot&&hot.data);
