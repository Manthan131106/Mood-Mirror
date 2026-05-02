import { useState, useEffect } from 'react';
import { Camera, RefreshCw } from 'lucide-react';

const emotions = [
  { label: 'Happy', color: '#4CAF50', conf: 87 },
  { label: 'Calm', color: '#00BCD4', conf: 72 },
  { label: 'Anxious', color: '#FF9800', conf: 65 },
  { label: 'Stressed', color: '#E91E63', conf: 58 },
];

const faceDots = [
  [90,40],[70,55],[110,55],[65,70],[90,70],[115,70],[75,90],[90,85],[105,90],[80,105],[90,110],[100,105],
  [60,60],[120,60],[90,55],[75,75],[105,75],[85,95],[95,95],[70,45],[110,45]
];

export default function FaceRecognition({ darkMode }) {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [show, setShow] = useState(false);
  useEffect(() => { setShow(true); }, []);

  const startScan = () => {
    setScanning(true);
    setResult(null);
    setTimeout(() => {
      setScanning(false);
      const e = emotions[Math.floor(Math.random() * emotions.length)];
      setResult({ ...e, conf: e.conf + Math.floor(Math.random() * 10) });
    }, 3000);
  };

  return (
    <div className={`min-h-screen p-4 md:p-8 transition-all duration-500 ${show ? 'opacity-100' : 'opacity-0'} ${darkMode ? 'bg-[#0A0A0F]' : 'bg-gray-50'}`}>
      <h1 className={`text-3xl font-bold mb-8 ${darkMode ? 'text-white' : 'text-gray-900'}`}>📸 Face Recognition</h1>
      <div className="max-w-lg mx-auto">
        {/* Viewfinder */}
        <div className="relative w-full aspect-square rounded-2xl border-2 border-cyan-500/30 overflow-hidden mb-6"
          style={{ boxShadow: '0 0 30px rgba(0,188,212,0.15)', background: darkMode ? '#12121a' : '#f0f0f5' }}>
          {/* Face outline */}
          <svg viewBox="0 0 180 160" className="absolute inset-0 w-full h-full opacity-20">
            <ellipse cx="90" cy="80" rx="50" ry="65" fill="none" stroke="#00BCD4" strokeWidth="1" strokeDasharray="4 4" />
          </svg>
          {scanning && (
            <>
              <div className="absolute left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-scan" />
              <div className="absolute inset-0 bg-cyan-500/5 animate-pulse" />
            </>
          )}
          {result && (
            <svg viewBox="0 0 180 160" className="absolute inset-0 w-full h-full">
              {faceDots.map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="1.5" fill={result.color} opacity="0.7">
                  <animate attributeName="opacity" values="0.4;0.9;0.4" dur={`${1 + Math.random()}s`} repeatCount="indefinite" />
                </circle>
              ))}
            </svg>
          )}
          <div className="absolute inset-0 flex items-center justify-center">
            {!scanning && !result && <Camera size={48} className="text-gray-600" />}
            {scanning && <p className="text-cyan-400 font-semibold animate-pulse text-lg">Scanning...</p>}
          </div>
        </div>

        {!result ? (
          <button onClick={startScan} disabled={scanning}
            className="w-full py-4 rounded-xl text-white font-semibold btn-glow disabled:opacity-50 text-lg">
            {scanning ? 'Analyzing...' : 'Start Face Scan'}
          </button>
        ) : (
          <div className="glass-card rounded-2xl p-6 animate-fade-in-up">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-gray-400 text-sm">Detected Emotion</p>
                <p className="text-2xl font-bold" style={{ color: result.color }}>{result.label}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-400 text-sm">Confidence</p>
                <p className="text-2xl font-bold text-white">{result.conf}%</p>
              </div>
            </div>
            <div className="w-full h-2 rounded-full bg-white/10 mb-6">
              <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${result.conf}%`, background: result.color }} />
            </div>
            <button onClick={() => { setResult(null); }} className="w-full py-3 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 transition-all flex items-center justify-center gap-2">
              <RefreshCw size={16} /> Re-scan
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
