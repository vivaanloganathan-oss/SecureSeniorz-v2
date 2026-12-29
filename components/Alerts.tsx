'use client'
import {useState,useEffect} from 'react'
import snapshot from './recent.json'
export default function Alerts(){
 const [items,update]=useState(snapshot)
 useEffect(()=>{
  fetch('/api/alerts').then(r=>r.json()).then(data=>{if(data.length)update(data)}).catch(()=>{})
 },[])
 return <section className="wrap alerts" id="alerts">
 <h2>FTC consumer alerts</h2>
 <p>{items===snapshot?'Saved articles from the Federal Trade Commission.':'From the Federal Trade Commission feed.'} <a href="https://consumer.ftc.gov/consumer-alerts">All alerts ↗</a></p>
 {items.map(a=><a key={a.url} href={a.url}><small>{a.date}</small>{a.title} ↗</a>)}
 </section>
}
