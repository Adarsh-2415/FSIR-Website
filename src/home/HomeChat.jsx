import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle, MessagesSquare, X, ArrowUp, ListRestart } from 'lucide-react';
import { knowledgeBase, faqList, defaultResponse } from '../data/chatbotData';

// Same answers as the chat on the other pages, in the new design.
const answerFor = (text) => {
    const faq = faqList.find((f) => f.question === text);
    if (faq) return faq.answer;
    const low = text.toLowerCase();
    const hit = knowledgeBase.find((k) => k.keywords.some((w) => low.includes(w)));
    return hit ? hit.answer : defaultResponse;
};
const hello = { id: 0, bot: true, text: "Hi there! 👋 I'm your virtual assistant. Click a question below or type to ask me anything!" };

const HomeChat = () => {
    const [open, setOpen] = useState(false);
    const [faqs, setFaqs] = useState(true);
    const [away, setAway] = useState(false);
    const [typing, setTyping] = useState(false);
    const [value, setValue] = useState('');
    const [messages, setMessages] = useState([hello]);
    const log = useRef(null);
    const timers = useRef([]);

    useEffect(() => {
        let last = window.scrollY;
        const scroll = () => {
            const y = window.scrollY;
            if (Math.abs(y - last) < 8) return;
            setAway(y > last && y > 200);
            last = y;
        };
        window.addEventListener('scroll', scroll, { passive: true });
        return () => window.removeEventListener('scroll', scroll);
    }, []);
    useEffect(() => { const t = timers.current; return () => t.forEach(clearTimeout); }, []);
    useEffect(() => { if (messages.length > 1 && log.current) log.current.scrollTop = log.current.scrollHeight; }, [messages, typing]);
    useEffect(() => {
        if (!open) return undefined;
        const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
        document.addEventListener('keydown', esc);
        return () => document.removeEventListener('keydown', esc);
    }, [open]);

    const send = (text) => {
        if (!text.trim()) return;
        const add = (m) => setMessages((all) => [...all, { ...m, id: all.length }]);
        add({ text });
        setValue('');
        setFaqs(false);
        setTyping(true);
        timers.current.push(setTimeout(() => { add({ bot: true, text: answerFor(text) }); setTyping(false); }, 800));
    };

    return (
        <div className="home h-help">
            {open && (
                <section className="h-chat" aria-label="FutureSoft Assistant">
                    <header>
                        <h3>FutureSoft Assistant <small>Online</small></h3>
                        <button type="button" aria-label="Toggle FAQ menu" title="Toggle Menu" onClick={() => setFaqs(!faqs)}><ListRestart size={22} /></button>
                        <button type="button" aria-label="Close chat assistant" onClick={() => setOpen(false)}><X size={24} /></button>
                    </header>
                    <div className="h-log" ref={log} aria-live="polite">
                        {messages.map((m) => (m.bot
                            ? <div key={m.id} className="bot" dangerouslySetInnerHTML={{ __html: m.text }} />
                            : <div key={m.id} className="me">{m.text}</div>))}
                        {typing && <div className="h-typing" aria-hidden="true"><i /><i /><i /></div>}
                        {faqs && <ul>{faqList.map((f) => <li key={f.question}><button type="button" onClick={() => send(f.question)}>{f.question}</button></li>)}</ul>}
                    </div>
                    <form onSubmit={(e) => { e.preventDefault(); send(value); }}>
                        <input value={value} onChange={(e) => setValue(e.target.value)} placeholder="Type your question..." aria-label="Type your question" />
                        <button type="submit" aria-label="Send message" disabled={!value.trim()}><ArrowUp size={22} /></button>
                    </form>
                </section>
            )}
            <div className={away && !open ? 'h-dock away' : 'h-dock'}>
                <a href="https://wa.me/919045007799" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={24} /><span>Chat with us</span></a>
                <button type="button" aria-label={open ? 'Close chat assistant' : 'Open chat assistant'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={24} /> : <MessagesSquare size={24} />}</button>
            </div>
        </div>
    );
};

export default HomeChat;
