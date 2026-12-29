'use client'
import Script from 'next/script'
import {useState} from 'react'

export default function Booking(){
 const [open,start]=useState(false)
 return <div className="text-center my-6">
 <button disabled={open} onClick={()=>start(true)} className="rounded-xl bg-blue-800 text-white text-lg font-semibold px-6 py-3">{open?'Use the scheduling widget or email us below':'Open scheduling assistant'}</button>
 <p className="mt-2">Opening the assistant connects to Readdy. Please leave out financial and sensitive details.</p>
 {open&&<Script src="https://readdy.ai/api/public/assistant/widget?projectId=prj_cm5xqxqxr0001l608gy8g8g8g" {...{mode:'hybrid',theme:'light',size:'compact'}} voice-show-transcript="true" accent-color="#14B8A6" button-base-color="#000000" button-accent-color="#FFFFFF" main-label="Schedule with Us" onError={()=>start(false)}/>}
 </div>
}
