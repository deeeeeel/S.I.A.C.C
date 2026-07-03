import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, useLocation, useNavigate } from 'react-router-dom';
import { Scale, Radar, Brain, FlaskConical, Fingerprint, ShieldCheck, LogOut } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <header className="w-full shrink-0 bg-[#040806] border-b border-[#1a3325] flex flex-col md:flex-row items-center justify-between px-4 z-[100]">
      {/* Logo Area */}
      <div className="flex items-center gap-3 py-3">
        <div className="w-8 h-8 shrink-0 bg-[#D4AF37] rounded-sm flex items-center justify-center text-[#070e0a]">
          <Scale size={20} weight="fill" />
        </div>
        <div>
          <h1 className="text-base font-bold tracking-wider text-white leading-tight">S.I.A.C.C</h1>
          <p className="font-mono-data text-[8px] text-[#D4AF37]">Pusat Komando Adhyaksa</p>
        </div>
      </div>

      {/* Navigation Area - Centered */}
      <nav className="flex-1 flex flex-row items-center justify-center gap-2 overflow-x-auto w-full hide-scrollbar">
        <Link to="/ops/dashboard" className={`nav-item !border-l-0 !border-b-[3px] !py-3 !px-3 ${location.pathname === '/ops/dashboard' ? '!border-b-[#D4AF37] !bg-[#D4AF37]/10 !text-[#D4AF37]' : ''}`}>
          <Radar className="shrink-0" size={16} />
          <span className="hidden lg:block whitespace-nowrap">Dashboard Operasional</span>
        </Link>
        <Link to="/ops/ingestion" className={`nav-item !border-l-0 !border-b-[3px] !py-3 !px-3 ${location.pathname === '/ops/ingestion' ? '!border-b-[#D4AF37] !bg-[#D4AF37]/10 !text-[#D4AF37]' : ''}`}>
          <Brain className="shrink-0" size={16} />
          <span className="hidden lg:block whitespace-nowrap">Ingesti Data Intelijen</span>
        </Link>
        <Link to="/ops/sandbox" className={`nav-item !border-l-0 !border-b-[3px] !py-3 !px-3 ${location.pathname === '/ops/sandbox' ? '!border-b-[#D4AF37] !bg-[#D4AF37]/10 !text-[#D4AF37]' : ''}`}>
          <FlaskConical className="shrink-0" size={16} />
          <span className="hidden lg:block whitespace-nowrap">Matriks Investigasi Lapangan</span>
        </Link>
        <Link to="/ops/forensics" className={`nav-item !border-l-0 !border-b-[3px] !py-3 !px-3 ${location.pathname === '/ops/forensics' ? '!border-b-[#D4AF37] !bg-[#D4AF37]/10 !text-[#D4AF37]' : ''}`}>
          <Fingerprint className="shrink-0" size={16} />
          <span className="hidden lg:block whitespace-nowrap">Forensik Siber</span>
        </Link>
        <Link to="/ops/tactical" className={`nav-item !border-l-0 !border-b-[3px] !py-3 !px-3 ${location.pathname === '/ops/tactical' ? '!border-b-[#ef4444] !bg-[#ef4444]/10 !text-[#ef4444]' : ''}`}>
          <ShieldCheck className="shrink-0" size={16} />
          <span className="hidden lg:block whitespace-nowrap">Komando Taktis</span>
        </Link>
      </nav>

      {/* Logout Area */}
      <div className="py-3">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 font-mono-data text-xs text-[#839b8e] hover:text-[#D4AF37] transition-colors">
          <LogOut className="shrink-0 rotate-180" size={16} />
          <span className="hidden md:block">Portal</span>
        </button>
      </div>
    </header>
  );
};

const BOOT_LINES = [
  '> INITIALIZING S.I.A.C.C MAINFRAME...',
  '> SECURE CHANNEL: AES-256-GCM... ESTABLISHED',
  '> BIOMETRIC AUTH: CLEARANCE LEVEL 5... GRANTED',
  '> LOADING INTELLIGENCE MODULES... 5/5 ACTIVE',
  '> ENCRYPTION LAYER: QUANTUM-SAFE... ONLINE',
  '> SYSTEM STATUS: ALL SYSTEMS OPERATIONAL',
];

const MODULE_CARDS = [
  { path: '/ops/dashboard', icon: Radar, title: 'Dashboard Ops', desc: 'Monitoring Taktis & Live OTT', accent: '#D4AF37', cta: 'Enter Module >' },
  { path: '/ops/ingestion', icon: Brain, title: 'Ingesti Data Intelijen', desc: 'Validasi OCR & Graf Otomatis', accent: '#D4AF37', cta: 'Enter Module >' },
  { path: '/ops/sandbox', icon: FlaskConical, title: 'Matriks Investigasi Lapangan', desc: 'Inferensi & Prediksi Pola M.I.L', accent: '#D4AF37', cta: 'Enter Module >' },
  { path: '/ops/forensics', icon: Fingerprint, title: 'Forensik Siber', desc: 'Ekstraksi Log & Jejak Digital', accent: '#D4AF37', cta: 'Enter Module >', muted: true },
  { path: '/ops/tactical', icon: ShieldCheck, title: 'Komando Taktis', desc: 'Lawful Interception & Ops', accent: '#ef4444', cta: 'Restricted Area >', muted: true },
];

const Portal = () => {
  const navigate = useNavigate();
  const [booted, setBooted] = useState(false);
  const [bootLines, setBootLines] = useState<string[]>([]);
  const [bootFading, setBootFading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    BOOT_LINES.forEach((line, i) => {
      const t = setTimeout(() => {
        if (!cancelled) setBootLines(prev => [...prev, line]);
      }, i * 300);
      timers.push(t);
    });

    const fadeTimer = setTimeout(() => {
      if (!cancelled) setBootFading(true);
    }, BOOT_LINES.length * 300 + 500);
    timers.push(fadeTimer);

    const bootTimer = setTimeout(() => {
      if (!cancelled) setBooted(true);
    }, BOOT_LINES.length * 300 + 1000);
    timers.push(bootTimer);

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <>
      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bootLineFadeIn {
          from { opacity: 0; transform: translateX(-8px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes cursorBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>

      {/* Boot Screen */}
      {!booted && (
        <div
          className="absolute inset-0 z-[300] bg-[#040806] flex flex-col items-center justify-center transition-opacity duration-500"
          style={{ opacity: bootFading ? 0 : 1 }}
        >
          <div className="w-full max-w-lg px-6">
            <p className="text-[#D4AF37] font-mono-data text-xs mb-6 tracking-widest">
              S.I.A.C.C MAINFRAME v4.2.1
            </p>
            <div className="space-y-2">
              {bootLines.map((line, i) => (
                <p
                  key={i}
                  className="font-mono-data text-[11px] text-[#10b981]"
                  style={{ animation: 'bootLineFadeIn 0.3s ease forwards' }}
                >
                  {line}
                </p>
              ))}
            </div>
            {!bootFading && (
              <span
                className="inline-block mt-4 font-mono-data text-[11px] text-[#10b981]"
                style={{ animation: 'cursorBlink 1s step-end infinite' }}
              >
                █
              </span>
            )}
          </div>
        </div>
      )}

      {/* Main Portal Content */}
      <div
        className="absolute inset-0 z-[200] bg-[#040806] flex flex-col items-center justify-center transition-opacity duration-500"
        style={{ opacity: booted ? 1 : 0, pointerEvents: booted ? 'auto' : 'none' }}
      >
        <div className="text-center mb-12" style={{ animation: booted ? 'fadeSlideUp 0.5s ease forwards' : 'none', opacity: booted ? undefined : 0 }}>
          <div className="flex justify-center items-center gap-4 mb-6">
            <div className="w-12 h-12 flex items-center justify-center bg-[#D4AF37] rounded-sm text-[#040806] shadow-[0_0_20px_-5px_rgba(212,175,55,0.4)]">
              <Scale size={32} />
            </div>
            <div className="text-left">
              <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-none mb-1">S.I.A.C.C</h1>
              <h2 className="text-[#D4AF37] font-mono-data text-[10px] md:text-xs tracking-widest uppercase">Pusat Komando Adhyaksa</h2>
            </div>
          </div>
          <p className="text-[#839b8e] mt-4 font-mono-data text-xs max-w-lg mx-auto leading-relaxed">
            Pilih modul portal akses (Role) untuk mendemokan sistem<br />Saraf Intelijen Terpadu dengan integrasi Real-Time.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-5 max-w-7xl px-4">
          {MODULE_CARDS.map((mod, index) => {
            const Icon = mod.icon;
            const isRed = mod.accent === '#ef4444';
            return (
              <div
                key={mod.path}
                onClick={() => navigate(mod.path)}
                className={`bg-[#0d1a13] border border-[#1a3325] rounded-xl p-5 md:p-6 cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:bg-[#0A1310] hover:border-[${mod.accent}] hover:shadow-[0_0_20px_-5px_rgba(${isRed ? '239,68,68' : '212,175,55'},0.2)] group w-full sm:w-[190px] md:w-[210px] flex flex-col items-start text-left`}
                style={booted ? { animation: 'fadeSlideUp 0.5s ease forwards', animationDelay: `${index * 100}ms`, opacity: 0 } : { opacity: 0 }}
              >
                <div className={`w-12 h-12 rounded-lg bg-[#040806] border border-[#1a3325] flex items-center justify-center mb-6 group-hover:border-[${mod.accent}] transition-colors`}>
                  <Icon className={mod.muted ? `text-[#839b8e] group-hover:text-[${mod.accent}]` : `text-[${mod.accent}]`} size={24} />
                </div>
                <h3 className={`${mod.muted ? 'text-[#e2e8f0]' : 'text-white'} font-bold text-base mb-1`}>{mod.title}</h3>
                <p className="text-[#839b8e] text-[10px] font-mono-data mb-8 flex-1">{mod.desc}</p>
                <div className={`${isRed ? 'text-[#ef4444]' : 'text-[#839b8e]'} text-[10px] font-mono-data font-bold group-hover:text-[${mod.accent}] transition-colors uppercase tracking-wider`}>{mod.cta}</div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

import { DashboardOps } from './components/dashboard/DashboardOps';
import { IngestionOps } from './components/ingestion/IngestionOps';
import { SandboxOps } from './components/sandbox/SandboxOps';
import { ForensicsOps } from './components/forensics/ForensicsOps';
import { TacticalOps } from './components/tactical/TacticalOps';

const WorkspaceLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col h-screen w-full bg-[#070e0a]">
      <Navbar />
      <main className="flex-1 w-full relative overflow-hidden bg-[#070e0a]">
        {children}
      </main>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Portal />} />
        <Route path="/ops/dashboard" element={<WorkspaceLayout><DashboardOps /></WorkspaceLayout>} />
        <Route path="/ops/ingestion" element={<WorkspaceLayout><IngestionOps /></WorkspaceLayout>} />
        <Route path="/ops/sandbox" element={<WorkspaceLayout><SandboxOps /></WorkspaceLayout>} />
        <Route path="/ops/forensics" element={<WorkspaceLayout><ForensicsOps /></WorkspaceLayout>} />
        <Route path="/ops/tactical" element={<WorkspaceLayout><TacticalOps /></WorkspaceLayout>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
