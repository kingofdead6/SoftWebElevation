import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaRobot, FaTimes } from 'react-icons/fa';
import { IoMdSend } from 'react-icons/io';
import { BsChatDotsFill } from 'react-icons/bs';
import { API_BASE_URL } from '../../../api';

// Default questions for Services schema
const defaultQuestions = [
  "What services are available?",
  "What are the prices of additional services?",
  "What are the properties of your top service?"
];

// Color palette
const colors = {
  primary: '#06b6d4', // Cyan
  secondary: '#3b82f6', // Blue
  background: '#0f172a', // Dark Slate
  surface: '#1e293b', // Lighter Slate
  textPrimary: '#f8fafc', // White
  textSecondary: '#ffffff', // Gray
  border: '#1e293b', // Dark Gray
};

// Animation variants
const chatContainerVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 50 },
  visible: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.8, y: 50 },
};

const buttonVariants = {
  hover: { scale: 1.05 },
  tap: { scale: 0.95 },
};

const Chatbot = () => {
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [typingMessage, setTypingMessage] = useState(null);

  // Display initial greeting
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const initialMessage = {
        text: "Hello! I'm your SoftWeb assistant. Ask me about our services or anything you want!",
        isBot: true,
        timestamp: new Date().toISOString(),
      };
      setTypingMessage({ ...initialMessage, displayedText: '' });
    }
  }, [isOpen, messages.length]);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typingMessage]);

  // Focus textarea on open
  useEffect(() => {
    if (isOpen && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isOpen]);

  // Typing animation for bot responses
  useEffect(() => {
    if (typingMessage) {
      const { text, displayedText } = typingMessage;
      if (displayedText.length < text.length) {
        const timeout = setTimeout(() => {
          setTypingMessage(prev => ({
            ...prev,
            displayedText: text.slice(0, displayedText.length + 1),
          }));
        }, 20);
        return () => clearTimeout(timeout);
      } else {
        setMessages(prev => [...prev, { ...typingMessage, text }]);
        setTypingMessage(null);
      }
    }
  }, [typingMessage]);

  // Handle message submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedInput = input.trim();
    if (!trimmedInput) return;

    const userMessage = {
      text: trimmedInput,
      isBot: false,
      timestamp: new Date().toISOString(),
    };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/chatbot`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmedInput }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const botMessage = {
        text: data.reply,
        isBot: true,
        timestamp: new Date().toISOString(),
        displayedText: '',
      };
      setTypingMessage(botMessage);
    } catch (error) {
      const errorMessage = {
        text: "Sorry, I'm having trouble processing your request. Please try again later.",
        isBot: true,
        timestamp: new Date().toISOString(),
      };
      setTypingMessage({ ...errorMessage, displayedText: '' });
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Enter key
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  // Set input to default question
  const handleDefaultQuestionClick = (question) => {
    setInput(question);
    textareaRef.current?.focus();
  };

  // Format timestamp
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 font-sans sm:bottom-6 sm:right-6">
      {/* Styles */}
      <style>{`
        :root {
          --primary: ${colors.primary};
          --secondary: ${colors.secondary};
          --background: ${colors.background};
          --surface: ${colors.surface};
          --text-primary: ${colors.textPrimary};
          --text-secondary: ${colors.textSecondary};
          --border: ${colors.border};
        }

        .glass-container {
          background: rgba(15, 23, 42, 0.9);
          backdrop-filter: blur(12px);
          border: 1px solid var(--border);
          border-radius: 1rem;
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.2);
          transition: all 0.3s ease;
        }

        .neon-button {
          background: linear-gradient(45deg, var(--primary), var(--secondary));
          box-shadow: 0 0 12px rgba(6, 182, 212, 0.4);
          transition: all 0.3s ease;
          touch-action: manipulation;
        }

        .neon-button:hover {
          box-shadow: 0 0 20px rgba(6, 182, 212, 0.6);
          transform: translateY(-2px);
        }

        .custom-scrollbar-y::-webkit-scrollbar {
          width: 6px;
        }

        .custom-scrollbar-y::-webkit-scrollbar-track {
          background: var(--surface);
          border-radius: 4px;
        }

        .custom-scrollbar-y::-webkit-scrollbar-thumb {
          background: var(--primary);
          border-radius: 4px;
        }

        .custom-scrollbar-y::-webkit-scrollbar-thumb:hover {
          background: var(--secondary);
        }

        .custom-scrollbar-y {
          scrollbar-width: thin;
          scrollbar-color: var(--primary) var(--surface);
        }

        .custom-scrollbar-x::-webkit-scrollbar {
          height: 6px;
        }

        .custom-scrollbar-x::-webkit-scrollbar-track {
          background: var(--surface);
          border-radius: 4px;
        }

        .custom-scrollbar-x::-webkit-scrollbar-thumb {
          background: var(--primary);
          border-radius: 4px;
        }

        .custom-scrollbar-x::-webkit-scrollbar-thumb:hover {
          background: var(--secondary);
        }

        .custom-scrollbar-x {
          scrollbar-width: thin;
          scrollbar-color: var(--primary) var(--surface);
        }

        .default-question {
          background: rgba(6, 182, 212, 0.1);
          border: 1px solid var(--border);
          color: var(--text-secondary);
          transition: all 0.3s ease;
          touch-action: manipulation;
        }

        .default-question:hover {
          background: rgba(6, 182, 212, 0.2);
          color: var(--primary);
          transform: translateY(-1px);
        }

        .chat-message {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 0.75rem;
          padding: 0.75rem 1rem;
          transition: all 0.2s ease;
        }

        .chat-message.user {
          background: linear-gradient(45deg, var(--primary), var(--secondary));
          border: none;
          color: var(--text-primary);
        }

        @media (max-width: 640px) {
          .glass-container {
            width: 90vw;
            max-height: 80vh;
            padding: 0.5rem;
          }

          .neon-button {
            padding: 0.5rem;
            font-size: 0.875rem;
          }

          .default-question {
            font-size: 0.75rem;
            padding: 0.5rem 0.75rem;
          }

          .chat-message {
            font-size: 0.875rem;
            padding: 0.5rem 0.75rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .glass-container, .neon-button, .default-question, .chat-message {
            transition: none;
          }

          .neon-button:hover, .default-question:hover {
            transform: none;
            box-shadow: none;
          }
        }
      `}</style>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            variants={chatContainerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration:0.4, ease: 'easeInOut' }}
            className="w-[90vw] max-w-md glass-container flex flex-col h-[80vh] max-h-[600px] sm:max-w-lg sm:h-[85vh] md:max-h-[700px]"
            role="dialog"
            aria-label="Service Assistant Chat"
          >
            {/* Chat header */}
            <div className="neon-button p-3 sm:p-4 flex justify-between items-center rounded-t-lg">
              <div className="flex items-center space-x-2">
                <FaRobot className="text-lg sm:text-xl text-white" aria-hidden="true" />
                <h2 className="text-base sm:text-lg font-semibold text-white">SoftWeb Assistant</h2>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="cursor-pointer p-2 rounded-full bg-red-500 hover:bg-red-600 text-white transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-red-400"
                aria-label="Close chat"
              >
                <FaTimes className="text-sm sm:text-base" />
              </button>
            </div>

            {/* Messages container */}
            <div className="text-[#d0dff9] flex-1 overflow-y-auto p-3 sm:p-4 bg-background/80 custom-scrollbar-y" style={{ overscrollBehavior: 'contain' }}>
              {messages.map((message, index) => (
                <motion.div
                  key={`${message.timestamp}-${index}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${message.isBot ? 'justify-start' : 'justify-end'} mb-3 sm:mb-4`}
                >
                  <div
                    className={`max-w-[75%] chat-message text-sm sm:text-base ${
                      message.isBot ? '' : 'user'
                    }`}
                  >
                    <div className="leading-relaxed">{message.text}</div>
                    <div className={`text-xs mt-1 text-text-secondary ${
                      message.isBot ? '' : 'text-white/80'
                    }`}>
                      {formatTime(message.timestamp)}
                    </div>
                  </div>
                </motion.div>
              ))}
              {typingMessage && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex justify-start mb-3 sm:mb-4"
                >
                  <div className="max-w-[75%] chat-message text-sm sm:text-base">
                    <div className="leading-relaxed">{typingMessage.displayedText}</div>
                    <div className="text-xs mt-1 text-text-secondary">
                      {formatTime(typingMessage.timestamp)}
                    </div>
                  </div>
                </motion.div>
              )}
              {isLoading && !typingMessage && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start mb-3 sm:mb-4"
                >
                  <div className="chat-message rounded-xl px-3 py-2 sm:px-4 sm:py-3">
                    <div className="flex space-x-1.5">
                      <div className="w-2 h-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: '200ms' }} />
                      <div className="w-2 h-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: '400ms' }} />
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Default questions */}
            <div className="px-3 py-2 sm:px-4 sm:py-3 bg-background/80 border-t border-border">
              <div className="overflow-x-auto custom-scrollbar-x touch-pan-x">
                <div className="flex gap-2 whitespace-nowrap">
                  {defaultQuestions.map((question, index) => (
                    <motion.button
                      key={index}
                      onClick={() => handleDefaultQuestionClick(question)}
                      variants={buttonVariants}
                      whileHover="hover"
                      whileTap="tap"
                      className="cursor-pointer default-question px-3 py-1.5 text-xs sm:text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
                      disabled={isLoading}
                      aria-label={`Ask: ${question}`}
                    >
                      {question}
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>

            {/* Input form */}
            <form
              onSubmit={handleSubmit}
              className="p-3 sm:p-4 bg-background/80 border-t border-[#1e293b] text-white mb-4 overflow-y-hidden"
              style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
            >
              <div className="flex items-end space-x-2 sm:space-x-3">
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about our services ..."
                  className="flex-1 p-2 sm:p-3 bg-surface border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-text-primary text-sm sm:text-base resize-none transition-all duration-200"
                  rows="1"
                  style={{ minHeight: '44px', maxHeight: '120px' }}
                  onInput={(e) => {
                    e.target.style.height = 'auto';
                    e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
                  }}
                  disabled={isLoading}
                  aria-label="Message input"
                />
                <motion.button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                  className={`cursor-pointer p-2 sm:p-3 rounded-lg neon-button text-white focus:outline-none focus:ring-2 focus:ring-primary ${
                    !input.trim() || isLoading ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                  aria-label="Send message"
                >
                  <IoMdSend className="text-base sm:text-lg" />
                </motion.button>
              </div>
            </form>
          </motion.div>
        ) : (
          <motion.button
            onClick={() => setIsOpen(true)}
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            className="cursor-pointer  neon-button p-4 sm:p-5 rounded-full text-white shadow-lg focus:outline-none focus:ring-2 focus:ring-primary"
            aria-label="Open chat"
          >
            <BsChatDotsFill className="text-4xl sm:text-2xl" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Chatbot;