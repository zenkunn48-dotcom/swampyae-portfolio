import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  Bot,
  CalendarDays,
  Check,
  CircleCheck,
  LayoutDashboard,
  LockKeyhole,
  Palette,
  Users,
  type LucideIcon,
} from 'lucide-react';

const highlights = [
  'AI content planning and caption writing in the brand voice',
  'Automatic branded post designs with Myanmar typography',
  'Approval through Telegram on mobile',
  'Team access, with each member approved by the owner',
];

const sidebarItems: Array<{ label: string; icon: LucideIcon; active?: boolean }> = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Content plan', icon: CalendarDays },
  { label: 'Designs', icon: Palette },
  { label: 'Approvals', icon: CircleCheck, active: true },
  { label: 'Team', icon: Users },
];

const weekPosts = [
  { image: '/images/creative-studio/week-1.jpg', status: 'Posted' },
  { image: '/images/creative-studio/week-2.jpg', status: 'Posted' },
  { image: '/images/creative-studio/week-3.jpg', status: 'Scheduled' },
  { image: '/images/creative-studio/week-4.jpg', status: 'Scheduled' },
];

export function CreativeStudioCaseStudy() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const reducedMotion = useReducedMotion() ?? false;
  const [approved, setApproved] = useState(false);
  const showApproved = approved || reducedMotion;

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion) {
      setApproved(true);
      return;
    }
    const timeout = window.setTimeout(() => setApproved(true), 2400);
    return () => window.clearTimeout(timeout);
  }, [inView, reducedMotion]);

  return (
    <section ref={sectionRef} id="creative-studio" className="creative-studio-case py-12 sm:py-20" aria-labelledby="creative-studio-heading">
      <div className="creative-studio-layout">
        <div className="creative-studio-copy">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: reducedMotion ? 0 : 0.5 }}
          >
            <span className="studio-eyebrow">CASE STUDY · AI CONTENT AUTOMATION WEB APP</span>
            <h2 id="creative-studio-heading" className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              Apex Lab <span className="studio-title-accent">Creative Studio</span>
            </h2>
          </motion.div>

          <motion.div
            className="studio-copy-block"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.12 }}
          >
            <h3>PROBLEM</h3>
            <p>Publishing on-brand Facebook content every day took hours of manual writing, design and approval work.</p>
          </motion.div>

          <motion.div
            className="studio-copy-block"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.2 }}
          >
            <h3>SOLUTION</h3>
            <p>A private web app that runs the whole content process automatically. It plans topics, writes Myanmar captions, creates branded designs, and sends each finished post to the owner's phone for one-tap approval.</p>
          </motion.div>

          <div className="studio-highlights">
            <h3>HIGHLIGHTS</h3>
            <ul>
              {highlights.map((highlight, index) => (
                <motion.li
                  key={highlight}
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={inView ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: reducedMotion ? 0 : 0.4, delay: reducedMotion ? 0 : 0.3 + index * 0.09 }}
                >
                  <span className="studio-check"><Check size={14} strokeWidth={3} aria-hidden="true" /></span>
                  <span>{highlight}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        <div className="studio-visual" role="group" aria-label="Apex Lab Creative Studio dashboard and mobile approval preview">
          <motion.div
            className="studio-browser"
            initial={reducedMotion ? false : { opacity: 0, x: 48 }}
            animate={inView ? { opacity: 1, x: 0 } : undefined}
            transition={{ duration: reducedMotion ? 0 : 0.65, delay: reducedMotion ? 0 : 0.18 }}
          >
            <div className="studio-browser-bar">
              <div className="studio-browser-dots" aria-hidden="true"><span /><span /><span /></div>
              <div className="studio-url"><LockKeyhole size={10} aria-hidden="true" /><span>apexlabcreativehub.lovable.app</span></div>
            </div>
            <div className="studio-app-shell">
              <aside className="studio-sidebar" aria-label="Creative Studio preview navigation">
                <div className="studio-brand">
                  <span className="studio-brand-mark">A</span>
                  <span><strong>APEX LAB</strong><small>Creative Studio</small></span>
                </div>
                <div className="studio-nav">
                  {sidebarItems.map(item => (
                    <span key={item.label} className={item.active ? 'is-active' : undefined}>
                      <item.icon size={13} aria-hidden="true" />
                      <span>{item.label}</span>
                    </span>
                  ))}
                </div>
              </aside>

              <div className="studio-dashboard">
                <div className="studio-dashboard-heading">
                  <h3>Today's post</h3>
                  <motion.span
                    key={showApproved ? 'approved' : 'waiting'}
                    className={showApproved ? 'studio-status is-approved' : 'studio-status'}
                    initial={reducedMotion ? false : { opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.25 }}
                    aria-live="polite"
                  >
                    {showApproved ? 'Approved ✓' : 'Waiting for approval'}
                  </motion.span>
                </div>

                <div className="studio-post-card">
                  <img src="/images/creative-studio/post.jpg" alt="Apex Lab daily content placeholder" width={640} height={800} loading="lazy" />
                  <div className="studio-post-copy">
                    <h4 className="case-myanmar">Content တွေ လမ်းပျောက်နေပြီလား?</h4>
                    <div className={inView && !reducedMotion ? 'studio-skeletons is-active' : 'studio-skeletons'} aria-hidden="true">
                      <span /><span /><span />
                    </div>
                    <p>Caption · Design · Ready to send</p>
                  </div>
                </div>

                <div className="studio-week">
                  <h4>This week</h4>
                  <div className="studio-week-grid">
                    {weekPosts.map((post, index) => (
                      <motion.div
                        key={post.image}
                        initial={reducedMotion ? false : { opacity: 0, scale: 0.82, y: 8 }}
                        animate={inView ? { opacity: 1, scale: 1, y: 0 } : undefined}
                        transition={{ duration: reducedMotion ? 0 : 0.35, delay: reducedMotion ? 0 : 0.85 + index * 0.12 }}
                      >
                        <div className="studio-week-image">
                          <img src={post.image} alt={`${post.status} content placeholder ${index + 1}`} width={640} height={800} loading="lazy" />
                          <span className={post.status === 'Posted' ? 'is-posted' : 'is-scheduled'} aria-hidden="true" />
                        </div>
                        <span className="studio-week-status">{post.status}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="studio-phone"
            initial={reducedMotion ? false : { opacity: 0, y: 70 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: reducedMotion ? 0 : 0.6, delay: reducedMotion ? 0 : 0.95 }}
          >
            <div className="studio-phone-notch" aria-hidden="true" />
            <div className="studio-chat-header">
              <span className="studio-bot-icon"><Bot size={15} aria-hidden="true" /></span>
              <span><strong>Apex Lab Bot</strong><small>online</small></span>
            </div>
            <img className="studio-phone-post" src="/images/creative-studio/post.jpg" alt="" width={640} height={800} loading="lazy" />
            <p className="studio-phone-message">Day 5 · Caption + design ready</p>
            <div className="studio-phone-actions">
              <span className="studio-approve">
                Approve
                {inView && !reducedMotion && (
                  <motion.span
                    className="studio-tap-ripple"
                    aria-hidden="true"
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: [0, 0.8, 0], scale: [0.4, 1, 1.8] }}
                    transition={{ duration: 0.7, delay: 1.85, times: [0, 0.35, 1] }}
                  />
                )}
              </span>
              <span>Edit</span>
              <span>Redo</span>
            </div>
          </motion.div>

          <motion.div
            className="studio-result-card"
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : 2.65 }}
          >
            <span>RESULT</span>
            <p>Daily content work went from hours to a quick review and approve, at a very low running cost.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
