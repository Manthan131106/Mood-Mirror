import { useState, useEffect, useRef, useCallback } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

const STORAGE_KEY = 'mm_chat';
const chips = ['I\'m anxious', 'I can\'t sleep', 'I need to vent', 'Breathing exercise'];

function getReply(msg) {
  const m = msg.toLowerCase();
  if (/crisis|suicide|die|kill|end it/i.test(m))
    return "I hear you, and I'm really glad you reached out. Please contact iCall now: 9152987821 — they're available 24/7 and trained to help. You're not alone. 💙";
  if (/sad|lonely|hopeless|depressed|crying|down/i.test(m))
    return "I'm sorry you're feeling this way. It's okay to not be okay. Would you like to try a gratitude exercise, or just talk? I'm here for you. 💜";
  if (/anxious|worried|panic|nervous|scared|anxiety/i.test(m))
    return "Let's try a quick grounding exercise: Name 5 things you can see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste. This can help bring you back to the present moment. 🌿";
  if (/happy|great|good|wonderful|amazing|excited/i.test(m))
    return "That's wonderful to hear! 🎉 Celebrating positive moments is so important. What made your day special?";
  if (/sleep|insomnia|can't sleep|tired/i.test(m))
    return "Sleep issues can be tough. Try the 4-7-8 breathing technique: breathe in 4s, hold 7s, exhale 8s. Also, limit screens 1hr before bed. 🌙";
  if (/breath/i.test(m))
    return "Let's breathe together! 🌬️\n\n1. Breathe IN slowly for 4 seconds\n2. HOLD for 7 seconds\n3. Breathe OUT for 8 seconds\n\nRepeat 3 times. You've got this!";
  if (/vent|talk|listen/i.test(m))
    return "I'm all ears. Take your time — there's no rush. Whatever you're feeling is valid, and this is a safe space. 💙";
  return "Thank you for sharing that with me. Remember, your feelings matter. Would you like to explore mood tracking, try a breathing exercise, or just keep talking? 🤗";
}

function getStored() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch { return []; }
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState(getStored);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (open && msgs.length === 0) {
      const greeting = { role: 'ai', text: "Hi! I'm your MoodMirror AI 🤖. How are you feeling right now?", ts: Date.now() };
      setMsgs([greeting]);
      localStorage.setItem(STORAGE_KEY, JSON.stringify([greeting]));
    }
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [msgs, typing]);

  const sendMsg = useCallback((text) => {
    if (!text.trim()) return;
    const userMsg = { role: 'user', text: text.trim(), ts: Date.now() };
    const updated = [...msgs, userMsg];
    setMsgs(updated);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      const reply = { role: 'ai', text: getReply(text), ts: Date.now() };
      const final = [...updated, reply];
      setMsgs(final);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(final));
      setTyping(false);
    }, 1200);
  }, [msgs]);

  return (
    <>
      {/* FAB */}
      <button onClick={() => setOpen(!open)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 hover:scale-110 ${open ? 'bg-red-500/80 rotate-90' : 'btn-glow animate-pulse-glow'}`}>
        {open ? <X size={24} className="text-white" /> : <span className="text-2xl">🧠</span>}
      </button>

      {/* Backdrop */}
      {open && <div className="fixed inset-0 z-40 bg-black/30" onClick={() => setOpen(false)} />}

      {/* Panel */}
      <div className={`fixed top-0 right-0 z-40 h-full w-[380px] max-w-full flex flex-col transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}
        style={{ background: '#0d0d15', borderLeft: '1px solid rgba(255,255,255,0.08)' }}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <h3 className="text-white font-bold flex items-center gap-2">MoodMirror AI 🤖</h3>
          <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-white transition-colors"><X size={18} /></button>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
          {msgs.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm whitespace-pre-line ${m.role === 'user' ? 'bg-gradient-to-r from-cyan-600 to-indigo-600 text-white rounded-br-md' : 'bg-white/5 text-gray-200 rounded-bl-md border border-white/5'}`}>
                {m.text}
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex justify-start">
              <div className="bg-white/5 border border-white/5 rounded-2xl rounded-bl-md px-4 py-3 flex gap-1.5">
                {[0, 1, 2].map(i => (
                  <div key={i} className="w-2 h-2 bg-gray-400 rounded-full" style={{ animation: `bounce-dot 1.4s infinite ease-in-out`, animationDelay: `${i * 0.16}s` }} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Chips */}
        <div className="px-4 pb-2 flex flex-wrap gap-1.5">
          {chips.map(c => (
            <button key={c} onClick={() => sendMsg(c)}
              className="px-3 py-1 rounded-full text-xs bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10 hover:text-white transition-all">{c}</button>
          ))}
        </div>

        {/* Input */}
        <div className="p-3 border-t border-white/10">
          <div className="flex gap-2">
            <input value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMsg(input)}
              placeholder="Type a message..." className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            <button onClick={() => sendMsg(input)} className="p-2.5 rounded-xl btn-glow"><Send size={18} className="text-white" /></button>
          </div>
        </div>
      </div>
    </>
  );
}
