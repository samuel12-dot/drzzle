'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
export default function Motion(){const path=usePathname();useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;gsap.registerPlugin(ScrollTrigger);const ctx=gsap.context(()=>{gsap.from('.page-title',{y:25,opacity:0,duration:.6,ease:'power3.out'});if(path==='/'&&!sessionStorage.getItem('drizzle-intro-seen')){sessionStorage.setItem('drizzle-intro-seen','1');gsap.from('header',{opacity:0,y:-8,duration:.5});gsap.from('.wordmark',{y:35,opacity:0,duration:.8,ease:'power3.out'});gsap.from('.hero-copy h2,.hero-copy .play,.hero-media,.reel-timeline',{opacity:0,y:16,duration:.7,stagger:.08,delay:.2});}});let lenis:Lenis|undefined;let tick:((time:number)=>void)|undefined;if(matchMedia('(pointer:fine)').matches){lenis=new Lenis({duration:1,anchors:true});lenis.on('scroll',ScrollTrigger.update);tick=(time)=>lenis?.raf(time*1000);gsap.ticker.add(tick);gsap.ticker.lagSmoothing(0)}return()=>{ctx.revert();if(tick)gsap.ticker.remove(tick);lenis?.destroy()}},[path]);return null}
