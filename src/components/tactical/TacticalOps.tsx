import React, { useState, useEffect } from 'react';
import { Map, Mic, Lock, ShieldCheck, Waves, Unlock, MapPin } from 'lucide-react';

export const TacticalOps = () => {
  const [waveform, setWaveform] = useState<number[]>(Array(50).fill(10));
  const [decryptProgress, setDecryptProgress] = useState(0);
  const [isDecrypted, setIsDecrypted] = useState(false);

  // Fake audio waveform
  useEffect(() => {
    const interval = setInterval(() => {
      setWaveform(prev => {
        const newWave = [...prev.slice(1), Math.max(10, Math.random() * 100)];
        return newWave;
      });
    }, 100);
    return () => clearInterval(interval);
  }, []);

  // Fake decryption brute force
  useEffect(() => {
    const decryptInterval = setInterval(() => {
      setDecryptProgress(p => {
        if (p >= 100) {
          clearInterval(decryptInterval);
          setIsDecrypted(true);
          return 100;
        }
        return p + 0.5;
      });
    }, 100);
    return () => clearInterval(decryptInterval);
  }, []);

  return (
    <div className="flex flex-col p-2 md:p-4 gap-4 h-full relative w-full text-white">
      <header className="flex justify-between items-center pb-3 border-b border-[#1a3325] shrink-0">
        <div>
          <h2 className="text-lg font-bold text-white tracking-wide">KOMANDO TAKTIS (LAWFUL INTERCEPTION)</h2>
          <p className="font-mono-data text-[10px] text-[#ef4444]">RESTRICTED CLEARANCE ONLY</p>
        </div>
        <div className="text-left border border-[#ef4444] p-2 bg-[#ef4444]/10 hidden md:flex items-center gap-4 backdrop-blur-sm shadow-[0_0_15px_-3px_rgba(239,68,68,0.4)]">
          <ShieldCheck size={20} className="text-[#ef4444] animate-pulse" />
          <div className="font-mono-data text-xs text-[#ef4444] font-bold">
            OTORISASI PENGADILAN AKTIF
          </div>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-12 grid-rows-12 gap-4 min-h-0 relative">
        {/* MAP TRACKING */}
        <section className="tactical-panel col-span-12 lg:col-span-7 row-span-12 bg-[#0d1a13]/80 backdrop-blur-sm">
          <div className="panel-header">
            <div className="flex items-center gap-2">
              <Map className="text-[#ef4444]" size={16} />
              <span className="panel-title text-[#ef4444]">Live Target Tracking</span>
            </div>
            <div className="font-mono-data text-[9px] text-[#ef4444] animate-pulse">GPS / CELL TOWER TRIANGULATION</div>
          </div>
          <div className="flex-1 bg-[#040806] relative overflow-hidden flex items-center justify-center">
             {/* Fake tactical map grid */}
             <div className="absolute inset-0 bg-[radial-gradient(#1a3325_1px,transparent_1px)] [background-size:40px_40px] opacity-30"></div>
             
             {/* Map elements */}
             <div className="relative w-[300px] h-[300px] border-2 border-[#1a3325] rounded-full flex items-center justify-center animate-[spin_20s_linear_infinite]">
                <div className="absolute top-0 w-full h-[1px] bg-[#1a3325]"></div>
                <div className="absolute left-0 h-full w-[1px] bg-[#1a3325]"></div>
             </div>

             {/* Moving Target */}
             <div className="absolute w-4 h-4 bg-[#ef4444] rounded-full animate-ping shadow-[0_0_20px_#ef4444]" style={{ top: '45%', left: '55%' }}></div>
             <div className="absolute top-[45%] left-[55%] -translate-x-1/2 -translate-y-[150%] flex flex-col items-center">
                 <MapPin className="text-[#ef4444]" size={24} />
                 <div className="bg-[#ef4444]/20 border border-[#ef4444] p-1 mt-1 font-mono-data text-[9px] text-white">TARGET_ALPHA (MOVING: 60km/h)</div>
             </div>

             {/* Intercept Radius */}
             <div className="absolute w-[200px] h-[200px] rounded-full border border-[#ef4444]/50 bg-[#ef4444]/5 animate-pulse" style={{ top: 'calc(45% - 100px)', left: 'calc(55% - 100px)' }}></div>
          </div>
        </section>

        {/* RIGHT PANELS */}
        <section className="col-span-12 lg:col-span-5 row-span-12 flex flex-col gap-4">
          
          {/* AUDIO INTERCEPTION */}
          <div className="tactical-panel flex-1 bg-[#0d1a13]/80 backdrop-blur-sm">
            <div className="panel-header">
              <div className="flex items-center gap-2">
                <Mic className="text-[#D4AF37]" size={16} />
                <span className="panel-title">Audio Interception (Live)</span>
              </div>
            </div>
            <div className="flex-1 bg-[#040806] p-4 flex flex-col justify-center">
               <div className="flex items-center justify-between mb-4">
                 <div className="text-[#839b8e] font-mono-data text-[10px]">FREQ: <span className="text-white">942.5 MHz (UHF)</span></div>
                 <div className="text-[#ef4444] font-mono-data text-[10px] animate-pulse">RECORDING...</div>
               </div>
               
               <div className="h-24 border border-[#1a3325] flex items-end justify-center gap-1 p-2 bg-[#0A1310] overflow-hidden">
                 {waveform.map((val, i) => (
                   <div 
                     key={i} 
                     className="w-2 bg-[#D4AF37] transition-all duration-75"
                     style={{ height: `${val}%` }}
                   ></div>
                 ))}
               </div>
               
               <div className="mt-4 flex items-center gap-2 text-[#839b8e] font-mono-data text-[9px]">
                 <Waves size={14} /> Voice Activity Detection: <span className="text-[#10b981]">ACTIVE (Speaker ID: Unknown Male)</span>
               </div>
            </div>
          </div>

          {/* DECRYPTION BREAKER */}
          <div className="tactical-panel flex-1 bg-[#0d1a13]/80 backdrop-blur-sm">
            <div className="panel-header">
              <div className="flex items-center gap-2">
                <Lock className="text-[#D4AF37]" size={16} />
                <span className="panel-title">Encrypted Comms Breaker</span>
              </div>
            </div>
            <div className="flex-1 bg-[#040806] p-4 flex flex-col">
              
              <div className="mb-4">
                 <div className="flex justify-between font-mono-data text-[10px] mb-1">
                   <span className="text-[#839b8e]">Brute Force AES-256 Key:</span>
                   <span className="text-white">{Math.floor(decryptProgress)}%</span>
                 </div>
                 <div className="w-full h-2 bg-[#1a3325] overflow-hidden">
                   <div className="h-full bg-[#ef4444]" style={{ width: `${decryptProgress}%` }}></div>
                 </div>
              </div>

              <div className="flex-1 border border-[#1a3325] bg-[#0A1310] p-3 font-mono-data text-[10px] overflow-hidden relative">
                 {isDecrypted ? (
                   <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#10b981]/10 backdrop-blur-sm text-[#10b981] z-10 animate-in fade-in duration-500">
                      <Unlock size={32} className="mb-2" />
                      <span className="font-bold text-sm">PAYLOAD DECRYPTED</span>
                   </div>
                 ) : (
                   <div className="text-[#839b8e] whitespace-pre-wrap break-all opacity-50 font-mono">
                      {Array.from({length: 400}).map(() => String.fromCharCode(33 + Math.floor(Math.random() * 94))).join('')}
                   </div>
                 )}
              </div>
              
              {isDecrypted && (
                <div className="mt-2 text-[#e2e8f0] font-mono-data text-[10px] border border-[#10b981] p-2 bg-[#10b981]/5">
                  <span className="text-[#D4AF37]">SMS_INTERCEPT:</span> "Dana sudah dipindah ke rekening Alpha. Segera hilangkan barang bukti."
                </div>
              )}

            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
