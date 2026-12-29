import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppWidget = () => {
    return (
        <a
            href="https://wa.me/919045007799"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 left-6 z-50 p-4 bg-green-500 rounded-full shadow-lg hover:shadow-green-500/50 hover:scale-110 transition-all text-white flex items-center justify-center group"
            aria-label="Chat on WhatsApp"
        >
            <div className="absolute inset-0 rounded-full bg-green-500 opacity-75 animate-ping" />
            <MessageCircle size={28} className="relative z-10" />
            <span className="absolute left-full ml-4 glass px-3 py-1 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden md:block text-text-main">
                Chat with us
            </span>
        </a>
    );
};

export default WhatsAppWidget;
