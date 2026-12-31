import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, User, Bot, Sparkles, Menu } from 'lucide-react';
import { knowledgeBase, faqList, defaultResponse } from '../data/chatbotData';

const MotionButton = motion.button;
const MotionDiv = motion.div;

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [messages, setMessages] = useState([
        { id: 1, type: 'bot', text: "Hi there! 👋 I'm your virtual assistant. Click a question below or type to ask me anything!" }
    ]);
    const [showMenu, setShowMenu] = useState(true);
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);
    const nextMessageIdRef = useRef(2);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        if (messages.length > 1) {
            scrollToBottom();
        }
    }, [messages]);

    const handleSendMessage = (text = inputValue) => {
        if (!text.trim()) return;

        // Add user message
        const userId = nextMessageIdRef.current++;
        const userMsg = { id: userId, type: 'user', text: text };
        setMessages(prev => [...prev, userMsg]);
        setInputValue('');
        setShowMenu(false); // Hide menu after selection
        setIsTyping(true);

        // Find response
        setTimeout(() => {
            let responseText = defaultResponse;

            // Check FAQ List first (Exact Match)
            const faqItem = faqList.find(item => item.question === text);
            if (faqItem) {
                responseText = faqItem.answer;
            } else {
                // Check Keyword Knowledge Base
                const currentInput = text.toLowerCase();
                const foundItem = knowledgeBase.find(item =>
                    item.keywords.some(keyword => currentInput.includes(keyword))
                );
                if (foundItem) {
                    responseText = foundItem.answer;
                }
            }

            const botId = nextMessageIdRef.current++;
            const botMsg = { id: botId, type: 'bot', text: responseText };
            setMessages(prev => [...prev, botMsg]);
            setIsTyping(false);
        }, 800);
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        handleSendMessage();
    };

    return (
        <>
            {/* Floating Toggle Button */}
            <MotionButton
                type="button"
                aria-label={isOpen ? 'Close chat assistant' : 'Open chat assistant'}
                onClick={() => setIsOpen(!isOpen)}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 p-3.5 sm:p-4 bg-gradient-to-r from-primary-600 to-accent-cyan text-white rounded-full shadow-2xl hover:shadow-primary-600/30 transition-all"
            >
                {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
            </MotionButton>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <MotionDiv
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.9 }}
                        className="fixed bottom-20 left-3 right-3 sm:left-auto sm:bottom-24 sm:right-6 z-50 sm:w-[380px] h-[420px] sm:h-[450px] max-h-[calc(100dvh-6.5rem)] sm:max-h-[80vh] bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden font-sans"
                    >
                        {/* Header */}
                        <div className="p-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white flex items-center justify-between shadow-md">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white/10 rounded-full">
                                    <Sparkles size={20} className="text-accent-cyan" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-sm">FutureSoft Assistant</h3>
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                        <span className="text-xs text-gray-300">Online</span>
                                    </div>
                                </div>
                            </div>
                            <button
                                type="button"
                                aria-label="Toggle FAQ menu"
                                onClick={() => setShowMenu(!showMenu)}
                                className="p-2 hover:bg-white/10 rounded-full transition-colors"
                                title="Toggle Menu"
                            >
                                <Menu size={20} />
                            </button>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                            {messages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={`flex items-start gap-2.5 ${msg.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                                >
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.type === 'user' ? 'bg-blue-100 text-primary-600' : 'bg-gray-200 text-gray-600'}`}>
                                        {msg.type === 'user' ? <User size={16} /> : <Bot size={16} />}
                                    </div>
                                    <div
                                        className={`max-w-[82%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm break-words ${msg.type === 'user'
                                            ? 'bg-primary-600 text-white rounded-tr-none'
                                            : 'bg-white text-gray-700 rounded-tl-none border border-gray-100'
                                            }`}
                                    >
                                        <div dangerouslySetInnerHTML={{ __html: msg.text }} />
                                    </div>
                                </div>
                            ))}

                            {/* FAQ Menu Pills */}
                            <AnimatePresence>
                                {showMenu && (
                                    <MotionDiv
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="flex flex-wrap gap-2 mt-4 ml-2 sm:ml-10"
                                    >
                                        {faqList.map((item, index) => (
                                            <button
                                                key={index}
                                                onClick={() => handleSendMessage(item.question)}
                                                className="px-4 py-2 bg-white border border-blue-100 text-blue-700 text-xs font-semibold rounded-full shadow-sm hover:bg-blue-50 hover:border-blue-300 transition-all text-left"
                                            >
                                                {item.question}
                                            </button>
                                        ))}
                                    </MotionDiv>
                                )}
                            </AnimatePresence>

                            {isTyping && (
                                <div className="flex items-center gap-2 text-gray-400 text-xs ml-10">
                                    <span className="animate-bounce">●</span>
                                    <span className="animate-bounce delay-100">●</span>
                                    <span className="animate-bounce delay-200">●</span>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <form onSubmit={handleFormSubmit} className="p-3 bg-white border-t border-gray-100 flex items-center gap-2">
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder="Type your question..."
                                className="flex-1 min-w-0 p-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 text-sm text-gray-700 placeholder-gray-400 transition-all"
                            />
                            <button
                                type="submit"
                                aria-label="Send message"
                                disabled={!inputValue.trim()}
                                className="p-2.5 bg-primary-600 text-white rounded-xl hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md shadow-primary-600/20"
                            >
                                <Send size={18} />
                            </button>
                        </form>
                    </MotionDiv>
                )}
            </AnimatePresence>
        </>
    );
};

export default Chatbot;
