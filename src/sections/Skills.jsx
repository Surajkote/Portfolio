import { motion } from 'framer-motion';
import { Database, Code2, Bot, Server, Workflow } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

const SKILLS = [
  {
    category: 'AI / Data Science',
    icon: <Bot size={20} />,
    items: ['RAG Pipelines', 'Multi-Agent Systems', 'LangChain', 'LlamaIndex', 'HuggingFace', 'Pandas', 'Scikit-Learn', 'PyTorch (Learning)'],
    color: '#fbbf24',
    gradient: 'linear-gradient(135deg, rgba(245,158,11,0.2), rgba(251,191,36,0.05))',
  },
  {
    category: 'Databases & Infrastructure',
    icon: <Database size={20} />,
    items: ['ChromaDB', 'MongoDB', 'PostgreSQL', 'Vercel', 'AWS (EC2, S3)', 'Docker'],
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(251,191,36,0.05))',
  },
  {
    category: 'Languages & Core',
    icon: <Code2 size={20} />,
    items: ['Python', 'JavaScript / TypeScript', 'C++', 'SQL', 'Bash'],
    color: '#d97706',
    gradient: 'linear-gradient(135deg, rgba(217,119,6,0.2), rgba(245,158,11,0.05))',
  },
  {
    category: 'Full-Stack & Tools',
    icon: <Server size={20} />,
    items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'Express', 'Git / GitHub'],
    color: '#fbbf24',
    gradient: 'linear-gradient(135deg, rgba(251,191,36,0.2), rgba(245,158,11,0.05))',
  },
];

export default function Skills() {
  return (
    <PageWrapper>
      <section className="bg-mesh-gradient">
        <div className="section-padding max-w-5xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-amber-500 text-sm font-semibold tracking-widest uppercase mb-3 font-heading">
              Technical Arsenal
            </p>
            <h2 className="section-title">Skills &amp; Technologies</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-5">
            {SKILLS.map((block, i) => (
              <motion.div
                key={block.category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card-hover rounded-2xl p-6 md:p-8 relative overflow-hidden"
              >
                {/* Decorative background gradient */}
                <div
                  className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl pointer-events-none"
                  style={{ background: block.gradient }}
                />

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className="p-2.5 rounded-xl flex-shrink-0"
                      style={{
                        background: `rgba(23,23,23,0.8)`,
                        border: `1px solid ${block.color}40`,
                        color: block.color,
                      }}
                    >
                      {block.icon}
                    </div>
                    <h3 className="font-heading font-bold text-lg text-white">
                      {block.category}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {block.items.map((item) => (
                      <span key={item} className="skill-pill">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Workflow banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 glass-card p-6 rounded-2xl"
          >
            <div className="flex items-center gap-3">
              <div
                className="p-2 rounded-lg"
                style={{ background: 'rgba(251,191,36,0.1)' }}
              >
                <Workflow size={20} className="text-amber-400" />
              </div>
              <div>
                <p className="font-heading font-semibold text-white">Standard Workflow</p>
                <p className="text-gray-400 text-sm">How I usually build things</p>
              </div>
            </div>
            <div className="flex flex-wrap justify-center sm:justify-end gap-2">
              {['Design', 'Prototype', 'Build', 'Ship'].map((step, idx, arr) => (
                <div key={step} className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-300">{step}</span>
                  {idx !== arr.length - 1 && (
                    <span className="text-amber-500/50">→</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}
