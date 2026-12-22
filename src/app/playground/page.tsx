import PlaygroundCard from '../../components/playground/PlaygroundCard';
import {playgroundProjects} from '../../data/playground';
import styles from './playground.module.css';
export const metadata = {title:'Playground — Drizzle',description:'Experiments, edits and motion studies by Drizzle.'};
export default function Playground(){return <section className={styles['playground-page']}><div className={styles['playground-layout']}><div className={styles['playground-intro']}><h1>Playground</h1><p>Short-form edits, visual experiments and a look behind the final cut.</p><div className={styles['playground-count']}><span>●</span> ({String(playgroundProjects.length).padStart(2,'0')}) Projects</div></div><div className={styles['playground-projects']}>{playgroundProjects.map((project,index)=><PlaygroundCard key={project.slug} project={project} index={index}/>)}</div></div></section>}
