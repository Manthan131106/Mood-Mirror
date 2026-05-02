import { useState, useEffect } from 'react';
import { BookOpen } from 'lucide-react';

const STORAGE_KEY = 'mm_journal';
const tagRules = [
  { words: ['sad', 'lonely', 'hopeless', 'depressed', 'crying'], tag: 'Low Mood', color: 'bg-red-500/20 text-red-400 border-red-500/30' },
  { words: ['anxious', 'worried', 'stress', 'nervous', 'panic'], tag: 'Anxiety', color: 'bg-orange-500/20 text-orange-400 border-orange-500/30' },
  { words: ['happy', 'grateful', 'joy', 'excited', 'wonderful'], tag: 'Positive', color: 'bg-green-500/20 text-green-400 border-green-500/30' },
  { words: ['tired', 'exhausted', 'sleepy', 'fatigue', 'drained'], tag: 'Fatigue', color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' },
  { words: ['angry', 'frustrated', 'irritated', 'annoyed', 'furious'], tag: 'Irritability', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
];

function getTags(text) {
  const lower = text.toLowerCase();
  return tagRules.filter(r => r.words.some(w => lower.includes(w))).map(r => ({ tag: r.tag, color: r.color }));
}

function getEntries() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch { return []; }
}

export default function Journal({ darkMode }) {
  const [text, setText] = useState('');
  const [entries, setEntries] = useState(getEntries);
  const [show, setShow] = useState(false);
  useEffect(() => { setShow(true); }, []);

  const submit = () => {
    if (!text.trim()) return;
    const tags = getTags(text);
    const entry = { text, tags, date: new Date().toISOString(), id: Date.now() };
    const updated = [entry, ...entries];
    setEntries(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setText('');
  };

  return (
    <div className={`min-h-screen p-4 md:p-8 transition-all duration-500 ${show ? 'opacity-100' : 'opacity-0'} ${darkMode ? 'bg-[#0A0A0F]' : 'bg-gray-50'}`}>
      <h1 className={`text-3xl font-bold mb-8 ${darkMode ? 'text-white' : 'text-gray-900'}`}>📝 Journal & NLP</h1>
      <div className="max-w-2xl mx-auto">
        <div className="glass-card rounded-2xl p-6 mb-8">
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={6} placeholder="Write freely..."
            className={`w-full bg-transparent border border-white/10 rounded-xl p-4 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${darkMode ? 'text-white placeholder-gray-500' : 'text-gray-900 placeholder-gray-400'}`} />
          {text && getTags(text).length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {getTags(text).map((t, i) => (
                <span key={i} className={`px-3 py-1 rounded-full text-xs font-medium border ${t.color}`}>{t.tag}</span>
              ))}
            </div>
          )}
          <button onClick={submit} className="mt-4 px-8 py-3 rounded-xl text-white font-semibold btn-glow">Save Entry</button>
        </div>
        <h2 className={`text-xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Past Entries</h2>
        <div className="space-y-3">
          {entries.map((e) => (
            <div key={e.id} className="glass-card rounded-xl p-4 hover:bg-white/[0.03] transition-all">
              <div className="flex justify-between items-start mb-2">
                <span className="text-gray-400 text-sm">{new Date(e.date).toLocaleDateString('en', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                <div className="flex gap-1.5">
                  {e.tags.map((t, i) => <span key={i} className={`px-2 py-0.5 rounded-full text-xs border ${t.color}`}>{t.tag}</span>)}
                </div>
              </div>
              <p className={`text-sm line-clamp-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{e.text}</p>
            </div>
          ))}
          {!entries.length && <p className="text-gray-500 text-center py-8">No entries yet. Start writing!</p>}
        </div>
      </div>
    </div>
  );
}
