import { useState, useEffect } from 'react';
import { Star, Phone, X, Filter } from 'lucide-react';

const therapists = [
  { id: 1, name: 'Dr. Priya Sharma', initials: 'PS', spec: ['Anxiety', 'CBT'], match: 95, rating: 4.9, price: '₹1,500', color: 'bg-cyan-500' },
  { id: 2, name: 'Dr. Arjun Mehta', initials: 'AM', spec: ['Depression', 'Mindfulness'], match: 88, rating: 4.7, price: '₹1,200', color: 'bg-purple-500' },
  { id: 3, name: 'Dr. Kavya Reddy', initials: 'KR', spec: ['Trauma', 'EMDR'], match: 82, rating: 4.8, price: '₹2,000', color: 'bg-pink-500' },
  { id: 4, name: 'Dr. Rohan Iyer', initials: 'RI', spec: ['Stress', 'CBT'], match: 79, rating: 4.6, price: '₹1,000', color: 'bg-teal-500' },
  { id: 5, name: 'Dr. Ananya Das', initials: 'AD', spec: ['Anxiety', 'Couples'], match: 76, rating: 4.5, price: '₹1,800', color: 'bg-indigo-500' },
  { id: 6, name: 'Dr. Vikram Singh', initials: 'VS', spec: ['Depression', 'Addiction'], match: 73, rating: 4.4, price: '₹1,300', color: 'bg-orange-500' },
];
const allSpecs = [...new Set(therapists.flatMap(t => t.spec))];
const timeSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];

export default function Support({ darkMode }) {
  const [filter, setFilter] = useState('All');
  const [modal, setModal] = useState(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [booked, setBooked] = useState(false);
  const [show, setShow] = useState(false);
  useEffect(() => { setShow(true); }, []);

  const filtered = filter === 'All' ? therapists : therapists.filter(t => t.spec.includes(filter));

  return (
    <div className={`min-h-screen p-4 md:p-8 transition-all duration-500 ${show ? 'opacity-100' : 'opacity-0'} ${darkMode ? 'bg-[#0A0A0F]' : 'bg-gray-50'}`}>
      {/* Crisis Banner */}
      <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-6 flex items-center gap-3">
        <Phone size={20} className="text-red-400 shrink-0" />
        <p className="text-red-300 text-sm"><strong>If you&apos;re in crisis,</strong> call iCall: <a href="tel:9152987821" className="underline font-bold">9152987821</a> (India) — 24/7 helpline</p>
      </div>

      <h1 className={`text-3xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>🩺 Support</h1>
      {/* Filter */}
      <div className="flex items-center gap-2 mb-6 flex-wrap">
        <Filter size={16} className="text-gray-400" />
        {['All', ...allSpecs].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-4 py-1.5 rounded-full text-sm transition-all ${filter === s ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10'}`}>{s}</button>
        ))}
      </div>
      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(t => (
          <div key={t.id} className="glass-card rounded-2xl p-5 hover:bg-white/[0.03] transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-12 h-12 rounded-full ${t.color} flex items-center justify-center text-white font-bold text-sm`}>{t.initials}</div>
              <div className="flex-1">
                <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{t.name}</h3>
                <div className="flex gap-1.5 mt-0.5">{t.spec.map(s => <span key={s} className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-gray-400">{s}</span>)}</div>
              </div>
            </div>
            <div className="flex items-center justify-between mb-3 text-sm">
              <span className="text-cyan-400 font-semibold">{t.match}% match</span>
              <span className="flex items-center gap-1 text-yellow-400"><Star size={14} fill="currentColor" /> {t.rating}</span>
              <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{t.price}/hr</span>
            </div>
            <button onClick={() => { setModal(t); setBooked(false); setDate(''); setTime(''); }}
              className="w-full py-2.5 rounded-xl text-white font-semibold btn-glow text-sm">Book Session</button>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60" onClick={() => setModal(null)} />
          <div className="relative glass-card rounded-2xl p-6 w-full max-w-md animate-fade-in-up">
            <button onClick={() => setModal(null)} className="absolute top-4 right-4 text-gray-400 hover:text-white"><X size={20} /></button>
            {!booked ? (
              <>
                <h3 className="text-white font-bold text-lg mb-1">Book with {modal.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{modal.price}/hr • {modal.spec.join(', ')}</p>
                <label className="text-gray-400 text-sm mb-1 block">Select Date</label>
                <input type="date" value={date} onChange={e => setDate(e.target.value)}
                  className="w-full px-4 py-3 mb-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                <label className="text-gray-400 text-sm mb-1 block">Select Time</label>
                <div className="grid grid-cols-3 gap-2 mb-6">
                  {timeSlots.map(s => (
                    <button key={s} onClick={() => setTime(s)}
                      className={`py-2 rounded-lg text-sm transition-all ${time === s ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10'}`}>{s}</button>
                  ))}
                </div>
                <button onClick={() => date && time && setBooked(true)} disabled={!date || !time}
                  className="w-full py-3 rounded-xl text-white font-semibold btn-glow disabled:opacity-40">Confirm Booking</button>
              </>
            ) : (
              <div className="text-center py-6">
                <div className="text-4xl mb-3">✅</div>
                <h3 className="text-white font-bold text-lg mb-1">Booking Confirmed!</h3>
                <p className="text-gray-400 text-sm">{modal.name} • {date} at {time}</p>
                <button onClick={() => setModal(null)} className="mt-4 px-6 py-2 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 transition-all text-sm">Close</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
