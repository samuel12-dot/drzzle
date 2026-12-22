'use client';
import {useEffect,useRef,useState} from 'react';
import {Copy,Check} from 'lucide-react';
import styles from '../../app/contact/contact.module.css';
export default function CopyNumber({number}:{number:string}){const [status,setStatus]=useState<'idle'|'copied'|'failed'>('idle');const timer=useRef<ReturnType<typeof setTimeout>|null>(null);useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[]);async function copy(){try{await navigator.clipboard.writeText(`+${number}`);setStatus('copied')}catch{setStatus('failed')}if(timer.current)clearTimeout(timer.current);timer.current=setTimeout(()=>setStatus('idle'),2000)}return <><button className={styles.copy} onClick={copy} aria-label="Copy WhatsApp number" title="Copy WhatsApp number">{status==='copied'?<Check size={23}/>:<Copy size={23}/>}</button><span role="status" className={styles.copyFeedback}>{status==='copied'?'Copied':status==='failed'?'Copy failed':null}</span></>}
