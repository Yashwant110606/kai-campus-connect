import React, { useState, useEffect, useRef } from 'react';
import { Send, Sparkles, Bot } from 'lucide-react';

const KaiAssistant = () => {
    const [messages, setMessages] = useState([
        { text: "Hi! I'm Kai, your campus assistant. What are you looking for today? I can help you find events, join clubs, or guide you through fresher onboarding!", isBot: true }
    ]);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMessage = input.trim();
        setMessages(prev => [...prev, { text: userMessage, isBot: false }]);
        setInput('');

        // Simulate AI response based on keywords
        setTimeout(() => {
            let botResponse = "I'm still learning about that. Try asking me about 'events this week', 'clubs to join', or 'fresher guide'.";

            const lowerInput = userMessage.toLowerCase();
            if (lowerInput.includes('event') || lowerInput.includes('happening')) {
                botResponse = "There are 4 events happening this week! The biggest one is the Tech Symposium tomorrow at the Main Auditorium. Would you like the registration link?";
            } else if (lowerInput.includes('club') || lowerInput.includes('join')) {
                botResponse = "Based on campus trends, the Coding Club and Photography Society are very popular among 1st years right now. You can join them directly from the Communities page!";
            } else if (lowerInput.includes('fresher') || lowerInput.includes('guide')) {
                botResponse = "Welcome to campus! Your first step should be joining your batch's official WhatsApp group. Let me fetch that link for you...";
            }

            setMessages(prev => [...prev, { text: botResponse, isBot: true }]);
        }, 1000);
    };

    return (
        <div className="animate-fade-in" style={{ padding: '1rem 0', height: 'calc(100vh - 120px)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div style={{ background: '#38bdf8', padding: '12px', borderRadius: '12px' }}>
                    <Sparkles size={28} color="white" />
                </div>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 800, margin: 0 }}>Ask Kai</h1>
                    <p style={{ color: 'var(--text-light)', margin: 0 }}>Your intelligent campus assistant</p>
                </div>
            </div>

            <div className="glass-card" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                <div style={{ flex: 1, overflowY: 'auto', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {messages.map((msg, idx) => (
                        <div key={idx} className={`animate-slide-up stagger-${(idx % 4) + 1}`} style={{
                            alignSelf: msg.isBot ? 'flex-start' : 'flex-end',
                            maxWidth: '75%',
                            display: 'flex',
                            gap: '12px',
                            flexDirection: msg.isBot ? 'row' : 'row-reverse'
                        }}>
                            {msg.isBot && (
                                <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--primary-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                    <Bot size={20} color="#1E293B" />
                                </div>
                            )}
                            <div style={{
                                background: msg.isBot ? 'white' : 'var(--secondary-color)',
                                color: msg.isBot ? 'var(--text-dark)' : 'white',
                                padding: '12px 16px',
                                borderRadius: '16px',
                                borderTopLeftRadius: msg.isBot ? '4px' : '16px',
                                borderTopRightRadius: !msg.isBot ? '4px' : '16px',
                                boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                                lineHeight: 1.5
                            }}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                <div style={{ padding: '1.5rem', borderTop: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.5)' }}>
                    <form onSubmit={handleSend} style={{ display: 'flex', gap: '10px' }}>
                        <input
                            type="text"
                            className="input-field"
                            style={{ margin: 0, flex: 1, borderRadius: 'var(--radius-pill)' }}
                            placeholder="Ask Kai anything about campus..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                        />
                        <button type="submit" className="btn btn-primary" style={{ padding: '0 20px', borderRadius: 'var(--radius-pill)' }}>
                            <Send size={18} />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default KaiAssistant;
