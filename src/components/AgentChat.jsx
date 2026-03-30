import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';
import { mockMedicines } from '../data/mockData';
import { getSpecialties } from '../services/storage';
import { Link } from 'react-router-dom';

export default function AgentChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Hello! I am your AI Health Assistant. Tell me your symptoms, or ask for help booking an appointment.' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const processAIResponse = (userText) => {
    const text = userText.toLowerCase();
    
    // Check for medicine recommendations
    const foundMeds = mockMedicines.filter(m => 
      m.useFor.some(symptom => text.includes(symptom))
    );

    if (foundMeds.length > 0) {
      const medNames = foundMeds.map(m => m.name).join(', ');
      return `Based on your symptoms, over-the-counter medicines like ${medNames} might help. However, please consult a doctor if symptoms persist!`;
    }

    // Check for specialty routing
    const specialties = getSpecialties();
    const foundSpec = specialties.find(s => 
      text.includes(s.name.toLowerCase()) || 
      text.includes(s.id) || 
      (s.description.toLowerCase().split(' ').some(word => word.length > 4 && text.includes(word)))
    );

    if (foundSpec) {
      return (
        <div>
          It sounds like you might need to see a specialist in {foundSpec.name}. 
          <br /><br />
          <Link to={`/doctors?specialty=${foundSpec.id}`} onClick={() => setIsOpen(false)} style={{ color: 'var(--primary)', fontWeight: 'bold' }}>
            Click here to view our {foundSpec.name} doctors.
          </Link>
        </div>
      );
    }

    // Check for general booking intent
    if (text.includes('book') || text.includes('appointment') || text.includes('doctor')) {
      return (
        <div>
          I can help with that! You can browse our doctors and book an appointment online.
          <br /><br />
          <Link to="/doctors" onClick={() => setIsOpen(false)} style={{ color: 'var(--primary)', fontWeight: 'bold' }}>
            Go to Doctors Directory
          </Link>
        </div>
      );
    }

    // Default response
    return "I'm not quite sure how to help with that. Try describing your symptoms (e.g., 'I have a fever and headache'), or ask to book an appointment!";
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Simulate AI thinking delay
    setTimeout(() => {
      const aiResponseText = processAIResponse(userMsg.text);
      setMessages(prev => [...prev, { sender: 'ai', text: aiResponseText }]);
    }, 600);
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        style={{
          position: 'fixed', bottom: '2rem', right: '2rem',
          backgroundColor: 'var(--primary)', color: 'white',
          width: '60px', height: '60px', borderRadius: 'var(--radius-full)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: 'var(--shadow-lg)', zIndex: 100, transition: 'var(--transition)'
        }}
        className="btn-primary"
      >
        <MessageSquare size={28} />
      </button>
    );
  }

  return (
    <div style={{
      position: 'fixed', bottom: '2rem', right: '2rem',
      width: '350px', height: '500px',
      backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-lg)', zIndex: 100, border: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column', overflow: 'hidden'
    }} className="card">
      
      {/* Header */}
      <div style={{ padding: '1rem', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Bot size={24} />
          <h3 style={{ margin: 0, fontSize: '1rem' }}>AI Assistant</h3>
        </div>
        <button onClick={() => setIsOpen(false)} style={{ color: 'white', opacity: 0.8 }} className="btn">
          <X size={20} />
        </button>
      </div>

      {/* Chat History */}
      <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', backgroundColor: 'var(--background)' }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row', gap: '0.5rem', alignItems: 'flex-start' }}>
            <div style={{ padding: '0.5rem', backgroundColor: msg.sender === 'user' ? 'var(--primary)' : 'var(--surface)', color: msg.sender === 'user' ? 'white' : 'var(--primary)', borderRadius: 'var(--radius-full)', flexShrink: 0 }}>
              {msg.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
            </div>
            <div style={{ padding: '0.75rem 1rem', borderRadius: 'var(--radius-lg)', backgroundColor: msg.sender === 'user' ? 'var(--primary)' : 'var(--surface)', color: msg.sender === 'user' ? 'white' : 'var(--text-main)', fontSize: '0.875rem', maxWidth: '80%', border: msg.sender === 'ai' ? '1px solid var(--border)' : 'none', borderTopLeftRadius: msg.sender === 'ai' ? 0 : 'var(--radius-lg)', borderTopRightRadius: msg.sender === 'user' ? 0 : 'var(--radius-lg)' }}>
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <form onSubmit={handleSend} style={{ padding: '1rem', borderTop: '1px solid var(--border)', display: 'flex', gap: '0.5rem', backgroundColor: 'var(--surface)' }}>
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..." 
          style={{ flex: 1, padding: '0.75rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--border)', outline: 'none' }}
        />
        <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem', borderRadius: 'var(--radius-full)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}
