import {getDomain} from 'tldts'

const signals: [RegExp,string][]=[
 [/\b(urgent(ly)?|immediately|right now|within \d+ (minutes?|hours?)|last chance|arrest|final notice)\b/i,'Time pressure or threats'],
 [/gift[ -]?cards?|bitcoin|crypto|wire transfer|send money|zelle|money order|cash courier/i,'Payment that may be difficult to reverse'],
 [/(send|tell|read|provide|give|share|confirm|reply|enter).{0,45}(password|code|\bpin\b|social security|otp|seed phrase)/i,'Possible request for private credentials or codes'],
 [/locked|suspend|unusual activity|unauthorized (purchase|transaction)/i,'Account scare tactic'],
 [/don.t (tell|talk|call)|keep .{0,20}secret|stay on the (line|phone)|do not hang up/i,'Pressure to keep the conversation secret'],
 [/anydesk|teamviewer|remote (access|control)|share your screen|quick assist/i,'Remote device access'],
 [/safe account|protect your (savings|money)|move your funds|security wallet/i,'Request to move funds for “safety”'],
 [/new (bank|payment|wire) details|changed (our |my )?bank|updated (invoice|wire instructions)/i,'Changed payment instructions'],
 [/grand(ma|pa)|bail money|in jail|lost my phone|my new number/i,'Possible family impersonation'],
 [/guaranteed (profit|returns)|release (the |your )?(prize|funds)|processing fee|pay.{0,20}to (claim|withdraw)/i,'Advance fee or guaranteed returns']
]
const brands:[RegExp,string][]=[
 [/\bpaypal\b/i,'paypal.com'],[/\birs\b/i,'irs.gov'],[/\busps\b/i,'usps.com'],
 [/\bmedicare\b/i,'medicare.gov'],[/\bsocial security\b/i,'ssa.gov'],[/\bamazon\b/i,'amazon.com'],
 [/\bbank of america\b/i,'bankofamerica.com'],[/\bchase\b/i,'chase.com']
]
export function inspect(input:string,sender='',expected=''){
 const warnings=new Set<string>(), domains=new Set<string>()
 const text=input.normalize('NFKC').replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g,'').replace(/\[\.\]/g,'.').replace(/hxxps?:/gi,'https:')
 if(text!==input)warnings.add('Unusual formatting or disguised characters')
 for(const [pattern,label] of signals) if(pattern.test(text))warnings.add(label)
 const root=(host:string)=>getDomain(host,{allowPrivateDomains:true})||host
 function parse(value:string){
  try{return new URL(/^https?:\/\//i.test(value)?value:'https://'+value)}catch{return null}
 }
 const trusted=expected.trim() && parse(expected.trim())?.hostname
 if(expected.trim() && !trusted?.includes('.')) warnings.add('Enter a valid known website for comparison')
 const links:string[]=text.match(/https?:\/\/[^\s<>"']+|(?:[\p{L}\d-]+\.)+(?:[a-z]{2,63}|\d{1,3})(?:\/[^\s<>"']*)?/giu)||[]
 if(sender.trim())links.push(sender.trim().split('@').pop()!.replace(/>$/,''))
 for(const raw of links.slice(0,40)){
  const url=parse(raw.replace(/[.,;!?)]+$/,''))
  if(!url){warnings.add('Unrecognized address format');continue}
  const host=url.hostname.replace(/\.$/,'')
  domains.add(host)
  if(url.username||url.password)warnings.add('An @ sign hides the actual destination')
  if(url.protocol==='http:')warnings.add('Unencrypted HTTP address')
  if(/(^|\.)xn--/.test(host))warnings.add('Internationalized domain. Check for look-alike letters')
  if(/^\d+\.\d+\.\d+\.\d+$|^\[/.test(host))warnings.add('Numeric network address')
  if(['bit.ly','tinyurl.com','t.co','is.gd','rb.gy','cutt.ly'].includes(host))warnings.add('Short link hides the final destination')
  if(trusted && root(host)!==root(trusted))warnings.add(host+' differs from the known site '+trusted)
  for(const [brand,official] of brands){
   const similar=root(host).split(".")[0].replace(/0/g,"o").replace(/1/g,"l").replace(/3/g,"e").replace(/5/g,"s")
   if(similar===official.split(".")[0] && root(host)!==official)warnings.add("Possible look-alike for "+official)
   if(brand.test(text+' '+sender) && root(host)!==official)
    warnings.add('Compare '+host+' with '+official+' before trusting this request')
  }
 }
 if(links.length>40)warnings.add('Only the first 40 addresses were checked')
 return {warnings:[...warnings],domains:[...domains]}
}
