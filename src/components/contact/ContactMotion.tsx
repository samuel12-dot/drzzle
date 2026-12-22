'use client';
import {useEffect,useRef} from 'react';
import gsap from 'gsap';
export default function ContactMotion({children}:{children:React.ReactNode}){const root=useRef<HTMLDivElement>(null);useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const ctx=gsap.context(()=>{gsap.from('[data-contact-heading]',{y:20,opacity:0,duration:.6,ease:'power2.out'});gsap.from('[data-contact-arrow]',{x:-8,y:-8,opacity:0,duration:.6,delay:.2});gsap.from('[data-contact-row]',{y:12,opacity:0,duration:.45,stagger:.07,delay:.35})},root);return()=>ctx.revert()},[]);return <div ref={root}>{children}</div>}
