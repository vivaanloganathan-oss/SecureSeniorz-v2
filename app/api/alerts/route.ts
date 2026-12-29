export async function GET(){
 try{
  const response=await fetch('https://consumer.ftc.gov/blog/gd-rss.xml',{next:{revalidate:3600},signal:AbortSignal.timeout(6000)})
  if(!response.ok)throw Error()
  const xml=await response.text()
  const items=xml.split('<item>').slice(1,10).map(item=>{
   const title=item.match(/<title>([^<]+)<\/title>/)?.[1].trim().replaceAll('&amp;','&').replaceAll('&#039;',"'")
   const date=item.match(/<pubDate>([^<]+)<\/pubDate>/)?.[1].split(' |')[0]
   const url=item.match(/<link>(https:\/\/consumer\.ftc\.gov\/consumer-alerts\/[^<]+)<\/link>/)?.[1]
   return {title,url,date}
  }).filter(entry=>entry.title&&entry.url&&entry.date).slice(0,3)
  if(!items.length)throw Error()
  return Response.json(items)
 }catch{return Response.json([],{status:503})}
}
