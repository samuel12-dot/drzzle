# Drizzle portfolio

Install with `npm install`, run `npm run dev`, and visit http://localhost:3000. Run `npm run build` then `npm start` to check the production build. Import the project into Vercel when publication is approved.

Contact information is centralized in the typed `site` configuration in `src/data/projects.ts`. Update the location, availability, verified social links and WhatsApp digits there. The WhatsApp URL and prefilled message are generated from that configuration. TikTok displays “View profile” until the short-link destination and handle are verified. There is currently no professional email configured.

Project titles, categories, full-video paths, preview paths and covers also live in `src/data/projects.ts`; Playground projects are in `src/data/playground.ts`. Full H.264/AAC MP4s and muted previews are in `public/optimized`, and cover artwork is in `public/posters`. Keep source audio in full playback files. The supplied original files remain outside the project in Downloads. The media audit is in `reports/media-audit.md`.

The reel file is `public/optimized/showreel-audio.mp4`. Chapter start and end times live in `src/data/showreel.ts` and must match the actual edit. Review the audio edit before publication. Replace a cover by updating its path in the project data.

Development output uses `.next-dev`; production output uses `.next`. This prevents a running development server from overwriting production chunks. Restart an existing development server after changing `next.config.ts`.

Regenerate the timeline preview sprite after changing the 16-second showreel with `./scripts/generate-reel-sprite.sh` (requires FFmpeg). The current sprite uses six frames per second in an 8-by-12 grid; update the frame metadata and chapter timings if the edit length changes. Shared motion durations and easing are in `src/lib/motion.ts`.
