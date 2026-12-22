'use client';
import {useState} from 'react';
import styles from '../../app/playground/playground.module.css';
import {Player} from '../Site';
import type {playgroundProjects} from '../../data/playground';
type Project = (typeof playgroundProjects)[number];
export default function PlaygroundCard({project,index}:{project:Project,index:number}){
 const [open,setOpen]=useState(false);
 return <article className={styles['playground-card']}>
   <button type="button" className={styles['playground-poster']} onClick={()=>setOpen(true)} aria-label={`Play ${project.name}${project.flashing ? ', contains flashing lights' : ''}`}>
     <img src={project.poster} alt="" />
     <span className={styles['playground-play']} aria-hidden="true">▶</span>
   </button>
   <div className={styles['playground-caption']}><span className={styles['playground-number']}>{String(index+1).padStart(2,'0')}</span><h2>{project.name}</h2><span className={styles['playground-arrow']} aria-hidden="true">↗</span><p>{project.category}</p>{project.flashing&&<p className={styles['playground-warning']}><span aria-hidden="true">●</span> Contains flashing lights</p>}</div>
   {open&&<Player src={project.video} flashing={project.flashing} onClose={()=>setOpen(false)}/>}
 </article>;
}
