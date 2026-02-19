import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2 } from 'lucide-react';

const App = () => {
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("jot_engine_data");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("jot_engine_data", JSON.stringify(notes));
  }, [notes]);

  // Exact Card Styles from Image
  const cardThemes = [
    { bg: "from-cyan-500/40 via-blue-600/20", glow: "shadow-[0_0_30px_rgba(6,182,212,0.3)]", accent: "#06b6d4" },
    { bg: "from-red-600/40 via-rose-900/20", glow: "shadow-[0_0_30px_rgba(225,29,72,0.3)]", accent: "#e11d48" },
    { bg: "from-orange-500/40 via-red-900/20", glow: "shadow-[0_0_30px_rgba(249,115,22,0.3)]", accent: "#f97316" },
    { bg: "from-yellow-400/40 via-amber-900/20", glow: "shadow-[0_0_30px_rgba(250,204,21,0.3)]", accent: "#facc15" }
  ];

  const addNote = (e) => {
    e.preventDefault();
    if (!title.trim() || !details.trim()) return;
    const newNote = { 
      id: Date.now(), 
      title, 
      details,
      theme: cardThemes[notes.length % cardThemes.length]
    };
    setNotes([newNote, ...notes]);
    setTitle('');
    setDetails('');
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#020205] text-white p-6 md:p-12 font-sans relative overflow-hidden flex items-center justify-center">
      
      {/* Background Star/Grid (Exact as Image) */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle, #4f46e5 0.5px, transparent 0.5px)', backgroundSize: '50px 50px' }}></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(79,70,229,0.1),transparent)]"></div>

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start relative z-10">
        
        {/* LEFT: JOT. ENGINE Console */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-5 relative group"
        >
          {/* Main Card Glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 rounded-[35px] blur opacity-25"></div>
          
          <div className="relative bg-[#0a0a0f]/90 border border-white/10 p-12 rounded-[35px] backdrop-blur-xl shadow-2xl">
            <h1 className="text-5xl font-black italic tracking-tighter mb-10 text-center uppercase">
              JOT. <span className="text-white/90">ENGINE</span>
            </h1>

            {/* Audio Visualizer (Exact animation from Image) */}
            <div className="flex justify-center items-center gap-1.5 mb-14 h-20">
              {[...Array(24)].map((_, i) => (
                <motion.div 
                  key={i} 
                  animate={{ height: [15, Math.random() * 60 + 20, 15] }}
                  transition={{ repeat: Infinity, duration: 0.6 + Math.random() * 0.4 }}
                  className="w-1 bg-gradient-to-t from-blue-600 to-cyan-300 rounded-full"
                ></motion.div>
              ))}
            </div>

            <form onSubmit={addNote} className="space-y-8">
              <div className="space-y-2">
                <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.4em] ml-1">Topic</p>
                <input
                  type="text"
                  placeholder="TOPIC"
                  className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:border-cyan-500/50 outline-none transition-all font-bold tracking-tight text-white/80 placeholder:text-white/10"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.4em] ml-1">Details</p>
                <textarea
                  placeholder="DETAILS"
                  rows="3"
                  className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:border-cyan-500/50 outline-none transition-all resize-none text-white/60 placeholder:text-white/10"
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(37,99,235,0.4)" }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-5 bg-gradient-to-r from-[#1fb6ff] to-[#7e3ff2] text-white font-black uppercase tracking-[0.2em] rounded-full shadow-lg transition-all text-sm"
              >
                Sync Note
              </motion.button>
            </form>
          </div>
        </motion.div>

        {/* RIGHT: Grid of Dynamic Notes */}
        <div className="lg:col-span-7">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {notes.map((note) => (
                <motion.div 
                  key={note.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className={`relative h-[350px] rounded-[30px] p-10 border border-white/10 bg-gradient-to-br ${note.theme.bg} to-black overflow-hidden group hover:scale-[1.03] transition-all duration-500 ${note.theme.glow} shadow-2xl`}
                >
                  {/* Mesh/Wave Pattern Background */}
                  <div className="absolute inset-0 opacity-20 -z-10 bg-[url('https://www.transparenttextures.com/patterns/wave-cut.png')]"></div>
                  
                  <div className="flex flex-col h-full justify-between relative z-10">
                    <div className="flex justify-between items-start">
                      <div className="w-12 h-0.5 bg-white/20 rounded-full"></div>
                      <motion.button 
                        whileHover={{ scale: 1.2, color: "#ff4d4d" }}
                        onClick={() => deleteNote(note.id)}
                        className="text-white/20 transition-colors"
                      >
                        <Trash2 size={20} strokeWidth={2.5} />
                      </motion.button>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-3xl font-black uppercase leading-[1] tracking-tighter drop-shadow-2xl">
                        {note.title}
                      </h3>
                      <p className="text-white/50 text-[11px] font-bold leading-relaxed line-clamp-4 uppercase italic tracking-wide">
                        {note.details}
                      </p>
                    </div>

                    {/* Shimmering Progress/Footer Bar */}
                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ x: "-100%" }}
                        animate={{ x: "100%" }}
                        transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
                        className="h-full w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent shadow-[0_0_10px_white]"
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {notes.length === 0 && (
            <div className="h-[400px] flex items-center justify-center border border-white/5 rounded-[40px] bg-white/[0.02]">
              <p className="text-white/10 font-black tracking-[1em] uppercase italic">System Idle</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;