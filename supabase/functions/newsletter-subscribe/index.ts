const headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'apikey, content-type, authorization, x-client-info','Access-Control-Allow-Methods':'GET, POST, OPTIONS','Cache-Control':'no-store'}
const json=(body:unknown,status=200)=>Response.json(body,{headers,status})
async function db(path:string,body?:unknown){
 const key=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
 const r=await fetch(Deno.env.get('SUPABASE_URL')+'/rest/v1/'+path,{
  method:body?'POST':'GET',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',Prefer:'resolution=ignore-duplicates'},body:JSON.stringify(body)})
 if(!r.ok)throw Error('Database unavailable')
 return r
}
Deno.serve(async req=>{
 if(req.method==='OPTIONS')return new Response(null,{headers})
 // Publishable keys identify this application only, never an administrator.
 const supplied = req.headers.get('apikey') || ''
  const fingerprint = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(supplied))),n=>n.toString(16).padStart(2,'0')).join('')
  if(fingerprint!=='a717aa855f1b327de95c29b44728f6f95653fc1579f801958f17a98d98f12fde' && supplied!=='sb_publishable_X-VReQMynxtxPKol-eQjGw_dLkIiE8x')return json({error:'Invalid project key'},401)
 try {
  const token=req.headers.get('Authorization')
  if(!token)return json({error:'Administrator required'},403)
  const user=await fetch(Deno.env.get('SUPABASE_URL')+'/auth/v1/user',{headers:{apikey:req.headers.get('apikey')!,Authorization:token}})
  if(!user.ok)return json({error:'Sign in required'},403)
  const account=await user.json()
  if(req.method==='GET'){
  if(account.app_metadata?.role!=='admin')return json({error:'Administrator required'},403)
  const subscribers=await (await db('newsletter_subscribers?select=email,created_at&order=created_at.desc')).json()
  return json({success:true,subscribers,totalSubscribers:subscribers.length,todaySubscribers:subscribers.filter(x=>x.created_at.startsWith(new Date().toISOString().slice(0,10))).length})
 }
 if(req.method!=='POST')return json({},405)
 if(!account.email_confirmed_at)return json({error:'Verify email first'},403)
 const email=account.email?.trim().toLowerCase()
 if(!email||email.length>254||!/^\S+@\S+\.\S+$/.test(email))return json({error:'Invalid email'},400)
 if(!await (await db('rpc/reserve_request',{kind:'signup'})).json())return json({},429)
 await db('newsletter_subscribers',{email})
 return json({success:true})
 }catch{return json({error:'Service unavailable'},503)}
})
