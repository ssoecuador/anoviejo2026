/* =========================================================
   Escena ecuatoriana de fin de año: cielo andino y Don 2026,
   el monigote que se quema a medianoche. Dibujo original en SVG.
   ========================================================= */
const CIELO = (()=>{
  let r=7; const az=()=>(r=(r*16807)%2147483647)/2147483647;
  let casas='';
  for(let x=-10;x<1610;){ const w=46+az()*54,h=34+az()*66,y=400-h,c=['#241a33','#2b1f3a','#201830','#32233d'][az()*4|0];
    casas+=`<rect x="${x|0}" y="${y|0}" width="${w|0}" height="${h+4|0}" fill="${c}"/>`+(az()>.35?`<path d="M${x-4|0} ${y+1|0}L${x+w/2|0} ${y-17|0}L${x+w+4|0} ${y+1|0}Z" fill="#5b2a2c"/>`:'');
    for(let i=x+9;i<x+w-12;i+=17) for(let j=y+11;j<390;j+=21) if(az()>.38) casas+=`<rect x="${i|0}" y="${j|0}" width="7" height="10" rx="1" fill="${az()>.8?'#F5E000':'#F0A94A'}" opacity="${(.45+az()*.5).toFixed(2)}"/>`;
    x+=w+az()*5; }
  const torre=x=>`<g transform="translate(${x} 0)"><rect x="0" y="246" width="38" height="158"/><rect x="-4" y="242" width="46" height="7"/><rect x="5" y="206" width="28" height="37"/><path d="M2 208Q19 172 36 208Z"/><rect x="17.500" y="172" width="3" height="16"/><path d="M13 214h12v20H13z" fill="#F0A94A"/><rect x="13" y="268" width="12" height="22" rx="6" fill="#F0A94A"/></g>`;
  let estrellas=''; for(let i=0;i<70;i++) estrellas+=`<circle cx="${az()*1600|0}" cy="${az()*190|0}" r="${(.6+az()*1.3).toFixed(1)}" fill="#fff" opacity="${(.25+az()*.6).toFixed(2)}"/>`;
  return `<svg viewBox="0 0 1600 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${estrellas}
  <path d="M0 330L160 262L300 300L470 214L560 250L640 196L700 232L800 206L930 280L1060 250L1210 296L1370 236L1600 310V400H0Z" fill="#2a1d42"/>
  <path d="M900 330Q1080 262 1200 128Q1222 112 1246 128Q1360 262 1540 330Z" fill="#392651"/>
  <path d="M1132 200Q1172 162 1200 128Q1222 112 1246 128Q1274 164 1312 204L1290 194L1272 214L1250 190L1226 216L1204 188L1180 212L1160 190Z" fill="#E9E4F4"/>
  <path d="M0 372Q220 292 420 336T860 322T1240 344T1600 316V400H0Z" fill="#1d1530"/>
  <g fill="#2f2140">${torre(248)}${torre(346)}<path d="M284 404V290L315 262L348 290V404Z"/><circle cx="316" cy="308" r="10" fill="#F0A94A"/></g>${casas}</svg>`;
})();

const DON = `<svg viewBox="0 0 320 400" role="img" aria-label="Don 2026, el Año Viejo: monigote de terno azul y sombrero de paja toquilla">
<defs><clipPath id="dch"><path d="M96 190Q160 168 224 190L236 306Q160 322 84 306Z"/></clipPath><radialGradient id="dcara" cx=".42" cy=".35" r=".8"><stop offset="0" stop-color="#F3C59A"/><stop offset="1" stop-color="#D08F5F"/></radialGradient><linearGradient id="dcas" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6DC"/><stop offset="1" stop-color="#E9CF94"/></linearGradient></defs>
<ellipse cx="160" cy="384" rx="140" ry="12" fill="#000" opacity=".35"/>
<g stroke="#4a2c14" stroke-width="3"><path d="M80 296h160v78H80z" fill="#8a5a2e"/><path d="M80 322h160M80 348h160" fill="none"/><path d="M96 296v78M224 296v78" stroke-width="9" stroke="#6d431f"/></g>
<g stroke="#1f1f28" stroke-width="3" stroke-linejoin="round">
<path d="M96 290Q66 292 62 322L58 362H104L112 326L158 318V290Z" fill="#1f3560"/><path d="M224 290Q254 292 258 322L262 362H216L208 326L162 318V290Z" fill="#1f3560"/>
<path d="M54 358h54v24H42q-4-14 12-24Z" fill="#6b3f1f"/><path d="M266 358h-54v24h66q4-14-12-24Z" fill="#6b3f1f"/><path d="M40 382h70M210 382h70" stroke-width="6"/>
<path d="M70 318l26-4 4 24-26 4z" fill="#c96a3a"/><path d="M73 322l21 12M93 318l-15 18" stroke-width="1.500"/>
<path d="M100 194Q62 206 52 254L58 286L88 284L92 252L112 232Z" fill="#2C579B"/><path d="M220 194Q258 206 268 254L262 286L232 284L228 252L208 232Z" fill="#2C579B"/>
<path d="M96 190Q160 168 224 190L236 306Q160 322 84 306Z" fill="#2C579B"/></g>
<g stroke="#1a2f57" stroke-width="2.500" opacity=".7"><path d="M66 222l26 14M56 250l34 6M254 222l-26 14M264 250l-34 6"/></g>
<g clip-path="url(#dch)"><path d="M126 176L160 250L194 176Z" fill="#fff"/><path d="M152 192h16l5 12-6 6 8 70-15 16-15-16 8-70-6-6z" fill="#95C11F" stroke="#1f1f28" stroke-width="2.500" stroke-linejoin="round"/><path d="M124 176L108 214l14 8-8 8 44 66 4-34ZM196 176l16 38-14 8 8 8-44 66-4-34Z" fill="#1f427d" stroke="#1f1f28" stroke-width="2.500" stroke-linejoin="round"/><path d="M160 286v30" stroke="#1f1f28" stroke-width="2.500"/></g>
<g stroke="#E8C15A" stroke-width="3" stroke-linecap="round"><path d="M56 284l-9 13M64 286l-5 16M74 286v15M84 284l6 13M236 284l-6 13M246 286v15M256 286l5 16M264 284l9 13M60 362l-10 4M260 362l10 4"/></g>
<g fill="#E7B93F" stroke="#1f1f28" stroke-width="3"><path d="M58 288q-10 14 4 22t26-2l-2-20z"/><path d="M262 288q10 14-4 22t-26-2l2-20z"/></g>
<g stroke="#1f1f28" stroke-width="3" stroke-linejoin="round"><path d="M102 166Q160 204 218 166L212 192Q160 218 108 192Z" fill="#F5E000"/><path d="M104 176Q160 212 216 176L214 184Q160 220 106 184Z" fill="#1D71B8" stroke="none"/><path d="M106 184Q160 220 214 184L212 192Q160 226 108 192Z" fill="#E30613" stroke="none"/></g>
<g><path d="M118 206L160 226L202 206" fill="none" stroke="#6d431f" stroke-width="3"/><path d="M108 224l104-3 3 48-108 3z" fill="#E9CFA0" stroke="#6d431f" stroke-width="3"/><text x="160" y="260" text-anchor="middle" font-family="Montserrat,sans-serif" font-weight="800" font-size="37" fill="#3C3C3B" transform="rotate(-1.500 160 250)">2026</text></g>
<g stroke="#1f1f28" stroke-width="3" stroke-linejoin="round"><ellipse cx="96" cy="116" rx="12" ry="17" fill="#D08F5F"/><ellipse cx="224" cy="116" rx="12" ry="17" fill="#D08F5F"/><path d="M98 96Q94 172 160 184Q226 172 222 96Q212 62 160 60Q108 62 98 96Z" fill="url(#dcara)"/></g>
<g fill="#EE7F66" opacity=".75"><circle cx="122" cy="136" r="13"/><circle cx="198" cy="136" r="13"/></g>
<path d="M104 142Q110 182 160 194Q210 182 216 142Q196 160 160 156Q124 160 104 142Z" fill="#F4F1EA" stroke="#1f1f28" stroke-width="3" stroke-linejoin="round"/>
<path d="M136 164Q160 180 184 164Q160 170 136 164Z" fill="#8f1f1f" stroke="#1f1f28" stroke-width="2.500"/>
<path d="M160 142Q138 134 120 152Q142 162 160 152Q178 162 200 152Q182 134 160 142Z" fill="#fff" stroke="#1f1f28" stroke-width="3" stroke-linejoin="round"/>
<g><circle cx="136" cy="114" r="10" fill="#fff" stroke="#1f1f28" stroke-width="2.500"/><circle cx="184" cy="114" r="10" fill="#fff" stroke="#1f1f28" stroke-width="2.500"/><circle cx="138" cy="115" r="5" fill="#1f1f28"/><circle cx="182" cy="115" r="5" fill="#1f1f28"/><circle cx="140" cy="113" r="1.700" fill="#fff"/><circle cx="184" cy="113" r="1.700" fill="#fff"/></g>
<path d="M120 100Q134 90 149 100M171 100Q186 90 200 100" fill="none" stroke="#F4F1EA" stroke-width="8" stroke-linecap="round"/>
<path d="M160 116Q174 134 160 138Q146 134 160 116Z" fill="#C97F50" stroke="#1f1f28" stroke-width="2.500"/>
<g stroke="#1f1f28" stroke-width="3" stroke-linejoin="round"><path d="M104 84Q100 30 126 20Q146 12 160 24Q174 12 194 20Q220 30 216 84Z" fill="url(#dcas)"/><path d="M103 64Q160 82 217 64L217 84Q160 100 103 84Z" fill="#2b2b33"/><path d="M54 84Q58 74 100 78Q160 96 220 78Q262 74 266 84Q262 102 160 106Q58 102 54 84Z" fill="#F6E6BC"/></g>
<g fill="none" stroke="#C9A860" stroke-width="1.500" opacity=".8"><path d="M116 34Q160 52 204 34M110 48Q160 66 210 48M160 24Q154 40 160 58M70 88Q160 110 250 88"/></g>
</svg>`;

/* fuegos artificiales del fondo, suaves; estallido fuerte con fiesta() */
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
let fiesta = ()=>{};
(()=>{
  const d=document.querySelector('#cielo'); d.insertAdjacentHTML('beforeend',CIELO); if(quieto) return;
  const cv=document.querySelector('#fuegos'),x=cv.getContext('2d'),C=['#F5E000','#95C11F','#FFDE7A','#5AA9E6','#FF5A4E','#fff']; let W,H,P=[],sig=1200,extra=0;
  const med=()=>{ W=cv.width=innerWidth; H=cv.height=innerHeight; }; med(); addEventListener('resize',med);
  const estalla=(f)=>{ const cx=W*(.06+Math.random()*.88),cy=H*(.06+Math.random()*.34),c=C[Math.random()*C.length|0],n=f?70:34,v=(f?3.6:2)*Math.min(1.3,W/900+.5); for(let i=0;i<n;i++){ const a=i/n*6.283,s=v*(.55+Math.random()*.5); P.push({x:cx,y:cy,vx:Math.cos(a)*s,vy:Math.sin(a)*s,c,l:1,f:f?1:.5}); } };
  fiesta=(n=8)=>{ extra+=n; sig=0; };
  let ant=0; requestAnimationFrame(function paso(t){ const dt=Math.min(50,t-ant); ant=t; sig-=dt; if(sig<=0){ estalla(extra>0); if(extra>0){ extra--; sig=170; } else sig=2300+Math.random()*2200; }
    x.clearRect(0,0,W,H); P=P.filter(p=>(p.l-=dt/1500)>0); for(const p of P){ p.x+=p.vx; p.y+=p.vy; p.vx*=.98; p.vy=p.vy*.98+.018; x.globalAlpha=p.l*p.f; x.fillStyle=p.c; x.beginPath(); x.arc(p.x,p.y,1.2+p.l*1.5,0,6.3); x.fill(); } requestAnimationFrame(paso); });
})();

/* ---------- la quema ---------- */
function llamas(cv, alto){          // columna de fuego sobre el monigote; devuelve cómo apagarla
  const x=cv.getContext('2d'),W=cv.width=cv.clientWidth,H=cv.height=cv.clientHeight; let P=[],vivo=true,f=0;
  const S=['255,196,70','255,140,24','255,78,12','170,24,8'].map(c=>{ const k=document.createElement('canvas'); k.width=k.height=64; const g=k.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32); r.addColorStop(0,`rgba(${c},.9)`); r.addColorStop(1,`rgba(${c},0)`); g.fillStyle=r; g.fillRect(0,0,64,64); return k; });
  requestAnimationFrame(function paso(){ f=Math.min(1,f+.012); const base=H*.93;
    if(vivo) for(let i=0;i<2+f*4;i++) P.push({x:W/2+(Math.random()+Math.random()-1)*W*.27,y:base-Math.random()*H*.1*f,vy:-(1.2+Math.random()*3.4)*(H/420)*(.5+f*alto()),r:W*(.05+Math.random()*.08),l:1,k:.012+Math.random()*.016});
    x.clearRect(0,0,W,H); x.globalCompositeOperation='lighter'; P=P.filter(p=>(p.l-=p.k)>0);
    for(const p of P){ p.y+=p.vy; p.x+=Math.sin(p.y/26+p.r)*.9+(W/2-p.x)*.006; const r=p.r*(.35+p.l); x.globalAlpha=Math.min(1,p.l*.26); x.drawImage(S[p.l>.75?0:p.l>.5?1:p.l>.25?2:3],p.x-r,p.y-r,r*2,r*2); }
    if(vivo||P.length) requestAnimationFrame(paso); });
  return ()=>{ vivo=false; };
}
