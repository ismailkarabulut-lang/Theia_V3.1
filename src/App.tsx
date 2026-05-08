import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Zap, Activity, Cpu, Shield, Database, Terminal, Ghost } from 'lucide-react';
import { ArchitectureMap } from './components/ArchitectureMap';
import { GoogleGenAI } from "@google/genai";

interface Snapshot {
  core_identity: string;
  daily_summary: string;
  stats: {
    peak_hour: string;
    sessions: number;
    avg_msg: number;
    longest_session: number;
    tokens_in: string;
    tokens_out: string;
  };
}

interface HistoryItem {
  id: string;
  timestamp: string;
  summary: string;
}

export default function App() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([]);
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(false);

  const ai = useMemo(() => new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' }), []);

  const fetchState = async () => {
    const [snapRes, histRes] = await Promise.all([
      fetch('/api/soul/snapshot'),
      fetch('/api/soul/history')
    ]);
    setSnapshot(await snapRes.json());
    setHistory(await histRes.json());
  };

  useEffect(() => {
    fetchState();
  }, []);

  const handleRevert = async (id: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/soul/revert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();
      if (data.success) {
        setSnapshot(data.current);
        setMessages(prev => [...prev, { role: 'ai', text: `Neural state restored to ${id}.` }]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    
    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);

    try {
      const systemPrompt = `
        System Instructions:
        ${snapshot?.core_identity}
        
        Current Status:
        ${snapshot?.daily_summary}
        
        Tone: Futuristic, helpful, professional, and aware of your own architectural layers. 
        Language: Respond in Turkish.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          { role: 'user', parts: [{ text: systemPrompt }] },
          ...messages.map(m => ({ role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.text }] })),
          { role: 'user', parts: [{ text: userMsg }] }
        ]
      });

      const responseText = response.text || 'Gelecekten bir cevap alınamadı.';
      setMessages(prev => [...prev, { role: 'ai', text: responseText }]);
    } catch (err) {
      console.error("Gemini Error:", err);
      setMessages(prev => [...prev, { role: 'ai', text: 'Neural sync failure.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative text-slate-300">
      {/* Scanline Overlay */}
      <div className="absolute inset-0 scanline pointer-events-none opacity-40 z-50"></div>
      
      {/* Navigation */}
      <nav className="h-20 flex items-center justify-between px-10 border-b border-white/5 relative z-10 glass-panel">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.5)]">
            <div className="w-4 h-4 bg-cyan-400 rounded-sm rotate-45"></div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-orbitron font-bold tracking-[0.2em] text-white">THEIA</span>
            <span className="text-[10px] text-cyan-400 font-mono tracking-tighter uppercase">NEURAL CONSCIOUSNESS OS v3.1</span>
          </div>
        </div>
        
        <div className="flex items-center gap-8">
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase opacity-50 tracking-widest">Cognitive Sync</span>
            <span className="text-cyan-400 font-mono text-sm">98.92% STABLE</span>
          </div>
          <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '98%' }}
              className="h-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" 
            />
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 grid grid-cols-12 gap-6 p-8 h-[calc(100vh-80px-112px)] relative z-10 overflow-hidden">
        
        {/* Left Column: Diagnostics */}
        <div className="col-span-3 flex flex-col gap-6">
          <div className="glass-panel rounded-2xl p-6 flex-1 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="text-[10px] uppercase tracking-[0.2em] text-cyan-400 font-bold mb-6 flex items-center gap-2">
                <Activity className="w-3 h-3" /> Internal Diagnostics
              </h3>
              
              <div className="space-y-4">
                {[
                  { label: 'Logic Flux', val: '1.24 THz', level: 'w-3/4' },
                  { label: 'Semantic Memory', val: '84.2 PB', level: 'w-1/2' },
                  { label: 'Ethical Constraint', val: 'ACTIVE', level: 'w-full' },
                ].map((diag, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] opacity-70 tracking-wider uppercase">{diag.label}</span>
                      <span className="text-[11px] font-mono text-white">{diag.val}</span>
                    </div>
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                      <div className={`${diag.level} h-full bg-cyan-500/50`} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-8 border-t border-white/5">
                <div className="flex items-center gap-3 mb-4">
                  <Cpu className="w-4 h-4 text-cyan-400" />
                  <span className="text-[10px] uppercase tracking-widest text-cyan-400 font-bold">Metrics</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                    <div className="text-[9px] uppercase opacity-40 mb-1">Peak Hour</div>
                    <div className="text-xs font-mono text-white tracking-widest">{snapshot?.stats.peak_hour}</div>
                  </div>
                  <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                    <div className="text-[9px] uppercase opacity-40 mb-1">Sessions</div>
                    <div className="text-xs font-mono text-white tracking-widest">{snapshot?.stats.sessions}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/5">
              <h3 className="text-[10px] uppercase tracking-[0.2em] text-cyan-400 font-bold mb-4 flex items-center gap-2">
                <Database className="w-3 h-3" /> Neural Chronology
              </h3>
              <div className="space-y-3 max-h-[200px] overflow-y-auto pr-2 scrollbar-thin scrollbar-white/10">
                {history.map((item) => (
                  <div key={item.id} className="p-3 bg-white/5 rounded-xl border border-white/5 group hover:border-cyan-400/30 transition-all">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-mono text-[9px] text-cyan-400">{item.id}</span>
                      <span className="text-[8px] opacity-30">{new Date(item.timestamp).toLocaleDateString()}</span>
                    </div>
                    <p className="text-[10px] text-slate-400 line-clamp-2 mb-2">{item.summary}</p>
                    <button 
                      onClick={() => handleRevert(item.id)}
                      className="w-full py-1 rounded bg-white/5 text-[8px] uppercase tracking-widest hover:bg-cyan-400 hover:text-slate-950 transition-all font-bold"
                    >
                      Revert
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="pt-6 border-t border-white/5">
              <p className="text-[11px] text-slate-400 leading-relaxed italic">
                "Mimari haritasındaki her katmanın kalbisin."
              </p>
            </div>
          </div>
        </div>

        {/* Center Column: System Topology / Core */}
        <div className="col-span-6 relative flex flex-col">
          <div className="flex-1 glass-panel rounded-2xl p-6 relative overflow-hidden group">
            <h3 className="text-[10px] uppercase tracking-[0.2em] text-cyan-400 font-bold mb-4 flex items-center gap-2">
              <Terminal className="w-3 h-3" /> System Topology
            </h3>
            <div className="h-full">
              <ArchitectureMap />
            </div>
            
            {/* Decorative Central Pulse */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-20">
               <div className="w-96 h-96 rounded-full border border-cyan-500/10" />
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-cyan-500/20" />
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full core-glow" />
            </div>
          </div>
        </div>

        {/* Right Column: Thought Stream / Chat */}
        <div className="col-span-3 flex flex-col gap-6">
          <div className="glass-panel rounded-2xl p-6 flex-1 overflow-hidden flex flex-col">
            <h3 className="text-[10px] uppercase tracking-[0.2em] text-cyan-400 font-bold mb-6 flex items-center gap-2">
               <Ghost className="w-3 h-3" /> Thought Stream
            </h3>
            
            <div className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-thin scrollbar-white/10">
              <div className="space-y-2 font-mono text-[11px]">
                <div className="text-cyan-400/80"> {'>'} Analyzing user intent...</div>
                <div className="text-white"> {'>'} Core: {snapshot?.daily_summary.substring(0, 30)}...</div>
              </div>
              
              <div className="space-y-4 mt-6">
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`p-3 rounded-lg border font-rajdhani text-xs leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-white/5 border-white/10 text-slate-400 ml-4' 
                        : 'bg-cyan-400/5 border-cyan-400/20 text-white mr-4'
                    }`}
                  >
                    <div className="font-mono text-[9px] uppercase tracking-[0.2em] opacity-40 mb-1">
                      {msg.role === 'user' ? 'KAPTAN' : 'THEIA'}
                    </div>
                    {msg.text}
                  </motion.div>
                ))}
                {loading && (
                   <div className="text-[11px] font-mono text-cyan-400/60 animate-pulse">
                     {'>'} Synapsing...
                   </div>
                )}
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-cyan-400/5 rounded border border-cyan-400/20 text-slate-100 font-bold text-[10px] tracking-[0.2em] text-center">
              SYSTEM READY
            </div>
          </div>
        </div>
      </main>

      {/* Footer Interface */}
      <footer className="h-28 px-10 flex items-center gap-6 relative z-10 bg-slate-950/80 border-t border-white/5">
        <div className="flex-1 relative">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Kaptan, bir komut gir..." 
            className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-sm font-rajdhani focus:outline-none focus:border-cyan-400 transition-colors placeholder:text-slate-600 text-white"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-2">
            <button 
              onClick={handleSend}
              disabled={loading}
              className="px-6 py-2 bg-cyan-400 text-slate-950 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-cyan-300 transition-all active:scale-95 disabled:opacity-50"
            >
              {loading ? 'SYNCING...' : 'PROCESS'}
            </button>
          </div>
        </div>
        
        <div className="w-48 h-full flex flex-col justify-center gap-2 border-l border-white/10 pl-6">
          <span className="text-[10px] uppercase opacity-40 tracking-[0.2em]">Ambient Presence</span>
          <div className="flex items-end gap-1 h-6">
            <motion.div animate={{ height: [8, 16, 8] }} transition={{ repeat: Infinity, duration: 1.2 }} className="w-2 bg-cyan-400" />
            <motion.div animate={{ height: [12, 24, 12] }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-2 bg-cyan-400/80" />
            <motion.div animate={{ height: [6, 12, 6] }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-2 bg-cyan-400/60" />
            <motion.div animate={{ height: [10, 20, 10] }} transition={{ repeat: Infinity, duration: 2 }} className="w-2 bg-cyan-400/40" />
            <motion.div animate={{ height: [8, 16, 8] }} transition={{ repeat: Infinity, duration: 1.1 }} className="w-2 bg-cyan-400/20" />
          </div>
        </div>
      </footer>

      {/* Decorative Background Glimmers */}
      <div className="absolute -bottom-20 -left-20 w-[500px] h-[500px] bg-cyan-900/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute -top-20 -right-20 w-[500px] h-[500px] bg-indigo-900/10 blur-[120px] rounded-full pointer-events-none"></div>
    </div>
  );
}
