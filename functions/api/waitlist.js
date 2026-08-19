const PRIVACY_VERSION = '1.0-2026-08-19';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});}
export async function onRequestPost(context){
  if(!context.env.WAITLIST) return json({error:'Database non configurato.'},503);
  let body; try{body=await context.request.json();}catch{return json({error:'Richiesta non valida.'},400);}
  const email=String(body.email||'').trim().toLowerCase(); const consent=body.consent===true; const honeypot=String(body.website||'').trim();
  if(honeypot) return json({ok:true});
  if(!EMAIL_RE.test(email)||email.length>254) return json({error:'Indirizzo e-mail non valido.'},400);
  if(!consent) return json({error:'È necessario il consenso per la lista d’attesa.'},400);
  const now=new Date().toISOString(); const id=crypto.randomUUID();
  try{
    const existing=await context.env.WAITLIST.prepare('SELECT id FROM waitlist WHERE email = ? LIMIT 1').bind(email).first();
    if(existing) return json({ok:true,alreadyExists:true});
    await context.env.WAITLIST.prepare('INSERT INTO waitlist (id,email,created_at,consent_at,privacy_version,source) VALUES (?,?,?,?,?,?)').bind(id,email,now,now,PRIVACY_VERSION,'website').run();
    return json({ok:true,alreadyExists:false},201);
  }catch(error){console.error('waitlist insert failed',error);return json({error:'Errore temporaneo. Riprova più tardi.'},500);}
}
export function onRequestGet(){return json({error:'Metodo non consentito.'},405);}
