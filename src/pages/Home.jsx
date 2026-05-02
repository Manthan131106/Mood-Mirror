import { useRef, useEffect, useState } from 'react';

const leftBtns = [
  { label: 'Face Recognition', page: 'face', grad: 'from-cyan-400 to-purple-500' },
  { label: 'Voice Analysis', page: 'voice', grad: 'from-purple-500 to-indigo-600' },
  { label: 'Journal & NLP', page: 'journal', grad: 'from-indigo-500 to-blue-500' },
];
const rightBtns = [
  { label: 'Dashboard', page: 'dashboard', grad: 'from-cyan-400 to-teal-500' },
  { label: 'Mood History', page: 'history', grad: 'from-purple-500 to-pink-500' },
  { label: 'Reflections', page: 'reflections', grad: 'from-teal-400 to-green-500' },
  { label: 'Support', page: 'support', grad: 'from-pink-500 to-red-500' },
];

function Robot() {
  return (
    <div className="animate-robot-float">
      <svg width="180" height="280" viewBox="0 0 180 280">
        <defs>
          <linearGradient id="visor" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00BCD4" />
            <stop offset="100%" stopColor="#3C3489" />
          </linearGradient>
        </defs>
        <ellipse cx="90" cy="55" rx="45" ry="50" fill="#1a1a2e" stroke="#2a2a4a" strokeWidth="2" />
        <rect x="25" y="38" width="130" height="18" rx="9" fill="url(#visor)" opacity="0.9" />
        <circle cx="60" cy="47" r="4" fill="#00BCD4">
          <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="120" cy="47" r="4" fill="#00BCD4">
          <animate attributeName="opacity" values="1;0.3;1" dur="2s" begin="0.5s" repeatCount="indefinite" />
        </circle>
        <rect x="55" y="105" width="70" height="90" rx="10" fill="#12121a" stroke="#2a2a4a" strokeWidth="2" />
        <rect x="60" y="110" width="60" height="80" rx="8" fill="#1a1a2e" className="carbon-texture" />
        <circle cx="90" cy="140" r="8" fill="none" stroke="#00BCD4" strokeWidth="1.5" opacity="0.5">
          <animate attributeName="r" values="6;10;6" dur="2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.5;0.2;0.5" dur="2s" repeatCount="indefinite" />
        </circle>
        <rect x="20" y="115" width="30" height="70" rx="12" fill="#1a1a2e" stroke="#2a2a4a" strokeWidth="2" />
        <rect x="130" y="115" width="30" height="70" rx="12" fill="#1a1a2e" stroke="#2a2a4a" strokeWidth="2" />
        <rect x="60" y="200" width="25" height="60" rx="10" fill="#1a1a2e" stroke="#2a2a4a" strokeWidth="2" />
        <rect x="95" y="200" width="25" height="60" rx="10" fill="#1a1a2e" stroke="#2a2a4a" strokeWidth="2" />
        <rect x="55" y="255" width="30" height="15" rx="6" fill="#12121a" stroke="#2a2a4a" strokeWidth="1" />
        <rect x="95" y="255" width="30" height="15" rx="6" fill="#12121a" stroke="#2a2a4a" strokeWidth="1" />
      </svg>
    </div>
  );
}

export default function Home({ navigate, userName }) {
  const sec2 = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => { setShow(true); }, []);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  return (
    <div className={`transition-all duration-500 ${show ? 'opacity-100' : 'opacity-0'}`}>
      {/* HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center relative bg-[#0A0A0F] overflow-hidden px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(60,52,137,0.15)_0%,transparent_70%)]" />
        <div className="relative z-10 text-center animate-fade-in-up">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">{greeting}, {userName} 👋</h1>
          <p className="text-gray-400 text-lg mb-6">How are you feeling today? Let&apos;s find out.</p>
          <p className="text-4xl md:text-6xl font-bold gradient-text mb-10">Your Mind, Understood</p>
          <button onClick={() => sec2.current?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 rounded-full text-white font-semibold btn-glow animate-pulse-glow text-lg">
            ✨ Analyze My Mood
          </button>
        </div>
        {/* Wave */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden">
          <svg viewBox="0 0 1440 120" className="w-[200%] animate-wave" preserveAspectRatio="none">
            <path d="M0,80 C360,20 720,100 1080,40 C1260,10 1440,80 1440,80 L1440,120 L0,120 Z" fill="rgba(60,52,137,0.15)" />
            <path d="M0,90 C240,40 480,100 720,50 C960,10 1200,80 1440,60 L1440,120 L0,120 Z" fill="rgba(0,188,212,0.08)" />
          </svg>
        </div>
      </section>

      {/* ROBOT HUB */}
      <section ref={sec2} className="min-h-screen bg-[#0A0A0F] flex items-center justify-center relative overflow-hidden px-4 py-16">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <span className="text-[8rem] md:text-[12rem] font-black text-white/[0.02] tracking-widest">MOODMIRROR</span>
        </div>
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16 w-full max-w-6xl">
          {/* Left buttons */}
          <div className="flex flex-row lg:flex-col gap-3 lg:gap-5">
            {leftBtns.map((b) => (
              <button key={b.page} onClick={() => navigate(b.page)}
                className={`bg-gradient-to-r ${b.grad} px-6 py-3 rounded-full text-white font-semibold text-sm shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 whitespace-nowrap`}
                style={{ boxShadow: '0 0 20px rgba(0,188,212,0.2)' }}>
                {b.label}
              </button>
            ))}
          </div>
          <Robot />
          {/* Right buttons */}
          <div className="flex flex-row lg:flex-col flex-wrap justify-center gap-3 lg:gap-5">
            {rightBtns.map((b) => (
              <button key={b.page} onClick={() => navigate(b.page)}
                className={`bg-gradient-to-r ${b.grad} px-6 py-3 rounded-full text-white font-semibold text-sm shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 whitespace-nowrap`}
                style={{ boxShadow: '0 0 20px rgba(123,47,190,0.2)' }}>
                {b.label}
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
