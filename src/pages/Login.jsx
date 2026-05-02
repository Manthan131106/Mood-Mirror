import { useState, useEffect } from 'react';

const orbs = [
  { cls: 'animate-float-orb', color: 'bg-indigo-600', size: 'w-72 h-72', pos: 'top-[10%] left-[15%]' },
  { cls: 'animate-float-orb-2', color: 'bg-cyan-500', size: 'w-56 h-56', pos: 'top-[60%] right-[10%]' },
  { cls: 'animate-float-orb-3', color: 'bg-purple-600', size: 'w-64 h-64', pos: 'top-[30%] right-[25%]' },
  { cls: 'animate-float-orb-4', color: 'bg-cyan-400', size: 'w-48 h-48', pos: 'bottom-[15%] left-[30%]' },
];

export default function Login({ navigate, setUserName }) {
  const [tab, setTab] = useState('signin');
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [show, setShow] = useState(false);
  useEffect(() => { setShow(true); }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (tab === 'signup' && form.name) setUserName(form.name.split(' ')[0]);
    navigate('home');
  };

  return (
    <div className="min-h-screen bg-[#0A0A0F] flex items-center justify-center relative overflow-hidden">
      {orbs.map((o, i) => (
        <div key={i} className={`absolute ${o.pos} ${o.size} ${o.color} rounded-full opacity-20 blur-3xl ${o.cls}`} />
      ))}
      <div className={`relative z-10 w-full max-w-md mx-4 transition-all duration-700 ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="glass-card rounded-2xl p-8">
          <div className="text-center mb-8">
            <span className="text-3xl">🧠</span>
            <h2 className="text-2xl font-bold text-white mt-2">MoodMirror</h2>
          </div>
          <div className="flex mb-8 border-b border-white/10">
            {['signin', 'signup'].map((t) => (
              <button key={t} onClick={() => setTab(t)}
                className={`flex-1 pb-3 text-sm font-semibold transition-all ${tab === t ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-gray-500 hover:text-gray-300'}`}>
                {t === 'signin' ? 'Sign In' : 'Sign Up'}
              </button>
            ))}
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            {tab === 'signup' && (
              <input type="text" placeholder="Full Name" value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all" />
            )}
            <input type="email" placeholder="Email" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all" />
            <input type="password" placeholder="Password" value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all" />
            {tab === 'signup' && (
              <input type="password" placeholder="Confirm Password" value={form.confirm}
                onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all" />
            )}
            {tab === 'signin' && (
              <div className="text-right"><button type="button" className="text-cyan-400 text-sm hover:text-cyan-300">Forgot password?</button></div>
            )}
            <button type="submit" className="w-full py-3 rounded-xl text-white font-semibold btn-glow transition-all hover:scale-[1.02]">
              {tab === 'signin' ? 'Sign In' : 'Create Account'}
            </button>
          </form>
          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3 text-gray-500 text-xs"><div className="flex-1 h-px bg-white/10" /><span>or</span><div className="flex-1 h-px bg-white/10" /></div>
            <button className="w-full py-3 rounded-xl border border-white/10 text-gray-300 text-sm hover:bg-white/5 transition-all flex items-center justify-center gap-2">
              <span>🔵</span> Continue with Google
            </button>
            <button className="w-full py-3 rounded-xl border border-white/10 text-gray-300 text-sm hover:bg-white/5 transition-all flex items-center justify-center gap-2">
              <span>🍎</span> Continue with Apple
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
