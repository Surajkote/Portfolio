import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import PageWrapper from '../components/PageWrapper';

const FILTERS = ['All', 'Agents', 'ML/AI', 'Full-Stack', 'IoT'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.categories.includes(activeFilter));

  return (
    <PageWrapper>
      <section className="bg-[#0a0a0a]">
        <div className="section-padding">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="text-amber-500 text-sm font-semibold tracking-widest uppercase mb-3 font-heading">
              What I&apos;ve Built
            </p>
            <h2 className="section-title">Projects</h2>
            <p className="section-subtitle">
              Real things I&apos;ve shipped — from AI agents to ML models to full-stack products.
            </p>
          </motion.div>

          {/* Filter tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap justify-center gap-2 mb-12"
          >
            {FILTERS.map((filter) => (
              <button
                key={filter}
                id={`filter-${filter.toLowerCase().replace('/', '-')}`}
                onClick={() => setActiveFilter(filter)}
                className="px-5 py-2 rounded-full text-sm font-medium font-heading transition-all duration-200"
                style={{
                  background:
                    activeFilter === filter
                      ? 'linear-gradient(135deg, #fbbf24, #f59e0b)'
                      : 'rgba(23,23,23,0.6)',
                  border:
                    activeFilter === filter
                      ? '1px solid transparent'
                      : '1px solid rgba(255,255,255,0.1)',
                  color: activeFilter === filter ? '#000' : '#a3a3a3',
                  boxShadow:
                    activeFilter === filter ? '0 0 20px rgba(245,158,11,0.3)' : 'none',
                }}
              >
                {filter}
              </button>
            ))}
          </motion.div>

          {/* Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35, delay: i * 0.06 }}
                  className={project.featured ? 'md:col-span-2' : ''}
                >
                  <ProjectCard project={project} featured={project.featured} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}
