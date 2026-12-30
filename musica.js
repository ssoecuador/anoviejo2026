/* =========================================================
   Tecnomerengue de fin de año — composición original para esta dinámica.
   Se genera en el navegador (sin archivos de audio).
   ========================================================= */
const Musica = (()=>{
  const N={C:0,D:2,E:4,F:5,G:7,A:9,B:11}, hz=n=>{ const m=/^([A-G])([b#]?)(\d)$/.exec(n); return 440*2**((N[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+12*(+m[3]+1)-69)/12); };
  /* acorde: bajo, quinta, notas para el montuno y los saxos (de grave a agudo) */
  const AC={Am:['A1','E2',['A3','C4','E4','A4','C5','E5']],G:['G1','D2',['G3','B3','D4','G4','B4','D5']],F:['F1','C2',['F3','A3','C4','F4','A4','C5']],E:['E1','B1',['G#3','B3','D4','E4','G#4','B4']],Dm:['D2','A1',['A3','D4','F4','A4','D5','F5']],C:['C2','G1',['G3','C4','E4','G4','C5','E5']]};
  const VERSO=[['Am','A4 . C5 . E5 . E5 . . D5 . C5 D5 - E5 -'],['Am','A4 . C5 . E5 . A5 - - . G5 . E5 - - .'],['Dm','D5 . F5 . A5 . A5 . . G5 . F5 G5 - A5 -'],['Dm','F5 . E5 . D5 - - . A4 . D5 . F5 - - .'],['G','B4 . D5 . G5 . G5 . . F5 . D5 F5 - G5 -'],['G','F5 . D5 . B4 - - . G4 . B4 . D5 - - .'],['C','E5 . E5 . G5 . E5 . . C5 . E5 G5 - - -'],['E','G#5 - . B5 - . G#5 - E5 . . . E5 . E5 .']];
  const CORO=[['F','A4 - - C5 - - F5 - . . A5 . A5 . G5 .'],['G','F5 - - D5 - - B4 - . . D5 . G5 . F5 .'],['C','E5 - - G5 - - C6 - . . B5 . C6 . G5 .'],['Am','E5 - - - . . A5 . . A5 . . A5 - - .'],['F','A5 - - F5 - - C5 - . . F5 . A5 . C6 .'],['G','B5 - - G5 - - D5 - . . G5 . A5 . B5 .'],['Am','C6 - - B5 - - A5 - . . E5 . G5 . A5 .'],['Am','A5 . . A5 . . A5 . . . . . A5 . A5 .']];
  const MAMBO=['Am','G','F','E','Am','G','F','E'], SAXO=[2,3,4,5,4,3,4,5,3,4,5,4,3,4,2,3];
  const t=(l,p)=>l.map(b=>({ac:b[0],mel:b[1],p})), m=p=>MAMBO.map(ac=>({ac,p}));
  const TEMA=[...MAMBO.slice(0,4).map(ac=>({ac,p:'intro'})),...t(VERSO,'verso'),...t(CORO,'coro'),...m('mambo'),...t(VERSO,'verso'),...t(CORO,'coro'),...m('mambo2')], NEG=60/134, S16=NEG/4;
  let x=null,sal,eco,ruido,reloj=null,sig=0,comp=0,activa=false,elegida=false;
  function monta(c,destino){ x=c; const cp=c.createDynamicsCompressor(); cp.threshold.value=-14; cp.ratio.value=4; cp.attack.value=.004; cp.release.value=.12; sal=c.createGain(); sal.gain.value=.0001; const lim=c.createDynamicsCompressor(),sub=c.createGain(); sub.gain.value=.8; lim.threshold.value=-3; lim.knee.value=0; lim.ratio.value=20; lim.attack.value=.001; lim.release.value=.06; sal.connect(cp).connect(sub).connect(lim).connect(destino);
    eco=c.createGain(); eco.gain.value=.22; const d=c.createDelay(1),f=c.createGain(),lp=c.createBiquadFilter(); d.delayTime.value=S16*3; f.gain.value=.3; lp.frequency.value=2600; eco.connect(d); d.connect(lp); lp.connect(f).connect(d); lp.connect(sal);
    ruido=c.createBuffer(1,c.sampleRate,c.sampleRate); const r=ruido.getChannelData(0); for(let i=0;i<r.length;i++) r[i]=Math.random()*2-1; }
  const V={ac:[[['square',1,-7],['sawtooth',1,7],['square',2,0]],3000,.012],metal:[[['sawtooth',1,-9],['sawtooth',1,9],['sawtooth',.5,0]],4200,.018],saxo:[[['sawtooth',1,0],['square',1,5]],2300,.008],piano:[[['triangle',1,0],['square',2,0]],3600,.004]};
  function nota(f,t,l,v,tipo,e){ const [os,corte,at]=V[tipo],g=x.createGain(),fl=x.createBiquadFilter(); fl.type='lowpass'; fl.Q.value=1; fl.frequency.setValueAtTime(corte*.45,t); fl.frequency.linearRampToValueAtTime(corte,t+at*2); fl.connect(g).connect(sal); if(e) g.connect(eco);
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+at); g.gain.setTargetAtTime(tipo==='piano'?0:v*.65,t+at,tipo==='piano'?.09:.12); g.gain.setTargetAtTime(0,t+Math.max(.03,l-.02),.018);
    os.forEach(([w,m,c],i)=>{ const o=x.createOscillator(),k=x.createGain(); o.type=w; o.frequency.value=f*m; o.detune.value=c; k.gain.value=i===2?.3:.5; o.connect(k).connect(fl); o.start(t); o.stop(t+l+.14); }); }
  function bajo(f,t,l,v){ const g=x.createGain(),fl=x.createBiquadFilter(); fl.type='lowpass'; fl.frequency.setValueAtTime(1100,t); fl.frequency.exponentialRampToValueAtTime(260,t+.12); fl.connect(g).connect(sal); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+.008); g.gain.setTargetAtTime(0,t+l,.03); ['sawtooth','sine'].forEach((w,i)=>{ const o=x.createOscillator(),k=x.createGain(); o.type=w; o.frequency.value=f; k.gain.value=i?.55:.55; o.connect(k).connect(fl); o.start(t); o.stop(t+l+.2); }); }
  function golpe(t,l,v,f,tipo,q){ const s=x.createBufferSource(),b=x.createBiquadFilter(),g=x.createGain(); s.buffer=ruido; b.type=tipo||'bandpass'; b.frequency.value=f; b.Q.value=q||1; g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(.001,t+l); s.connect(b).connect(g).connect(sal); s.start(t,Math.random()*.5,l+.02); }
  function parche(t,f,v,l,k){ const o=x.createOscillator(),g=x.createGain(); o.frequency.setValueAtTime(f*(k||1.6),t); o.frequency.exponentialRampToValueAtTime(f,t+.05); g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(.001,t+l); o.connect(g).connect(sal); o.start(t); o.stop(t+l+.02); }
  const bombo=(t,v)=>{ parche(t,48,v,.28,3.4); golpe(t,.012,v*.3,3500); }, palma=t=>{ [0,.012,.025].forEach(d=>golpe(t+d,.1,.5,1500,'bandpass',1.4)); }, timbal=(t,f,v)=>{ parche(t,f,v,.16,1.15); golpe(t,.06,v*.35,f*7); };
  function cencerro(t,v){ [562,845].forEach(f=>{ const o=x.createOscillator(),g=x.createGain(),b=x.createBiquadFilter(); o.type='square'; o.frequency.value=f; b.type='bandpass'; b.frequency.value=900; b.Q.value=1.4; g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(.001,t+.11); o.connect(b).connect(g).connect(sal); o.start(t); o.stop(t+.13); }); }
  function hey(t){ [175,208,233,262,330].forEach((f,i)=>{ const o=x.createOscillator(),g=x.createGain(); o.type='sawtooth'; o.frequency.setValueAtTime(f*1.05,t); o.frequency.linearRampToValueAtTime(f*1.14,t+.07); o.frequency.linearRampToValueAtTime(f*.86,t+.26); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.5,t+.025); g.gain.setTargetAtTime(0,t+.13,.05); o.connect(g);
      [[560,5,1],[1850,8,.75],[2600,9,.4]].forEach(([c,q,v])=>{ const b=x.createBiquadFilter(),k=x.createGain(); b.type='bandpass'; b.frequency.setValueAtTime(c,t); if(c>1000) b.frequency.linearRampToValueAtTime(c*1.18,t+.14); b.Q.value=q; k.gain.value=v; g.connect(b).connect(k).connect(sal); k.connect(eco); }); o.start(t+i*.004); o.stop(t+.45); }); golpe(t,.07,.05,2200); }
  function compas(i,t){ const b=TEMA[i%TEMA.length],[r,q,ch]=AC[b.ac],k=i%TEMA.length,en=k<4?k:(k-4)%8,ult=en===(k<4?3:7),fuerte=b.p!=='verso',sax=b.p[0]==='m';
    for(let n=0;n<16;n++){ const s=t+n*S16, a=n%4;
      golpe(s,a===0?.3:.17,[.13,.07,.12,.085][a],a===0?6200:7800,'highpass');                 // güira
      if(a===0&&!(ult&&n===12)) bombo(s,.3);
      if((n===4||n===12)&&(fuerte||en%2)) palma(s);
      if([3,6,7,11,14,15].includes(n)) parche(s,n%2?205:150,.26,.13,1.3);                            // tambora
      if(fuerte&&a===0) cencerro(s,.3); if(fuerte&&a===2) cencerro(s,.14);
      if(ult&&n>=10) timbal(s,[430,430,360,360,300,250][n-10],.24);
      if([0,3,6,8,11,14].includes(n)) ch.slice(1,4).forEach(z=>nota(hz(z),s,S16*1.1,sax?.06:.085,'piano'));   // montuno
    }
    [[0,r,3],[4,r,2],[6,q,2],[8,r,3],[12,q,2],[14,r,2]].forEach(([n,z,l])=>bajo(hz(z),t+n*S16,l*S16*.8,.13));
    if(b.mel){ const m=b.mel.split(' '); for(let n=0;n<16;n++){ if(m[n]==='.'||m[n]==='-') continue; let l=1; while(m[n+l]==='-') l++; const f=hz(m[n]),s=t+n*S16,d=l*S16*.92; if(b.p==='coro'){ nota(f,s,d,.24,'metal',1); const e=ch.flatMap(z=>[hz(z),hz(z)*2]).filter(h=>h<f*.95).sort((u,v)=>v-u)[0]; nota(e,s,d,.15,'metal'); } else { nota(f,s,d,.26,'ac',1); if(k>27) nota(f/2,s,d,.05,'metal'); } } }
    if(sax) SAXO.forEach((z,n)=>{ nota(hz(ch[z]),t+n*S16,S16*.8,n%4===0?.2:.14,'saxo'); if(b.p==='mambo2') nota(hz(ch[z])*2,t+n*S16,S16*.7,.06,'metal'); });
    if(sax||b.p==='intro') [6,8,14].forEach(n=>ch.slice(3).forEach(z=>nota(hz(z),t+n*S16,S16*1.3,.11,'metal',1)));    // golpes de trompeta
    if(b.p==='verso'&&en%2) [10,12].forEach(n=>ch.slice(3).forEach(z=>nota(hz(z),t+n*S16,S16*.9,.08,'metal',1)));
    if(ult||(b.p==='intro'&&en%2)) hey(t+S16*14); if(sax&&en%2===0) hey(t+S16*4);
    if(en===0) golpe(t,.9,.16,5200,'highpass'); }
  const tic=()=>{ while(sig<x.currentTime+1.2){ compas(comp++,sig); sig+=NEG*4; } };
  function pinta(){ const b=document.querySelector('#mus'); if(b){ b.setAttribute('aria-pressed',activa); b.setAttribute('aria-label',activa?'Quitar la música':'Poner música'); b.title=activa?'Quitar la música':'Poner música'; } }
  function poner(){ if(activa) return; try{ if(!x){ const c=new (window.AudioContext||window.webkitAudioContext)(); monta(c,c.destination); } }catch(e){ return; }
    x.resume(); activa=true; sig=Math.max(sig,x.currentTime+.08); if(reloj===null) reloj=setInterval(tic,300); tic(); volumen(1); pinta(); }
  function quitar(){ if(!activa) return; activa=false; clearInterval(reloj); reloj=null; volumen(0); const c=x; setTimeout(()=>{ if(!activa) c.suspend(); },500); pinta(); }
  function volumen(v){ if(!x) return; const g=sal.gain; g.cancelScheduledValues(x.currentTime); g.setValueAtTime(Math.max(.0001,g.value),x.currentTime); g.linearRampToValueAtTime(v?1.7*v:.0001,x.currentTime+.4); }
  return {boton(){ elegida=true; activa?quitar():poner(); }, evento(){ if(!elegida) poner(); }, quitar, baja(){ if(activa) volumen(.12); }, sube(){ if(activa) volumen(1); }, get activa(){ return activa; }, elige(){ elegida=true; },
    /* solo para control: genera el tema por compases y mide el costo */
    async prueba(){ const L=NEG*4,R=22050,T=new Float32Array(Math.ceil((TEMA.length*L+1.5)*R)),ms=[],g=[x,sal,ruido,eco]; for(let i=0;i<TEMA.length;i++){ const o=new OfflineAudioContext(1,Math.ceil((L+1.2)*R),R),t0=performance.now(); monta(o,o.destination); sal.gain.setValueAtTime(1.7,0); compas(i,0); const d=(await o.startRendering()).getChannelData(0),k=Math.round(i*L*R); for(let j=0;j<d.length;j++) T[k+j]+=d[j]; ms.push(performance.now()-t0); } [x,sal,ruido,eco]=g; return {d:T,ms:Math.max(...ms),R,comp:TEMA.length}; } };
})();
document.querySelector('#mus').addEventListener('click',()=>Musica.boton());
document.addEventListener('visibilitychange',()=>{ if(document.hidden) Musica.baja(); else Musica.sube(); });
