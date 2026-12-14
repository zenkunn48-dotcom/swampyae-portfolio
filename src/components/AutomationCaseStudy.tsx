import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  Code,
  GitFork,
  Globe,
  Image,
  LayoutTemplate,
  MousePointer2,
  Send,
  ShieldCheck,
  Sparkles,
  Table,
  Type,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';

type FlowNode = {
  id: number;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  tooltip: string;
  highlighted?: boolean;
  x: number;
  y: number;
};

const positions = [
  { x: 24, y: 48 },
  { x: 218, y: 48 },
  { x: 412, y: 48 },
  { x: 606, y: 48 },
  { x: 800, y: 48 },
  { x: 994, y: 48 },
  { x: 994, y: 218 },
  { x: 800, y: 218 },
  { x: 606, y: 218 },
  { x: 412, y: 218 },
  { x: 218, y: 218 },
];

const nodeDetails: Array<Omit<FlowNode, 'x' | 'y'>> = [
  { id: 1, title: 'Trigger', subtitle: 'Telegram /post · daily', icon: Send, tooltip: 'Starts the workflow from one Telegram command or a daily schedule.' },
  { id: 2, title: 'Google Sheets', subtitle: "Today's topic", icon: Table, tooltip: 'Selects the next planned content topic from the content calendar.' },
  { id: 3, title: 'AI Agent', subtitle: 'Caption + headline', icon: Sparkles, tooltip: 'Writes the branded Facebook caption and campaign headline.', highlighted: true },
  { id: 4, title: 'Code', subtitle: 'Build image prompt', icon: Code, tooltip: 'Turns the topic and brand direction into a structured image prompt.' },
  { id: 5, title: 'Image AI', subtitle: 'Hero image 4:5', icon: Image, tooltip: 'Generates a campaign hero image in the required portrait ratio.', highlighted: true },
  { id: 6, title: 'Code', subtitle: 'Myanmar font encode', icon: Type, tooltip: 'Prepares Myanmar copy for reliable rendering in the final design.' },
  { id: 7, title: 'Template', subtitle: 'Compose 1080×1350', icon: LayoutTemplate, tooltip: 'Places the copy and hero image into the branded post template.' },
  { id: 8, title: 'Telegram', subtitle: 'Preview + buttons', icon: Send, tooltip: 'Sends the composed post back to Telegram for human review.' },
  { id: 9, title: 'Switch', subtitle: 'Approve · Edit · Redo', icon: GitFork, tooltip: 'Routes the reviewer’s choice to publishing, editing, or image regeneration.', highlighted: true },
  { id: 10, title: 'Facebook', subtitle: 'Publish post', icon: Globe, tooltip: 'Publishes the approved caption and design to the Apex Lab page.' },
  { id: 11, title: 'Google Sheets', subtitle: 'Log + learn', icon: Table, tooltip: 'Logs the published post and preserves feedback for future content.' },
];

const nodes: FlowNode[] = nodeDetails.map((node, index) => ({ ...node, ...positions[index]! }));
const pulseX = [99, 293, 487, 681, 875, 1069, 1069, 875, 681, 487, 293];
const pulseY = [90, 90, 90, 90, 90, 90, 260, 260, 260, 260, 260];
const pulseTimes = nodes.map((_, index) => index / (nodes.length - 1));
const pulseOpacity = nodes.map((_, index) => index === 0 || index === nodes.length - 1 ? 0 : 1);
const mobilePulseY = nodes.map((_, index) => index * 96);
const INPUT_MESSAGE = '/post T1 | Content တွေ လမ်းပျောက်နေပြီလား?';

function PulseFlash({ index, active, reducedMotion }: { index: number; active: boolean; reducedMotion: boolean }) {
  if (!active || reducedMotion) return null;
  return (
    <motion.span
      aria-hidden="true"
      className="case-node-flash"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 0] }}
      transition={{ duration: 6, delay: 2.6 + index * 0.6, times: [0, 0.035, 0.15], repeat: Infinity, repeatDelay: 0 }}
    />
  );
}

function NodeCard({ node, index, active, reducedMotion, mobile = false }: { node: FlowNode; index: number; active: boolean; reducedMotion: boolean; mobile?: boolean }) {
  const Icon = node.icon;
  return (
    <motion.div
      tabIndex={0}
      className={cn('case-flow-node group', node.highlighted && 'is-highlighted', mobile && 'case-flow-node-mobile')}
      style={mobile ? undefined : { left: node.x, top: node.y }}
      initial={reducedMotion ? false : { opacity: 0, scale: 0.9 }}
      animate={active ? { opacity: 1, scale: 1 } : undefined}
      transition={{ duration: reducedMotion ? 0 : 0.35, delay: reducedMotion ? 0 : 0.15 + index * 0.12 }}
      whileHover={reducedMotion ? undefined : { y: -4 }}
      aria-label={`${node.title}: ${node.subtitle}. ${node.tooltip}`}
    >
      <PulseFlash index={index} active={active} reducedMotion={reducedMotion} />
      <span className="case-node-icon"><Icon size={18} aria-hidden="true" /></span>
      <span className="min-w-0">
        <span className="case-node-title">{node.title}</span>
        <span className="case-node-subtitle">{node.subtitle}</span>
      </span>
      <span role="tooltip" className="case-node-tooltip">{node.tooltip}</span>
    </motion.div>
  );
}

function WorkflowCanvas({ active, reducedMotion }: { active: boolean; reducedMotion: boolean }) {
  return (
    <div className="case-window">
      <div className="case-window-bar">
        <div className="case-traffic" aria-hidden="true"><span /><span /><span /></div>
        <p>n8n · Workflow — Apex Lab Content Automation</p>
        <span className="case-active"><span className="case-active-dot" /> Active</span>
      </div>

      <div className="case-canvas-scroll">
        <div className="case-canvas" aria-label="Apex Lab content automation workflow">
          <svg className="case-connectors" viewBox="0 0 1160 400" aria-hidden="true">
            <motion.path
              d="M 99 90 H 1069 V 260 H 293"
              className="case-main-wire"
              initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
              animate={active ? { pathLength: 1, opacity: 1 } : undefined}
              transition={{ duration: reducedMotion ? 0 : 1.2, delay: reducedMotion ? 0 : 1.45 }}
            />
            <motion.path
              d="M 681 218 C 681 170, 560 180, 487 132"
              className="case-loop-wire"
              initial={reducedMotion ? false : { pathLength: 0, opacity: 0, strokeDashoffset: 0 }}
              animate={active ? { pathLength: 1, opacity: 1, strokeDashoffset: reducedMotion ? 0 : -36 } : undefined}
              transition={reducedMotion ? { duration: 0 } : { pathLength: { duration: 0.7, delay: 2.5 }, opacity: { duration: 0.2, delay: 2.5 }, strokeDashoffset: { duration: 0.8, delay: 7.1 } }}
            />
            <motion.path
              d="M 681 218 C 720 170, 875 180, 875 132"
              className="case-loop-wire"
              initial={reducedMotion ? false : { pathLength: 0, opacity: 0, strokeDashoffset: 0 }}
              animate={active ? { pathLength: 1, opacity: 1, strokeDashoffset: reducedMotion ? 0 : -36 } : undefined}
              transition={reducedMotion ? { duration: 0 } : { pathLength: { duration: 0.7, delay: 2.5 }, opacity: { duration: 0.2, delay: 2.5 }, strokeDashoffset: { duration: 0.8, delay: 7.1 } }}
            />
            {active && !reducedMotion && (
              <motion.circle
                r="5"
                className="case-data-pulse"
                initial={{ cx: 99, cy: 90, opacity: 0 }}
                animate={{ cx: pulseX, cy: pulseY, opacity: pulseOpacity }}
                transition={{ duration: 6, delay: 2.6, times: pulseTimes, repeat: Infinity, ease: 'linear' }}
              />
            )}
          </svg>
          <span className="case-wire-label case-edit-label">edit</span>
          <span className="case-wire-label case-redo-label">redo</span>
          <span className="case-wire-label case-approve-label">approve →</span>
          {nodes.map((node, index) => <NodeCard key={node.id} node={node} index={index} active={active} reducedMotion={reducedMotion} />)}
          <div className="case-approval-note"><ShieldCheck size={16} aria-hidden="true" /> Nothing goes live without an Approve tap</div>
        </div>
      </div>

      <div className="case-mobile-canvas" aria-label="Apex Lab content automation workflow">
        <span className="case-mobile-line" aria-hidden="true" />
        {active && !reducedMotion && (
          <motion.span
            className="case-mobile-pulse"
            aria-hidden="true"
            initial={{ y: 0, opacity: 0 }}
            animate={{ y: mobilePulseY, opacity: pulseOpacity }}
            transition={{ duration: 6, delay: 2.6, repeat: Infinity, ease: 'linear', times: pulseTimes }}
          />
        )}
        {nodes.map((node, index) => <NodeCard key={node.id} node={node} index={index} active={active} reducedMotion={reducedMotion} mobile />)}
        <div className="case-approval-note case-mobile-note"><ShieldCheck size={16} aria-hidden="true" /> Nothing goes live without an Approve tap</div>
      </div>
    </div>
  );
}

function TypingMessage({ reducedMotion }: { reducedMotion: boolean }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [length, setLength] = useState(reducedMotion ? INPUT_MESSAGE.length : 0);

  useEffect(() => {
    if (reducedMotion) {
      setLength(INPUT_MESSAGE.length);
      return;
    }
    if (!inView) return;
    let current = 0;
    const timer = window.setInterval(() => {
      current += 1;
      setLength(current);
      if (current >= INPUT_MESSAGE.length) window.clearInterval(timer);
    }, 38);
    return () => window.clearInterval(timer);
  }, [inView, reducedMotion]);

  return <p ref={ref} className="case-myanmar case-chat-message">{INPUT_MESSAGE.slice(0, length)}<span className="case-type-caret" aria-hidden="true" /></p>;
}

function StepCards({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div className="mt-6 grid gap-5 lg:grid-cols-3">
      <motion.article
        className="case-step-card"
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: reducedMotion ? 0 : 0.5 }}
      >
        <div className="case-step-heading"><span>1</span><h3>INPUT · ONE MESSAGE</h3></div>
        <div className="case-chat-bubble">
          <TypingMessage reducedMotion={reducedMotion} />
        </div>
        <p className="case-step-caption">Sent to the Apex Lab bot</p>
      </motion.article>

      <motion.article
        className="case-step-card"
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.15 }}
      >
        <div className="case-step-heading"><span>2</span><h3>TELEGRAM PREVIEW</h3></div>
        <div className="case-preview-layout">
          <img src="/automation/preview.jpg" alt="Placeholder for an Apex Lab generated post preview" width={640} height={800} loading="lazy" />
          <div className="case-preview-actions">
            <div className="case-approve-wrap">
              <button type="button" className="case-approve">Approve</button>
              {!reducedMotion && <motion.span className="case-tap-ripple" animate={{ scale: [0.4, 1.8], opacity: [0.65, 0] }} transition={{ duration: 1, repeat: Infinity, repeatDelay: 3 }} aria-hidden="true" />}
              {!reducedMotion && <MousePointer2 className="case-cursor" size={22} fill="currentColor" aria-hidden="true" />}
            </div>
            <button type="button">Edit caption</button>
            <button type="button">Redo image</button>
          </div>
        </div>
      </motion.article>

      <motion.article
        className="case-step-card"
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.3 }}
      >
        <div className="case-step-heading"><span>3</span><h3>OUTPUT · ON FACEBOOK</h3></div>
        <div className="case-output-grid">
          {[1, 2, 3, 4].map((number, index) => (
            <motion.img
              key={number}
              src={`/automation/out-${number}.jpg`}
              alt={`Placeholder ${number} for an Apex Lab published Facebook design`}
              width={640}
              height={800}
              loading="lazy"
              initial={reducedMotion ? false : { opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: reducedMotion ? 0 : 0.4, delay: reducedMotion ? 0 : 0.3 + index * 0.12 }}
            />
          ))}
        </div>
        <p className="case-step-caption">Branded caption + design, posted to the Apex Lab page and logged.</p>
      </motion.article>
    </div>
  );
}

export function AutomationCaseStudy() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.08 });
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <section ref={sectionRef} id="automation" className="automation-case py-12 sm:py-20" aria-labelledby="automation-case-heading">
      <div className="mb-8 max-w-4xl">
        <span className="case-eyebrow">AUTOMATION CASE · BUILT WITH n8n</span>
        <h2 id="automation-case-heading" className="mt-3 text-3xl font-bold sm:text-4xl">Apex Lab — <span className="case-title-accent">AI Content Automation</span></h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">One topic in Telegram becomes a branded Facebook post: AI writes the caption, makes the hero image and composes the design, then waits for approval before posting.</p>
      </div>
      <WorkflowCanvas active={inView} reducedMotion={reducedMotion} />
      <StepCards reducedMotion={reducedMotion} />
    </section>
  );
}
