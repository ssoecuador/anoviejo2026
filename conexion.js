/* =========================================================
   CONEXIÓN — aplicación web de Google Apps Script que guarda la suma
   de respuestas (termina en /exec). Si la dejas vacía, la dinámica funciona solo en modo
   estación: todos responden por turnos en un mismo equipo.
   ========================================================= */
const CONEXION_URL = 'https://script.google.com/macros/s/AKfycbz_-Ja0zuPVqbsIerwQFAyLgYtf30AQRmpiq4AjvQP7EDsK00uBh-L4q_3maNm34S3T6w/exec';

window.SSO_PARTICIPANTES = ["Alisson Ortiz", "Anahi Soria", "Andre Jimenez", "Bismarck Salgado", "Camila Villagomez", "Camila Gomez", "Carlos Velastegui", "Darwin Tipan", "Estefany Prócel", "Lenin Mendez", "Vanessa Morales", "Maria Angeles Larrea", "Mateo Espinoza", "Michael Avecillas", "Yamilex Sanchez", "Caridad Huerta", "Santiago Acosta", "Rudy Herrera", "Silvia Quijije", "Veronica Guevara", "Victor Robalino"];

if(CONEXION_URL) window.SSO_REMOTO = () => {
  let est=null, clave='', oyentes=[], ultimo='', nota='';
  try{ clave=sessionStorage.getItem('sso_clave')||''; }catch(e){}
  const pausa = ms => new Promise(r=>setTimeout(r,ms));
  async function llamar(cuerpo){
    const c=new AbortController(), t=setTimeout(()=>c.abort(),35000);
    try{ const r=await fetch(CONEXION_URL,{method:'POST',body:JSON.stringify(cuerpo),signal:c.signal}); return await r.json(); } finally{ clearTimeout(t); }
  }
  const avisar = () => oyentes.forEach(f=>f());
  async function traer(){
    const r=await llamar({a:'estado',clave}); if(!r.ok) throw r;
    const j=JSON.stringify(r); if(j===ultimo) return; ultimo=j; est=r; S.editor=!!r.editor; avisar();
  }
  const docs = c => Object.entries(est[c]).map(([id,d])=>({id,exists:true,data:()=>d}));
  const leer = p => { const [c,id]=p.split('/'); if(p==='config/general') return est.config; if(p==='conteos/total') return est.total; return est[c][id]; };
  async function escribir(op,ruta,datos){
    const r=await llamar({a:op,ruta,datos,clave}); if(!r.ok) throw {code:'invalid_argument',aviso:r.error};
    await traer();
  }
  S.pideClave = () => {
    const nueva = est&&est.sinClave;
    const i=el('input',{type:'password',id:'clave',autocomplete:nueva?'new-password':'current-password'}), v=el('div',{cls:'vista'}), av=el('div');
    if(nota){ av.append(aviso(nota,'err')); nota=''; }
    const entrar=async()=>{ clave=i.value.trim(); try{ if(nueva){ const r=await llamar({a:'crear',nueva:clave}); if(!r.ok){ nota=r.error; clave=''; await traer(); return render(); } } await traer(); }catch(e){ nota='No se pudo conectar. Inténtalo de nuevo.'; return render(); }
      if(S.editor){ try{ sessionStorage.setItem('sso_clave',clave); }catch(e){} ir('admin'); } else { clave=''; nota='Esa clave no es correcta.'; render(); } };
    i.style.cssText='width:100%;min-height:48px;font-size:16px;padding:12px 14px;border:1.5px solid #DFE1D9;border-radius:12px;background:#fff;color:#3C3C3B';
    i.addEventListener('keydown',e=>{ if(e.key==='Enter') entrar(); });
    v.append(el('h2',{txt:'Panel del facilitador'}),el('div',{cls:'card',style:'max-width:460px'},[el('label',{for:'clave',txt:nueva?'Crea la clave del facilitador (mínimo 6 caracteres)':'Clave del facilitador'}),i,av,el('div',{cls:'fila',style:'margin-top:14px'},[btn(nueva?'Crear y entrar':'Entrar','oro',entrar),btn('Volver','sec',()=>ir('inicio'))])]));
    return v;
  };
  (async()=>{ for(let n=0;;n++){ try{ await traer(); break; }catch(e){ await pausa(Math.min(15000,1500*(n+1))); } }
    setInterval(()=>{ if(!document.hidden&&['inicio','resultados','admin'].includes(S.vista)) traer().catch(()=>{}); },25000); })();
  return {
    doc: ruta => ({ set:d=>escribir('guardar',ruta,d), delete:()=>escribir('quitar',ruta),
      onSnapshot(f){ const g=()=>{ const d=leer(ruta); f({exists:!!d,data:()=>d}); }; oyentes.push(g); if(est) g(); } }),
    collection: c => ({ onSnapshot(f){ const g=()=>f({docs:docs(c)}); oyentes.push(g); if(est) g(); } }),
    async enviar(sel){
      const id=uid(); let r;                       // id de un solo uso: evita sumar dos veces si la red falla
      for(let n=0;n<5;n++){ try{ r=await llamar({a:'enviar',id,sel}); if(r.ok||!r.reintentar) break; }catch(e){ r=null; } await pausa(1200+Math.random()*2500); }
      if(!r) throw new Error('red'); if(!r.ok) throw {aviso:r.error}; traer().catch(()=>{});
    }
  };
};
