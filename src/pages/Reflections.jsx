import { useState, useEffect } from 'react';
import { Heart, Sparkles } from 'lucide-react';

const affirmations = [
  "You are worthy of love and happiness.",
  "Your feelings are valid and important.",
  "You have the strength to overcome challenges.",
  "Every day is a fresh start.",
  "You are enough, exactly as you are.",
  "Peace begins with a single breath.",
  "You deserve kindness — especially from yourself.",
  "Growth happens one small step at a time.",
  "Your mental health matters.",
  "You are not alone in this journey."
];
const prompts = [
  "What brought you unexpected joy this week?",
  "What's one thing you'd like to let go of?",
  "How have you shown yourself compassion recently?",
  "What does your ideal peaceful day look like?",
  "What boundaries do you need to set this week?"
];
const GK = 'mm_gratitude';

export default function Reflections({ darkMode }) {
  const [grateful, setGrateful] = useState(['', '', '']);
  const [saved, setSaved] = useState(false);
  const [breathStep, setBreathStep] = useState(0);
  const [breathing, setBreathing] = useState(false);
  const [show, setShow] = useState(false);
  useEffect(() => { setShow(true); try { const s = JSON.parse(localStorage.getItem(GK)); if (s) setGrateful(s); } catch {} }, []);

  const day = new Date().getDay();
  const saveGratitude = () => {
    localStorage.setItem(GK, JSON.stringify(grateful));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const breathe = () => {
    setBreathing(true); setBreathStep(1);
    const steps = [
      { step: 1, dur: 4000 }, { step: 2, dur: 7000 }, { step: 3, dur: 8000 }
    ];
    let delay = 0;
    steps.forEach(s => {
      delay += s.dur;
      setTimeout(() => { if (s.step < 3) setBreathStep(s.step + 1); else { setBreathing(false); setBreathStep(0); } }, delay);
    });
  };
  const breathLabels = ['', 'Breathe In... (4s)', 'Hold... (7s)', 'Breathe Out... (8s)'];

  return (
    <div className={`min-h-screen p-4 md:p-8 transition-all duration-500 ${show ? 'opacity-100' : 'opacity-0'} ${darkMode ? 'bg-[#0A0A0F]' : 'bg-gray-50'}`}>
      <h1 className={`text-3xl font-bold mb-8 ${darkMode ? 'text-white' : 'text-gray-900'}`}>🪞 Reflections</h1>
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Affirmation */}
        <div className="glass-card rounded-2xl p-6 text-center">
          <Sparkles className="mx-auto mb-3 text-yellow-400" size={28} />
          <p className="text-gray-400 text-sm mb-2">Today&apos;s Affirmation</p>
          <p className={`text-xl font-semibold italic ${darkMode ? 'text-white' : 'text-gray-900'}`}>"{affirmations[day % affirmations.length]}"</p>
        </div>
        {/* Gratitude */}
        <div className="glass-card rounded-2xl p-6">
          <h3 className={`font-semibold mb-4 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}><Heart size={18} className="text-pink-400" /> Gratitude Log</h3>
          {[0, 1, 2].map(i => (
            <input key={i} value={grateful[i]} placeholder={`Today I'm grateful for... (${i + 1})`}
              onChange={e => { const n = [...grateful]; n[i] = e.target.value; setGrateful(n); }}
              className={`w-full px-4 py-3 mb-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${darkMode ? 'text-white placeholder-gray-500' : 'text-gray-900 placeholder-gray-400'}`} />
          ))}
          <button onClick={saveGratitude} className="px-6 py-2.5 rounded-xl text-white font-semibold btn-glow text-sm">
            {saved ? '✓ Saved!' : 'Save Gratitude'}
          </button>
        </div>
        {/* Weekly prompt */}
        <div className="glass-card rounded-2xl p-6">
          <p className="text-gray-400 text-sm mb-2">🤖 AI Weekly Reflection</p>
          <p className={`text-lg font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{prompts[day % prompts.length]}</p>
        </div>
        {/* CBT Breathing */}
        <div className="glass-card rounded-2xl p-6 text-center">
          <h3 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>4-7-8 Breathing Exercise</h3>
          {breathing ? (
            <div className="py-8">
              <div className={`w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center transition-all duration-1000 ${breathStep === 1 ? 'scale-150 bg-cyan-500/20' : breathStep === 2 ? 'scale-150 bg-purple-500/20' : 'scale-100 bg-indigo-500/20'}`}>
                <span className="text-2xl">{breathStep === 1 ? '🌬️' : breathStep === 2 ? '⏸️' : '💨'}</span>
              </div>
              <p className={`text-lg font-semibold ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`}>{breathLabels[breathStep]}</p>
            </div>
          ) : (
            <>
              <p className="text-gray-400 text-sm mb-4">A grounding technique: breathe in 4s, hold 7s, out 8s.</p>
              <button onClick={breathe} className="px-8 py-3 rounded-xl text-white font-semibold btn-glow">Start Breathing</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
