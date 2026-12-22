import Link from 'next/link';
import {notFound} from 'next/navigation';
import {projects} from '../../../data/projects';
import {Watch} from '../../../components/Site';
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}))}
export default async function Project({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const i=projects.findIndex(p=>p.slug===slug);if(i<0)notFound();const p=projects[i],next=projects[(i+1)%projects.length];return <><Link className="back" href="/#work">↙ Back to work</Link><h1 className="page-title project-title">{p.name}</h1><div className="project-meta"><span>0{i+1} / 04</span><span>{p.category}</span></div><Watch src={p.fullVideo}/>{p.alternateVideo&&<section className="alternate"><h2>Social adaptation</h2><Watch src={p.alternateVideo} portrait/></section>}<Link className="next" href={`/work/${next.slug}`}><small>Next project</small><span>{next.name} ↗</span></Link></>}
