import { useState, useEffect } from 'react';

const orbs = [
  { cls: 'animate-float-orb', color: 'bg-indigo-600', size: 'w-72 h-72', pos: 'top-[10%] left-[15%]' },
  { cls: 'animate-float-orb-2', color: 'bg-cyan-500', size: 'w-56 h-56', pos: 'top-[60%] right-[10%]' },
  { cls: 'animate-float-orb-3', color: 'bg-purple-600', size: 'w-64 h-64', pos: 'top-[30%] right-[25%]' },
  { cls: 'animate-float-orb-4', color: 'bg-cyan-400', size: 'w-48 h-48', pos: 'bottom-[15%] left-[30%]' },
  { cls: 'animate-float-orb-5', color: 'bg-indigo-500', size: 'w-40 h-40', pos: 'top-[5%] right-[40%]' },
  { cls: 'animate-float-orb-6', color: 'bg-purple-500', size: 'w-52 h-52', pos: 'bottom-[30%] left-[5%]' },
];

export default function GetStarted({ navigate }) {
  const [show, setShow] = useState(false);
  useEffect(() => { setShow(true); }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0F] flex items-center justify-center relative overflow-hidden">
      {orbs.map((o, i) => (
        <div key={i} className={`absolute ${o.pos} ${o.size} ${o.color} rounded-full opacity-20 blur-3xl ${o.cls}`} />
      ))}
      <div className={`relative z-10 text-center px-6 transition-all duration-700 ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="text-6xl mb-4">🧠</div>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">MoodMirror</h1>
        <p className="text-2xl md:text-3xl font-semibold gradient-text-cyan mb-3">Your Mind, Understood.</p>
        <p className="text-gray-400 text-lg mb-10 max-w-md mx-auto">AI-powered mental wellness, built around you.</p>
        <button
          onClick={() => navigate('login')}
          className="px-10 py-4 rounded-full text-white font-semibold text-lg btn-glow animate-pulse-glow transition-all duration-300 hover:scale-105"
        >
          Get Started →
        </button>
        <p className="mt-6 text-gray-500 text-sm">
          Already have an account?{' '}
          <button onClick={() => navigate('login')} className="text-cyan-400 hover:text-cyan-300 underline transition-colors">
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
}
