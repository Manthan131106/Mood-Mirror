import { useState, useEffect } from 'react';
import { Mic, MicOff } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const tones = [
  { name: 'Calm', value: 45, color: '#00BCD4' },
  { name: 'Stress', value: 30, color: '#E91E63' },
  { name: 'Confidence', value: 25, color: '#7B2FBE' },
];

export default function VoiceAnalysis({ darkMode }) {
  const [recording, setRecording] = useState(false);
  const [result, setResult] = useState(null);
  const [show, setShow] = useState(false);
  useEffect(() => { setShow(true); }, []);

  const startRec = () => {
    setRecording(true);
    setResult(null);
    setTimeout(() => {
      setRecording(false);
      setResult(tones.map(t => ({ ...t, value: t.value + Math.floor(Math.random() * 15 - 7) })));
    }, 3000);
  };

  return (
    <div className={`min-h-screen p-4 md:p-8 transition-all duration-500 ${show ? 'opacity-100' : 'opacity-0'} ${darkMode ? 'bg-[#0A0A0F]' : 'bg-gray-50'}`}>
      <h1 className={`text-3xl font-bold mb-8 ${darkMode ? 'text-white' : 'text-gray-900'}`}>🎙️ Voice Analysis</h1>
      <div className="max-w-lg mx-auto text-center">
        {/* Mic button */}
        <button onClick={startRec} disabled={recording}
          className={`w-28 h-28 rounded-full mx-auto flex items-center justify-center mb-6 transition-all duration-300 ${recording ? 'bg-red-500/20 border-2 border-red-500 animate-pulse' : 'btn-glow'}`}>
          {recording ? <MicOff size={40} className="text-red-400" /> : <Mic size={40} className="text-white" />}
        </button>
        <p className={`mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          {recording ? 'Listening...' : result ? 'Analysis complete' : 'Tap the mic to start recording'}
        </p>

        {/* Waveform bars */}
        {recording && (
          <div className="flex items-center justify-center gap-1 h-16 mb-6">
            {Array.from({ length: 30 }).map((_, i) => (
              <div key={i} className="w-1.5 bg-gradient-to-t from-cyan-500 to-purple-500 rounded-full"
                style={{ animation: `wave-bars ${0.4 + Math.random() * 0.6}s ease-in-out infinite`, animationDelay: `${i * 0.05}s` }} />
            ))}
          </div>
        )}

        {result && (
          <div className="animate-fade-in-up">
            {/* Horizontal bars */}
            <div className="glass-card rounded-2xl p-6 mb-6 text-left">
              <h3 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Tone Breakdown</h3>
              {result.map((t) => (
                <div key={t.name} className="mb-3">
                  <div className="flex justify-between text-sm mb-1">
                    <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{t.name}</span>
                    <span style={{ color: t.color }}>{t.value}%</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-white/10">
                    <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${t.value}%`, background: t.color }} />
                  </div>
                </div>
              ))}
            </div>
            {/* Bar chart */}
            <div className="glass-card rounded-2xl p-6">
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={result}>
                  <XAxis dataKey="name" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12 }} />
                  <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                    {result.map((t, i) => <Cell key={i} fill={t.color} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
