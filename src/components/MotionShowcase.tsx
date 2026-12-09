import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import posterAsset from '@/assets/showreel-poster.jpg.asset.json';
import { vimeoEmbedUrl } from '@/lib/vimeo';

const SHOWREEL_URL = 'https://vimeo.com/share/bb974d24-383e-4625-95f4-4f8fca1f3d31';
// Retrieved from Vimeo oEmbed for the canonical video behind the share link.
const SHOWREEL_POSTER = posterAsset.url;
const tools = ['After Effects', 'Premiere Pro', 'Freepik AI', 'CapCut'];

export function MotionShowcase() {
  const [playing, setPlaying] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const reducedMotion = useReducedMotion();
  const embed = vimeoEmbedUrl(SHOWREEL_URL);

  return (
    <section id="motion" className="py-12 sm:py-20" aria-labelledby="motion-heading">
      <div className="max-w-2xl">
        <span className="glass inline-flex rounded-full px-3 py-1 text-[11px] font-semibold uppercase text-cyan">MOTION PORTFOLIO</span>
        <h2 id="motion-heading" className="mt-4 text-3xl font-bold sm:text-4xl">Motion <span className="text-gradient">Showcase</span></h2>
        <p className="mt-3 text-base text-muted-foreground">A showreel of brand films, social video ads, and AI-assisted motion content crafted to stop the scroll and drive results.</p>
      </div>
      <motion.div
        data-build-card
        data-build-label="Motion Showcase"
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6 }}
        className="motion-player glass gradient-border relative mx-auto mt-10 aspect-video w-full max-w-[1100px] rounded-2xl"
      >
        {playing && embed ? (
          <iframe src={embed} title="Aung Swam Pyae motion portfolio showreel" className="absolute inset-0 h-full w-full rounded-2xl border-0" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
        ) : (
          <div className="motion-poster absolute inset-0 overflow-hidden rounded-2xl">
            {!posterFailed && <img src={SHOWREEL_POSTER} alt="Aung Swam Pyae motion showreel poster" loading="lazy" width={1280} height={720} className="absolute inset-0 h-full w-full object-cover" onError={() => setPosterFailed(true)} />}
            <span className="motion-showreel-badge absolute left-4 top-4 rounded-md border border-border px-3 py-1.5 font-mono text-[10px] backdrop-blur-xl sm:left-6 sm:top-6">SHOWREEL</span>
            <div className="absolute inset-0 flex items-center justify-center">
              <Button variant="ghost" size="icon" aria-label="Play motion showreel" disabled={!embed} onClick={() => setPlaying(true)} className="motion-play h-16 w-16 rounded-full sm:h-20 sm:w-20">
                <Play className="ml-1 size-6 fill-current sm:size-7" aria-hidden="true" />
              </Button>
            </div>
          </div>
        )}
      </motion.div>
      <ul className="mx-auto mt-5 flex max-w-[1100px] flex-wrap justify-center gap-2" aria-label="Motion production tools">
        {tools.map(tool => <li key={tool} className="glass rounded-md px-3 py-1.5 font-mono text-[11px] text-muted-foreground">{tool}</li>)}
      </ul>
    </section>
  );
}