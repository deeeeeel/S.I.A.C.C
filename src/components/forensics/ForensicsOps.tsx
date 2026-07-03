import React, { useState, useEffect, useRef } from 'react';
import { Terminal, HardDrive, Fingerprint, Search, Key, Database, ScanLine, Cloud, Server, GlobeLock } from 'lucide-react';

export const ForensicsOps = () => {
  const [activeTab, setActiveTab] = useState<'physical' | 'cloud'>('physical');
  const [logs, setLogs] = useState<string[]>([]);
  const logsRef = useRef<HTMLDivElement>(null);
  const [scanProgress, setScanProgress] = useState(0);

  // Fake hex dump or cloud logs generator
  useEffect(() => {
    let lines = 0;
    const interval = setInterval(() => {
      let newLine = '';
      if (activeTab === 'physical') {
        const addr = (lines * 16).toString(16).padStart(8, '0');
        let hex = '';
        let ascii = '';
        for (let i = 0; i < 16; i++) {
          const val = Math.floor(Math.random() * 256);
          hex += val.toString(16).padStart(2, '0') + ' ';
          ascii += (val > 31 && val < 127) ? String.fromCharCode(val) : '.';
        }
        newLine = `${addr}  ${hex} |${ascii}|`;
      } else {
        const ts = new Date().toISOString();
        const sources = ['AWS_CloudTrail', 'GCP_AuditLog', 'iCloud_Sync', 'AzureAD'];
        const src = sources[Math.floor(Math.random() * sources.length)];
        const ip = `192.168.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}`;
        
        let ev = '';
        if (src === 'AWS_CloudTrail') ev = ['ListBuckets', 'AssumeRole'][Math.floor(Math.random() * 2)];
        else if (src === 'GCP_AuditLog') ev = ['Drive.File.Download', 'IAM.ServiceAccountKey.Create'][Math.floor(Math.random() * 2)];
        else if (src === 'iCloud_Sync') ev = ['Photos_Sync_Init', 'Keychain_Access'][Math.floor(Math.random() * 2)];
        else ev = ['UserLogin_Failed', 'Token_Refresh'][Math.floor(Math.random() * 2)];

        newLine = `[${ts}] ${src}: Event=${ev} SourceIP=${ip} User=Target_Alpha Status=${ev.includes('Failed') ? 'FAILED' : 'SUCCESS'}`;
      }

      setLogs(prev => {
        const newLogs = [...prev, newLine];
        return newLogs.length > 50 ? newLogs.slice(newLogs.length - 50) : newLogs;
      });
      lines++;
      if (logsRef.current) {
        logsRef.current.scrollTop = logsRef.current.scrollHeight;
      }
    }, activeTab === 'physical' ? 150 : 300);

    return () => clearInterval(interval);
  }, [activeTab]);

  // Fake disk scan progress
  useEffect(() => {
    const scanInterval = setInterval(() => {
      setScanProgress(p => (p >= 100 ? 0 : p + (activeTab === 'physical' ? 2 : 5)));
    }, 500);
    return () => clearInterval(scanInterval);
  }, [activeTab]);

  return (
    <div className="flex flex-col p-2 md:p-4 gap-4 h-full relative w-full text-white">
      <header className="flex justify-between items-center pb-3 border-b border-[#1a3325] shrink-0">
        <div>
          <h2 className="text-lg font-bold text-white tracking-wide">MODUL FORENSIK SIBER</h2>
          <p className="font-mono-data text-[10px] text-[#D4AF37]">Ekstraksi Log, Analisis Biner & Jejak Digital (Deep Scan)</p>
        </div>
        <div className="text-left border border-[#1a3325] p-2 bg-[#0A1310] hidden md:flex items-center gap-4 backdrop-blur-sm">
          {activeTab === 'physical' ? (
            <>
              <div>
                <div className="font-mono-data text-[9px] text-[#839b8e]">TARGET DISK IMAGE</div>
                <div className="font-mono-data text-xs text-[#D4AF37] flex items-center gap-1">
                  <HardDrive size={16} /> EVIDENCE_A_MACBOOK.dd
                </div>
              </div>
              <div className="border-l border-[#1a3325] pl-4">
                <div className="font-mono-data text-[9px] text-[#839b8e]">INTEGRITAS HASH</div>
                <div className="font-mono-data text-xs text-[#10b981] flex items-center gap-1">
                  SHA-256 VERIFIED
                </div>
              </div>
            </>
          ) : (
             <>
              <div>
                <div className="font-mono-data text-[9px] text-[#839b8e]">MULTI-CLOUD TARGET</div>
                <div className="font-mono-data text-[10px] text-[#10b981] flex flex-wrap items-center gap-2 mt-1">
                  <span className="bg-[#10b981]/20 px-1 border border-[#10b981]">AWS</span>
                  <span className="bg-[#10b981]/20 px-1 border border-[#10b981]">GCP</span>
                  <span className="bg-[#10b981]/20 px-1 border border-[#10b981]">iCloud</span>
                </div>
              </div>
              <div className="border-l border-[#1a3325] pl-4 flex flex-col justify-center">
                <div className="font-mono-data text-[9px] text-[#839b8e]">WARRANT STATUS</div>
                <div className="font-mono-data text-xs text-[#ef4444] animate-pulse flex items-center gap-1 mt-1">
                  MULTI-JURISDICTION SUBPOENA
                </div>
              </div>
            </>
          )}
        </div>
      </header>

      {/* Tabs */}
      <div className="flex gap-4 shrink-0 border-b border-[#1a3325] pb-2">
         <button 
           onClick={() => { setActiveTab('physical'); setLogs([]); setScanProgress(0); }} 
           className={`flex items-center gap-2 px-4 py-2 font-mono-data text-xs transition-colors border-b-2 ${activeTab === 'physical' ? 'border-[#D4AF37] text-[#D4AF37] bg-[#D4AF37]/10' : 'border-transparent text-[#839b8e] hover:text-white'}`}
         >
           <HardDrive size={16} /> PHYSICAL DEVICE FORENSIC
         </button>
         <button 
           onClick={() => { setActiveTab('cloud'); setLogs([]); setScanProgress(0); }} 
           className={`flex items-center gap-2 px-4 py-2 font-mono-data text-xs transition-colors border-b-2 ${activeTab === 'cloud' ? 'border-[#D4AF37] text-[#D4AF37] bg-[#D4AF37]/10' : 'border-transparent text-[#839b8e] hover:text-white'}`}
         >
           <Cloud size={16} /> CLOUD FORENSIC
         </button>
      </div>

      <div className="flex-1 grid grid-cols-12 grid-rows-12 gap-4 min-h-0 relative">
        {/* LOG STREAM TERMINAL */}
        <section className="tactical-panel col-span-12 lg:col-span-8 row-span-7 bg-[#0d1a13]/80 backdrop-blur-sm">
          <div className="panel-header">
            <div className="flex items-center gap-2">
              <Terminal className="text-[#D4AF37]" size={16} />
              <span className="panel-title">{activeTab === 'physical' ? 'Raw Hex Dump Stream (Memory/Disk)' : 'Cloud API & IAM Audit Trail'}</span>
            </div>
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full bg-[#ef4444] animate-pulse"></span>
              <span className="w-3 h-3 rounded-full bg-[#D4AF37]"></span>
              <span className="w-3 h-3 rounded-full bg-[#10b981]"></span>
            </div>
          </div>
          <div ref={logsRef} className={`flex-1 bg-[#040806] p-4 font-mono-data ${activeTab === 'physical' ? 'text-[10px] text-[#10b981]' : 'text-xs text-[#839b8e]'} overflow-y-auto leading-tight relative`}>
            <div className={`absolute inset-0 bg-[linear-gradient(${activeTab === 'physical' ? 'rgba(16,185,129,0.1)' : 'rgba(131,155,142,0.1)'}_1px,transparent_1px)] bg-[size:100%_2px] pointer-events-none opacity-50`}></div>
            {logs.map((log, i) => (
              <div key={i} className="whitespace-pre-wrap">{log}</div>
            ))}
          </div>
        </section>

        {/* EVIDENCE EXTRACTION */}
        <section className="tactical-panel col-span-12 lg:col-span-4 row-span-7 bg-[#0d1a13]/80 backdrop-blur-sm">
          <div className="panel-header">
            <div className="flex items-center gap-2">
              <Search className="text-[#D4AF37]" size={16} />
              <span className="panel-title">{activeTab === 'physical' ? 'Artefak Terekstrak' : 'Cloud Assets Discovered'}</span>
            </div>
          </div>
          <div className="p-4 flex flex-col gap-4 overflow-y-auto bg-[#0A1310]">
            
            {activeTab === 'physical' ? (
              <>
                <div className="border border-[#1a3325] bg-[#040806] p-3 hover:border-[#D4AF37] transition-colors group">
                  <div className="flex items-center justify-between mb-2 border-b border-[#1a3325] pb-2">
                    <div className="flex items-center gap-2 text-[#D4AF37] font-mono-data text-xs">
                      <Key size={14} /> KREDENSIAL / DOMPET KRIPTO
                    </div>
                    <span className="text-[9px] text-[#ef4444] font-bold animate-pulse">MATCH</span>
                  </div>
                  <div className="font-mono-data text-[10px] text-[#e2e8f0]">
                    <div><span className="text-[#839b8e]">BTC_WALLET:</span> bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh</div>
                    <div className="mt-1"><span className="text-[#839b8e]">PRIVATE_KEY:</span> [ENCRYPTED - BRUTEFORCING...]</div>
                  </div>
                </div>

                <div className="border border-[#1a3325] bg-[#040806] p-3 hover:border-[#D4AF37] transition-colors">
                  <div className="flex items-center justify-between mb-2 border-b border-[#1a3325] pb-2">
                    <div className="flex items-center gap-2 text-[#D4AF37] font-mono-data text-xs">
                      <Database size={14} /> RIWAYAT BROWSING ONION
                    </div>
                    <span className="text-[9px] text-[#10b981] font-bold">12 RECORDS</span>
                  </div>
                  <div className="font-mono-data text-[9px] text-[#839b8e] flex flex-col gap-1">
                    <div>&gt; p53lf57qovyuvwsc6xnrppyply3vtqm7l6pcobkmyqsiofyeznfu5uqd.onion</div>
                    <div>&gt; hss3uro2hsxfogfq.onion (RaidForums Mirror)</div>
                    <div>&gt; [10 MORE HIDDEN SERVICES EXTRACTED]</div>
                  </div>
                </div>

                <div className="border border-[#1a3325] bg-[#040806] p-3 hover:border-[#D4AF37] transition-colors">
                  <div className="flex items-center justify-between mb-2 border-b border-[#1a3325] pb-2">
                    <div className="flex items-center gap-2 text-[#D4AF37] font-mono-data text-xs">
                      <Fingerprint size={14} /> DEVICE IDENTIFIERS
                    </div>
                  </div>
                  <div className="font-mono-data text-[10px] text-[#e2e8f0]">
                    <div><span className="text-[#839b8e]">MAC:</span> F8:FF:C2:A1:B3:99</div>
                    <div><span className="text-[#839b8e]">LAST_IP:</span> 192.168.1.104 (VPN TUNNEL)</div>
                    <div><span className="text-[#839b8e]">OS:</span> macOS 14.2 (Sonoma)</div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="border border-[#1a3325] bg-[#040806] p-3 hover:border-[#D4AF37] transition-colors group">
                  <div className="flex items-center justify-between mb-2 border-b border-[#1a3325] pb-2">
                    <div className="flex items-center gap-2 text-[#D4AF37] font-mono-data text-xs">
                      <Server size={14} /> S3 BUCKETS (HIDDEN)
                    </div>
                    <span className="text-[9px] text-[#ef4444] font-bold animate-pulse">2 EXPOSED</span>
                  </div>
                  <div className="font-mono-data text-[10px] text-[#e2e8f0]">
                    <div><span className="text-[#839b8e]">bucket:</span> s3://pt-alpha-backup-internal</div>
                    <div className="mt-1 text-[#ef4444]">&gt; DUMPING 142 GB DATA...</div>
                  </div>
                </div>

                <div className="border border-[#1a3325] bg-[#040806] p-3 hover:border-[#D4AF37] transition-colors group">
                  <div className="flex items-center justify-between mb-2 border-b border-[#1a3325] pb-2">
                    <div className="flex items-center gap-2 text-[#D4AF37] font-mono-data text-xs">
                      <Database size={14} /> G-WORKSPACE (GCP)
                    </div>
                    <span className="text-[9px] text-[#10b981] font-bold">DRIVE SYNCED</span>
                  </div>
                  <div className="font-mono-data text-[10px] text-[#e2e8f0]">
                    <div><span className="text-[#839b8e]">FILE:</span> Laporan_Keuangan_Q3.xlsx</div>
                    <div><span className="text-[#839b8e]">OWNER:</span> target.alpha@gmail.com</div>
                    <div className="text-[#D4AF37] mt-1">&gt; 14 HIDDEN FILES EXTRACTED</div>
                  </div>
                </div>

                <div className="border border-[#1a3325] bg-[#040806] p-3 hover:border-[#D4AF37] transition-colors">
                  <div className="flex items-center justify-between mb-2 border-b border-[#1a3325] pb-2">
                    <div className="flex items-center gap-2 text-[#D4AF37] font-mono-data text-xs">
                      <GlobeLock size={14} /> APPLE iCLOUD
                    </div>
                    <span className="text-[9px] text-[#ef4444] font-bold animate-pulse">DECRYPTING...</span>
                  </div>
                  <div className="font-mono-data text-[10px] text-[#e2e8f0]">
                    <div><span className="text-[#839b8e]">DEVICE_BACKUP:</span> iPhone 15 Pro Max</div>
                    <div><span className="text-[#839b8e]">KEYCHAIN:</span> [ACCESS PENDING]</div>
                    <div className="text-[#839b8e] mt-1">&gt; iMessage Sync: <span className="text-white">64%</span></div>
                  </div>
                </div>
              </>
            )}

          </div>
        </section>

        {/* SCAN ANIMATION */}
        <section className="tactical-panel col-span-12 row-span-5 bg-[#0d1a13]/80 backdrop-blur-sm">
           <div className="panel-header">
            <div className="flex items-center gap-2">
              <ScanLine className="text-[#D4AF37]" size={16} />
              <span className="panel-title">{activeTab === 'physical' ? 'Deep Sector Scan Analysis' : 'Cloud Architecture Footprint Scan'}</span>
            </div>
            <span className="font-mono-data text-[10px] text-[#10b981]">{scanProgress}% {activeTab === 'physical' ? 'SECTORS MAPPED' : 'NETWORK MAPPED'}</span>
          </div>
          <div className="flex-1 p-4 flex flex-col justify-center bg-[#040806]">
            {/* Grid Visualization */}
            <div className="w-full flex flex-wrap gap-1 h-[80%] content-start overflow-hidden opacity-80">
              {Array.from({ length: activeTab === 'physical' ? 400 : 150 }).map((_, i) => {
                const total = activeTab === 'physical' ? 400 : 150;
                const isActive = i < (scanProgress / 100) * total;
                const isHit = isActive && Math.random() > 0.95;
                return (
                  <div 
                    key={i} 
                    className={`transition-colors duration-300 ${
                      activeTab === 'physical' ? 'w-4 h-4 md:w-6 md:h-6 border border-[#1a3325]' : 'w-8 h-8 rounded-full border border-[#D4AF37]/30'
                    } ${
                      isHit ? 'bg-[#ef4444] shadow-[0_0_10px_#ef4444]' : 
                      isActive ? 'bg-[#10b981]/50 border-[#10b981]' : 'bg-[#0A1310]'
                    }`}
                  ></div>
                )
              })}
            </div>
            <div className="mt-4 w-full h-1 bg-[#1a3325] overflow-hidden">
               <div className={`h-full transition-all duration-500 ${activeTab === 'physical' ? 'bg-[#D4AF37] shadow-[0_0_10px_#D4AF37]' : 'bg-[#10b981] shadow-[0_0_10px_#10b981]'}`} style={{ width: `${scanProgress}%` }}></div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
