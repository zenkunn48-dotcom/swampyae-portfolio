import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import posterAsset from '@/assets/motion-showreel-cover.png.asset.json';
import fallbackPosterAsset from '@/assets/motion-showreel-thumbnail.png.asset.json';
import { vimeoEmbedUrl } from '@/lib/vimeo';

const SHOWREEL_URL = 'https://vimeo.com/share/bb974d24-383e-4625-95f4-4f8fca1f3d31';
// Custom showreel thumbnail supplied by the portfolio owner.
const SHOWREEL_POSTER = posterAsset.url;

export function MotionShowcase() {
  const [playing, setPlaying] = useState(false);
  const [posterSource, setPosterSource] = useState(SHOWREEL_POSTER);
  const posterRef = useRef<HTMLImageElement>(null);
  const reducedMotion = useReducedMotion();
  const embed = vimeoEmbedUrl(SHOWREEL_URL);

  useEffect(() => {
    const image = posterRef.current;
    // An eager SSR image can fail before React attaches its error handler.
    if (image?.complete && image.naturalWidth === 0) {
      setPosterSource(fallbackPosterAsset.url);
    }
  }, []);

  return (
    <section id="motion" className="py-12 sm:py-20" aria-labelledby="motion-heading">
      <div className="max-w-[1100px]">
        <span className="glass inline-flex rounded-full px-3 py-1 text-[11px] font-semibold uppercase text-cyan">MOTION PORTFOLIO</span>
        <h2 id="motion-heading" className="mt-4 text-3xl font-bold sm:text-4xl">Motion <span className="text-gradient">Showcase</span></h2>
        <p className="mt-2 mb-6 font-sans text-sm leading-relaxed text-muted-foreground sm:text-base">Where strategic planning, paid media execution, data-backed performance, and creative craft come together in motion—capturing key career milestones and high-converting brand campaigns.</p>
      </div>
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6 }}
        className="motion-player glass gradient-border relative mx-auto aspect-video w-full max-w-[1100px] rounded-2xl"
      >
        {playing && embed ? (
          <iframe src={embed} title="Aung Swam Pyae motion portfolio showreel" className="absolute inset-0 h-full w-full rounded-2xl border-0" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
        ) : (
          <div className="motion-poster group absolute inset-0 overflow-hidden rounded-2xl">
            <img ref={posterRef} src={posterSource} alt="Aung Swam Pyae motion showreel poster" loading="eager" decoding="async" width={1920} height={1080} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.02] motion-safe:group-focus-within:scale-[1.02]" onError={() => { if (posterSource !== fallbackPosterAsset.url) setPosterSource(fallbackPosterAsset.url); }} />
            <span className="motion-showreel-badge absolute left-4 top-4 rounded-md border border-border px-3 py-1.5 font-mono text-[10px] backdrop-blur-xl sm:left-6 sm:top-6">SHOWREEL</span>
              <Button variant="ghost" aria-label="Play motion showreel" disabled={!embed} onClick={() => setPlaying(true)} className="absolute inset-0 h-full w-full rounded-2xl p-0 hover:bg-transparent">
                <span className="motion-play flex h-16 w-16 items-center justify-center rounded-full sm:h-20 sm:w-20">
                <Play className="ml-1 size-6 fill-current sm:size-7" aria-hidden="true" />
                </span>
              </Button>
          </div>
        )}
      </motion.div>
    </section>
  );
}