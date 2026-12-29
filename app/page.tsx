'use client'
import {useState,useEffect} from 'react'
import {MessageSquareText,Image as Photo,Mic,ShieldCheck,ArrowRight,LifeBuoy,LockKeyhole,Contrast,Phone,Landmark,UserRound,Menu,X,Upload} from 'lucide-react'
import {analyze, type AnalysisResult} from './analyze'

const modes = [['Message',MessageSquareText],['Screenshot',Photo],['Audio',Mic]] as const
const rules:[RegExp,string][]=[
 [/urgent|immediately|right now|within \d+ hours|last chance|arrest/i,'Pressure to act quickly'],
 [/gift cards?|bitcoin|crypto|wire transfer|send money/i,'A payment that may be hard to reverse'],
 [/password|verification code|one.time|security code|\bpin\b|send .*codes/i,'A request involving sensitive codes or passwords'],
 [/locked|suspend|unusual activity/i,'A threat about your account'],
 [/https?:|www\./i,'A link that could lead to a fake website']
]
const lessons=[
 [Landmark,'Fake bank alerts','A text claims your account is locked. Ignore its link and call the number on your bank card.'],
 [Phone,'Tech support calls','An unexpected caller wants access to your computer. Hang up and contact support through the official website.'],
 [UserRound,'Family emergencies','Someone sounds like a relative and needs money urgently. Call them back on a number you already know.']
] as const

export default function Home(){
 const [index,choose]=useState(0), [text,write]=useState(''), [file,pick]=useState<File>()
 const [result,show]=useState<AnalysisResult>(), [note,tell]=useState(''), [busy,wait]=useState(false)
 const [menu,toggle]=useState(false),[large,resize]=useState(false),[dark,contrast]=useState(false)
 useEffect(()=>{try{resize(localStorage.large==='true');contrast(localStorage.dark==='true')}catch{}},[])
 function reset(){show(undefined);tell('')}
 async function check(){
   reset()
   if(!index && text.trim().length<10)return tell('Please enter at least 10 characters.')
   if(index && !file)return tell('Please choose a file.')
   if(index && file && file.size>10*1024*1024)return tell('Choose a file smaller than 10 MB.')
   wait(true)
   try{
     const data=index && file ? await new Promise<string>((resolve,reject)=>{
       const reader=new FileReader()
       reader.onload=()=>resolve(String(reader.result))
       reader.onerror=reject
       reader.readAsDataURL(file)
     }):''
     show(await analyze(!index?{text}:index===1?{image:data}:{audio:data,audioName:file?.name}))
   }catch{
     if(index) tell('AI unavailable. Your file could not be checked. Verify the request directly with someone you trust.')
     else{
       const matches=rules.filter(([re])=>re.test(text)).map(([,label])=>label)
       tell('AI unavailable. On-device keyword check only. '+(matches.length?matches.join(' • '):'No matching keywords. This does not mean the message is safe.')+' Do not send money or codes. Verify the request using a known number.')
     }
   }finally{wait(false)}
 }
 return <div className={'site '+(large?'large ':'')+(dark?'dark':'')}>
 <header><div className="wrap top">
 <a href="#home" className="brand"><img src="/logo.png" alt="" width="46" height="46"/>Secure Seniorz</a>
 <nav className={menu?'open':''} onClick={()=>toggle(false)}><a href="#check">Scam checker</a><a href="#learn">Common scams</a><a href="#help">Get help</a></nav>
 <div className="tools"><button aria-label="Larger text" aria-pressed={large} onClick={()=>{resize(!large);try{localStorage.large=!large}catch{}}}>{large?'A−':'A+'}</button>
 <button aria-label="High contrast" aria-pressed={dark} onClick={()=>{contrast(!dark);try{localStorage.dark=!dark}catch{}}}><Contrast/></button>
 <button className="menu" aria-label="Menu" aria-expanded={menu} onClick={()=>toggle(!menu)}>{menu?<X/>:<Menu/>}</button></div>
 </div></header>
 <main id="home"><div className="wrap hero"><section>
 <div className="tag"><ShieldCheck/> Fraud prevention for seniors</div>
 <h1>Is it a scam?<br/><em>Let’s check.</em></h1>
 <p>Before you reply or send money, check a suspicious message, screenshot or call recording for warning signs.</p>
 <a className="help" href="#help"><LifeBuoy/> I’ve been scammed <ArrowRight/></a>
 <img className="people" src="/community.jpg" alt="Older adults reviewing a laptop together"/>
 </section>
 <section id="check">
 <h2>AI scam checker</h2>
 <fieldset disabled={busy}>
 <legend>What would you like to check?</legend>
 <div className="tabs">{modes.map(([name,Icon],i)=><button key={name} aria-pressed={index===i} onClick={()=>{if(i!==index){choose(i);pick(undefined);reset()}}}><Icon/>{name}</button>)}</div>
 {!index?<><label htmlFor="input">Paste a text or email</label>
 <textarea id="input" rows={5} maxLength={2000} placeholder="Paste the suspicious message here…" value={text} onChange={e=>{write(e.target.value);reset()}}/>
 <div className="row"><button className="example" onClick={()=>{reset();write('URGENT! Your bank account is locked. Send your verification code immediately to restore access.')}}>Try an example</button><small>{text.length}/2000</small></div></>:
 <label className="upload"><Upload/>{index===1?'Select a screenshot':'Select a recording you have permission to share'} (10 MB max)
 <input key={index} type="file" accept={index===1?'image/jpeg,image/png,image/webp':'audio/*'} onChange={e=>{reset();pick(e.target.files?.[0])}}/></label>}
 <p className="notice"><LockKeyhole size={19}/>Remove private details and codes. Your submission goes to OpenAI via Supabase. AI can make mistakes.</p>
 <button className="primary" onClick={check}>{busy?'Checking…':'Check for scams'} <ArrowRight/></button>
 </fieldset>
 <div aria-live="polite">{note&&<p className="result">{note}</p>}{result&&<div className="result"><h3>{result.riskLevel} risk</h3><p>{result.summary}</p>
 {[result.indicators,result.recommendations].map((items,i)=><div key={i}><b>{i?'Next steps':'Warning signs'}</b><ul>{items.map((item,j)=><li key={j}>{item}</li>)}</ul></div>)}
 A low rating cannot confirm safety. Verify independently.</div>}</div>
 </section></div>
 <section id="learn"><div className="wrap"><h2>Common scams to watch for</h2>
 <div className="cards">{lessons.map(([Icon,title,body])=><article key={title}><Icon/><h3>{title}</h3>{body}</article>)}</div></div></section>
 <section className="wrap" id="help"><h2>Already sent money or shared details?</h2>
 <p>Stop contact. Call your bank or payment provider immediately using a trusted number and ask to reverse the payment. Change exposed passwords from a trusted device. Save messages and receipts.</p>
 <a href="https://reportfraud.ftc.gov/">Report fraud to the FTC ↗</a> · <a href="https://www.identitytheft.gov/">Recover from identity theft ↗</a>
 <p>US National Elder Fraud Hotline <a href="tel:+18333728311">1-833-372-8311</a></p></section></main>
 <footer>Secure Seniorz · <a href="#home">Back to top ↑</a></footer></div>
}
