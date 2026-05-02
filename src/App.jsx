import { useState, useEffect, useCallback } from 'react';
import { Menu, X, Sun, Moon, ArrowLeft } from 'lucide-react';
import GetStarted from './pages/GetStarted';
import Login from './pages/Login';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import FaceRecognition from './pages/FaceRecognition';
import VoiceAnalysis from './pages/VoiceAnalysis';
import Journal from './pages/Journal';
import MoodHistory from './pages/MoodHistory';
import Reflections from './pages/Reflections';
import Support from './pages/Support';
import ChatWidget from './components/ChatWidget';

const navLinks = [
  { page: 'home', label: 'Home' },
  { page: 'dashboard', label: 'Dashboard' },
  { page: 'history', label: 'Reports' },
  { page: 'journal', label: 'Journal' },
  { page: 'support', label: 'Support' },
];

const subPages = ['dashboard', 'face', 'voice', 'journal', 'history', 'reflections', 'support'];

export default function App() {
  const [page, setPage] = useState('getstarted');
  const [userName, setUserName] = useState('Alex');
  const [darkMode, setDarkMode] = useState(() => {
    try { return localStorage.getItem('mm_dark') !== 'false'; } catch { return true; }
  });
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('mm_dark', darkMode);
  }, [darkMode]);

  const navigate = useCallback((p) => {
    setPage(p);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const showNav = !['getstarted', 'login'].includes(page);
  const isSubPage = subPages.includes(page);
  const bg = darkMode ? 'bg-[#0A0A0F] text-white' : 'bg-gray-50 text-gray-900';

  return (
    <div className={`min-h-screen ${bg} transition-colors duration-300`}>
      {/* Navbar */}
      {showNav && (
        <nav className={`sticky top-0 z-30 border-b transition-colors duration-300 ${darkMode ? 'bg-[#0A0A0F]/80 border-white/10' : 'bg-white/80 border-gray-200'}`}
          style={{ backdropFilter: 'blur(12px)' }}>
          <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {isSubPage && (
                <button onClick={() => navigate('home')} className="p-1.5 rounded-lg hover:bg-white/10 transition-all mr-1">
                  <ArrowLeft size={20} className={darkMode ? 'text-gray-300' : 'text-gray-600'} />
                </button>
              )}
              <button onClick={() => navigate('home')} className="flex items-center gap-2 font-bold text-lg">
                <span>🧠</span>
                <span className="gradient-text-cyan">MoodMirror</span>
              </button>
            </div>
            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(l => (
                <button key={l.page} onClick={() => navigate(l.page)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${page === l.page ? 'bg-cyan-500/10 text-cyan-400' : `${darkMode ? 'text-gray-400 hover:text-white hover:bg-white/5' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'}`}`}>
                  {l.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => setDarkMode(!darkMode)} className={`p-2 rounded-lg transition-all ${darkMode ? 'hover:bg-white/10 text-gray-300' : 'hover:bg-gray-100 text-gray-600'}`}>
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center text-white text-sm font-bold">
                {userName.charAt(0).toUpperCase()}
              </div>
              <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 rounded-lg hover:bg-white/10">
                {menuOpen ? <X size={20} className={darkMode ? 'text-white' : 'text-gray-900'} /> : <Menu size={20} className={darkMode ? 'text-white' : 'text-gray-900'} />}
              </button>
            </div>
          </div>
          {/* Mobile menu */}
          {menuOpen && (
            <div className={`md:hidden border-t px-4 py-3 space-y-1 ${darkMode ? 'border-white/10 bg-[#0A0A0F]' : 'border-gray-200 bg-white'}`}>
              {navLinks.map(l => (
                <button key={l.page} onClick={() => navigate(l.page)}
                  className={`block w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all ${page === l.page ? 'bg-cyan-500/10 text-cyan-400' : `${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}`}>
                  {l.label}
                </button>
              ))}
            </div>
          )}
        </nav>
      )}

      {/* Pages */}
      {page === 'getstarted' && <GetStarted navigate={navigate} />}
      {page === 'login' && <Login navigate={navigate} setUserName={setUserName} />}
      {page === 'home' && <Home navigate={navigate} userName={userName} />}
      {page === 'dashboard' && <Dashboard darkMode={darkMode} />}
      {page === 'face' && <FaceRecognition darkMode={darkMode} />}
      {page === 'voice' && <VoiceAnalysis darkMode={darkMode} />}
      {page === 'journal' && <Journal darkMode={darkMode} />}
      {page === 'history' && <MoodHistory darkMode={darkMode} />}
      {page === 'reflections' && <Reflections darkMode={darkMode} />}
      {page === 'support' && <Support darkMode={darkMode} />}

      {/* Global Chat Widget */}
      <ChatWidget />
    </div>
  );
}
