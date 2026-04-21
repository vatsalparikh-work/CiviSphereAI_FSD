import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { aiAPI } from '../../api/axios';
import { HiPaperAirplane, HiSparkles, HiMicrophone, HiRefresh, HiLightningBolt, HiMap, HiGift, HiClipboardList } from 'react-icons/hi';
import { Link } from 'react-router-dom';

const QUICK_ACTIONS = [
  { label: 'How to donate?',         icon: <HiGift size={13} /> },
  { label: 'I need help urgently',   icon: <HiLightningBolt size={13} /> },
  { label: 'Volunteer opportunities',icon: <HiSparkles size={13} /> },
  { label: 'Show me the map',        icon: <HiMap size={13} /> },
  { label: 'Request resources',      icon: <HiClipboardList size={13} /> },
];

const SMART_RESPONSES = {
  donate: {
    text: '**Ready to donate?** 🎁\n\nGo to **Resource Sharing → Donate Items** and list your item with:\n• Category & condition\n• Pickup location\n• Photo (optional)\n\nCiviBot AI will auto-classify your item and match it with nearby requests!',
    suggestions: ['Donate food items', 'What items are needed?', 'Set pickup schedule'],
  },
  help: {
    text: '**Need help?** 🙏\n\nI can match you with nearby donors! Go to **Request Help** and describe:\n1. What you need\n2. Family size\n3. Urgency level\n\nOur AI will detect urgency automatically and prioritize your request.',
    suggestions: ['Create urgent request', 'Contact a volunteer', 'Find NGOs nearby'],
  },
  volunteer: {
    text: '**Volunteering with CiviSphere** 🤝\n\n• Fulfill resource **requests** from your community\n• Join **Disaster Relief** missions\n• Earn trust points & badges\n• Climb the **community leaderboard**\n\nEvery action earns XP and builds your civic impact score!',
    suggestions: ['See open requests', 'Disaster missions', 'Check my achievements'],
  },
  emergency: {
    text: '🚨 **Emergency Protocol Activated**\n\nFor immediate disaster response:\n1. Go to **Disaster Relief** dashboard\n2. Click the type of emergency\n3. Declare or respond to emergencies\n\nVolunteers and NGOs in your area will be notified via WebSocket alerts.',
    suggestions: ['Go to Disaster Relief', 'Declare emergency', 'Volunteer now'],
  },
  map: {
    text: '🗺️ **Smart Map — Command Center**\n\nThe **Hyperlocal Smart Map** shows:\n• 🎁 Available resources (green)\n• 📋 Open requests (amber)\n• 🏢 NGO centers (violet)\n• 🤝 Active volunteers (blue)\n• 🚨 Emergency zones (red pulsing)\n\nFilter by category and see real-time heatmaps!',
    suggestions: ['Open Smart Map', 'Filter resources', 'Find volunteers'],
  },
  analytics: {
    text: '📊 **Impact Analytics Dashboard**\n\nTrack real impact:\n• Monthly donation trends\n• ESG score (E/S/G)\n• CO₂ saved estimates\n• Community leaderboard\n• SDG contribution tags\n\nYour civic actions are measurable — every share counts!',
    suggestions: ['View analytics', 'My impact score', 'SDG contribution'],
  },
  trust: {
    text: '⭐ **Trust Score System**\n\nYour trust score (0-100) is built by:\n• Successful donations (+10)\n• Fulfilled requests (+8)\n• Volunteer hours (+5/hr)\n• Community reviews (+3)\n• Streaks (+2/day)\n\nHigher trust unlocks faster matching and priority support!',
    suggestions: ['Improve my trust score', 'View achievements', 'See leaderboard'],
  },
  default: {
    text: 'Hi! I\'m **CiviBot**, CiviSphere AI\'s civic intelligence assistant. 🌐\n\nI can help you with:\n• 🎁 Donations & resource sharing\n• 📋 Requesting community help\n• 🚨 Disaster relief & emergencies\n• 🗺️ Finding resources on the map\n• 📊 Tracking community impact\n• ⭐ Understanding your trust score\n\nWhat would you like to explore?',
    suggestions: ['How to donate?', 'I need help', 'Show me the map', 'Disaster relief'],
  },
};

function getSmartResponse(text) {
  const t = text.toLowerCase();
  if (t.includes('donat') || t.includes('share') || t.includes('give'))         return SMART_RESPONSES.donate;
  if (t.includes('help') || t.includes('need') || t.includes('request'))        return SMART_RESPONSES.help;
  if (t.includes('volunteer') || t.includes('volunt'))                           return SMART_RESPONSES.volunteer;
  if (t.includes('emerg') || t.includes('disaster') || t.includes('urgent'))    return SMART_RESPONSES.emergency;
  if (t.includes('map') || t.includes('location') || t.includes('nearby'))      return SMART_RESPONSES.map;
  if (t.includes('analytic') || t.includes('impact') || t.includes('stat'))     return SMART_RESPONSES.analytics;
  if (t.includes('trust') || t.includes('score') || t.includes('achievement'))  return SMART_RESPONSES.trust;
  return SMART_RESPONSES.default;
}

function renderText(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br/>');
}

export default function AIChatbot() {
  const { user } = useAuth();
  const [messages, setMessages] = useState([
    {
      id: 1, type: 'bot',
      text: `Hi ${user?.name?.split(' ')[0] || 'there'}! 👋 I'm **CiviBot**, CiviSphere AI's intelligent civic assistant.\n\nI can help you donate resources, request help, navigate disaster relief, find volunteers on the map, and track your community impact.\n\nWhat can I help you with today?`,
      suggestions: ['How to donate?', 'I need help urgently', 'Show me the map', 'Volunteer opportunities'],
    },
  ]);
  const [input,   setInput]   = useState('');
  const [loading, setLoading] = useState(false);
  const [typing,  setTyping]  = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const simulateStream = (fullText, id) => {
    setTyping(true);
    let chars = 0;
    const interval = setInterval(() => {
      chars += 8;
      if (chars >= fullText.length) {
        setMessages(prev => prev.map(m => m.id === id ? { ...m, text: fullText, streaming: false } : m));
        setTyping(false);
        clearInterval(interval);
      } else {
        setMessages(prev => prev.map(m => m.id === id ? { ...m, text: fullText.slice(0, chars), streaming: true } : m));
      }
    }, 20);
  };

  const sendMessage = async (text) => {
    if (!text?.trim() || loading) return;
    const userMsg = { id: Date.now(), type: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const botId = Date.now() + 1;
    setMessages(prev => [...prev, { id: botId, type: 'bot', text: '', streaming: true, suggestions: [] }]);

    try {
      const res = await aiAPI.chatbot(text);
      const resp = res.data;
      const botText = resp.response || getSmartResponse(text).text;
      simulateStream(botText, botId);
      setTimeout(() => {
        setMessages(prev => prev.map(m => m.id === botId ? { ...m, suggestions: resp.suggestions || getSmartResponse(text).suggestions } : m));
      }, botText.length * 20 + 200);
    } catch {
      const fallback = getSmartResponse(text);
      simulateStream(fallback.text, botId);
      setTimeout(() => {
        setMessages(prev => prev.map(m => m.id === botId ? { ...m, suggestions: fallback.suggestions } : m));
      }, fallback.text.length * 20 + 200);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([{
      id: Date.now(), type: 'bot',
      text: 'Chat cleared! How can I help you today? 😊',
      suggestions: ['How to donate?', 'I need help', 'Show me the map'],
    }]);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-on-surface)] tracking-tight flex items-center gap-2">
            <span className="w-9 h-9 rounded-xl bg-gradient-intelligence flex items-center justify-center shadow-[0_0_16px_rgba(77,142,255,0.4)]">
              <HiSparkles className="text-white text-[16px]" />
            </span>
            CiviBot AI Assistant
          </h1>
          <p className="text-[var(--color-on-surface-variant)] text-[13px] mt-1">
            Context-aware civic intelligence · Powered by CiviSphere AI
          </p>
        </div>
        <button
          onClick={clearChat}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-[var(--color-surface-variant)] text-[var(--color-on-surface-variant)] text-[12px] font-medium transition-colors"
        >
          <HiRefresh size={14} /> Clear
        </button>
      </div>

      {/* Chat Window */}
      <div className="card-level-2 h-[560px] flex flex-col overflow-hidden">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {messages.map(msg => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[82%] flex flex-col gap-2 ${msg.type === 'user' ? 'items-end' : 'items-start'}`}>
                {msg.type === 'bot' && (
                  <div className="flex items-center gap-2 px-1">
                    <div className="w-5 h-5 rounded-md bg-gradient-intelligence flex items-center justify-center">
                      <HiSparkles className="text-white text-[9px]" />
                    </div>
                    <span className="text-[10px] font-bold text-[var(--color-primary)] uppercase tracking-widest">CiviBot AI</span>
                  </div>
                )}
                <div className={msg.type === 'user' ? 'user-bubble px-4 py-3 text-white' : 'ai-bubble px-4 py-3'}>
                  <p
                    className="text-[13px] leading-relaxed whitespace-pre-wrap"
                    dangerouslySetInnerHTML={{ __html: renderText(msg.text || '') }}
                  />
                  {msg.streaming && (
                    <span className="inline-block w-[2px] h-4 bg-[var(--color-primary)] ml-0.5 animate-pulse" />
                  )}
                </div>
                {msg.suggestions && msg.suggestions.length > 0 && !msg.streaming && (
                  <div className="flex flex-wrap gap-2 px-1">
                    {msg.suggestions.map((s, i) => (
                      <button
                        key={i}
                        onClick={() => sendMessage(s)}
                        className="px-3 py-1.5 rounded-lg text-[11px] font-medium bg-[var(--color-surface-container-high)] border border-[var(--color-outline-variant)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] text-[var(--color-on-surface-variant)] transition-all"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}

          {/* Typing indicator */}
          {loading && !typing && (
            <div className="flex justify-start">
              <div className="ai-bubble px-4 py-3">
                <div className="flex gap-1.5 items-center">
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                </div>
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Quick actions */}
        <div className="px-4 py-2 border-t border-[var(--color-outline-variant)] flex gap-2 overflow-x-auto scrollbar-none">
          {QUICK_ACTIONS.map((qa, i) => (
            <button
              key={i}
              onClick={() => sendMessage(qa.label)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium whitespace-nowrap bg-[var(--color-surface-container-high)] border border-[var(--color-outline-variant)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] text-[var(--color-on-surface-variant)] transition-all shrink-0"
            >
              {qa.icon} {qa.label}
            </button>
          ))}
        </div>

        {/* Input bar */}
        <div className="p-4 border-t border-[var(--color-outline-variant)]">
          <form
            onSubmit={e => { e.preventDefault(); sendMessage(input); }}
            className="flex gap-2 items-center"
          >
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask CiviBot about donations, requests, disasters..."
              className="flex-1 px-4 py-2.5 glass-input rounded-xl text-[13px]"
            />
            <button
              type="button"
              title="Voice input (coming soon)"
              onClick={() => alert('Voice input coming soon!')}
              className="p-2.5 rounded-xl hover:bg-[var(--color-surface-variant)] text-[var(--color-on-surface-variant)] transition-colors"
            >
              <HiMicrophone size={18} />
            </button>
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="btn-ethereal p-2.5 disabled:opacity-40"
            >
              <HiPaperAirplane size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
