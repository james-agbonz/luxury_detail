'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocale } from 'next-intl';
import { findFAQAnswer, faqEN, faqFR } from '@/lib/faq';

type Message = {
  type: 'user' | 'bot';
  text: string;
};

export default function AssistantBot() {
  const locale = useLocale() as 'en' | 'fr';
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      type: 'bot',
      text: locale === 'en'
        ? 'Hello! How can I help you today?'
        : 'Bonjour! Comment puis-je vous aider aujourd\'hui?',
    },
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage: Message = { type: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);

    // Find FAQ answer
    const answer = findFAQAnswer(input, locale);
    const botMessage: Message = {
      type: 'bot',
      text: answer || (locale === 'en'
        ? 'I\'m not sure about that. Please fill out our booking form for a personalized response.'
        : 'Je ne suis pas sûr à ce sujet. Veuillez remplir notre formulaire pour une réponse personnalisée.'),
    };

    setTimeout(() => {
      setMessages((prev) => [...prev, botMessage]);
    }, 500);

    setInput('');
  };

  const handleQuickQuestion = (question: string) => {
    setInput(question);
    setTimeout(() => handleSend(), 100);
  };

  const faqs = locale === 'en' ? faqEN : faqFR;

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 1.0 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-50 bg-white text-lustra-black w-16 h-16 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform duration-300"
      >
        {isOpen ? '✕' : '?'}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed bottom-28 right-8 z-50 w-96 h-[32rem] bg-lustra-black border border-white/20 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10">
              <h3 className="text-xl font-light tracking-tight">
                {locale === 'en' ? 'How can we help?' : 'Comment pouvons-nous aider?'}
              </h3>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-4 text-sm font-light ${
                      message.type === 'user'
                        ? 'bg-white text-lustra-black'
                        : 'bg-white/10 text-white'
                    }`}
                  >
                    {message.text}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick Questions */}
            {messages.length === 1 && (
              <div className="px-6 pb-4 space-y-2">
                <p className="text-xs text-white/50 mb-2">
                  {locale === 'en' ? 'Quick questions:' : 'Questions rapides:'}
                </p>
                {faqs.slice(0, 3).map((faq, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickQuestion(faq.question)}
                    className="block w-full text-left text-sm font-light p-3 bg-white/5 hover:bg-white/10 transition-all duration-300 border border-white/10 hover:border-white/20"
                  >
                    {faq.question}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t border-white/10">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={
                    locale === 'en' ? 'Type your question...' : 'Posez votre question...'
                  }
                  className="flex-1 bg-white/5 border border-white/10 px-4 py-2 text-sm font-light focus:outline-none focus:border-white/30 transition-all duration-300"
                />
                <button
                  onClick={handleSend}
                  className="bg-white text-lustra-black px-6 py-2 text-sm font-light hover:bg-white/90 transition-all duration-300"
                >
                  {locale === 'en' ? 'Send' : 'Envoyer'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
