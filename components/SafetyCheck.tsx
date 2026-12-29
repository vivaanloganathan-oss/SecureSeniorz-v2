'use client'
import Link from 'next/link'
import { useState } from 'react'
import { analyze, type AnalysisResult } from './analyze'

const options = [
  ['Message','chat-3'], ['Screenshot','image'], ['Audio','mic']
]

function readFile(file: File) {
  return new Promise<string>((resolve,reject)=>{
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

export default function SafetyCheck() {
  const [mode,select] = useState(0)
  const [message,setMessage] = useState('')
  const [file,setFile] = useState<File>()
  const [result,setResult] = useState<AnalysisResult>()
  const [error,setError] = useState('')
  const [busy,setBusy] = useState(false)

  function reset() {
    setError('')
    setResult(undefined)
  }

  async function check() {
    reset()
    if (!mode && message.trim().length < 10) return setError('Enter at least 10 characters to check a message.')
    if (mode && !file) return setError('Choose a file first.')
    setBusy(true)
    try {
      const body = !mode ? { text:message } : mode === 1 ?
        { image:await readFile(file!) } : { audio:await readFile(file!), audioName:file!.name }
      setResult(await analyze(body))
    } catch {
      setError('The check failed. Avoid clicking links or sending money. Try again or use Get Help.')
    } finally { setBusy(false) }
  }

  return <section className="safety">
    <div className="check-grid">
      <div>
        <p className="eyebrow"><i className="ri-shield-check-line" aria-hidden="true"/> Fraud prevention for seniors</p>
        <h1>Is it a scam?<br/><em>Let’s check.</em></h1>
        <p className="intro">Before you reply, click a link or send money, check a suspicious message or call for warning signs.</p>
        <Link href="/get-help" className="help"><i className="ri-lifebuoy-line" aria-hidden="true"/> I’ve been scammed — get help →</Link>
      </div>
      <div className="checker">
        <h2>AI scam detector</h2>
        <fieldset disabled={busy}>
          <legend className="sr-only">Choose what to check</legend>
          <div className="choices">
            {options.map(([name,icon],index)=><button key={name} aria-pressed={index===mode} onClick={()=>{
              if(index!==mode){select(index); setFile(undefined); reset()}
            }}><i aria-hidden="true" className={'ri-'+icon+'-line'}/> {name}</button>)}
          </div>
          {!mode ? <>
            <label htmlFor="message">Paste a text or email</label>
            <textarea id="message" rows={4} maxLength={500} placeholder="Paste your suspicious message here…" value={message}
              onChange={e=>{reset();setMessage(e.target.value)}}/>
            <div className="flex justify-between gap-2 text-base">
              <button className="underline text-blue-800" onClick={()=>{reset();setMessage('Your account is locked. Send your password and security code immediately to restore access.')}}>Try an example</button>
              <span>{message.length}/500</span>
            </div>
          </> : <label>{mode===1?'Choose a screenshot':'Choose a recording you have permission to share'}
            <input key={mode} className="my-5 w-full" type="file" accept={mode===1?'image/png,image/jpeg,image/webp':'audio/*'} onChange={e=>{reset();setFile(e.target.files?.[0])}}/>
          </label>}
          <p className="my-4 text-base text-slate-600">Remove personal details, passwords and codes. Your submission goes to OpenAI for analysis. AI can make mistakes.</p>
          <button className="submit-check" onClick={check}>{busy?'Checking…':'Check for scams →'}</button>
        </fieldset>
        <div aria-live="polite">
          {error && <p className="pt-4 font-semibold text-red-800">{error}</p>}
          {result && <div className="mt-6 space-y-3 break-words">
            <h2>{result.riskLevel} risk</h2><p>{result.summary}</p>
            {[result.indicators,result.recommendations].map((items,i)=>
              <div key={i}><strong>{i?'Next steps':'Warning signs'}</strong>
                <ul className="list-disc pl-5">{items.map((item,j)=><li key={j}>{item}</li>)}</ul></div>)}
            <p>Even a low risk result cannot confirm safety. Verify requests through a phone number you already trust.</p>
          </div>}
        </div>
      </div>
    </div>
  </section>
}
