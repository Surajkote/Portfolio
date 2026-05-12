import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15 },
  }),
};

export default function About() {
  return (
    <PageWrapper>
      <section className="bg-mesh-gradient">
        <div className="section-padding">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-amber-500 text-sm font-semibold tracking-widest uppercase mb-3 font-heading">
              Who I Am
            </p>
            <h2 className="section-title">About Me</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left — Profile photo */}
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex justify-center md:justify-end"
            >
              <div className="relative">
                {/* Decorative ring */}
                <div
                  className="absolute -inset-3 rounded-full opacity-20"
                  style={{
                    background: 'conic-gradient(#f59e0b, #fbbf24, #f59e0b)',
                    filter: 'blur(8px)',
                  }}
                />
                <div
                  className="absolute -inset-1 rounded-full"
                  style={{
                    background: 'linear-gradient(135deg, rgba(245,158,11,0.4), rgba(251,191,36,0.4))',
                    filter: 'blur(2px)',
                  }}
                />
                <div
                  className="relative rounded-full overflow-hidden"
                  style={{
                    width: '220px',
                    height: '220px',
                    border: '2px solid rgba(245,158,11,0.3)',
                    boxShadow: '0 0 50px rgba(245,158,11,0.1), 0 30px 80px rgba(0,0,0,0.5)',
                  }}
                >
                  <img
                    src="/suraj.png"
                    alt="Suraj S Kote"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      const parent = e.target.parentElement;
                      parent.style.background = 'linear-gradient(135deg, #fbbf24, #f59e0b)';
                      parent.style.display = 'flex';
                      parent.style.alignItems = 'center';
                      parent.style.justifyContent = 'center';
                      parent.innerHTML = '<span style="font-size:4rem;font-weight:800;color:black;font-family:Space Grotesk,sans-serif;">SK</span>';
                    }}
                  />
                </div>

                {/* Floating badge */}
                <motion.div
                  animate={{ y: [-4, 4, -4] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -bottom-4 -right-4 glass-card px-3 py-2 rounded-xl"
                  style={{ border: '1px solid rgba(251,191,36,0.3)' }}
                >
                  <p className="text-xs font-heading font-semibold text-amber-400">AI Engineer</p>
                  <p className="text-xs text-gray-400">Building FindX</p>
                </motion.div>
              </div>
            </motion.div>

            {/* Right — Bio + Education */}
            <motion.div
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="space-y-8"
            >
              {/* Bio */}
              <div>
                <p className="text-gray-300 text-base leading-relaxed">
                  I&apos;m a Data Science &amp; AI student at{' '}
                  <span className="text-amber-400 font-medium">Masters&apos; Union, Gurugram</span>.
                  I specialize in AI agents, multi-agent systems, RAG pipelines, and shipping
                  full-stack AI products. Currently building{' '}
                  <span className="text-amber-300 font-medium">FindX</span> — an AI-powered
                  smart file manager for macOS — and working on freelance AI projects across
                  automation, ML, and full-stack dev.
                </p>
                <p className="text-gray-400 text-base leading-relaxed mt-4">
                  I bias heavily toward{' '}
                  <span className="text-white font-semibold">building real things</span>.
                </p>
              </div>

              {/* Education cards */}
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-4 font-heading">
                  Education
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {/* Masters Union */}
                  <div
                    className="p-4 rounded-xl"
                    style={{
                      background: 'rgba(23,23,23,0.6)',
                      border: '1px solid rgba(255,255,255,0.05)',
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="p-2 rounded-lg flex-shrink-0"
                        style={{ background: 'rgba(245,158,11,0.1)' }}
                      >
                        <GraduationCap size={16} className="text-amber-500" />
                      </div>
                      <div>
                        <p className="font-heading font-semibold text-white text-sm leading-tight">
                          Masters&apos; Union
                        </p>
                        <p className="text-gray-400 text-xs mt-0.5">
                          BS Data Science &amp; AI
                        </p>
                        <p className="text-amber-500 text-xs mt-1 font-medium">2025–2029</p>
                        <div className="flex items-center gap-1 mt-1">
                          <MapPin size={10} className="text-gray-600" />
                          <span className="text-gray-500 text-xs">Gurugram</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Vedanta */}
                  <div
                    className="p-4 rounded-xl"
                    style={{
                      background: 'rgba(23,23,23,0.6)',
                      border: '1px solid rgba(255,255,255,0.05)',
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="p-2 rounded-lg flex-shrink-0"
                        style={{ background: 'rgba(251,191,36,0.1)' }}
                      >
                        <GraduationCap size={16} className="text-amber-400" />
                      </div>
                      <div>
                        <p className="font-heading font-semibold text-white text-sm leading-tight">
                          Vedanta PU College
                        </p>
                        <p className="text-gray-400 text-xs mt-0.5">
                          Class 12: <span className="text-amber-400">94%</span> · Class 10:{' '}
                          <span className="text-amber-400">97%</span>
                        </p>
                        <div className="flex items-center gap-1 mt-1">
                          <MapPin size={10} className="text-gray-600" />
                          <span className="text-gray-500 text-xs">Bengaluru</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
