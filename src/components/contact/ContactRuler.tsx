'use client';
import {useEffect,useRef} from 'react';
import gsap from 'gsap';
import styles from '../../app/contact/contact.module.css';
export default function ContactRuler(){const holder=useRef<HTMLDivElement>(null),head=useRef<HTMLSpanElement>(null),move=useRef<((x:number)=>void)|null>(null);useEffect(()=>{if(!head.current||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const ctx=gsap.context(()=>{const quick=gsap.quickTo(head.current,'x',{duration:.3,ease:'power2.out'});move.current=(x)=>quick(x)},holder);return()=>{move.current=null;ctx.revert()}},[]);return <div ref={holder} data-contact-ruler className={styles.ruler} aria-hidden="true" onPointerMove={e=>{if(e.pointerType!=='mouse'||!holder.current)return;const rect=holder.current.getBoundingClientRect();move.current?.(Math.max(0,Math.min(rect.width,e.clientX-rect.left))-rect.width*.4)}} onPointerLeave={()=>move.current?.(0)}><div className={styles.ticks}/><span ref={head} className={styles.playhead}/></div>}
