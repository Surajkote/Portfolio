import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Bot, RotateCcw, AlertCircle } from 'lucide-react';
import ChatBubble from '../components/ChatBubble';
import PageWrapper from '../components/PageWrapper';

const STARTER_PROMPTS = [
  "What is Suraj's experience with AI agents?",
  "Tell me about the FindX project.",
  "What tech stack does Suraj use?",
];

export default function Chatbot() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hi! I'm an AI assistant trained on Suraj's portfolio and resume. Ask me anything about his experience, projects, or skills!",
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    const newMessages = [...messages, { role: 'user', content: userMessage }];
    setMessages(newMessages);
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      });

      if (!response.ok) throw new Error('Failed to fetch response');
      const data = await response.json();

      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
    } catch (err) {
      console.error(err);
      setError('Failed to connect to the AI. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([
      {
        role: 'assistant',
        content: "Hi! I'm an AI assistant trained on Suraj's portfolio and resume. Ask me anything about his experience, projects, or skills!",
      },
    ]);
    setError(null);
  };

  return (
    <PageWrapper>
      <section className="bg-[#0a0a0a]">
        <div className="section-padding max-w-4xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <p className="text-amber-500 text-sm font-semibold tracking-widest uppercase mb-3 font-heading flex items-center justify-center gap-2">
              <Bot size={16} /> Interactive Resume
            </p>
            <h2 className="section-title">Ask My AI Agent</h2>
            <p className="section-subtitle">
              Powered by Groq Llama 3 — prompt it to summarize my resume, ask about specific projects, or see if I&apos;m a fit for your team.
            </p>
          </motion.div>

          {/* Chat Interface */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card rounded-2xl overflow-hidden flex flex-col h-[600px]"
            style={{ border: '1px solid rgba(245,158,11,0.1)' }}
          >
            {/* Top Bar */}
            <div className="px-6 py-4 flex items-center justify-between border-b border-white/5 bg-black/20">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 to-amber-600 flex items-center justify-center">
                    <Bot size={18} className="text-black" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-neutral-900 rounded-full" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-white text-sm">Suraj&apos;s Agent</h3>
                  <p className="text-xs text-green-400 font-medium">Online (Llama 3)</p>
                </div>
              </div>
              <button
                onClick={handleReset}
                className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all"
                title="Reset conversation"
              >
                <RotateCcw size={16} />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 bg-black/10">
              {messages.map((msg, idx) => (
                <ChatBubble key={idx} message={msg} />
              ))}

              {isLoading && (
                <div className="flex gap-3 chat-bubble-enter">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot size={16} className="text-amber-400" />
                  </div>
                  <div className="px-5 py-4 rounded-2xl bg-[#171717] border border-white/5 rounded-tl-sm flex items-center gap-1">
                    <div className="typing-dots">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                </div>
              )}

              {error && (
                <div className="flex items-center gap-2 text-red-400 text-sm justify-center p-3 rounded-lg bg-red-400/10 border border-red-400/20">
                  <AlertCircle size={16} />
                  {error}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-[#171717] border-t border-white/5">
              {messages.length === 1 && !isLoading && (
                <div className="flex flex-wrap gap-2 mb-3">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => {
                        setInput(prompt);
                      }}
                      className="text-xs px-3 py-1.5 rounded-full bg-white/5 hover:bg-amber-500/10 hover:text-amber-400 text-gray-400 border border-white/5 hover:border-amber-500/20 transition-all"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}
              <form onSubmit={handleSubmit} className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask anything..."
                  className="w-full bg-black/50 border border-white/10 rounded-xl pl-4 pr-12 py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 top-2 p-1.5 rounded-lg bg-gradient-to-r from-amber-400 to-amber-600 text-black disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-all"
                >
                  <Send size={18} />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}
