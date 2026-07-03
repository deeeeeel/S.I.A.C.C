import React, { useState, useEffect } from 'react';
import { Network, Database, Fingerprint, Crosshair, Cpu, Building2, Wallet, Users, AlertTriangle, Image as ImageIcon, FileText, Mic } from 'lucide-react';

interface NodeInfo {
  id: string;
  label: string;
  type: 'evidence' | 'ghost';
  category: 'account' | 'person' | 'company' | 'asset' | 'image' | 'document' | 'audio';
  x: number;
  y: number;
  confidence?: number;
}

interface EdgeInfo {
  source: string;
  target: string;
  label: string;
}

export const SandboxOps = () => {
  const [nodes, setNodes] = useState<NodeInfo[]>([]);
  const [edges, setEdges] = useState<EdgeInfo[]>([]);
  const [isInferencing, setIsInferencing] = useState(false);
  const [inferenceComplete, setInferenceComplete] = useState(false);
  const [scanBar, setScanBar] = useState(0);

  // Drag State
  const [draggingNodeId, setDraggingNodeId] = useState<string | null>(null);

  // Modal State
  const [activeInputCategory, setActiveInputCategory] = useState<NodeInfo['category'] | null>(null);
  const [inputValue, setInputValue] = useState('');

  // Simulated AI Assimilation Bar
  useEffect(() => {
    const interval = setInterval(() => {
      setScanBar(prev => (prev >= 100 ? 0 : prev + 1));
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const openInputModal = (category: NodeInfo['category']) => {
    setActiveInputCategory(category);
    setInputValue('');
  };

  const submitEvidence = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || !activeInputCategory) return;

    const newId = `ev_${Date.now()}`;
    
    // Circular auto-layout: distribute nodes evenly in the left 40% of the canvas
    const currentCount = nodes.filter(n => n.type === 'evidence').length;
    const totalSlots = currentCount + 1;
    const centerX = 25;
    const centerY = 45;
    const radius = Math.min(15, 8 + totalSlots * 2); // Grow radius with more nodes
    const angle = (currentCount / Math.max(totalSlots, 6)) * 2 * Math.PI - Math.PI / 2;
    
    const newNode: NodeInfo = {
      id: newId,
      label: inputValue.trim().toUpperCase(),
      type: 'evidence',
      category: activeInputCategory,
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle)
    };
    
    setNodes(prev => [...prev, newNode]);
    setInferenceComplete(false);
    setActiveInputCategory(null);
    setInputValue('');
  };

  const startInference = () => {
    if (nodes.length === 0) return;
    setIsInferencing(true);
    setInferenceComplete(false);
    setEdges([]); // Clear old edges while thinking

    // Simulate AI thinking
    setTimeout(() => {
      setIsInferencing(false);
      setInferenceComplete(true);

      // Add Ghost Nodes (Predicted by AI)
      const ghost1Id = `ghost_${Date.now()}_1`;
      const ghost2Id = `ghost_${Date.now()}_2`;
      
      const ghost1: NodeInfo = {
        id: ghost1Id,
        label: '[PREDIKSI] PT Cangkang (Layering)',
        type: 'ghost',
        category: 'company',
        x: 65,
        y: 35,
        confidence: 89
      };
      
      const ghost2: NodeInfo = {
        id: ghost2Id,
        label: '[PREDIKSI] Offshore Account (Cayman)',
        type: 'ghost',
        category: 'account',
        x: 85,
        y: 65,
        confidence: 94
      };

      setNodes(prev => [...prev.filter(n => n.type === 'evidence'), ghost1, ghost2]);
      
      // CREATE GRAPH CONNECTIONS
      const newEdges: EdgeInfo[] = [];
      const evidenceNodes = nodes.filter(n => n.type === 'evidence');
      
      // 1. Connect all evidence nodes together (Star topology around the first node)
      if (evidenceNodes.length > 1) {
        const rootNode = evidenceNodes[0];
        for (let i = 1; i < evidenceNodes.length; i++) {
           // Decide label based on category
           let label = 'Korelasi Bukti';
           if (evidenceNodes[i].category === 'account') label = 'Pemilik/Akses';
           if (evidenceNodes[i].category === 'company') label = 'Afiliasi';
           if (evidenceNodes[i].category === 'image') label = 'Barang Bukti (BB)';
           if (evidenceNodes[i].category === 'audio') label = 'Log Percakapan';
           if (evidenceNodes[i].category === 'document') label = 'Dokumen Hukum';

           newEdges.push({ source: rootNode.id, target: evidenceNodes[i].id, label });
        }
      }

      // 2. Connect the evidence cluster to the Ghost predictions
      // Find the account or company node to connect to the ghost layer, else use root
      const bridgeNode = evidenceNodes.find(n => n.category === 'account' || n.category === 'company') || evidenceNodes[0];
      
      newEdges.push({ source: bridgeNode.id, target: ghost1Id, label: 'Aliran Dana Terselubung' });
      newEdges.push({ source: ghost1Id, target: ghost2Id, label: 'Capital Flight (Offshore)' });
      
      setEdges(newEdges);

    }, 2500);
  };

  const clearCanvas = () => {
    setNodes([]);
    setEdges([]);
    setInferenceComplete(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!draggingNodeId) return;
    const rect = e.currentTarget.getBoundingClientRect();
    // Constrain within 0-100%
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    
    setNodes(prev => prev.map(n => n.id === draggingNodeId ? { ...n, x, y } : n));
  };

  return (
    <div className="flex flex-col p-2 md:p-4 gap-4 h-full relative w-full text-white bg-[#070e0a]">
      <header className="flex justify-between items-center pb-3 border-b border-[#1a3325] shrink-0">
        <div>
          <h2 className="text-lg font-bold text-white tracking-wide flex items-center gap-2">
            <Network className="text-[#D4AF37]" size={20} /> MATRIKS INVESTIGASI LAPANGAN (M.I.L)
          </h2>
          <p className="font-mono-data text-[10px] text-[#839b8e]">Inferensi Aktif & Prediksi Kasus Real-Time</p>
        </div>
        
        {/* AI Assimilation Indicator */}
        <div className="text-left border border-[#1a3325] p-2 bg-[#0A1310] hidden md:flex flex-col items-end gap-1 backdrop-blur-sm w-72">
          <div className="font-mono-data text-[9px] text-[#839b8e] flex items-center gap-1">
            <Cpu size={12} className="text-[#10b981]" /> AI ENGINE: ASSIMILATING FIELD DATA
          </div>
          <div className="font-mono-data text-[10px] text-[#D4AF37] animate-pulse">
            CROSS-REF: 15,204 HISTORICAL PATTERNS
          </div>
          <div className="w-full h-1 bg-[#1a3325] mt-1 overflow-hidden">
            <div className="h-full bg-[#10b981]" style={{ width: `${scanBar}%` }}></div>
          </div>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-12 grid-rows-12 gap-4 min-h-0 relative">
        
        {/* DROPZONE BUKTI LAPANGAN */}
        <section className="col-span-12 lg:col-span-3 row-span-12 flex flex-col gap-4">
          <div className="tactical-panel flex-1 flex flex-col bg-[#0d1a13]/80 backdrop-blur-sm">
            <div className="panel-header">
              <div className="flex items-center gap-2">
                <Database className="text-[#D4AF37]" size={16} />
                <span className="panel-title">Dropzone Bukti Lapangan</span>
              </div>
            </div>
            <div className="p-4 flex flex-col gap-3 flex-1 overflow-y-auto hide-scrollbar">
              
              {/* ENTITIES */}
              <div className="font-mono-data text-[10px] text-[#D4AF37] border-b border-[#1a3325] pb-1">ENTITAS (NODE)</div>
              <button onClick={() => openInputModal('account')} className="border border-[#1a3325] bg-[#040806] p-2 text-left hover:border-[#10b981] hover:bg-[#10b981]/10 transition-colors group flex items-center gap-3">
                <Wallet className="text-[#839b8e] group-hover:text-[#10b981]" size={16} />
                <div>
                  <div className="font-bold text-[11px] text-[#e2e8f0] group-hover:text-white">+ Input Rekening</div>
                </div>
              </button>

              <button onClick={() => openInputModal('person')} className="border border-[#1a3325] bg-[#040806] p-2 text-left hover:border-[#10b981] hover:bg-[#10b981]/10 transition-colors group flex items-center gap-3">
                <Users className="text-[#839b8e] group-hover:text-[#10b981]" size={16} />
                <div>
                  <div className="font-bold text-[11px] text-[#e2e8f0] group-hover:text-white">+ Input Subjek/Saksi</div>
                </div>
              </button>

              <button onClick={() => openInputModal('company')} className="border border-[#1a3325] bg-[#040806] p-2 text-left hover:border-[#10b981] hover:bg-[#10b981]/10 transition-colors group flex items-center gap-3">
                <Building2 className="text-[#839b8e] group-hover:text-[#10b981]" size={16} />
                <div>
                  <div className="font-bold text-[11px] text-[#e2e8f0] group-hover:text-white">+ Input Perusahaan</div>
                </div>
              </button>

              {/* MEDIA & ARTIFACTS */}
              <div className="font-mono-data text-[10px] text-[#D4AF37] border-b border-[#1a3325] pb-1 mt-2">MEDIA & ARTEFAK</div>
              <button onClick={() => openInputModal('image')} className="border border-[#1a3325] bg-[#040806] p-2 text-left hover:border-[#10b981] hover:bg-[#10b981]/10 transition-colors group flex items-center gap-3">
                <ImageIcon className="text-[#839b8e] group-hover:text-[#10b981]" size={16} />
                <div>
                  <div className="font-bold text-[11px] text-[#e2e8f0] group-hover:text-white">+ Input Gambar</div>
                </div>
              </button>

              <button onClick={() => openInputModal('document')} className="border border-[#1a3325] bg-[#040806] p-2 text-left hover:border-[#10b981] hover:bg-[#10b981]/10 transition-colors group flex items-center gap-3">
                <FileText className="text-[#839b8e] group-hover:text-[#10b981]" size={16} />
                <div>
                  <div className="font-bold text-[11px] text-[#e2e8f0] group-hover:text-white">+ Input Dokumen / Kontrak</div>
                </div>
              </button>

              <button onClick={() => openInputModal('audio')} className="border border-[#1a3325] bg-[#040806] p-2 text-left hover:border-[#10b981] hover:bg-[#10b981]/10 transition-colors group flex items-center gap-3">
                <Mic className="text-[#839b8e] group-hover:text-[#10b981]" size={16} />
                <div>
                  <div className="font-bold text-[11px] text-[#e2e8f0] group-hover:text-white">+ Input Suara / Sadapan</div>
                </div>
              </button>

            </div>
            
            <div className="p-4 border-t border-[#1a3325] flex flex-col gap-2 shrink-0">
               <button 
                 onClick={startInference}
                 disabled={nodes.length === 0 || isInferencing}
                 className="w-full py-3 bg-[#D4AF37]/10 border border-[#D4AF37] text-[#D4AF37] font-bold text-xs hover:bg-[#D4AF37] hover:text-[#040806] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
               >
                 {isInferencing ? (
                   <><Cpu className="animate-spin" size={16} /> INFERENSI BERJALAN...</>
                 ) : (
                   <><Crosshair size={16} /> JALANKAN ASIMILASI</>
                 )}
               </button>
               <button onClick={clearCanvas} className="w-full py-2 border border-[#1a3325] text-[#839b8e] font-mono-data text-xs hover:text-white transition-colors">
                 RESET KANVAS
               </button>
            </div>
          </div>
        </section>

        {/* KANVAS GNN & REKOMENDASI */}
        <section className="col-span-12 lg:col-span-9 row-span-12 flex flex-col gap-4 relative">
          
          <div className="tactical-panel flex-1 bg-[#040806] relative overflow-hidden border border-[#1a3325]">
             <div className="absolute inset-0 bg-[radial-gradient(#1a3325_1px,transparent_1px)] [background-size:20px_20px] opacity-20"></div>
             
             {/* HUD Label */}
             <div className="absolute top-4 left-4 font-mono-data text-[10px] text-[#839b8e]">
               MATRIKS INFERENSI GNN <br/>
               <span className="text-[#D4AF37]">STATUS: {isInferencing ? 'ANALYZING...' : inferenceComplete ? 'PATTERN MATCHED' : 'AWAITING EVIDENCE'}</span>
             </div>

             {/* Graph Visualization */}
             <div 
               className="absolute inset-0 select-none"
               onMouseMove={handleMouseMove}
               onMouseUp={() => setDraggingNodeId(null)}
               onMouseLeave={() => setDraggingNodeId(null)}
             >
               {/* Edges */}
               <svg className="w-full h-full absolute inset-0 pointer-events-none">
                 {edges.map((edge, i) => {
                   const sourceNode = nodes.find(n => n.id === edge.source);
                   const targetNode = nodes.find(n => n.id === edge.target);
                   if (!sourceNode || !targetNode) return null;
                   return (
                     <g key={i}>
                       <line 
                         x1={`${sourceNode.x}%`} 
                         y1={`${sourceNode.y}%`} 
                         x2={`${targetNode.x}%`} 
                         y2={`${targetNode.y}%`} 
                         stroke={targetNode.type === 'ghost' ? '#ef4444' : '#10b981'} 
                         strokeWidth="2" 
                         strokeDasharray="4 4" 
                         className="animate-[dash_1s_linear_infinite]"
                       />
                       <text 
                         x={`${(sourceNode.x + targetNode.x)/2}%`} 
                         y={`${(sourceNode.y + targetNode.y)/2 - 2}%`} 
                         fill={targetNode.type === 'ghost' ? '#ef4444' : '#839b8e'} 
                         fontSize="9" 
                         className="font-mono-data"
                         textAnchor="middle"
                       >
                         {edge.label}
                       </text>
                     </g>
                   )
                 })}
               </svg>

               {/* Nodes */}
               {nodes.map(node => (
                 <div 
                   key={node.id}
                   onMouseDown={(e) => { e.preventDefault(); setDraggingNodeId(node.id); }}
                   className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 ${draggingNodeId === node.id ? 'cursor-grabbing z-50' : 'cursor-grab z-10'} ${draggingNodeId ? 'transition-none' : 'transition-all duration-500'}`}
                   style={{ left: `${node.x}%`, top: `${node.y}%` }}
                 >
                   {node.type === 'evidence' ? (
                     <div className="w-10 h-10 rounded-full bg-[#10b981]/20 border-2 border-[#10b981] flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                       {node.category === 'account' && <Wallet size={16} className="text-[#10b981]" />}
                       {node.category === 'person' && <Users size={16} className="text-[#10b981]" />}
                       {node.category === 'company' && <Building2 size={16} className="text-[#10b981]" />}
                       {node.category === 'asset' && <Database size={16} className="text-[#10b981]" />}
                       {node.category === 'image' && <ImageIcon size={16} className="text-[#10b981]" />}
                       {node.category === 'document' && <FileText size={16} className="text-[#10b981]" />}
                       {node.category === 'audio' && <Mic size={16} className="text-[#10b981]" />}
                     </div>
                   ) : (
                     <div className="relative">
                       <div className="absolute inset-0 bg-[#ef4444] rounded-full animate-ping opacity-30"></div>
                       <div className="w-12 h-12 rounded-full bg-[#ef4444]/20 border-2 border-[#ef4444] border-dashed flex items-center justify-center shadow-[0_0_20px_rgba(239,68,68,0.5)]">
                         <Network size={20} className="text-[#ef4444]" />
                       </div>
                     </div>
                   )}
                   
                   <div className="bg-[#0A1310] border border-[#1a3325] px-2 py-1 mt-1 text-center whitespace-nowrap">
                     <div className={`font-mono-data text-[10px] ${node.type === 'ghost' ? 'text-[#ef4444] font-bold animate-pulse' : 'text-white'}`}>
                       {node.label}
                     </div>
                     {node.confidence && (
                       <div className="text-[9px] text-[#D4AF37] font-mono-data">PROB: {node.confidence}%</div>
                     )}
                   </div>
                 </div>
               ))}
             </div>
          </div>

          {/* REKOMENDASI TAKTIS */}
          {inferenceComplete && (
            <div className="absolute bottom-4 left-4 right-4 bg-[#0d1a13]/90 border border-[#ef4444] backdrop-blur-md p-4 flex gap-4 items-start shadow-[0_0_30px_rgba(239,68,68,0.15)] animate-in slide-in-from-bottom-5 duration-500">
               <div className="shrink-0 p-2 bg-[#ef4444]/10 rounded-full">
                 <AlertTriangle size={24} className="text-[#ef4444] animate-pulse" />
               </div>
               <div>
                 <h4 className="text-[#ef4444] font-bold text-sm flex items-center gap-2 mb-1">
                   [AI TACTICAL ADVICE] INDIKASI PENCUCIAN UANG (LAYERING)
                 </h4>
                 <p className="font-mono-data text-[10px] text-[#e2e8f0] leading-relaxed">
                   Berdasarkan kemiripan 92% dengan pola TPPU historis, semua entitas, aset, dan dokumen yang Anda masukkan terafiliasi. Dana diprediksi diputar melalui <span className="text-[#ef4444]">PT Cangkang Prediksi</span> sebelum dilarikan ke <span className="text-[#ef4444]">Offshore Account (Cayman)</span>. 
                 </p>
                 <div className="mt-3 flex gap-2">
                   <button className="px-3 py-1 bg-[#ef4444]/20 border border-[#ef4444] text-[#ef4444] font-mono-data text-[9px] hover:bg-[#ef4444] hover:text-white transition-colors">
                     REKOMENDASI: BLOKIR REKENING TERKAIT
                   </button>
                   <button className="px-3 py-1 bg-[#1a3325] border border-[#2d523b] text-[#839b8e] font-mono-data text-[9px] hover:text-white transition-colors">
                     EKSPOR LAPORAN INFERENSI (PDF)
                   </button>
                 </div>
               </div>
            </div>
          )}
          
        </section>

      </div>

      {/* INPUT MODAL OVERLAY */}
      {activeInputCategory && (
        <div className="absolute inset-0 bg-[#040806]/80 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-[#0A1310] border border-[#D4AF37] p-6 w-[400px] shadow-[0_0_40px_rgba(212,175,55,0.15)] animate-in zoom-in-95 duration-200">
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
              <Database className="text-[#D4AF37]" size={18} />
              INPUT BUKTI LAPANGAN
            </h3>
            <form onSubmit={submitEvidence}>
              
              {/* Conditional File Upload Area for Media */}
              {['image', 'audio', 'document'].includes(activeInputCategory) && (
                <div className="mb-4 animate-in fade-in slide-in-from-top-2 duration-300">
                  <label className="block text-[#839b8e] font-mono-data text-[10px] mb-2 uppercase">UPLOAD FILE BUKTI (OPSIONAL)</label>
                  <div className="w-full h-24 border-2 border-dashed border-[#1a3325] bg-[#040806] flex flex-col items-center justify-center text-[#839b8e] text-[10px] font-mono-data cursor-pointer hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors relative group">
                    <input 
                      type="file" 
                      className="absolute inset-0 opacity-0 cursor-pointer z-10" 
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if(file) {
                          // Pre-fill the description input with the file name if empty
                          if(!inputValue) {
                            setInputValue(`[FILE] ${file.name}`);
                          }
                        }
                      }}
                    />
                    <Database size={24} className="mb-2 opacity-50 group-hover:opacity-100" />
                    <span>KLIK ATAU DRAG & DROP FILE DI SINI</span>
                  </div>
                </div>
              )}

              <div className="mb-4">
                <label className="block text-[#839b8e] font-mono-data text-[10px] mb-2 uppercase">
                  {['image', 'audio', 'document'].includes(activeInputCategory) 
                    ? 'KETERANGAN TAMBAHAN / LABEL BUKTI (WAJIB)' 
                    : activeInputCategory === 'account' ? 'Nomor Rekening / Nama Bank' 
                    : activeInputCategory === 'person' ? 'Nama Subjek / Peran' 
                    : 'Nama Perusahaan / Entitas'}
                </label>
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  autoFocus={!['image', 'audio', 'document'].includes(activeInputCategory)}
                  placeholder={['image', 'audio', 'document'].includes(activeInputCategory) ? "Cth: Foto SS Chat Transaksi Kripto Budi..." : "Ketik data mentah dari lapangan..."}
                  className="w-full bg-[#040806] border border-[#1a3325] text-white p-3 font-mono-data text-xs focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                />
              </div>
              <div className="flex gap-3 justify-end">
                <button 
                  type="button"
                  onClick={() => setActiveInputCategory(null)}
                  className="px-4 py-2 border border-[#1a3325] text-[#839b8e] font-mono-data text-xs hover:text-white transition-colors"
                >
                  BATAL
                </button>
                <button 
                  type="submit"
                  disabled={!inputValue.trim()}
                  className="px-4 py-2 bg-[#D4AF37] text-[#040806] font-bold text-xs hover:bg-[#b0902a] transition-colors disabled:opacity-50"
                >
                  SUBMIT KE M.I.L
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        @keyframes dash {
          to { stroke-dashoffset: -8; }
        }
      `}</style>
    </div>
  );
};
