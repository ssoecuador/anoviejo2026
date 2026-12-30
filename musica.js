/* =========================================================
   Cumbia de fin de año — composición original para esta dinámica.
   Se genera en el navegador (sin archivos de audio).
   ========================================================= */
const Musica = (()=>{
  const N={C:0,D:2,E:4,F:5,G:7,A:9,B:11}, hz=n=>{ const m=/^([A-G])([b#]?)(\d)$/.exec(n); return 440*2**((N[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+12*(+m[3]+1)-69)/12); };
  const A=[['F','. C5 D5 C5 A4 - C5 -'],['C','. Bb4 C5 Bb4 G4 - - .'],['C','. G4 A4 Bb4 D5 - C5 Bb4'],['F','A4 - - C5 F5 - - .'],['F','. F5 E5 F5 C5 - A4 -'],['Bb','. D5 C5 D5 F5 - D5 -'],['C','. C5 D5 E5 G5 - E5 C5'],['F','F5 - - - . C5 F5 .']];
  const B=[['Dm','A5 - G5 F5 - D5 - .'],['A','. C#5 E5 - G5 - E5 .'],['Dm','F5 - E5 D5 - A4 - .'],['A','. C#5 D5 E5 - - - .'],['Bb','D5 . D5 F5 . D5 Bb4 .'],['F','C5 . C5 F5 . C5 A4 .'],['C','Bb4 . C5 E5 . G5 E5 .'],['F','F5 - . C5 F5 . . .']];
  const AC={F:['F2','C3','A2',['A3','C4','F4']],C:['C2','G2','E2',['G3','Bb3','E4']],Bb:['Bb1','F2','D2',['Bb3','D4','F4']],Dm:['D2','A2','F2',['A3','D4','F4']],A:['A1','E2','C#2',['G3','A3','C#4']]};
  const TEMA=[...A.map(b=>[...b,'ac']),...A.map(b=>[...b,'dos']),...B.map(b=>[...b,'me']),...A.map(b=>[...b,'dos'])], NEG=60/98, COR=NEG/2;
  let x=null,sal,ruido,reloj=null,sig=0,comp=0,activa=false,elegida=false;
  function monta(c,destino){ x=c; const cp=c.createDynamicsCompressor(); sal=c.createGain(); sal.gain.value=.0001; sal.connect(cp).connect(destino); ruido=c.createBuffer(1,c.sampleRate,c.sampleRate); const d=ruido.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; }
  function nota(f,t,l,v,tipo){ const g=x.createGain(),fl=x.createBiquadFilter(); fl.type='lowpass'; fl.frequency.value=tipo==='bajo'?520:tipo==='me'?2600:2100; fl.connect(g).connect(sal);
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+(tipo==='bajo'?.012:.025)); g.gain.setValueAtTime(v*.8,t+Math.max(.03,l*.75)); g.gain.linearRampToValueAtTime(0,t+l);
    (tipo==='bajo'?[['triangle',1,0]]:tipo==='me'?[['sawtooth',1,0],['sawtooth',1,7]]:[['square',1,-6],['sawtooth',1,6],['square',2,0]]).forEach(([w,m,c])=>{ const o=x.createOscillator(),k=x.createGain(); o.type=w; o.frequency.value=f*m; o.detune.value=c; k.gain.value=m===2?.18:.5; o.connect(k).connect(fl); o.start(t); o.stop(t+l+.02); }); }
  function golpe(t,l,v,f,tipo){ const s=x.createBufferSource(),q=x.createBiquadFilter(),g=x.createGain(); s.buffer=ruido; q.type=tipo||'bandpass'; q.frequency.value=f; q.Q.value=1.1; g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(.001,t+l); s.connect(q).connect(g).connect(sal); s.start(t,Math.random()*.5,l+.02); }
  function parche(t,f,v){ const o=x.createOscillator(),g=x.createGain(); o.frequency.setValueAtTime(f*1.5,t); o.frequency.exponentialRampToValueAtTime(f,t+.06); g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(.001,t+.26); o.connect(g).connect(sal); o.start(t); o.stop(t+.3); }
  function compas(i,t){ const [ac,mel,voz]=TEMA[i%TEMA.length],[r,q,ter,aco]=AC[ac];
    nota(hz(r),t,NEG*1.8,.34,'bajo'); nota(hz(ter),t+NEG*2,NEG*.9,.3,'bajo'); nota(hz(q),t+NEG*3,NEG*.9,.3,'bajo');
    for(let p=0;p<4;p++){ const b=t+p*NEG; golpe(b,.13,.11,4800); golpe(b+COR,.05,.075,6200); golpe(b+COR*1.5,.05,.06,6200); aco.forEach(n=>nota(hz(n),b+COR,COR*.62,.034,'ac')); parche(b,p%2?96:72,p%2?.2:.3); }
    parche(t+NEG*3+COR,190,.17); parche(t+NEG+COR,210,.12); if(i%8===7){ [0,1,2,3].forEach(k=>parche(t+NEG*3+k*COR/2,230-k*28,.18)); golpe(t+NEG*3,.5,.07,7500,'highpass'); }
    const m=mel.split(' '); for(let k=0;k<8;k++){ if(m[k]==='.'||m[k]==='-') continue; let l=1; while(m[k+l]==='-') l++; const f=hz(m[k]),s=t+k*COR; nota(f,s,l*COR*.93,voz==='me'?.12:.1,voz==='me'?'me':'ac'); if(voz==='dos'){ const e={F:'F A C',C:'G Bb E',Bb:'Bb D F'}[ac].split(' ').flatMap(n=>[hz(n+3),hz(n+4),hz(n+5)]).filter(h=>h<f*.93).sort((a,b)=>b-a)[0]; if(e) nota(e,s,l*COR*.9,.055,'me'); } } }
  const tic=()=>{ while(sig<x.currentTime+1.2){ compas(comp++,sig); sig+=NEG*4; } };
  function pinta(){ const b=document.querySelector('#mus'); if(b){ b.setAttribute('aria-pressed',activa); b.setAttribute('aria-label',activa?'Quitar la música':'Poner música'); b.title=activa?'Quitar la música':'Poner música'; } }
  function poner(){ if(activa) return; try{ if(!x){ const c=new (window.AudioContext||window.webkitAudioContext)(); monta(c,c.destination); } }catch(e){ return; }
    x.resume(); activa=true; sig=Math.max(sig,x.currentTime+.08); if(reloj===null) reloj=setInterval(tic,300); tic(); volumen(1); pinta(); }
  function quitar(){ if(!activa) return; activa=false; clearInterval(reloj); reloj=null; volumen(0); const c=x; setTimeout(()=>{ if(!activa) c.suspend(); },500); pinta(); }
  function volumen(v){ if(!x) return; const g=sal.gain; g.cancelScheduledValues(x.currentTime); g.setValueAtTime(Math.max(.0001,g.value),x.currentTime); g.linearRampToValueAtTime(v?1.05*v:.0001,x.currentTime+.4); }
  return {boton(){ elegida=true; activa?quitar():poner(); }, evento(){ if(!elegida) poner(); }, quitar, baja(){ if(activa) volumen(.12); }, sube(){ if(activa) volumen(1); }, get activa(){ return activa; }, elige(){ elegida=true; },
    async prueba(){ const D=TEMA.length*NEG*4+1,o=new OfflineAudioContext(1,44100*D|0,44100),vx=x,vs=sal,vr=ruido; monta(o,o.destination); sal.gain.setValueAtTime(.75,0); TEMA.forEach((_,i)=>compas(i,i*NEG*4)); const b=await o.startRendering(); x=vx; sal=vs; ruido=vr; return b.getChannelData(0); } };
})();
document.querySelector('#mus').addEventListener('click',()=>Musica.boton());
document.addEventListener('visibilitychange',()=>{ if(document.hidden) Musica.baja(); else Musica.sube(); });
