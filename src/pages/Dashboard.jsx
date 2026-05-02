import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, Zap, Target, Brain } from 'lucide-react';

const STORAGE_KEY = 'mm_moods';
const metrics = [
  { key: 'energy', label: 'Energy', color: '#00BCD4' },
  { key: 'mood', label: 'Mood', color: '#7B2FBE' },
  { key: 'focus', label: 'Focus', color: '#3C3489' },
  { key: 'anxiety', label: 'Anxiety', color: '#E91E8A' },
];

function getStoredMoods() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch { return []; }
}

function getStreak(moods) {
  if (!moods.length) return 0;
  let streak = 1;
  const sorted = [...moods].sort((a, b) => new Date(b.date) - new Date(a.date));
  for (let i = 1; i < sorted.length; i++) {
    const d1 = new Date(sorted[i - 1].date), d2 = new Date(sorted[i].date);
    if ((d1 - d2) / 86400000 <= 1.5) streak++;
    else break;
  }
  return streak;
}

export default function Dashboard({ darkMode }) {
  const [vals, setVals] = useState({ energy: 5, mood: 5, focus: 5, anxiety: 5 });
  const [moods, setMoods] = useState(getStoredMoods);
  const [show, setShow] = useState(false);
  useEffect(() => { setShow(true); }, []);

  const submit = () => {
    const entry = { ...vals, date: new Date().toISOString(), day: new Date().toLocaleDateString('en', { weekday: 'short' }) };
    const updated = [...moods, entry];
    setMoods(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const last7 = moods.slice(-7).map((m, i) => ({ name: m.day || `D${i + 1}`, ...m }));
  const avg = moods.length ? (moods.reduce((s, m) => s + m.mood, 0) / moods.length).toFixed(1) : '—';
  const best = moods.length ? moods.reduce((b, m) => m.mood > b.mood ? m : b, moods[0])?.day || '—' : '—';

  return (
    <div className={`min-h-screen p-4 md:p-8 transition-all duration-500 ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'} ${darkMode ? 'bg-[#0A0A0F]' : 'bg-gray-50'}`}>
      <h1 className={`text-3xl font-bold mb-8 ${darkMode ? 'text-white' : 'text-gray-900'}`}>📊 Dashboard</h1>

      {/* Sliders */}
      <div className="glass-card rounded-2xl p-6 mb-8">
        <h2 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>How are you feeling right now?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {metrics.map((m) => (
            <div key={m.key}>
              <div className="flex justify-between mb-1">
                <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{m.label}</span>
                <span className="text-sm font-bold" style={{ color: m.color }}>{vals[m.key]}</span>
              </div>
              <input type="range" min="0" max="10" value={vals[m.key]}
                onChange={(e) => setVals({ ...vals, [m.key]: +e.target.value })}
                className="w-full h-2 rounded-full appearance-none cursor-pointer"
                style={{ accentColor: m.color, background: `linear-gradient(to right, ${m.color} ${vals[m.key] * 10}%, #2a2a4a ${vals[m.key] * 10}%)` }} />
            </div>
          ))}
        </div>
        <button onClick={submit} className="mt-6 px-8 py-3 rounded-xl text-white font-semibold btn-glow">Submit Check-in</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          { icon: <TrendingUp size={20} />, label: 'Avg Mood', val: avg, color: 'text-cyan-400' },
          { icon: <Zap size={20} />, label: 'Best Day', val: best, color: 'text-purple-400' },
          { icon: <Target size={20} />, label: 'Streak', val: `${getStreak(moods)} days`, color: 'text-pink-400' },
        ].map((s, i) => (
          <div key={i} className="glass-card rounded-xl p-5 flex items-center gap-4">
            <div className={`p-2 rounded-lg bg-white/5 ${s.color}`}>{s.icon}</div>
            <div>
              <p className="text-gray-400 text-sm">{s.label}</p>
              <p className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{s.val}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Chart */}
      {last7.length > 0 && (
        <div className="glass-card rounded-2xl p-6">
          <h2 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Last 7 Days</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={last7}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" stroke="#666" />
              <YAxis domain={[0, 10]} stroke="#666" />
              <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12 }} />
              <Legend />
              {metrics.map((m) => (
                <Line key={m.key} type="monotone" dataKey={m.key} stroke={m.color} strokeWidth={2} dot={{ r: 4 }} name={m.label} />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
