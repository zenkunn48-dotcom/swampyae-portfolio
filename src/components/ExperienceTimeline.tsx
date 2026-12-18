import { useCallback, useEffect, useState, useRef, type ReactNode } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll } from "framer-motion";
import { Briefcase, ChevronLeft, ChevronRight, ImageIcon, Target, X } from "lucide-react";
import { portfolioEase } from "@/components/PortfolioMotion";
import { useIsMobile } from "@/hooks/use-mobile";

export type ExperienceItem = {
  id: string;
  date: string;
  role: string;
  company: string;
  focus: string;
  desc: string;
  metrics: string[];
  wins: string[];
  skills: string[];
};

export const experienceTimeline: ExperienceItem[] = [
  {
    id: "grand-cherry-oo",
    date: "Oct 2025 – Present",
    role: "Digital Marketing Senior Supervisor",
    company: "Grand Cherry Oo Co., Ltd.",
    focus: "Corporate Marketing Leadership",
    desc: "Orchestrated strategic brand initiatives, handled end-to-end media buying, developed campaign proposals, and directed the corporate events lifecycle.",
    metrics: ["500% peak ROAS", "60%+ CPA reduction", "20M+ impressions"],
    wins: [
      "Directed full-lifecycle corporate campaigns across departments",
      "Owned end-to-end media buying and budget pacing",
      "Led on-ground corporate event planning to execution",
    ],
    skills: ["Media Buying", "Brand Strategy", "Event Marketing", "Team Leadership"],
  },
  {
    id: "salt-and-pixel",
    date: "May 2025 – Sep 2025",
    role: "Social Media Executive",
    company: "Salt & Pixel Digital Marketing Agency",
    focus: "Agency Ecosystem & Multi-Brand Scaling",
    desc: "Media buying, cross-brand marketing strategy, copyright claims management, asset protection, and team monitoring.",
    metrics: ["Multi-client portfolio", "Cross-brand scaling", "Asset protection"],
    wins: [
      "Scaled paid social for a diverse roster of brands",
      "Resolved copyright claims, appeals, and page reinstatements",
      "Monitored and mentored social media team output",
    ],
    skills: ["Paid Social", "Copyright Appeals", "Client Management", "Content Strategy"],
  },
  {
    id: "olor",
    date: "Jan 2025 – Apr 2025",
    role: "Digital Marketing Executive",
    company: "Olor Aromatherapy",
    focus: "E-Commerce Growth & Branding",
    desc: "Met conversion targets, analyzed consumer demographics, and deployed e-commerce branding strategies.",
    metrics: ["Sales targets hit", "Audience research", "Brand repositioning"],
    wins: [
      "Hit recurring product sales and conversion targets",
      "Mapped demographics and psychographics for targeting",
      "Built branding strategy for aromatherapy product lines",
    ],
    skills: ["E-Commerce", "Audience Insights", "Branding", "Social Commerce"],
  },
  {
    id: "willtec",
    date: "Dec 2023 – Dec 2024",
    role: "Digital Marketing Staff",
    company: "Willtec Myanmar",
    focus: "Franchise & Education Network Marketing",
    desc: "Drove digital acquisition for education services, career consulting, and the Japanese Language School franchise marketing.",
    metrics: ["Franchise funnels", "Myanmar–Japan sector", "Lead growth"],
    wins: [
      "Localized acquisition funnels for JLS franchise partners",
      "Grew brand visibility in the Myanmar–Japan education sector",
      "Supported career consulting and enrolment campaigns",
    ],
    skills: ["Lead Generation", "Franchise Marketing", "Localization", "Funnel Design"],
  },
  {
    id: "yaung-ni",
    date: "Feb 2023 – Aug 2023",
    role: "Content Writer",
    company: "Yaung Ni Mobile",
    focus: "Tech Content & Copywriting",
    desc: "Engaging tech content creation and copywriting across product launches and platform updates.",
    metrics: ["Product launch copy", "Editorial cadence"],
    wins: [
      "Wrote launch and update copy for mobile tech products",
      "Maintained a consistent publishing cadence",
    ],
    skills: ["Copywriting", "Content Planning", "Tech Writing"],
  },
];

/** Portfolio slide images attached per experience role. */
export const experienceSlidesMap: Record<string, string[]> = {
  "grand-cherry-oo": ["/slides/grand-cherry-oo-1.png"],
  "salt-and-pixel": ["/slides/salt-and-pixel-1.png"],
  olor: ["/slides/olor-1.png"],
  willtec: ["/slides/willtec-1.png"],
  "yaung-ni": [],
};

function SlideViewer({ item }: { item: ExperienceItem }) {
  const reduced = useReducedMotion();
  const slides = experienceSlidesMap[item.id] ?? [];
  const [index, setIndex] = useState(0);
  const total = slides.length;

  const go = useCallback(
    (dir: number) => setIndex((i) => (total ? (i + dir + total) % total : 0)),
    [total],
  );

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <div className="glass relative flex min-h-[180px] flex-1 items-center justify-center overflow-hidden rounded-2xl transition-all duration-300 ease-out hover:bg-card">
        {total > 0 ? (
          <AnimatePresence mode="wait">
            <motion.img
              key={slides[index]}
              src={slides[index]}
              alt={`${item.role} at ${item.company} — portfolio slide ${index + 1}`}
              loading="lazy"
              initial={{ opacity: 0, scale: reduced ? 1 : 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: reduced ? 1 : 0.96 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="max-h-[46vh] w-full object-contain"
            />
          </AnimatePresence>
        ) : (
          <div className="flex flex-col items-center gap-3 p-8 text-center">
            <span
              className="idle-breathe flex h-14 w-14 items-center justify-center rounded-2xl"
              style={{ background: "var(--primary)" }}
            >
              <ImageIcon className="h-6 w-6" style={{ color: "var(--primary-foreground)" }} />
            </span>
            <p className="text-sm font-medium">Portfolio slide pending</p>
            <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
              Attach the JPEG slide for this role in chat and it will appear here automatically.
            </p>
          </div>
        )}

        {total > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => go(-1)}
              className="glass absolute left-2 top-1/2 -translate-y-1/2 rounded-full border-border p-2 transition-all duration-300 ease-out hover:scale-110 hover:bg-card hover:border-border"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => go(1)}
              className="glass absolute right-2 top-1/2 -translate-y-1/2 rounded-full border-border p-2 transition-all duration-300 ease-out hover:scale-110 hover:bg-card hover:border-border"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}
      </div>

      {total > 1 && (
        <div className="flex items-center justify-center gap-2">
          {slides.map((s, i) => (
            <button
              key={s}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className="h-2 rounded-full transition-all"
              style={{
                width: i === index ? 22 : 8,
                background:
                  i === index
                    ? "var(--primary)"
                    : "color-mix(in oklab, var(--foreground) 25%, transparent)",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function SlidePopup({ item, onClose }: { item: ExperienceItem; onClose: () => void }) {
  const reduced = useReducedMotion();
  const slides = experienceSlidesMap[item.id] ?? [];

  return (
    <motion.div
      data-lenis-prevent className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto p-3 pt-14 sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <div
        className="absolute inset-0 bg-foreground/30 backdrop-blur-none"
        onClick={onClose}
      />
      <motion.div
        initial={{ opacity: 0, scale: reduced ? 1 : 0.96 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: reduced ? 1 : 0.96 }}
        transition={{ duration: 0.25, ease: portfolioEase }}
        className="glass-panel glow-ring relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl sm:max-h-[88vh]"
      >
        {/* Sticky header bar */}
        <div
          className="flex flex-none items-start justify-between gap-3 border-b border-border px-4 pt-4 pb-3 sm:px-6 sm:pt-6 sm:pb-4"
          style={{ background: "color-mix(in oklab, var(--card) 25%, transparent)" }}
        >
          <div className="min-w-0 pr-3">
            <h3 className="text-base font-semibold sm:text-xl">{item.role}</h3>
            <p className="mt-1 text-sm font-medium text-gradient">{item.company}</p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
            <span className="glass rounded-full px-3 py-1 text-[11px] font-medium text-muted-foreground transition-all duration-300 ease-out hover:bg-card hover:border-border">{item.date}</span>
            <span
              className="rounded-full px-3 py-1 text-[11px] font-semibold shadow-sm "
              style={{
                background: "var(--primary)",
                color: "var(--primary-foreground)",
              }}
            >
              {slides.length} slide{slides.length === 1 ? "" : "s"}
            </span>
            <button
              type="button"
              aria-label="Close portfolio preview"
              onClick={onClose}
              className="glass flex h-10 w-10 items-center justify-center rounded-full border-border transition-all duration-300 ease-out hover:scale-110 hover:bg-card hover:border-border sm:h-9 sm:w-9"
            >
              <X className="h-5 w-5 sm:h-4 sm:w-4" />
            </button>
          </div>
        </div>

        <div className="grid min-h-0 flex-1 gap-4 overflow-y-auto px-4 py-4 sm:px-6 sm:py-6 lg:grid-cols-[1.6fr_1fr]">
          <SlideViewer item={item} />

          {/* Quick context sidebar */}
          <aside className="glass flex flex-col gap-4 rounded-2xl p-4 transition-all duration-300 ease-out hover:bg-card">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Impact</p>
              <ul className="mt-2 space-y-1.5">
                {item.metrics.map((m) => (
                  <li key={m} className="flex items-center gap-2 text-sm font-semibold">
                    <Target className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--cyan)" }} />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Key wins</p>
              <ul className="mt-2 space-y-2">
                {item.wins.map((w) => (
                  <li key={w} className="text-xs leading-relaxed text-muted-foreground">• {w}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Skills</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {item.skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-border bg-card px-2.5 py-1 text-[11px] font-medium backdrop-blur-none transition-all duration-300 ease-out hover:bg-card hover:border-border"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </motion.div>
    </motion.div>
  );
}

function TimelineEntry({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const entered = useInView(ref, { once: true, amount: 0.2 });
  return <div ref={ref} data-motion-reveal className="relative pl-12 sm:pl-16">
    <div aria-hidden="true" className="journey-dot absolute left-4 top-6 h-4 w-4 -translate-x-1/2 overflow-hidden rounded-full sm:left-6">
      <motion.span className="journey-dot-fill" initial={{ opacity: 0 }} animate={{ opacity: entered ? 1 : 0 }} transition={{ duration: 0.6, ease: portfolioEase }} />
    </div>
    {children}
  </div>;
}

export function ExperienceTimeline() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const isMobile = useIsMobile();
  const timelineRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 80%", "end 70%"] });

  const active = experienceTimeline.find((e) => e.id === activeId) ?? null;

  const open = (id: string) => setActiveId(id);
  const close = () => setActiveId(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActiveId(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!activeId) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [activeId]);

  return (
    <div ref={timelineRef} className="relative mt-12">
      <motion.div aria-hidden="true" className="absolute left-4 top-0 bottom-0 w-px sm:left-6" style={{ background: "var(--border)", scaleY: reduced ? 1 : scrollYProgress, transformOrigin: "top" }} />

      <div className="flex flex-col gap-8">
        {experienceTimeline.map((e, i) => {
          const primary = i === 0;
          const count = (experienceSlidesMap[e.id] ?? []).length;
          const hasSlides = count > 0;
          return (
            <TimelineEntry key={e.id}>
              <motion.button
                type="button"
                disabled={!hasSlides}
                aria-haspopup={hasSlides ? "dialog" : undefined}
                onClick={() => hasSlides && open(e.id)}
                data-motion-card
                className={`glass gradient-border group relative w-full overflow-hidden rounded-3xl p-6 text-left transition-all duration-300 ease-out hover:bg-card hover:border-border sm:p-7 ${hasSlides ? "glow-hover cursor-pointer" : "cursor-default"} ${primary ? "glow-ring" : ""}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-semibold sm:text-xl">{e.role}</h3>
                      {primary && (
                        <span
                          className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                          style={{
                            background: "var(--primary)",
                            color: "var(--primary-foreground)",
                          }}
                        >
                          Current Role
                        </span>
                      )}
                    </div>
                    <div className="mt-1.5 flex items-center gap-2 text-sm font-medium text-gradient">
                      <Briefcase className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--cyan)" }} /> {e.company}
                    </div>
                  </div>
                  <span className="glass shrink-0 rounded-full px-3 py-1 text-xs font-medium text-muted-foreground transition-all duration-300 ease-out hover:bg-card hover:border-border">{e.date}</span>
                </div>

                <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: "var(--cyan)" }}>
                  {e.focus}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{e.desc}</p>

                {hasSlides && (
                  <p className="mt-4 text-xs font-medium text-muted-foreground">
                    {isMobile ? "Tap" : "Click"} to view {count} portfolio slide{count === 1 ? "" : "s"}
                  </p>
                )}

                <div
                  className="pointer-events-none absolute -right-16 -bottom-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-60"
                  style={{ background: "radial-gradient(closest-side, var(--cyan), transparent)" }}
                />
              </motion.button>
            </TimelineEntry>
          );
        })}
      </div>

      <AnimatePresence>
        {active && <SlidePopup key={active.id} item={active} onClose={close} />}
      </AnimatePresence>
    </div>
  );
}
