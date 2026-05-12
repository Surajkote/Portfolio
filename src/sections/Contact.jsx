import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Twitter, ArrowUpRight } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    icon: <Github size={20} />,
    url: 'https://github.com/surajkote',
    color: 'hover:text-white',
    bg: 'hover:bg-white/10',
  },
  {
    name: 'LinkedIn',
    icon: <Linkedin size={20} />,
    url: 'https://linkedin.com/in/suraj-s-kote',
    color: 'hover:text-[#0A66C2]',
    bg: 'hover:bg-[#0A66C2]/10',
  },
  {
    name: 'Email',
    icon: <Mail size={20} />,
    url: 'mailto:surajkote2020@gmail.com',
    color: 'hover:text-amber-400',
    bg: 'hover:bg-amber-400/10',
  },
];

export default function Contact() {
  return (
    <PageWrapper>
      <section className="bg-[#0a0a0a]">
        <div className="section-padding">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="glass-card rounded-3xl p-8 md:p-16 text-center relative overflow-hidden"
              style={{ border: '1px solid rgba(245,158,11,0.1)' }}
            >
              {/* Background glows */}
              <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-64 rounded-full blur-[100px] pointer-events-none"
                style={{ background: 'rgba(245,158,11,0.05)' }}
              />

              <div className="relative z-10">
                <p className="text-amber-500 text-sm font-semibold tracking-widest uppercase mb-4 font-heading">
                  What&apos;s Next?
                </p>
                <h2 className="text-4xl md:text-6xl font-bold font-heading text-white mb-6">
                  Let&apos;s Build Together
                </h2>
                <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
                  I&apos;m currently open to freelance opportunities, internships, and exciting collaborations in AI, Agentic workflows, and Full-Stack development.
                </p>

                <a
                  href="mailto:surajkote2020@gmail.com"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-black font-semibold text-lg transition-all duration-300 font-heading hover:scale-105"
                  style={{
                    background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
                    boxShadow: '0 0 30px rgba(245,158,11,0.3)',
                  }}
                >
                  Say Hello <ArrowUpRight size={20} />
                </a>

                {/* Social links */}
                <div className="mt-16 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-4">
                  {SOCIAL_LINKS.map((link, i) => (
                    <motion.a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/5 text-gray-400 transition-all duration-300 ${link.color} ${link.bg}`}
                    >
                      {link.icon}
                      <span className="text-sm font-medium">{link.name}</span>
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center mt-12 text-gray-500 text-sm"
          >
            <p>Designed &amp; Built by Suraj S Kote</p>
            <p className="mt-1">© {new Date().getFullYear()} All rights reserved.</p>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}
