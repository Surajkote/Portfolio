import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';

const TYPEWRITER_WORDS = ['AI Engineer', 'Agent Architect', 'Builder', 'Data Scientist', 'Freelancer'];

export default function Hero() {
  const [currentWord, setCurrentWord] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const word = TYPEWRITER_WORDS[currentWord];

    if (!isDeleting && charIndex < word.length) {
      timeoutRef.current = setTimeout(() => {
        setDisplayText(word.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }, 90);
    } else if (!isDeleting && charIndex === word.length) {
      timeoutRef.current = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && charIndex > 0) {
      timeoutRef.current = setTimeout(() => {
        setDisplayText(word.slice(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      }, 45);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setCurrentWord((prev) => (prev + 1) % TYPEWRITER_WORDS.length);
    }

    return () => clearTimeout(timeoutRef.current);
  }, [charIndex, isDeleting, currentWord]);

  return (
    <PageWrapper>
      <section className="relative min-h-[calc(100vh-6rem)] flex items-center justify-center overflow-hidden hero-bg">
        {/* Animated orbs */}
        <div
          className="absolute top-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none animate-float"
          style={{
            background: 'radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
        <div
          className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full pointer-events-none animate-float-delayed"
          style={{
            background: 'radial-gradient(circle, rgba(251,191,36,0.05) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pb-12">
          {/* Profile photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, type: 'spring', bounce: 0.4 }}
            className="flex justify-center mb-8"
          >
            <div className="relative">
              <div
                className="absolute inset-0 rounded-full animate-pulse-glow"
                style={{
                  background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
                  padding: '2px',
                  borderRadius: '50%',
                }}
              />
              <div
                className="relative rounded-full overflow-hidden"
                style={{
                  width: '160px',
                  height: '160px',
                  border: '3px solid transparent',
                  backgroundClip: 'padding-box',
                  boxShadow: '0 0 40px rgba(245,158,11,0.2), 0 20px 60px rgba(0,0,0,0.5)',
                  outline: '3px solid',
                  outlineColor: 'rgba(245,158,11,0.3)',
                  outlineOffset: '4px',
                }}
              >
                <img
                  src="/suraj.png"
                  alt="Suraj S Kote"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.style.background = 'linear-gradient(135deg, #fbbf24, #f59e0b)';
                    e.target.parentElement.style.display = 'flex';
                    e.target.parentElement.style.alignItems = 'center';
                    e.target.parentElement.style.justifyContent = 'center';
                    const span = document.createElement('span');
                    span.textContent = 'SK';
                    span.style.cssText = 'font-size: 2.5rem; font-weight: 800; color: black; font-family: Space Grotesk, sans-serif;';
                    e.target.parentElement.appendChild(span);
                  }}
                />
              </div>
            </div>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-heading font-bold text-5xl md:text-7xl mb-4 tracking-tight text-white"
          >
            Suraj S Kote
          </motion.h1>

          {/* Typewriter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl md:text-2xl font-heading font-semibold mb-6 min-h-[2.5rem] flex items-center justify-center gap-2"
          >
            <span className="text-gray-400">I&apos;m a</span>
            <span className="typing-cursor text-amber-400">
              {displayText}
            </span>
          </motion.div>

          {/* Subline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10"
          >
            DS &amp; AI undergrad @ Masters&apos; Union. I build AI agents,
            RAG pipelines, and full-stack products —{' '}
            <span className="text-white font-medium">and then I ship them.</span>
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/projects"
              className="btn-primary flex items-center gap-2 text-base px-8 py-3.5 w-full sm:w-auto justify-center"
            >
              View My Work
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/chat"
              className="btn-outline flex items-center gap-2 text-base px-8 py-3.5 w-full sm:w-auto justify-center"
            >
              <MessageCircle size={18} />
              Chat With Me
            </Link>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}
