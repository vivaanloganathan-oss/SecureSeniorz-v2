import Shared from "../components/Shared"
import "remixicon/fonts/remixicon.css"
import "./legacy.css"
import './style.css'
export const metadata = {title:'Secure Seniorz | Scam checker and recovery help',description:'Check suspicious messages, screenshots and recordings for warning signs. Get practical help after fraud.',icons:{icon:'/logo.png'}}
export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="en"><body><Shared>{children}</Shared></body></html>
}
