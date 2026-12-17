import { ArrowRight, Sparkles, TrendingUp } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { portfolioEase } from "@/components/PortfolioMotion";
import { Button } from "@/components/ui/button";

export function EditorialHero() {
  const reduced = useReducedMotion();
  return (
    <div className="editorial-scene">
      <div className="editorial-topline">
        <span className="editorial-availability"><span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald" />Available for Management and Strategic Roles</span>
      </div>
      <h1 className="editorial-name" aria-label="AUNG SWAM PYAE">
        {["AUNG", "SWAM PYAE"].map((word, row) => (
          <span key={word} className="hero-name-mask" aria-hidden="true">
            {Array.from(word).map((letter, index) => <motion.i key={index} className="hero-name-letter" initial={{ opacity: 0, y: reduced ? 0 : "110%" }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: (index + (row === 0 ? 0 : 4)) * 0.04, ease: portfolioEase }}>{letter === " " ? "\u00a0" : letter}</motion.i>)}
          </span>
        ))}
      </h1>
      <div className="editorial-portrait">
        <motion.img initial={{ opacity: 0, scale: reduced ? 1 : 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: portfolioEase }} src="/profile.jpg" alt="Aung Swam Pyae" width={1920} height={1920} fetchPriority="high" />
      </div>
      <motion.div className="editorial-badge editorial-badge-roi" animate={reduced ? { opacity: 1 } : { y: [-6, 6, -6] }} transition={{ duration: 4, ease: "easeInOut", repeat: reduced ? 0 : Infinity }}><Sparkles className="h-4 w-4 text-cyan" />ROI Focused</motion.div>
      <motion.div className="editorial-badge editorial-badge-growth" animate={reduced ? { opacity: 1 } : { y: [6, -6, 6] }} transition={{ duration: 4, ease: "easeInOut", repeat: reduced ? 0 : Infinity }}><TrendingUp className="h-4 w-4 text-emerald" />Data-Driven Growth</motion.div>
      <p className="editorial-role text-center mx-auto whitespace-nowrap">Digital Marketing Senior Supervisor</p>
      <div className="editorial-bottomline">
        <div className="editorial-expertise">
          <p className="text-xs text-muted-foreground">Nearly 4 years of hands-on experience</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {["Media Buying", "Growth Strategy", "Brand Activations", "Marketing Strategies", "AI & Automation Strategist", "SEO", "SEM Strategies"].map(tag => <span key={tag} className="editorial-tag">{tag}</span>)}
          </div>
        </div>
        <Button asChild variant="outline" className="editorial-action group">
          <a href="#experience">Explore Portfolio <ArrowRight className="transition-transform group-hover:translate-x-1" /></a>
        </Button>
      </div>
    </div>
  );
}