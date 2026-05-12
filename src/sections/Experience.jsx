import { motion } from 'framer-motion';
import { MapPin, Calendar, Zap } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

const BULLETS = [
  'Built AI systems to automate digital marketing workflows — reduced manual analysis and ad monitoring time by 45%',
  'Engineered a data pipeline for insight generation and automated campaign execution → 30% gain in operational efficiency',
  'Deployed LLM reasoning with RAG + vector database → 20% increase in campaign conversion rates',
  'Automated campaigns across LinkedIn, Instagram, Google Ads, Meta Ads → 35% wider reach, 25% higher CTR',
  'Reduced ad spend waste by 40% through data-driven campaign strategy',
  'Recommendation engine for audience segmentation → 15% higher engagement than manual strategies',
];

export default function Experience() {
  return (
    <PageWrapper>
      <section className="bg-[#0a0a0a]">
        <div className="section-padding">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-amber-500 text-sm font-semibold tracking-widest uppercase mb-3 font-heading">
              What I&apos;ve Done
            </p>
            <h2 className="section-title">Experience</h2>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {/* Timeline */}
            <div className="relative">
              {/* Vertical line */}
              <div
                className="absolute left-6 top-0 bottom-0 w-px"
                style={{
                  background: 'linear-gradient(to bottom, rgba(245,158,11,0.6), rgba(251,191,36,0.2), transparent)',
                }}
              />

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="relative pl-16"
              >
                {/* Timeline dot */}
                <div className="timeline-dot absolute left-4 top-1.5" />

                {/* Card */}
                <div
                  className="p-6 rounded-2xl"
                  style={{
                    background: 'rgba(23,23,23,0.6)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    backdropFilter: 'blur(12px)',
                  }}
                >
                  {/* Header */}
                  <div className="flex flex-wrap items-start gap-3 mb-2">
                    <div>
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="font-heading font-bold text-white text-xl">ELARA</h3>
                        <span
                          className="text-xs px-2.5 py-1 rounded-full font-semibold font-heading"
                          style={{
                            background: 'rgba(239,68,68,0.12)',
                            border: '1px solid rgba(239,68,68,0.3)',
                            color: '#f87171',
                          }}
                        >
                          ✕ Closed
                        </span>
                      </div>
                      <p className="text-amber-500 font-semibold text-sm mt-0.5 font-heading">
                        Co-Founder
                      </p>
                    </div>
                  </div>

                  {/* Meta */}
                  <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 mb-4">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={12} className="text-gray-600" />
                      Oct 2025 – Jan 2026
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={12} className="text-gray-600" />
                      Gurugram
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-gray-400 text-sm leading-relaxed mb-5">
                    Elara was an AI-driven digital marketing startup. Here&apos;s what we built before shutting down:
                  </p>

                  {/* Bullets */}
                  <ul className="space-y-3">
                    {BULLETS.map((bullet, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -15 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="flex items-start gap-3 text-sm text-gray-300"
                      >
                        <div
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2"
                          style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)' }}
                        />
                        {bullet}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>

            {/* Current status banner */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-10 flex items-center gap-4 px-6 py-4 rounded-2xl"
              style={{
                background: 'linear-gradient(135deg, rgba(245,158,11,0.1), rgba(251,191,36,0.05))',
                border: '1px solid rgba(245,158,11,0.3)',
                boxShadow: '0 0 30px rgba(245,158,11,0.05)',
              }}
            >
              <div
                className="p-2 rounded-lg flex-shrink-0"
                style={{ background: 'rgba(245,158,11,0.2)' }}
              >
                <Zap size={18} className="text-amber-500" />
              </div>
              <div>
                <p className="text-white font-semibold font-heading text-sm">Currently Active</p>
                <p className="text-gray-400 text-sm">
                  Building <span className="text-amber-400 font-medium">FindX</span> independently
                  + open to freelance AI &amp; ML projects.
                </p>
              </div>
              <div className="ml-auto flex-shrink-0 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 text-xs font-medium">Available</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
