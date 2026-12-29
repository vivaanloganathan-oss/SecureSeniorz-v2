'use client'
import {useState} from 'react'
import {inspect} from '../app/signals'

export default function Inspect({text}:{text:string}){
 const [sender,setSender]=useState(''),[site,setSite]=useState(''),[qr,setQR]=useState(''),[status,note]=useState('')
 const [active,activate]=useState(false)
 const {warnings,domains}=inspect(text+' '+qr,sender,site)
 async function scan(file?:File){
  setQR('');note('')
  if(!file)return
  if(file.size>10000000)return note('Choose an image under 10 MB.')
  note('Reading QR code…')
  try{
   const {default:decode}=await import('jsqr')
   const image=await createImageBitmap(file)
   const canvas=document.createElement('canvas')
   const factor=Math.min(1,1600/Math.max(image.width,image.height))
   canvas.width=image.width*factor;canvas.height=image.height*factor
   const ctx=canvas.getContext('2d')!
   ctx.drawImage(image,0,0,canvas.width,canvas.height);image.close()
   const code=decode(ctx.getImageData(0,0,canvas.width,canvas.height).data,canvas.width,canvas.height)
   if(!code?.data)throw Error()
   setQR(code.data);activate(true);note('QR content decoded locally. No link was opened.')
  }catch{note('No readable QR code found. Try a clearer crop.')}
 }
 return <div className="local-check">
  <details><summary>Check a sender, website or QR code</summary>
   <p>These extra fields stay on this device. Compare with a website you know independently.</p>
   <label>Sender email or suspicious link<input type="text" value={sender} onChange={e=>setSender(e.target.value)} placeholder="name@example.org"/></label>
   <label>Known website (optional)<input value={site} onChange={e=>setSite(e.target.value)} placeholder="example.com"/></label>
   <label>QR code image<input type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>scan(e.target.files?.[0])}/></label>
   <p role="status">{status}</p>{qr&&<pre dir="ltr">{qr.replace(/[\u202a-\u202e\u2066-\u2069]/g,'')}</pre>}
  </details>
  <button type="button" onClick={()=>activate(!active)}>{active?'Hide local results':'Check on this device'}</button>
  {active&&<div role="status">
    {!text.trim()&&!sender.trim()&&!qr?'Enter a message, sender or link, or choose a QR image.':<>
    <strong>{warnings.length?'Warning signs to review':'No matching warning signs. Safety is unconfirmed.'}</strong>
    {domains.length>0&&<p>Detected domains: {domains.join(', ')}</p>}
    <ul>{warnings.map(w=><li key={w}>{w}</li>)}</ul>
    <p>Pattern check only. No sender or website is authenticated. Call a known number before sharing codes or paying.</p></>}
  </div>}
 </div>
}
