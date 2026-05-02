import { useState, useEffect } from 'react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Download, TrendingUp, AlertTriangle, Lightbulb } from 'lucide-react';

const STORAGE_KEY = 'mm_moods';
const mockWeek = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d,i) => ({
  name: d, mood: 5+Math.round(Math.random()*4), sleep: 5+Math.round(Math.random()*4)
}));
const triggers = [
  ['Work','Social','Exercise','Sleep','Diet','Screen','Outdoors'],
  [3,7,8,5,4,6,9],[2,5,7,6,3,8,4],[6,4,9,7,5,3,7],[8,6,5,4,7,2,6]
];
const insights = [
  { icon: <TrendingUp size={20}/>, title: 'Upward Trend', desc: 'Your mood has improved 15% this week.', color: 'text-green-400' },
  { icon: <AlertTriangle size={20}/>, title: 'Sleep Impact', desc: 'Lower sleep correlates with anxiety spikes.', color: 'text-orange-400' },
  { icon: <Lightbulb size={20}/>, title: 'Exercise Helps', desc: 'Days with exercise show 20% better mood.', color: 'text-cyan-400' },
];

export default function MoodHistory({ darkMode }) {
  const [show, setShow] = useState(false);
  useEffect(() => { setShow(true); }, []);
  let stored = [];
  try { stored = JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch {}
  const chartData = stored.length >= 3 ? stored.slice(-7).map((m,i) => ({ name: `D${i+1}`, mood: m.mood, sleep: 5+Math.round(Math.random()*4) })) : mockWeek;

  return (
    <div className={`min-h-screen p-4 md:p-8 transition-all duration-500 ${show?'opacity-100':'opacity-0'} ${darkMode?'bg-[#0A0A0F]':'bg-gray-50'}`}>
      <div className="flex items-center justify-between mb-8">
        <h1 className={`text-3xl font-bold ${darkMode?'text-white':'text-gray-900'}`}>📈 Mood History</h1>
        <button onClick={()=>window.print()} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 transition-all text-sm">
          <Download size={16}/> Export
        </button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="glass-card rounded-2xl p-6">
          <h3 className={`font-semibold mb-4 ${darkMode?'text-white':'text-gray-900'}`}>7-Day Mood Score</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={chartData}>
              <defs><linearGradient id="moodG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#00BCD4" stopOpacity={0.3}/><stop offset="100%" stopColor="#00BCD4" stopOpacity={0}/></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)"/>
              <XAxis dataKey="name" stroke="#666"/><YAxis domain={[0,10]} stroke="#666"/>
              <Tooltip contentStyle={{background:'#1a1a2e',border:'1px solid rgba(255,255,255,0.1)',borderRadius:12}}/>
              <Area type="monotone" dataKey="mood" stroke="#00BCD4" fill="url(#moodG)" strokeWidth={2}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="glass-card rounded-2xl p-6">
          <h3 className={`font-semibold mb-4 ${darkMode?'text-white':'text-gray-900'}`}>Sleep Correlation</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)"/>
              <XAxis dataKey="name" stroke="#666"/><YAxis domain={[0,10]} stroke="#666"/>
              <Tooltip contentStyle={{background:'#1a1a2e',border:'1px solid rgba(255,255,255,0.1)',borderRadius:12}}/>
              <Bar dataKey="mood" fill="#7B2FBE" radius={[4,4,0,0]}/>
              <Bar dataKey="sleep" fill="#00BCD4" radius={[4,4,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* Trigger Heatmap */}
      <div className="glass-card rounded-2xl p-6 mb-8">
        <h3 className={`font-semibold mb-4 ${darkMode?'text-white':'text-gray-900'}`}>Trigger Heatmap</h3>
        <div className="grid grid-cols-7 gap-2">
          {triggers[0].map((t,i) => <div key={i} className="text-center text-xs text-gray-400 mb-1">{t}</div>)}
          {[1,2,3,4].map(w => triggers[0].map((_,c) => {
            const v = triggers[w][c]; const op = v/10;
            return <div key={`${w}-${c}`} className="aspect-square rounded-lg transition-all hover:scale-110" style={{background:`rgba(0,188,212,${op})`}} title={`Week ${w}: ${v}/10`}/>;
          }))}
        </div>
      </div>
      {/* Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {insights.map((ins,i) => (
          <div key={i} className="glass-card rounded-xl p-5 hover:bg-white/[0.03] transition-all">
            <div className={`mb-3 ${ins.color}`}>{ins.icon}</div>
            <h4 className={`font-semibold mb-1 ${darkMode?'text-white':'text-gray-900'}`}>{ins.title}</h4>
            <p className="text-gray-400 text-sm">{ins.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
