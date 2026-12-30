/* =========================================================
   Cumbia suave de fin de año, de fondo — composición original para esta dinámica.
   Se genera en el navegador (sin archivos de audio).
   ========================================================= */
const Musica = (()=>{
  const N={C:0,D:2,E:4,F:5,G:7,A:9,B:11}, hz=n=>{ const m=/^([A-G])([b#]?)(\d)$/.exec(n); return 440*2**((N[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+12*(+m[3]+1)-69)/12); };
  /* acorde: bajo, quinta, notas para el montuno y los saxos (de grave a agudo) */
  const AC={Am:['A1','E2',['A3','C4','E4','A4','C5','E5']],G:['G1','D2',['G3','B3','D4','G4','B4','D5']],F:['F1','C2',['F3','A3','C4','F4','A4','C5']],E:['E1','B1',['G#3','B3','D4','E4','G#4','B4']],Dm:['D2','A1',['A3','D4','F4','A4','D5','F5']],C:['C2','G1',['G3','C4','E4','G4','C5','E5']]};
  const VERSO=[['Am','E5 - - - C5 - D5 - E5 - - - - - . .'],['Dm','F5 - - - D5 - E5 - F5 - - - - - . .'],['G','D5 - - - B4 - C5 - D5 - - - G5 - - .'],['C','E5 - - - - - . . G4 - C5 - E5 - - .'],['F','A5 - - - G5 - F5 - A4 - C5 - F5 - - .'],['C','G5 - - - E5 - C5 - E5 - - - - - . .'],['E','D5 - - - B4 - G#4 - B4 - D5 - E5 - - .'],['Am','C5 - B4 - A4 - - - - - - - . . . .']];
  const CORO=[['F','C5 - F5 - A5 - - - G5 - F5 - A5 - - .'],['G','B4 - D5 - G5 - - - F5 - D5 - G5 - - .'],['C','E5 - G5 - C6 - - - B5 - G5 - E5 - - .'],['Am','A5 - - - E5 - C5 - E5 - - - - - . .'],['Dm','D5 - F5 - A5 - - - G5 - F5 - D5 - - .'],['G','G5 - - - F5 - D5 - B4 - - - D5 - - .'],['E','E5 - G#5 - B5 - - - G#5 - E5 - D5 - - .'],['Am','C5 - B4 - A4 - - - - - - - . . . .']];
  const t=(l,p)=>l.map(b=>({ac:b[0],mel:b[1],p})), v=l=>l.map(ac=>({ac,p:'base'}));
  const TEMA=[...v(['Am','G','F','E']),...t(VERSO,'verso'),...t(CORO,'coro'),...v(['Am','G','F','E'])], NEG=60/98, S16=NEG/4, NIVEL=.55;
  let x=null,sal,eco,ruido,reloj=null,sig=0,comp=0,activa=false,elegida=false;
  function monta(c,destino){ x=c; const cp=c.createDynamicsCompressor(); cp.threshold.value=-14; cp.ratio.value=4; cp.attack.value=.004; cp.release.value=.12; sal=c.createGain(); sal.gain.value=.0001; const lim=c.createDynamicsCompressor(),sub=c.createGain(); sub.gain.value=.8; lim.threshold.value=-3; lim.knee.value=0; lim.ratio.value=20; lim.attack.value=.001; lim.release.value=.06; sal.connect(cp).connect(sub).connect(lim).connect(destino);
    eco=c.createGain(); eco.gain.value=.22; const d=c.createDelay(1),f=c.createGain(),lp=c.createBiquadFilter(); d.delayTime.value=S16*3; f.gain.value=.3; lp.frequency.value=2600; eco.connect(d); d.connect(lp); lp.connect(f).connect(d); lp.connect(sal);
    ruido=c.createBuffer(1,c.sampleRate,c.sampleRate); const r=ruido.getChannelData(0); for(let i=0;i<r.length;i++) r[i]=Math.random()*2-1; }
  const V={clar:[[['triangle',1,0],['sine',2,0],['sine',3,0]],1900,.03],acord:[[['triangle',1,-5],['triangle',1,5],['square',1,0]],1300,.02],piano:[[['triangle',1,0],['sine',2,0]],2600,.004]};
  function nota(f,t,l,v,tipo,e){ const [os,corte,at]=V[tipo],g=x.createGain(),fl=x.createBiquadFilter(); fl.type='lowpass'; fl.Q.value=1; fl.frequency.setValueAtTime(corte*.45,t); fl.frequency.linearRampToValueAtTime(corte,t+at*2); fl.connect(g).connect(sal); if(e) g.connect(eco);
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+at); g.gain.setTargetAtTime(tipo==='piano'?0:v*.65,t+at,tipo==='piano'?.09:.12); g.gain.setTargetAtTime(0,t+Math.max(.03,l-.02),.018);
    os.forEach(([w,m,c],i)=>{ const o=x.createOscillator(),k=x.createGain(); o.type=w; o.frequency.value=f*m; o.detune.value=c; k.gain.value=i===2?.3:.5; o.connect(k).connect(fl); o.start(t); o.stop(t+l+.14); }); }
  function bajo(f,t,l,v){ const g=x.createGain(),fl=x.createBiquadFilter(); fl.type='lowpass'; fl.frequency.setValueAtTime(1100,t); fl.frequency.exponentialRampToValueAtTime(260,t+.12); fl.connect(g).connect(sal); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+.008); g.gain.setTargetAtTime(0,t+l,.03); ['sawtooth','sine'].forEach((w,i)=>{ const o=x.createOscillator(),k=x.createGain(); o.type=w; o.frequency.value=f; k.gain.value=i?.55:.55; o.connect(k).connect(fl); o.start(t); o.stop(t+l+.2); }); }
  function golpe(t,l,v,f,tipo,q){ const s=x.createBufferSource(),b=x.createBiquadFilter(),g=x.createGain(); s.buffer=ruido; b.type=tipo||'bandpass'; b.frequency.value=f; b.Q.value=q||1; g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(.001,t+l); s.connect(b).connect(g).connect(sal); s.start(t,Math.random()*.5,l+.02); }
  function parche(t,f,v,l,k){ const o=x.createOscillator(),g=x.createGain(); o.frequency.setValueAtTime(f*(k||1.6),t); o.frequency.exponentialRampToValueAtTime(f,t+.05); g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(.001,t+l); o.connect(g).connect(sal); o.start(t); o.stop(t+l+.02); }
  function compas(i,t){ const b=TEMA[i%TEMA.length],[r,q,ch]=AC[b.ac];
    for(let n=0;n<16;n+=2){ const s=t+n*S16;
      golpe(s,n%4===0?.13:.05,n%4===0?.035:.02,6500,'highpass');                       // güira suave
      if(n===6||n===14) parche(s,190,.13,.12,1.2);                                    // tambora
      if(n===0||n===8) parche(s,62,.2,.2,1.8);
      if(n%4===2) ch.slice(1,4).forEach(z=>nota(hz(z),s,S16*1.5,.075,'acord')); }        // acordeón a contratiempo
    [[0,r,4],[4,q,2],[6,r,2],[8,r,4],[12,q,2],[14,q,2]].forEach(([n,z,l])=>bajo(hz(z)*2,t+n*S16,l*S16*.8,.13));
    if(b.mel){ const m=b.mel.split(' '); for(let n=0;n<16;n++){ if(m[n]==='.'||m[n]==='-') continue; let l=1; while(m[n+l]==='-') l++; const f=hz(m[n]),s=t+n*S16,d=l*S16*.94; nota(f,s,d,.2,'clar',1); if(b.p==='coro') nota(f/2,s,d,.07,'acord'); } }
    else ch.slice(2).forEach((z,j)=>nota(hz(z),t+j*4*S16,S16*3,.13,'piano',1)); }
  const tic=()=>{ while(sig<x.currentTime+1.2){ compas(comp++,sig); sig+=NEG*4; } };
  function pinta(){ const b=document.querySelector('#mus'); if(b){ b.setAttribute('aria-pressed',activa); b.setAttribute('aria-label',activa?'Quitar la música':'Poner música'); b.title=activa?'Quitar la música':'Poner música'; } }
  function poner(){ if(activa) return; try{ if(!x){ const c=new (window.AudioContext||window.webkitAudioContext)(); monta(c,c.destination); } }catch(e){ return; }
    x.resume(); activa=true; sig=Math.max(sig,x.currentTime+.08); if(reloj===null) reloj=setInterval(tic,300); tic(); volumen(1); pinta(); }
  function quitar(){ if(!activa) return; activa=false; clearInterval(reloj); reloj=null; volumen(0); const c=x; setTimeout(()=>{ if(!activa) c.suspend(); },500); pinta(); }
  function volumen(v){ if(!x) return; const g=sal.gain; g.cancelScheduledValues(x.currentTime); g.setValueAtTime(Math.max(.0001,g.value),x.currentTime); g.linearRampToValueAtTime(v?NIVEL*v:.0001,x.currentTime+.4); }
  return {boton(){ elegida=true; activa?quitar():poner(); }, evento(){ if(!elegida) poner(); }, quitar, baja(){ if(activa) volumen(.12); }, sube(){ if(activa) volumen(1); }, get activa(){ return activa; }, elige(){ elegida=true; },
    /* solo para control: genera el tema por compases y mide el costo */
    async prueba(){ const L=NEG*4,R=22050,T=new Float32Array(Math.ceil((TEMA.length*L+1.5)*R)),ms=[],g=[x,sal,ruido,eco]; for(let i=0;i<TEMA.length;i++){ const o=new OfflineAudioContext(1,Math.ceil((L+1.2)*R),R),t0=performance.now(); monta(o,o.destination); sal.gain.setValueAtTime(NIVEL,0); compas(i,0); const d=(await o.startRendering()).getChannelData(0),k=Math.round(i*L*R); for(let j=0;j<d.length;j++) T[k+j]+=d[j]; ms.push(performance.now()-t0); } [x,sal,ruido,eco]=g; return {d:T,ms:Math.max(...ms),R,comp:TEMA.length}; } };
})();
document.querySelector('#mus').addEventListener('click',()=>Musica.boton());
document.addEventListener('visibilitychange',()=>{ if(document.hidden) Musica.baja(); else Musica.sube(); });
