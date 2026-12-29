'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function ReadingTools() {
  const [size,setSize] = useState(100)
  const [contrast,setContrast] = useState(false)
  function apply(percent:number, high:boolean) {
    setSize(percent)
    setContrast(high)
    document.documentElement.style.fontSize = percent + '%'
    document.documentElement.classList.toggle('contrast-mode',high)
    document.documentElement.classList.toggle('enlarged',percent>100)
    try { localStorage.setItem('reading', JSON.stringify([percent,high])) } catch {}
  }
  useEffect(()=>{
    try {
      const [percent,high] = JSON.parse(localStorage.getItem('reading') || '[100,false]')
      apply([100,112,125].includes(percent)?percent:100,high===true)
    } catch {}
  },[])
  return <div className="bg-[#eef4ff] text-[#183668]">
    <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center flex-wrap justify-between font-semibold" style={{fontSize:15}}>
      <Link className="underline py-3" href="/get-help">Get help</Link>
      <div className="flex items-center">
        <button className="w-11 h-11 disabled:opacity-60" disabled={size===100} onClick={()=>apply(size===125?112:100,contrast)} aria-label="Decrease text size">A−</button>
        <button className="w-11 h-11 text-lg disabled:opacity-60" disabled={size===125} onClick={()=>apply(size===100?112:125,contrast)} aria-label="Increase text size">A+</button>
        <button className="min-h-11 pl-2" aria-pressed={contrast} onClick={()=>apply(size,!contrast)}>◐ High contrast{contrast?' ✓':''}</button>
      </div>
    </div>
  </div>
}
