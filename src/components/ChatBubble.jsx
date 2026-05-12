import { motion } from 'framer-motion';
import { Bot, User } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export default function ChatBubble({ message }) {
  const isAi = message.role === 'assistant';

  return (
    <div className={`flex gap-3 ${isAi ? 'flex-row' : 'flex-row-reverse'} chat-bubble-enter`}>
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1"
        style={{
          background: isAi ? 'rgba(245,158,11,0.1)' : 'rgba(255,255,255,0.05)',
          border: isAi ? '1px solid rgba(245,158,11,0.2)' : '1px solid rgba(255,255,255,0.1)',
        }}
      >
        {isAi ? <Bot size={16} className="text-amber-400" /> : <User size={16} className="text-gray-300" />}
      </div>

      <div
        className="px-4 py-3 rounded-2xl max-w-[85%]"
        style={{
          background: isAi ? 'rgba(23,23,23,0.8)' : 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(251,191,36,0.05))',
          border: isAi ? '1px solid rgba(255,255,255,0.05)' : '1px solid rgba(245,158,11,0.2)',
          borderTopLeftRadius: isAi ? '4px' : '16px',
          borderTopRightRadius: isAi ? '16px' : '4px',
        }}
      >
        {isAi ? (
          <div className="prose prose-invert prose-sm max-w-none prose-p:leading-relaxed prose-pre:bg-black/50 prose-pre:border prose-pre:border-white/10">
            <ReactMarkdown>{message.content}</ReactMarkdown>
          </div>
        ) : (
          <p className="text-sm text-gray-200 leading-relaxed whitespace-pre-wrap">{message.content}</p>
        )}
      </div>
    </div>
  );
}
