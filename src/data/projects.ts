export type Project = {slug:string;name:string;category:string;poster:string;previewVideo:string;fullVideo:string;duration:number;hasAudio:boolean;alternateVideo?:string};
export const projects:Project[] = [
 {slug:'glovo',name:'Glovo',category:'Product animation',poster:'/posters/glovo-cover.webp',previewVideo:'/optimized/glovo-preview.mp4',fullVideo:'/optimized/glovo.mp4',alternateVideo:'/optimized/glovo-portrait.mp4',duration:26,hasAudio:true},
 {slug:'elevenlabs',name:'ElevenLabs',category:'UI motion',poster:'/posters/elevenlabs-cover.webp',previewVideo:'/optimized/elevenlabs-preview.mp4',fullVideo:'/optimized/elevenlabs.mp4',duration:20.216667,hasAudio:true},
 {slug:'nem-health',name:'NEM Health',category:'Explainer',poster:'/posters/nem-health-cover.webp',previewVideo:'/optimized/nem-health-preview.mp4',fullVideo:'/optimized/nem-health.mp4',duration:43.266667,hasAudio:true},
 {slug:'wetransfer',name:'WeTransfer',category:'UI animation',poster:'/posters/wetransfer-cover.webp',previewVideo:'/optimized/wetransfer-preview.mp4',fullVideo:'/optimized/wetransfer.mp4',duration:9.916667,hasAudio:true},
];
export type SiteConfig = {name:string;profession:string;available:boolean;location:string;instagram:string;instagramUsername:string;tiktok:string;tiktokUsername:string|null;whatsapp:string;whatsappDisplay:string};
export const site:SiteConfig = {name:'Drizzle',profession:'Independent Motion Designer & Video Editor',available:true,location:'Port Harcourt, Nigeria',instagram:'https://www.instagram.com/drizzlefx_/',instagramUsername:'@drizzlefx_',tiktok:'https://vt.tiktok.com/ZSGvLmD1A/',tiktokUsername:null,whatsapp:'2349064990737',whatsappDisplay:'+234 906 499 0737'};
export const whatsappMessage = "Hi Drizzle, I came across your portfolio and I'm interested in discussing a project with you.";
export const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;
