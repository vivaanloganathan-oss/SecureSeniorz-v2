'use client'
import {usePathname} from 'next/navigation'
import ReadingTools from './ReadingTools'
import FraudShieldWidget from './FraudShieldWidget'
export default function Shared({children}:{children:React.ReactNode}){
 const path=usePathname()
 return <>{path!=='/' && <ReadingTools/>}{children}<FraudShieldWidget/></>
}
