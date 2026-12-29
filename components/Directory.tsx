const groups=[
 ['Learn and practice',['Interactive training','interactive-training'],['Prevention guides','resources'],['Fraud resources','fraud-resources'],['Free presentations','presentation']],
 ['Alerts and tools',['AI scam detector','scam-detector'],['AI chat assistant','scam-watch'],['Scam tracker demo','live-scam-tracker'],['Scam examples','scam-tracking'],['Fraud statistics','statistics']],
 ['Get support',['Member center','account'],['After a scam','get-help'],['Contact us','contact'],['Facebook community','https://www.facebook.com/groups/1542994897061247/'],['Community demo','community'],['Sample members','members']],
 ['Secure Seniorz',['Our approach','our-approach'],['About us','about'],['Our team','team'],['Technical details','technical-details'],['YouTube','https://www.youtube.com/@SecureSeniorz']]
] as const
export default function Directory(){
 return <section className="wrap directory" id="services"><h2>Explore Secure Seniorz</h2>
 <div>{groups.map(([name,...links])=><section key={name}><h3>{name}</h3>{links.map(([label,url])=><a key={url} href={url.startsWith('https')?url:'/'+url}>{label} ↗</a>)}</section>)}</div></section>
}
