import { motion } from "motion/react";
import { useEffect, useState, useRef } from "react";

interface Node {
  id: string;
  label: string;
  sub: string;
  color: string;
  x: number;
  y: number;
  isCore?: boolean;
}

const NODES: Node[] = [
  { id: 'kaptan', label: 'KAPTAN', sub: 'Kullanıcı', color: '#818cf8', x: 0.50, y: 0.04 },
  { id: 'redmi', label: 'REDMI NOTE', sub: 'Android · Termux', color: '#818cf8', x: 0.14, y: 0.04 },
  { id: 'tg', label: 'TELEGRAM', sub: 'PTB · webhook', color: '#22d3ee', x: 0.50, y: 0.15 },
  { id: 'bot', label: 'theia.service', sub: 'main.py · systemd', color: '#22d3ee', x: 0.50, y: 0.27 },
  { id: 'handler', label: 'HANDLER', sub: 'message.py', color: '#22d3ee', x: 0.50, y: 0.40 },
  { id: 'gatekeeper', label: 'GATEKEEPER', sub: 'risk classifier', color: '#f43f5e', x: 0.30, y: 0.33 },
  { id: 'memory', label: 'MEMORY AGT', sub: 'dinamik vault', color: '#fbbf24', x: 0.16, y: 0.50 },
  { id: 'soul_ag', label: 'SOUL AGENT', sub: 'sabit zemin', color: '#22d3ee', x: 0.68, y: 0.50 },
  { id: 'soul', label: 'SOUL API', sub: 'theia-soul.service', color: '#22d3ee', x: 0.86, y: 0.50, isCore: true },
  { id: 'db', label: 'theia.db', sub: 'SQLite', color: '#fbbf24', x: 0.86, y: 0.65 },
  { id: 'bridge', label: 'BRIDGE', sub: 'obsidian_bridge', color: '#818cf8', x: 0.50, y: 0.80 },
  { id: 'vault', label: 'OBSIDIAN', sub: 'TheiaMemory/', color: '#fbbf24', x: 0.16, y: 0.92 },
  { id: 'claude', label: 'GEMINI', sub: 'neural core', color: '#22d3ee', x: 0.50, y: 0.95 },
];

const EDGES = [
  { from: 'kaptan', to: 'tg' },
  { from: 'tg', to: 'bot' },
  { from: 'bot', to: 'handler' },
  { from: 'handler', to: 'gatekeeper' },
  { from: 'handler', to: 'memory' },
  { from: 'handler', to: 'soul_ag' },
  { from: 'handler', to: 'claude' },
  { from: 'soul_ag', to: 'soul' },
  { from: 'soul', to: 'db' },
  { from: 'bridge', to: 'soul' },
  { from: 'vault', to: 'bridge' },
];

export function ArchitectureMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-[600px] bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.07)] rounded-xl overflow-hidden mb-12 shadow-inner">
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {EDGES.map((edge, i) => {
          const from = NODES.find(n => n.id === edge.from);
          const to = NODES.find(n => n.id === edge.to);
          if (!from || !to) return null;

          const x1 = from.x * dimensions.width;
          const y1 = from.y * dimensions.height;
          const x2 = to.x * dimensions.width;
          const y2 = to.y * dimensions.height;

          return (
            <g key={i}>
              <motion.line
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.2 }}
                transition={{ duration: 2, delay: i * 0.1 }}
                x1={x1} y1={y1} x2={x2} y2={y2}
                stroke={from.color}
                strokeWidth="1"
              />
              <motion.circle
                r="2"
                fill={from.color}
                animate={{
                  cx: [x1, x2],
                  cy: [y1, y2],
                  opacity: [0, 1, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.5,
                  ease: "easeInOut"
                }}
              />
            </g>
          );
        })}
      </svg>

      {NODES.map((node) => (
        <motion.div
          key={node.id}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="absolute -translate-x-1/2 -translate-y-1/2 group"
          style={{
            left: `${node.x * 100}%`,
            top: `${node.y * 100}%`,
          }}
        >
          <div 
            className={`px-3 py-2 rounded-lg border backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:-translate-y-1 cursor-default
              ${node.isCore ? 'bg-theia-purple/20 border-theia-purple/50 shadow-[0_0_30px_rgba(124,110,245,0.3)]' : 'bg-white/5 border-white/10'}`}
            style={{ borderColor: `${node.color}44` }}
          >
            <div className="font-orbitron text-[9px] font-bold tracking-[0.15em] uppercase mb-0.5" style={{ color: node.color }}>
              {node.label}
            </div>
            <div className="font-mono text-[8px] text-muted whitespace-nowrap">
              {node.sub}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
