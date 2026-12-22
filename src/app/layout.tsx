import './globals.css';
import Motion from '../components/Motion';
import {Header,Footer} from '../components/Site';
export const metadata={title:'Drizzle — Independent Motion Designer & Video Editor',description:'Motion design, animation and video editing by Drizzle.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" id="top"><body><Motion/><div className="page"><Header/><main>{children}</main><Footer/></div></body></html>}
