'use client'
import {useEffect,useState} from 'react'
import type {Session} from '@supabase/supabase-js'
import {database} from '@/components/client'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function Account(){
 const [session,setSession]=useState<Session|null>(null)
 const [status,setStatus]=useState('')
 const [busy,setBusy]=useState(false)
 const [posts,setPosts]=useState<string[]>([])
 useEffect(()=>{
  const {data}=database().auth.onAuthStateChange((_,current)=>setSession(current))
  return ()=>data.subscription.unsubscribe()
 },[])
 useEffect(()=>{
  let active=true
  setPosts([])
  if(session)database().from('community_posts').select('body').eq('approved',true).order('created_at',{ascending:false}).limit(20)
   .then(({data,error})=>{if(active){if(error)setStatus('Unable to load posts.');else setPosts(data.map(row=>row.body))}})
  return ()=>{active=false}
 },[session])
 async function run(task:()=>Promise<string>){
  setBusy(true);setStatus('')
  try{setStatus(await task())}catch{setStatus('Request failed. Check your connection and try again.')}
  finally{setBusy(false)}
 }
 const action='rounded-xl bg-blue-800 text-white px-5 py-3 font-semibold disabled:opacity-60'
 const field='block border border-slate-500 p-3 w-full rounded-xl my-3'
 return <><Header/><main className="max-w-2xl mx-auto px-5 py-10 text-lg space-y-7">
 <h1 className="font-bold text-4xl">Member center</h1>
 <p role="status" className="text-blue-900 font-bold">{busy?'Working…':status}</p>
 {!session?<form onSubmit={event=>{
  event.preventDefault()
  const form=new FormData(event.currentTarget)
  const credentials={email:String(form.get('email')).trim(),password:String(form.get('password'))}
  const signup=(event.nativeEvent as SubmitEvent).submitter?.id==='register'
  run(async()=>{
   const {data,error}=signup?await database().auth.signUp({...credentials,options:{emailRedirectTo:location.origin+'/account'}}):await database().auth.signInWithPassword(credentials)
   if(error)return error.message
   return data.session?'Signed in.':'Check your email to confirm your account, then sign in.'
  })
 }}>
 <label>Email<input className={field} name="email" type="email" required/></label>
 <label>Password (at least 12 characters for new accounts)<input className={field} name="password" type="password" required minLength={12}/></label>
 <div className="flex flex-wrap gap-4"><button disabled={busy} className={action}>Sign in</button><button disabled={busy} className={action} id="register">Create account</button></div></form>:<>
 <p className="break-all">{session.user.email} · <button className="underline" onClick={()=>run(async()=>{const {error}=await database().auth.signOut();return error?error.message:'Signed out.'})}>Sign out</button></p>
 <button disabled={busy} className={action} onClick={()=>run(async()=>{
  const r=await fetch(process.env.NEXT_PUBLIC_SUPABASE_URL+'/functions/v1/newsletter-subscribe',{method:'POST',headers:{apikey:process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,Authorization:'Bearer '+session.access_token,'Content-Type':'application/json'},body:'{}'})
  return r.ok?'Your email is on the newsletter list.':'Unable to subscribe. Verify your email first.'
 })}>Subscribe my email to fraud alerts</button>
 <form onSubmit={event=>{
  event.preventDefault()
  const category=String(new FormData(event.currentTarget).get('category'))
  run(async()=>{const {error}=await database().from('fraud_reports').insert({category});return error?'Could not save report.':'Report recorded for Secure Seniorz.'})
 }}>
 <h2 className="text-2xl font-bold">Record a scam</h2><p>We save only the category with your account and the date. For official reporting, visit <a className="underline" href="https://reportfraud.ftc.gov/">ReportFraud.ftc.gov</a>.</p>
 <label>Scam category<select className={field} name="category">{['Impersonation','Tech support','Investment','Romance','Shopping','Other'].map(c=><option key={c}>{c}</option>)}</select></label>
 <button className={action} disabled={busy}>Record category</button></form>
 <form onSubmit={event=>{
  event.preventDefault()
  const form=event.currentTarget,body=String(new FormData(form).get('post')).trim()
  run(async()=>{const {error}=await database().from('community_posts').insert({body});if(error)return 'Could not save tip.';form.reset();return 'Tip saved for review.'})
 }}>
 <h2 className="text-2xl font-bold">Community tips</h2>
 <label>Share a prevention tip for review. Approved tips are visible to members. Leave out personal information.<textarea name="post" required maxLength={1000} className={field}/></label>
 <button className={action} disabled={busy}>Submit for review</button></form>
 {posts.map((body,i)=><p className="break-words border-t pt-3" key={i}>{body}</p>)}
 </>}
 <a href="/privacy" className="block underline">Privacy and data use</a>
 </main><Footer/></>
}
