import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { prepare, layout } from '@chenglou/pretext';

export default function ProjectCard({ project, featured }) {
  const [expanded, setExpanded] = useState(false);

  const tagColorMap = {
    'Agents': 'rgba(245, 158, 11, 0.15)',
    'ML/AI': 'rgba(251, 191, 36, 0.12)',
    'Full-Stack': 'rgba(245, 158, 11, 0.1)',
    'IoT': 'rgba(251, 191, 36, 0.1)',
  };

  const textContainerRef = useRef(null);
  const [measuredHeight, setMeasuredHeight] = useState('auto');

  // Use pretext to calculate the exact text height for a buttery smooth layout transition
  useEffect(() => {
    if (expanded && textContainerRef.current) {
      // Get the actual width of the text container
      const width = textContainerRef.current.getBoundingClientRect().width;
      
      // text-sm is 14px, Space Grotesk/sans-serif. leading-relaxed is ~23px line height
      const prepared = prepare(project.full, '14px system-ui, sans-serif');
      const { height } = layout(prepared, width, 23);
      
      // Add padding (mt-4 is 16px, pt-4 is 16px) -> 32px total vertical padding + extra buffer
      setMeasuredHeight(height + 32 + 8); 
    }
  }, [expanded, project.full]);

  return (
    <motion.div
      layout
      id={`project-card-${project.id}`}
      className={`rounded-2xl overflow-hidden cursor-pointer group relative ${
        featured ? 'col-span-full md:col-span-2' : ''
      }`}
      style={{
        background: 'rgba(23, 23, 23, 0.6)',
        border: expanded
          ? '1px solid rgba(245, 158, 11, 0.4)'
          : '1px solid rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(12px)',
        boxShadow: expanded
          ? '0 0 40px rgba(245, 158, 11, 0.1), 0 20px 60px rgba(0,0,0,0.5)'
          : '0 4px 20px rgba(0,0,0,0.3)',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
      }}
      whileHover={!expanded ? {
        y: -4,
        boxShadow: '0 0 30px rgba(245, 158, 11, 0.1), 0 20px 40px rgba(0,0,0,0.4)',
        borderColor: 'rgba(245, 158, 11, 0.2)'
      } : {}}
    >
      {/* Gradient top bar */}
      <div
        className="h-[2px] w-full transition-all duration-300"
        style={{
          background: featured
            ? 'linear-gradient(90deg, #fbbf24, #f59e0b)'
            : 'linear-gradient(90deg, rgba(245,158,11,0.5), rgba(251,191,36,0.3))',
        }}
      />

      <div className="p-6">
        {/* Header row */}
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex-1">
            {featured && (
              <span
                className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full mb-2 font-heading"
                style={{
                  background: 'rgba(245,158,11,0.1)',
                  border: '1px solid rgba(245,158,11,0.2)',
                  color: '#fbbf24',
                }}
              >
                ★ FEATURED
              </span>
            )}
            <h3
              className="font-heading font-bold text-white leading-tight"
              style={{ fontSize: featured ? '1.2rem' : '1rem' }}
            >
              {project.title}
            </h3>
          </div>
          {project.status === 'active' && (
            <span
              className="flex-shrink-0 flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium"
              style={{
                background: 'rgba(34, 197, 94, 0.1)',
                border: '1px solid rgba(34, 197, 94, 0.3)',
                color: '#4ade80',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Active Dev
            </span>
          )}
        </div>

        {/* Short description */}
        <p className="text-gray-400 text-sm leading-relaxed mb-4">{project.short}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.categories.map((cat) => (
            <span
              key={cat}
              className="text-xs px-2.5 py-1 rounded-full font-medium"
              style={{
                background: tagColorMap[cat] || 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#d4d4d8',
              }}
            >
              {cat}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-0.5 rounded"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.07)',
                color: '#9ca3af',
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Expand button */}
        <button
          id={`expand-btn-${project.id}`}
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 text-sm font-medium font-heading transition-all duration-200"
          style={{ color: expanded ? '#fbbf24' : '#f59e0b' }}
        >
          {expanded ? (
            <>
              <ChevronUp size={16} />
              Show Less
            </>
          ) : (
            <>
              <ChevronDown size={16} />
              View Details
            </>
          )}
        </button>

        {/* Expanded content */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              key="details"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: measuredHeight }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              style={{ overflow: 'hidden' }}
            >
              <div ref={textContainerRef} className="mt-4 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <p className="text-gray-300 text-sm leading-relaxed">{project.full}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
