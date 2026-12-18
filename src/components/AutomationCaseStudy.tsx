import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  Code,
  GitFork,
  Globe,
  Image,
  LayoutTemplate,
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
    <div data-motion-reveal data-motion-card className="case-window">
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

export function AutomationCaseStudy() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.2 });
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <section ref={sectionRef} id="automation" className="automation-case py-12 sm:py-20" aria-labelledby="automation-case-heading">
      <div className="mb-8 max-w-4xl">
        <span data-motion-reveal className="case-eyebrow">AUTOMATION CASE · BUILT WITH n8n</span>
        <h2 data-motion-reveal id="automation-case-heading" className="mt-3 text-3xl font-bold sm:text-4xl">Apex Lab — <span className="case-title-accent">AI Content Automation</span></h2>
        <p data-motion-reveal className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">One topic in Telegram becomes a branded Facebook post: AI writes the caption, makes the hero image and composes the design, then waits for approval before posting.</p>
      </div>
      <WorkflowCanvas active={inView} reducedMotion={reducedMotion} />
    </section>
  );
}
