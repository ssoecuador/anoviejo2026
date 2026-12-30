/* =========================================================
   Premios GRANDIOSSO — la gala
   Reglas: todos ganan una sola vez, cada categoría tiene un solo ganador y al menos dos finalistas.
   ========================================================= */
const PREMIO = {   // cualidad: [estatuilla, dedicatoria]
  'Trabaja en equipo':['La Minga de Oro','Contigo nadie carga solo. Haces que el «yo» se vuelva «nosotros» sin que nadie lo tenga que pedir.'],
  'Siempre dispuesto/a':['El «Ya mismo voy» de Oro','Cuando hace falta una mano, la tuya ya está puesta. Eso no se enseña: se tiene.'],
  'Buen sentido del humor':['El Chiste de Oro','Has salvado más lunes de los que te imaginas. Trabajar contigo es también pasarla bien.'],
  'Lidera con el ejemplo':['El Bastón de Oro','No necesitas decir «síganme»: te ven hacerlo y dan ganas de ir contigo.'],
  'Organizado/a':['La Carpeta de Oro','Donde otros ven caos, tú ya tienes una lista. Gracias por hacer que todo encaje.'],
  'Creativo/a':['El Foco de Oro','Ves lo que todavía no existe. Muchas de nuestras mejores ideas empiezan con tu «¿y si…?».'],
  'Empático/a':['El Poncho de Oro','Notas cómo está la gente antes de que lo diga. Ese abrigo tuyo se siente en todo el equipo.'],
  'Resuelve problemas':['La Llave Maestra de Oro','Llega el problema, llegas tú y de pronto ya no era para tanto. Qué tranquilidad tenerte cerca.'],
  'Puntual':['El Reloj de Oro','Respetas el tiempo de los demás, y eso es respetar a las personas. Contigo se puede contar, y a la hora.'],
  'Transmite calma':['La Agüita de Canela de Oro','Cuando todo se acelera, tu voz baja las revoluciones. Eres la pausa que el equipo necesita.'],
  'Motiva al grupo':['La Chispa de Oro','Llegas y sube la energía. Más de un día difícil terminó bien porque tú estabas ahí.'],
  'Confiable':['El Candado de Oro','Lo que dejan en tus manos está a salvo. La confianza se gana despacio, y tú te la ganaste entera.'],
  'Comunica claro':['El Megáfono de Oro','Haces fácil lo complicado. Cuando tú lo explicas, todos entendemos y avanzamos.'],
  'Detallista':['La Lupa de Oro','Lo que nadie vio, tú sí. Ese cuidado en lo pequeño es lo que vuelve grande nuestro trabajo.'],
  'Actitud positiva':['El Sol de Oro','Hasta con neblina en Quito, contigo sale el sol. Gracias por contagiar esas ganas.'],
  'Sabe escuchar':['La Oreja de Oro','Escuchas de verdad, sin apuro. Hablar contigo hace que cualquiera se sienta importante.'],
  'Da la milla extra':['La Maleta de Oro','Cuando ya era suficiente, tú diste un poco más. Ese poco más hizo toda la diferencia.'],
  'Enseña a otros':['El Cuaderno de Oro','No te guardas lo que sabes. Hay gente que hoy es mejor porque tú le tuviste paciencia.'],
  'Piensa diferente':['La Ficha de Oro','Miras por donde nadie mira. Gracias por incomodar a lo de siempre y abrirnos caminos.'],
  'Justo/a y respetuoso/a':['La Balanza de Oro','Tratas a todos con la misma dignidad, siempre. Eso hace de este un buen lugar para estar.'],
  'Cuida la seguridad':['El Sexto Sentido de Oro','Cuidas a los demás como si fueran de tu casa. Gracias a ti, todos volvemos bien a la nuestra.'],
  'Siempre mejora':['La Uva de Oro','No compites con nadie, solo con tu versión de ayer. Verte crecer nos empuja a todos.']
};
const premio = e => PREMIO[e.txt] || ['La Estatuilla de Oro','Tus compañeros vieron esto en ti, y no se equivocaron. Gracias por hacerlo parte del equipo.'];

/* reparto: asignación óptima persona–cualidad (método húngaro) */
function asignar(costo){
  const n=costo.length,m=costo[0].length,u=Array(n+1).fill(0),v=Array(m+1).fill(0),p=Array(m+1).fill(0),way=Array(m+1).fill(0);
  for(let i=1;i<=n;i++){ p[0]=i; let j0=0; const min=Array(m+1).fill(Infinity),us=Array(m+1).fill(false);
    do{ us[j0]=true; const i0=p[j0]; let d=Infinity,j1=0; for(let j=1;j<=m;j++) if(!us[j]){ const c=costo[i0-1][j-1]-u[i0]-v[j]; if(c<min[j]){ min[j]=c; way[j]=j0; } if(min[j]<d){ d=min[j]; j1=j; } }
      for(let j=0;j<=m;j++) if(us[j]){ u[p[j]]+=d; v[j]-=d; } else min[j]-=d; j0=j1; } while(p[j0]);
    do{ const j1=way[j0]; p[j0]=p[j1]; j0=j1; } while(j0); }
  const r=Array(n); for(let j=1;j<=m;j++) if(p[j]) r[p[j]-1]=j-1; return r;
}
function premios(){
  const con = datos().con, Q = S.etiquetas; if(!con.length) return [];
  const voto = (d,e) => { const x=d.pares.find(q=>q.e.id===e.id); return x?x.n:0; };
  const enFam = (d,e) => d.pares.reduce((t,x)=>t+(famDe(x.e)===famDe(e)?x.n:0),0);
  /* solo se repite categoría si hay más personas que cualidades cargadas */
  const copias = Math.ceil(con.length/Q.length);
  const a = asignar(con.map(d=>Array.from({length:copias*Q.length},(_,j)=>{ const e=Q[j%Q.length], n=voto(d,e), c=Math.floor(j/Q.length); return (n ? -n*n : 1e5-enFam(d,e)) + c*1e7; })));
  const cat = {};
  con.forEach((d,i)=>{ const e=Q[a[i]%Q.length]; (cat[e.id]=cat[e.id]||{e,gana:[]}).gana.push({d,n:voto(d,e)}); });
  return Object.values(cat).map(c=>{
    const piso = Math.min(...c.gana.map(g=>g.n)), ya = new Set(c.gana.map(g=>g.d.p.id));
    /* finalistas: primero quienes tienen votos aquí sin superar al ganador; si faltan, otros con votos; si faltan, los más afines */
    const otros = con.filter(d=>!ya.has(d.p.id)).map(d=>{ const n=voto(d,c.e); return {d,n,f:enFam(d,c.e),k:n?(n<=piso?0:1):2}; }).sort((x,y)=>x.k-y.k||y.n-x.n||y.f-x.f);
    const buenos = otros.filter(x=>x.k===0).slice(0,2), elegidos = buenos.length ? buenos : otros.slice(0,1);
    c.fin = [...c.gana,...elegidos].sort((x,y)=>x.d.p.nombre.localeCompare(y.d.p.nombre)); c.max = Math.max(...c.gana.map(g=>g.n)); return c;
  }).sort((x,y)=>x.max-y.max||(x.e.orden||0)-(y.e.orden||0));
}
const apoyo = n => n>1 ? n+' personas del equipo pensaron en ti para esto.' : n ? 'Alguien del equipo vio esto en ti.' : 'Por todo lo que le sumas a este equipo.';

/* estatuilla: dibujo original */
function svgTrofeo(e){
  const s=e&&POR_TXT[e.txt], ico=ICO[(e&&e.ico)||(s&&s[3])||'sparkles'];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 180" width="720" height="1080"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF3B8"/><stop offset=".45" stop-color="#E7B93F"/><stop offset="1" stop-color="#A9741A"/></linearGradient></defs>
  <path d="M30 34Q4 30 8 58Q12 82 34 82M90 34Q116 30 112 58Q108 82 86 82" fill="none" stroke="url(#g1)" stroke-width="7" stroke-linecap="round"/><path d="M50 100h20l5 34H45z" fill="url(#g1)"/><rect x="40" y="130" width="40" height="9" rx="3" fill="#C8922B"/>
  <path d="M60 8L101 31.500V78.500L60 102L19 78.500V31.500Z" fill="url(#g1)" stroke="#8A5C12" stroke-width="2.500" stroke-linejoin="round"/><path d="M60 8L101 31.500L60 55L19 31.500Z" fill="#fff" opacity=".3"/><path d="M60 55L101 31.500V78.500L60 102Z" fill="#000" opacity=".1"/>
  ${ico?`<g transform="translate(36 31) scale(2)" fill="none" stroke="#4a2f06" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round">${ico}</g>`:`<text x="60" y="70" font-size="42" text-anchor="middle">${escX((e&&e.emo)||'★')}</text>`}
  <path d="M26 139h68l6 34H20z" fill="#3C3C3B"/><path d="M23.500 153h73l1.200 7H22.300z" fill="#F5E000"/><path d="M47.800 153h24.400l.4 7H47.400z" fill="#1D71B8"/><path d="M72.200 153h24.300l1.200 7H72.600z" fill="#E30613"/></svg>`;
}
function trofeo(e,estilo){ const n=el('span',{cls:'trofeo','aria-hidden':'true',style:estilo}); n.innerHTML=svgTrofeo(e); return n; }

/* sonido generado en la página: redoble y fanfarria */
let audio=null, mudo=false, redobleFin=null;
function sonar(tipo){
  if(mudo) return;
  try{ audio = audio || new (window.AudioContext||window.webkitAudioContext)(); audio.resume();
    const t=audio.currentTime;
    if(tipo==='redoble'){ const N=audio.sampleRate*3.2|0,b=audio.createBuffer(1,N,audio.sampleRate),d=b.getChannelData(0); for(let i=0;i<N;i++){ const s=i/audio.sampleRate; d[i]=(Math.random()*2-1)*Math.exp(-((s*21)%1)*5)*(.25+s/3.2*.75); }
      const f=audio.createBiquadFilter(),g=audio.createGain(),n=audio.createBufferSource(); f.type='lowpass'; f.frequency.value=900; g.gain.value=.5; n.buffer=b; n.connect(f).connect(g).connect(audio.destination); n.start(); redobleFin=()=>{ try{ n.stop(); }catch(e){} }; }
    else [[523,0,.16],[523,.17,.1],[523,.29,.1],[659,.42,.2],[784,.64,.2],[1047,.86,1.1],[784,.86,1.1],[659,.86,1.1]].forEach(([hz,s,l])=>{ const o=audio.createOscillator(),g=audio.createGain(); o.type='triangle'; o.frequency.value=hz; g.gain.setValueAtTime(0,t+s); g.gain.linearRampToValueAtTime(.16,t+s+.02); g.gain.exponentialRampToValueAtTime(.001,t+s+l); o.connect(g).connect(audio.destination); o.start(t+s); o.stop(t+s+l+.05); });
  }catch(e){}
}
const callar = () => { if(redobleFin) redobleFin(); redobleFin=null; };

/* ---------- la gala en pantalla ---------- */
function abrirGala(){ S.g=-1; S.gp=0; S.lista=premios(); ir('gala'); }
function vistaGala(){
  const L=S.lista||(S.lista=premios()), n=L.length, ini=S.g<0, fin=S.g>=n, c=L[S.g];
  const mov = k => {
    if(S.gp==='r') return;
    if(k<0){ if(ini) return; if(S.gp>0&&!fin) S.gp=0; else { S.g--; S.gp=S.g<0?0:2; } return render(); }
    if(fin) return ir('quema');
    if(ini){ S.g=0; S.gp=0; return render(); }
    if(S.gp===0){ S.gp=1; return render(); }
    if(S.gp===2){ S.g++; S.gp=0; if(S.g>=n){ render(); sonar('fanfarria'); fiesta(18); confeti(200); return; } return render(); }
    S.gp='r'; render(); Musica.baja(); sonar('redoble'); const turno=S.g;
    setTimeout(()=>{ callar(); setTimeout(Musica.sube,mudo?0:1900); if(S.vista!=='gala'||S.g!==turno||S.gp!=='r') return; S.gp=2; render(); sonar('fanfarria'); fiesta(9); confeti(130); }, quieto?900:3000);
  };
  vistaGala.mov = mov; let ct;
  const foto = p => el('div',{cls:'redondo'},cara(p,'gr3'));
  if(ini) ct = el('div',{cls:'ct'},[trofeo({ico:'sparkles'},'width:min(24vh,40vw)'), el('div',{cls:'f',txt:'SSOECUADOR presenta'}), el('div',{cls:'n'},['Premios ',marca('GRANDIOSSO')]), el('div',{cls:'f',txt:'Aquí no votó un jurado: votaron ustedes. Y esta noche nadie se va con las manos vacías.'})]);
  else if(fin) ct = el('div',{cls:'ct'},[el('div',{cls:'f',txt:'Y el premio mayor, el GRANDIOSSO 2026, es para…'}), el('div',{cls:'n',txt:'¡Todo el equipo!'}), el('div',{cls:'foto','aria-hidden':'true'},L.flatMap(x=>x.gana.map(g=>g.d.p)).filter(avaDe).map(p=>cara(p))), el('div',{cls:'f',style:'max-width:52ch',txt:'Porque un cubo no se arma con una sola cara. Gracias por este 2026: lo que hacemos importa, pero con quién lo hacemos importa más.'})]);
  else { const [tit,ded]=premio(c.e), uno=c.gana.length===1;
    if(S.gp===0) ct = el('div',{cls:'ct'},[el('div',{cls:'f',txt:'En la categoría «'+c.e.txt+'» se entrega'}), trofeo(c.e,'width:min(30vh,48vw)'), el('div',{cls:'n',txt:tit})]);
    else if(S.gp===2) ct = el('div',{cls:'ct lado gana'},[el('div',{cls:'podio'},[...c.gana.map(g=>foto(g.d.p)),trofeo(c.e)]),
      el('div',{cls:'txt'},[el('div',{cls:'f',txt:(uno?'La estatuilla es para':'¡Por partida '+(c.gana.length===2?'doble':'triple')+'! Es para')}), el('div',{cls:'n'+(uno?'':' par')},c.gana.map((g,i)=>el('div',{txt:(i?'y ':'')+g.d.p.nombre}))), el('div',{cls:'c',txt:tit}), el('div',{cls:'papel chico'},[el('div',{txt:ded}), uno?el('small',{txt:apoyo(c.gana[0].n)}):null])])]);
    else ct = el('div',{cls:'ct'+(S.gp==='r'?' suspenso':'')},[el('div',{cls:'c',txt:tit}), el('div',{cls:'n',txt:S.gp==='r'?'Y la estatuilla es para…':c.fin.length===1?'Nominación única':c.fin.length===2?'Los dos finalistas son':'Los finalistas son'}),
      el('div',{cls:'final'},c.fin.map((x,i)=>el('div',{style:'--i:'+i+';--n:'+c.fin.length},[foto(x.d.p),el('b',{txt:x.d.p.nombre})])))]);
  }
  const b2 = ini?'Que empiece la gala':fin?'Quemar el Año Viejo':S.gp===0?'Ver finalistas':S.gp===2?(S.g===n-1?'El premio mayor':'Siguiente premio'):'Abrir el sobre';
  return el('div',{cls:'rev gala'},[el('div',{cls:'cab'},[el('img',{src:'img/logo.png',alt:'SSOECUADOR'}),el('span',{txt:ini||fin?'':'Premio '+(S.g+1)+' de '+n})]), ct,
    el('div',{cls:'bot'},[ini?null:btn('Anterior','sec',()=>mov(-1),{disabled:S.gp==='r'}), btn(b2,'oro',()=>mov(1),{disabled:S.gp==='r'}), btn(mudo?'Activar sonido':'Silenciar','sec',e=>{ mudo=!mudo; if(mudo){ callar(); Musica.quitar(); } else { Musica.elige(); if(!Musica.activa) Musica.boton(); } e.currentTarget.textContent=mudo?'Activar sonido':'Silenciar'; }), btn('Salir','sec',()=>{ callar(); if(document.fullscreenElement) document.exitFullscreen(); ir('resultados'); }),
      document.fullscreenEnabled&&!document.fullscreenElement?btn('Pantalla completa','sec',()=>document.documentElement.requestFullscreen().then(()=>S.gp!=='r'&&render()).catch(()=>toast('Este equipo no permite la pantalla completa.'))):null])]);
}

/* ---------- cuadro de honor y diplomas ---------- */
function cuadroHonor(){
  const L0 = premios(), sinVoto = L0.flatMap(c=>c.gana.filter(g=>!g.n).map(g=>g.d.p.nombre));
  const caja = el('details',{cls:'card honor',style:'margin-top:16px'},el('summary',{txt:'Cuadro de honor: ver ganadores y descargar diplomas'}));
  caja.addEventListener('toggle',()=>{ if(!caja.open||caja.children.length>1) return;
    caja.append(el('p',{cls:'mini',txt:'Un premio distinto por persona, repartido según los votos del equipo. Ábrelo después de la gala para no arruinar la sorpresa.'}), el('div',{cls:'dos'},premios().slice().reverse().flatMap(c=>c.gana.map(g=>el('div',{cls:'item'},[trofeo(c.e,'width:44px'),el('div',{cls:'nom'},[document.createTextNode(g.d.p.nombre),el('div',{cls:'mini',txt:premio(c.e)[0]+' · '+c.e.txt})]),btn('Diploma','sec sm',()=>diploma(g,c.e),{'aria-label':'Descargar el diploma de '+g.d.p.nombre})]))))); });
  caja.addEventListener('toggle',()=>{ if(caja.open&&S.editor&&sinVoto.length&&!caja.querySelector('.aviso')) caja.append(aviso('Con los votos actuales, estas personas reciben un premio por afinidad y no por votos en esa categoría: '+sinVoto.join(', ')+'. Suele resolverse cuando responde todo el equipo.','ale')); });
  if(S.editor&&S.participantes.length>S.etiquetas.length) return el('div',{},[aviso('Hay más participantes que cualidades: agrega '+(S.participantes.length-S.etiquetas.length)+' más para que ninguna categoría se repita.','ale'),caja]);
  return caja;
}
function parrafo(x,t,px,py,w,peso,tam,color,alto){ x.font=fuente(peso,tam); x.fillStyle=color; x.textAlign='center'; let l=''; for(const p of t.split(' ')){ if(l&&x.measureText(l+' '+p).width>w){ x.fillText(l,px,py); py+=alto; l=p; } else l=l?l+' '+p:p; } x.fillText(l,px,py); return py+alto; }
async function diploma(g,e){
  await document.fonts.ready; const [c,x]=lienzo(1080,1350), [tit,ded]=premio(e), logo=await imagen('img/logo.png'), av=avaDe(g.d.p);
  const f=x.createLinearGradient(0,0,0,1350); f.addColorStop(0,'#14122a'); f.addColorStop(.7,'#4a2347'); f.addColorStop(1,'#a8472f'); x.fillStyle=f; x.fillRect(0,0,1080,1350); cinta(x,0,0,1080,16); cinta(x,0,1334,1080,16);
  x.drawImage(logo,340,52,400,400*logo.height/logo.width); texto(x,'PREMIOS GRANDIOSSO 2026',540,214,900,800,34,'#FFDE7A','center');
  const o=x.createRadialGradient(400,480,20,400,480,235); o.addColorStop(0,'#FFDE7A'); o.addColorStop(1,'#D9A02F'); x.fillStyle=o; x.beginPath(); x.arc(400,480,225,0,7); x.fill();
  if(av){ const i=await imagen(av),k=440/i.height; x.save(); x.beginPath(); x.rect(0,200,1080,280); x.arc(400,480,225,0,Math.PI); x.clip(); x.drawImage(i,400-i.width*k/2,705-440,i.width*k,440); x.restore(); } else texto(x,iniciales(g.d.p.nombre),400,540,300,800,150,'#3C3C3B','center');
  x.drawImage(await imagen('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svgTrofeo(e))),650,330,250,375);
  texto(x,g.d.p.nombre,540,810,960,800,82,'#fff','center'); texto(x,tit,540,885,960,800,52,'#FFDE7A','center');
  const y=parrafo(x,ded,540,975,860,600,36,'#F4EFE4',52); texto(x,apoyo(g.n),540,Math.max(y+34,1190),900,700,30,'#FFDE7A','center'); texto(x,'¡Feliz 2027!',540,1290,900,800,36,'#fff','center');
  c.toBlob(b=>guardar('diploma-'+slug(g.d.p.nombre)+'.png',b),'image/png');
}
