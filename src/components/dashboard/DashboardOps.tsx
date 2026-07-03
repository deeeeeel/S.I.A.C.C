import React, { useState, useEffect, useRef } from 'react';
import { Crosshair, Video, Network, Radar, AlertTriangle, Wallet, Users } from 'lucide-react';

/* ─── Odometer Hook ─── */
function useAnimatedCount(target: number, durationMs = 2000): number {
  const [count, setCount] = useState(0);
  const startTs = useRef<number | null>(null);
  const rafId = useRef<number>(0);

  useEffect(() => {
    const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

    const tick = (now: number) => {
      if (startTs.current === null) startTs.current = now;
      const elapsed = now - startTs.current;
      const progress = Math.min(elapsed / durationMs, 1);
      setCount(Math.round(easeOutExpo(progress) * target));
      if (progress < 1) {
        rafId.current = requestAnimationFrame(tick);
      }
    };

    rafId.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId.current);
  }, [target, durationMs]);

  return count;
}

/* ─── Stat Card ─── */
interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  target: number;
  color: string;
  formatter?: (value: number) => string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, label, target, color, formatter }) => {
  const value = useAnimatedCount(target, 2000);
  const display = formatter ? formatter(value) : value.toLocaleString('id-ID');

  // Derive glow shadow from the color
  const glowShadow = `0 0 20px ${color}22, 0 0 40px ${color}11`;

  return (
    <div
      className="relative flex-1 min-w-[140px] bg-[#0d1a13] border border-[#1a3325] p-3 flex items-center gap-3 overflow-hidden group hover:border-opacity-80 transition-all duration-300"
      style={{ boxShadow: glowShadow }}
    >
      {/* Subtle background glow */}
      <div
        className="absolute -top-6 -right-6 w-20 h-20 rounded-full opacity-20 blur-2xl pointer-events-none transition-opacity duration-500 group-hover:opacity-40"
        style={{ background: color }}
      />

      <div className="shrink-0 p-2 border border-[#1a3325] bg-[#070e0a]" style={{ color }}>
        {icon}
      </div>

      <div className="flex flex-col min-w-0">
        <span className="text-2xl font-bold tabular-nums leading-none tracking-tight" style={{ color }}>
          {display}
        </span>
        <span className="font-mono-data text-[9px] text-[#839b8e] mt-1 uppercase tracking-wider truncate">
          {label}
        </span>
      </div>
    </div>
  );
};

/* ─── Stats Bar ─── */
const StatsBar = () => {
  const formatDana = (val: number): string => {
    const triliun = val / 1000;
    return `Rp ${triliun.toFixed(3).replace('.', '.')} T`;
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 shrink-0">
      <StatCard
        icon={<Crosshair size={18} />}
        label="Kasus Aktif"
        target={47}
        color="#D4AF37"
      />
      <StatCard
        icon={<Wallet size={18} />}
        label="Dana Terindikasi"
        target={2312}
        color="#ef4444"
        formatter={formatDana}
      />
      <StatCard
        icon={<Users size={18} />}
        label="Subjek Pengawasan"
        target={128}
        color="#10b981"
      />
      <StatCard
        icon={<Radar size={18} />}
        label="Operasi Berjalan"
        target={12}
        color="#D4AF37"
      />
    </div>
  );
};

const TacticalGIS = () => {
  return (
    <section className="tactical-panel col-span-12 lg:col-span-8 row-span-7 backdrop-blur-sm bg-[#0d1a13]/80">
      <div className="panel-header">
        <div className="flex items-center gap-2">
          <Crosshair className="text-[#D4AF37]" size={16} />
          <span className="panel-title">Panel A: Tactical GIS & Asset Tracking</span>
        </div>
        <div className="font-mono-data text-[9px] text-[#839b8e]">API: L3HARRIS</div>
      </div>
      <div className="flex-1 relative radar-container overflow-hidden flex items-center justify-center">
        <div className="absolute w-[100px] h-[100px] rounded-full border border-[#D4AF37]/30"></div>
        <div className="absolute w-[300px] h-[300px] rounded-full border border-[#D4AF37]/30"></div>
        <div className="absolute w-[500px] h-[500px] rounded-full border border-[#D4AF37]/30"></div>
        <div className="absolute w-[250px] h-[250px] rounded-full bg-[conic-gradient(from_0deg,transparent_70%,rgba(212,175,55,0.4)_100%)] animate-[spin_4s_linear_infinite]"></div>
        
        <div className="absolute w-2.5 h-2.5 bg-[#ef4444] rounded-full animate-ping" style={{ top: '30%', left: '40%' }}></div>
        <div className="absolute w-2.5 h-2.5 bg-[#ef4444] rounded-full" style={{ top: '30%', left: '40%' }}></div>
        <div className="absolute text-[10px] font-mono-data text-[#ef4444] bg-[#0A1310]/80 p-1 border border-[#ef4444]/50" style={{ top: '27%', left: '42%' }}>SCRAM Alert #882</div>
        
        <div className="absolute w-2 h-2 bg-[#D4AF37] rounded-sm animate-pulse" style={{ top: '60%', left: '65%' }}></div>
        <div className="absolute text-[10px] font-mono-data text-[#D4AF37] bg-[#0A1310]/80 p-1 border border-[#D4AF37]/50" style={{ top: '57%', left: '67%' }}>Mobil IMSI Catcher</div>
      </div>
    </section>
  );
};

const LiveOTT = () => {
  const [progress, setProgress] = useState(68);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => (p >= 100 ? 68 : p + Math.floor(Math.random() * 5)));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="tactical-panel col-span-12 lg:col-span-4 row-span-7 backdrop-blur-sm bg-[#0d1a13]/80">
      <div className="panel-header">
        <div className="flex items-center gap-2">
          <Video className="text-[#D4AF37]" size={16} />
          <span className="panel-title">Panel B: Live OTT & Extraction</span>
        </div>
        <span className="px-2 py-0.5 bg-[#ef4444] text-white text-[9px] font-bold uppercase animate-pulse">Live</span>
      </div>
      <div className="flex-1 p-3 flex flex-col gap-3 overflow-y-auto">
        <div className="relative w-full h-32 bg-black border border-[#1a3325] flex items-center justify-center shrink-0 overflow-hidden group">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)] z-10 pointer-events-none"></div>
          <div className="absolute top-2 left-2 z-20 font-mono-data text-[9px] text-[#ef4444] flex items-center gap-1">
            <span>REC</span><span className="animate-pulse">●</span><span>Cam 01</span>
          </div>
          <img src="https://images.unsplash.com/photo-1558000143-a612df23141e?auto=format&fit=crop&w=400&q=80" alt="CCTV" className="w-full h-full object-cover opacity-50 mix-blend-luminosity group-hover:scale-105 transition-transform duration-1000" />
          <div className="absolute bottom-2 right-2 z-20 font-mono-data text-[9px] text-white bg-black/50 px-1 border border-[#1a3325] backdrop-blur-md">TKP: JKT-SEL</div>
          {/* Target Box Overlay */}
          <div className="absolute w-16 h-24 border-2 border-[#ef4444] z-20 top-4 left-1/3 shadow-[0_0_10px_rgba(239,68,68,0.5)]">
            <div className="absolute -top-4 -right-1 text-[8px] bg-[#ef4444] text-white px-1 font-mono-data">MATCH 98%</div>
          </div>
        </div>
        
        <div className="border border-[#1a3325] bg-[#0A1310]/80 backdrop-blur-sm p-3 hover:border-[#D4AF37] transition-colors">
          <div className="flex justify-between items-end mb-2">
            <div className="text-[10px] font-mono-data text-[#D4AF37]">Cellebrite Responder</div>
            <div className="text-[10px] font-mono-data text-white">{Math.min(progress, 100)}%</div>
          </div>
          <div className="w-full bg-[#1a3325] h-1.5 mb-2 overflow-hidden rounded-full">
            <div className="bg-[#D4AF37] h-full transition-all duration-500 ease-out shadow-[0_0_10px_rgba(212,175,55,0.8)] relative" style={{ width: `${Math.min(progress, 100)}%` }}>
               <div className="absolute top-0 right-0 bottom-0 w-10 bg-gradient-to-r from-transparent to-white/50 animate-[translate_2s_linear_infinite]"></div>
            </div>
          </div>
          <div className="font-mono-data text-[9px] text-[#839b8e] flex justify-between">
            <span>{progress < 100 ? 'Parsing SQLite...' : 'Extraction Complete'}</span>
            <span className={progress >= 100 ? 'text-[#10b981]' : ''}>{progress < 100 ? 'SECURED' : 'READY'}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

const LinkAnalysis = () => {
  return (
    <section className="tactical-panel col-span-12 lg:col-span-8 row-span-5 backdrop-blur-sm bg-[#0d1a13]/80">
      <div className="panel-header">
        <div className="flex items-center gap-2">
          {/* @ts-ignore */}
          <Network className="text-[#D4AF37]" size={16} />
          <span className="panel-title">Panel C: Follow The Money (Link Analysis)</span>
        </div>
      </div>
      <div className="flex-1 w-full h-full relative cursor-move bg-[radial-gradient(#1a3325_1px,transparent_1px)] [background-size:20px_20px]">
        <div className="absolute top-2 left-2 z-10 bg-[#0A1310]/90 backdrop-blur-md border border-[#1a3325] p-2 hover:border-[#ef4444] transition-colors">
          <div className="font-mono-data text-[9px] text-[#ef4444] font-bold flex items-center gap-1">
            <AlertTriangle size={12} /> ANOMALI: Pencucian Uang (3 Lapis)
          </div>
        </div>
        {/* Placeholder for D3 graph, we will render a static impressive SVG representation for now or use D3 */}
        <div className="w-full h-full flex items-center justify-center">
            <div className="text-[#839b8e] font-mono-data text-xs animate-pulse">[ D3.js Link Analysis Engine Ready ]</div>
        </div>
      </div>
    </section>
  );
};

const OsintTicker = () => {
  const msgs = [
    { src: 'DARK WEB', txt: 'Database tender proyek PPS ditawarkan di RaidForums.', alert: true },
    { src: 'WEBINT', txt: 'Sentimen negatif meningkat 12% di X terkait lahan.', alert: false },
    { src: 'FINCEN', txt: 'Transaksi batas anomali terdeteksi Entitas Shell X.', alert: true },
    { src: 'INTERPOL', txt: 'Kecocokan facial recognition 85% di Changi.', alert: true }
  ];

  return (
    <section className="tactical-panel col-span-12 lg:col-span-4 row-span-5 backdrop-blur-sm bg-[#0d1a13]/80">
      <div className="panel-header">
        <div className="flex items-center gap-2">
          <Radar className="text-[#D4AF37]" size={16} />
          <span className="panel-title">Panel D: OSINT Ticker</span>
        </div>
      </div>
      <div className="flex-1 p-0 overflow-hidden relative bg-[#040806]">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0d1a13] z-10 pointer-events-none mt-16"></div>
        <ul className="font-mono-data text-[9px] p-2 flex flex-col gap-2">
          {msgs.map((m, i) => (
            <li key={i} className={`p-2 border-l-2 flex flex-col gap-1 ${m.alert ? 'border-[#ef4444] bg-[#ef4444]/10' : 'border-[#1a3325] bg-[#1a3325]/30'}`}>
              <div className={`font-bold ${m.alert ? 'text-[#ef4444]' : 'text-[#839b8e]'}`}>[{m.src}]</div>
              <div className="text-white">{m.txt}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export const DashboardOps = () => {
  const [time, setTime] = useState(new Date());
  
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col p-2 md:p-4 gap-4 h-full w-full">
      {/* Header Dashboard */}
      <header className="flex justify-between items-center pb-3 border-b border-[#1a3325] shrink-0">
        <div>
          <h2 className="text-lg font-bold text-white tracking-wide">COMMAND CENTER <span className="text-[#ef4444] animate-pulse">(LIVE)</span></h2>
          <p className="font-mono-data text-[10px] text-[#839b8e]">Monitoring Aset Taktis & Analisis Jaringan Terpusat</p>
        </div>
        
        <div className="hidden md:flex gap-2">
          <button className="px-3 py-1 text-[10px] font-mono-data bg-[#D4AF37] text-[#070e0a] font-bold border border-[#D4AF37] hover:bg-transparent hover:text-[#D4AF37] transition shadow-[0_0_10px_rgba(212,175,55,0.3)]">DEFAULT VIEW</button>
          <button className="px-3 py-1 text-[10px] font-mono-data bg-transparent text-[#839b8e] border border-[#1a3325] hover:border-[#D4AF37] hover:text-[#D4AF37] transition">MODE OTT</button>
          <button className="px-3 py-1 text-[10px] font-mono-data bg-transparent text-[#839b8e] border border-[#1a3325] hover:border-[#D4AF37] hover:text-[#D4AF37] transition">MODE AUDIT</button>
        </div>

        <div className="text-right flex items-center gap-4">
          <div className="text-left hidden lg:block border border-[#1a3325] p-1.5 bg-[#0A1310]/50 backdrop-blur-sm">
            <div className="font-mono-data text-[9px] text-[#839b8e]">SECURE LINK</div>
            <div className="font-mono-data text-xs text-[#10b981] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse shadow-[0_0_5px_#10b981]"></span> ENCRYPTED
            </div>
          </div>
          <div className="text-right">
            <div className="font-mono-data text-[10px] text-[#839b8e]">
              {time.toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' })}
            </div>
            <div className="font-mono-data text-sm text-white tracking-widest font-bold">
              {time.toLocaleTimeString('id-ID', { hour12: false })}
            </div>
          </div>
        </div>
      </header>

      {/* Animated Stats Bar */}
      <StatsBar />

      {/* Grid Dashboard */}
      <div className="flex-1 grid grid-cols-12 grid-rows-12 gap-4 min-h-0">
        <TacticalGIS />
        <LiveOTT />
        <LinkAnalysis />
        <OsintTicker />
      </div>
    </div>
  );
};
