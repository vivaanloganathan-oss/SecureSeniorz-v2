import {NextRequest,NextResponse} from 'next/server'
import {timingSafeEqual} from 'node:crypto'
export function proxy(request:NextRequest){
 const password=process.env.SUBSCRIBER_ADMIN_PASSWORD
 if(!password) return new NextResponse('Subscriber access is disabled.',{status:403})
 const expected=Buffer.from('Basic '+Buffer.from('admin:'+password).toString('base64'))
 const supplied=Buffer.from(request.headers.get('authorization')||'')
 if(supplied.length!==expected.length || !timingSafeEqual(expected,supplied))
   return new NextResponse('Sign in required',{status:401,headers:{'WWW-Authenticate':'Basic realm="Subscribers"'}})
 const response=NextResponse.next()
 response.headers.set('Cache-Control','private, no-store')
 return response
}
export const config={matcher:'/subscribers/:path*'}
