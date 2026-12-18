import { useEffect, useRef, useState, type RefObject } from 'react';
import { animate, motion, useInView, useReducedMotion, useScroll } from 'framer-motion';

export const portfolioEase = [0.22, 1, 0.36, 1] as const;

/** Preserve the supplied formatting, including currency, decimals and suffixes. */
export function MetricCount({ value, active, duration = 1.5 }: { value: string; active?: boolean; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const entered = useInView(ref, { once: true, amount: 0.2 });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const completed = useRef(false);
  useEffect(() => {
    if (!(active ?? entered) || completed.current) return;
    if (reduced) { completed.current = true; setDisplay(value); return; }
    const match = value.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
    if (!match) { completed.current = true; return; }
    const prefix = match[1] ?? '';
    const number = match[2] ?? '0';
    const suffix = match[3] ?? '';
    const decimals = (number.split('.')[1] ?? '').length;
    const controls = animate(0, Number(number), {
      duration, ease: portfolioEase,
      onUpdate: current => setDisplay(prefix + current.toFixed(decimals) + suffix),
      onComplete: () => { completed.current = true; setDisplay(value); },
    });
    return () => controls.stop();
  }, [active, entered, reduced, value, duration]);
  return <span ref={ref} aria-label={value}><span aria-hidden="true">{reduced ? value : display}</span></span>;
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.div aria-hidden="true" className="portfolio-scroll-progress" style={{ scaleX: scrollYProgress }} />;
}

/** One reveal sequence per section; effects never alter its markup or typography. */
export function usePortfolioMotion(root: RefObject<HTMLDivElement | null>) {
  const reduced = useReducedMotion();
  useEffect(() => {
    const page = root.current;
    if (!page) return;
    const controls: Array<{ stop: () => void }> = [];
    const sections = Array.from(page.querySelectorAll<HTMLElement>('main > section, main > footer'));
    const groups = new Map<Element, HTMLElement[]>();
    const finished = new Set<Element>();
    for (const section of sections) {
      const targets = Array.from(section.querySelectorAll<HTMLElement>('[data-motion-reveal]'));
      groups.set(section, targets);
      for (const target of targets) {
        target.style.opacity = '0';
        if (!reduced) target.style.transform = 'translateY(24px)';
      }
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting || finished.has(entry.target)) continue;
        finished.add(entry.target);
        observer.unobserve(entry.target);
        (groups.get(entry.target) ?? []).forEach((target, index) => {
          controls.push(animate(target, { opacity: [0, 1], y: reduced ? [0, 0] : [24, 0] }, {
            duration: 0.6, delay: index * 0.08, ease: portfolioEase,
            onComplete: () => { target.style.removeProperty('transform'); target.style.removeProperty('opacity'); },
          }));
        });
      }
    }, { threshold: 0.2 });
    sections.forEach(section => observer.observe(section));
    return () => {
      observer.disconnect();
      controls.forEach(control => control.stop());
      groups.forEach(targets => targets.forEach(target => {
        target.style.removeProperty('transform'); target.style.removeProperty('opacity');
      }));
    };
  }, [root, reduced]);

  useEffect(() => {
    const page = root.current;
    if (!page || reduced) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;
    void import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({
        autoRaf: true, duration: 1.05, smoothWheel: true,
        anchors: { offset: -100 },
        prevent: node => Boolean(node.closest('.case-canvas-scroll, [data-lenis-prevent]')),
      });
      document.documentElement.classList.add('portfolio-smooth');
      const navigate = (event: Event) => {
        const id = (event as CustomEvent<string>).detail;
        const target = document.getElementById(id);
        if (target) lenis.scrollTo(target, { offset: -100 });
      };
      const lockObserver = new MutationObserver(() => {
        if (document.body.style.overflow === 'hidden') lenis.stop();
        else lenis.start();
      });
      lockObserver.observe(document.body, { attributes: true, attributeFilter: ['style'] });
      window.addEventListener('portfolio:navigate', navigate);
      dispose = () => {
        window.removeEventListener('portfolio:navigate', navigate);
        lockObserver.disconnect(); lenis.destroy();
        document.documentElement.classList.remove('portfolio-smooth');
      };
    });
    return () => { cancelled = true; dispose?.(); };
  }, [root, reduced]);

  useEffect(() => {
    const page = root.current;
    if (!page) return;
    const disposers: Array<() => void> = [];
    const animations = new Map<Element, { stop: () => void }>();
    page.querySelectorAll<HTMLElement>('[data-motion-card]').forEach(card => {
      const images = Array.from(card.querySelectorAll<HTMLImageElement>('img'));
      const run = (target: HTMLElement, values: { y?: number; scale?: number }) => {
        animations.get(target)?.stop();
        animations.set(target, animate(target, values, { duration: 0.25, ease: portfolioEase }));
      };
      const enter = () => {
        if (reduced) return;
        run(card, { y: -4 }); images.forEach(image => run(image, { scale: 1.04 }));
      };
      const leave = () => {
        if (reduced) return;
        run(card, { y: 0 }); images.forEach(image => run(image, { scale: 1 }));
      };
      card.addEventListener('pointerenter', enter); card.addEventListener('pointerleave', leave);
      card.addEventListener('focusin', enter); card.addEventListener('focusout', leave);
      disposers.push(() => {
        card.removeEventListener('pointerenter', enter); card.removeEventListener('pointerleave', leave);
        card.removeEventListener('focusin', enter); card.removeEventListener('focusout', leave);
      });
    });
    return () => { disposers.forEach(dispose => dispose()); animations.forEach(control => control.stop()); };
  }, [root, reduced]);
}
