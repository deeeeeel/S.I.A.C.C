import { useState, useEffect, useRef } from 'react';
import { Upload, Cpu, FileText, ListTree, Plus, Network, Check, Trash } from 'lucide-react';
import * as d3 from 'd3';

const docBlocks = [
  `<p class="mb-4 text-center text-white font-bold">PUTUSAN PENGADILAN TINDAK PIDANA KORUPSI<br>Nomor 123/Pid.Sus-TPK/2023/PN Jkt.Pst</p>`,
  `<p class="mb-2 text-[#D4AF37]">MENGADILI:</p>`,
  `<p class="mb-4">Bahwa Terdakwa I <span class="bg-[#D4AF37]/20 border-b border-[#D4AF37] cursor-pointer">Dr. Budi Santoso, M.Si</span> bersama-sama dengan Terdakwa II <span class="bg-[#D4AF37]/20 border-b border-[#D4AF37] cursor-pointer">Siti Aminah</span> (Istri Terdakwa) pada kurun waktu 2021-2023, secara sah dan meyakinkan telah melakukan Tindak Pidana Korupsi dan Tindak Pidana Pencucian Uang (TPPU) dalam proyek pengadaan infrastruktur strategis nasional.</p>`,
  `<p class="mb-4">Berdasarkan hasil audit investigatif BPKP dan rekam mutasi Pusat Pelaporan dan Analisis Transaksi Keuangan (PPATK), terdeteksi aliran dana awal (placement) sebesar <span class="bg-[#ef4444]/20 border-b border-dashed border-[#ef4444]">Rp 45.000.000.000,-</span> dari kas negara yang diselewengkan ke rekening operasional <span class="bg-[#D4AF37]/20 border-b border-[#D4AF37] cursor-pointer">PT. Konstruksi Gemilang</span>.</p>`,
  `<p class="mb-4">Untuk menyamarkan asal-usul dana (layering), PT. Konstruksi Gemilang memecah transaksi menjadi beberapa jalur: Pertama, transfer sebesar <span class="bg-[#ef4444]/20 border-b border-dashed border-[#ef4444]">Rp 15.000.000.000</span> ke perusahaan sub-kontraktor fiktif <span class="bg-[#D4AF37]/20 border-b border-[#D4AF37] cursor-pointer">PT. Fiktif Berjaya</span>. Kedua, transfer sebesar <span class="bg-[#ef4444]/20 border-b border-dashed border-[#ef4444]">Rp 20.000.000.000</span> ke entitas luar negeri <span class="bg-[#D4AF37]/20 border-b border-[#D4AF37] cursor-pointer">Alpha Shell Corp Ltd.</span> yang terafiliasi di Cayman Islands. Sisanya ditarik tunai oleh Terdakwa II sebesar <span class="bg-[#ef4444]/20 border-b border-dashed border-[#ef4444]">Rp 10.000.000.000</span>.</p>`,
  `<p class="mb-4 text-[#D4AF37]">Rekomendasi Tindakan: Mengeluarkan <span class="bg-[#D4AF37]/20 border-b border-[#D4AF37] cursor-pointer">Red Notice INTERPOL</span> untuk penyitaan aset di luar negeri.</p>`
];

const nodesData = [
  { id: "Dr. Budi Santoso", type: "Subjek Hukum" }, 
  { id: "Siti Aminah", type: "Subjek Hukum" },
  { id: "PT. Konstruksi Gemilang", type: "Korporasi" },
  { id: "PT. Fiktif Berjaya", type: "Perusahaan Cangkang" },
  { id: "Alpha Shell Corp Ltd.", type: "Perusahaan Cangkang" }
];

const linksData = [
  { source: "Dr. Budi Santoso", target: "PT. Konstruksi Gemilang", value: "Rp 45 Miliar", type: "Korupsi Proyek" },
  { source: "Dr. Budi Santoso", target: "Siti Aminah", value: "Afiliasi", type: "Suami-Istri" },
  { source: "PT. Konstruksi Gemilang", target: "PT. Fiktif Berjaya", value: "Rp 15 Miliar", type: "Layering" },
  { source: "PT. Konstruksi Gemilang", target: "Alpha Shell Corp Ltd.", value: "Rp 20 Miliar", type: "Layering (Offshore)" }
];

export const IngestionOps = () => {
  const [stage, setStage] = useState<'upload' | 'loading' | 'workspace'>('upload');
  const [blocks, setBlocks] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const startUpload = () => {
    setStage('loading');
    setProgress(0);
    const pInt = setInterval(() => {
      setProgress(old => {
        if (old >= 100) {
          clearInterval(pInt);
          setTimeout(() => {
            setStage('workspace');
            startStreaming();
          }, 500);
          return 100;
        }
        return old + 15;
      });
    }, 200);
  };

  const [isStreamingComplete, setIsStreamingComplete] = useState(false);

  const startStreaming = () => {
    setBlocks([]);
    setIsStreamingComplete(false);
    let i = 0;
    const streamNext = () => {
      if (i < docBlocks.length) {
        setBlocks(prev => {
          // Prevent duplicates if StrictMode causes issues
          if (prev.length >= docBlocks.length) return prev;
          return [...prev, docBlocks[i]];
        });
        i++;
        setTimeout(() => {
          if (containerRef.current) {
            containerRef.current.scrollTop = containerRef.current.scrollHeight;
          }
          streamNext();
        }, 800 + Math.random() * 600);
      } else {
        setIsStreamingComplete(true);
      }
    };
    streamNext();
  };

  const resetWorkspace = () => {
    setStage('upload');
    setBlocks([]);
    setProgress(0);
    setIsStreamingComplete(false);
  };

  const d3Container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isStreamingComplete && d3Container.current) {
      d3.select(d3Container.current).selectAll('*').remove();

      const width = d3Container.current.clientWidth || 500;
      const height = d3Container.current.clientHeight || 250;

      const svg = d3.select(d3Container.current)
        .append('svg')
        .attr('width', '100%')
        .attr('height', '100%')
        .attr('viewBox', `0 0 ${width} ${height}`);

      // We need to clone data because D3 mutates it
      const nodes = nodesData.map(d => ({ ...d }));
      const links = linksData.map(d => ({ ...d }));

      const simulation = d3.forceSimulation(nodes as any)
        .force('link', d3.forceLink(links).id((d: any) => d.id).distance(120))
        .force('charge', d3.forceManyBody().strength(-400))
        .force('center', d3.forceCenter(width / 2, height / 2));

      // Draw links
      const link = svg.append('g')
        .selectAll('line')
        .data(links)
        .enter().append('line')
        .attr('stroke', '#D4AF37')
        .attr('stroke-width', 1)
        .attr('stroke-dasharray', '4 4');

      // Draw link labels
      const linkLabel = svg.append('g')
        .selectAll('text')
        .data(links)
        .enter().append('text')
        .text((d: any) => d.value)
        .attr('fill', '#ef4444')
        .attr('font-size', '9px')
        .attr('font-family', 'monospace')
        .attr('text-anchor', 'middle');

      // Draw nodes
      const node = svg.append('g')
        .selectAll('circle')
        .data(nodes)
        .enter().append('circle')
        .attr('r', 16)
        .attr('fill', '#040806')
        .attr('stroke', '#10b981')
        .attr('stroke-width', 2)
        .call(d3.drag<SVGCircleElement, any>()
          .on('start', (event: any, d: any) => {
            if (!event.active) simulation.alphaTarget(0.3).restart();
            d.fx = d.x;
            d.fy = d.y;
          })
          .on('drag', (event: any, d: any) => {
            d.fx = event.x;
            d.fy = event.y;
          })
          .on('end', (event: any, d: any) => {
            if (!event.active) simulation.alphaTarget(0);
            d.fx = null;
            d.fy = null;
          }));

      // Draw node labels
      const nodeLabel = svg.append('g')
        .selectAll('text')
        .data(nodes)
        .enter().append('text')
        .text((d: any) => d.id)
        .attr('fill', '#e2e8f0')
        .attr('font-size', '10px')
        .attr('font-weight', 'bold')
        .attr('dx', 22)
        .attr('dy', 4);

      simulation.on('tick', () => {
        link
          .attr('x1', (d: any) => d.source.x)
          .attr('y1', (d: any) => d.source.y)
          .attr('x2', (d: any) => d.target.x)
          .attr('y2', (d: any) => d.target.y);

        linkLabel
          .attr('x', (d: any) => (d.source.x + d.target.x) / 2)
          .attr('y', (d: any) => (d.source.y + d.target.y) / 2 - 5);

        node
          .attr('cx', (d: any) => d.x)
          .attr('cy', (d: any) => d.y);
          
        nodeLabel
          .attr('x', (d: any) => d.x)
          .attr('y', (d: any) => d.y);
      });
    }
  }, [isStreamingComplete]);

  return (
    <div className="flex flex-col p-2 md:p-4 gap-4 h-full relative w-full text-white">
      {/* Header Ingestion */}
      <header className="flex justify-between items-center pb-3 border-b border-[#1a3325] shrink-0">
        <div>
          <h2 className="text-lg font-bold text-white tracking-wide">SISTEM INGESTI DATA INTELIJEN</h2>
          <p className="font-mono-data text-[10px] text-[#D4AF37]">Modul: Validasi Analis & Integrasi Graf</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-left border border-[#1a3325] p-2 bg-[#0A1310] hidden md:block">
            <div className="font-mono-data text-[9px] text-[#839b8e]">MESIN EKSTRAKSI NLP</div>
            <div className="font-mono-data text-xs text-[#10b981] flex items-center gap-1 transition-colors">
              <Check size={16} /> {isStreamingComplete ? 'TERVERIFIKASI' : 'STANDBY / SIAP'}
            </div>
          </div>
          <div className="text-left border border-[#1a3325] p-2 bg-[#0A1310]">
            <div className="font-mono-data text-[9px] text-[#839b8e]">ANTREAN PELATIHAN GNN</div>
            <div className="font-mono-data text-xs text-[#D4AF37] flex items-center gap-1">
              <Cpu size={16} /> <span>1,042</span> BERKAS
            </div>
          </div>
        </div>
      </header>

      {/* Workspace Area */}
      <div className="flex-1 grid grid-cols-12 gap-4 min-h-0 relative">
        
        {/* UPLOAD OVERLAY */}
        {stage === 'upload' && (
          <div className="absolute inset-0 z-50 bg-[#070e0a]/90 backdrop-blur-sm flex flex-col items-center justify-center animate-in fade-in duration-300">
            <div className="w-full max-w-2xl tactical-panel p-1">
              <div className="panel-header">
                <div className="flex items-center gap-2">
                  <Upload className="text-[#D4AF37]" size={16} />
                  <span className="panel-title">Ingesti Dokumen Projustitia</span>
                </div>
              </div>
              <div className="p-8">
                <div onClick={startUpload} className="upload-zone w-full h-64 flex flex-col items-center justify-center cursor-pointer bg-[#0A1310] border-2 border-dashed border-[#1a3325] hover:border-[#D4AF37] hover:bg-[#D4AF37]/5 transition-colors group">
                  <FileText className="text-[#839b8e] group-hover:text-[#D4AF37] mb-4 transition-colors" size={64} />
                  <h3 className="text-white font-mono-data text-sm font-bold mb-2">TARIK & LETAKKAN BERKAS DI SINI</h3>
                  <p className="text-[#839b8e] font-mono-data text-[10px] text-center px-4">
                    Mendukung format: PDF, TIFF, JPG. <br/>Dilengkapi modul enkripsi otomatis ke server S.I.A.C.C.
                  </p>
                  <button className="mt-6 px-4 py-2 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#070e0a] font-mono-data text-xs transition">
                    CARI BERKAS LOKAL (FAST DEMO)
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LOADING OVERLAY */}
        {stage === 'loading' && (
          <div className="absolute inset-0 z-40 bg-[#070e0a]/90 backdrop-blur-sm flex flex-col items-center justify-center">
            <div className="w-full max-w-2xl tactical-panel p-1">
              <div className="panel-header">
                <div className="flex items-center gap-2">
                  <Cpu className="text-[#D4AF37] animate-pulse" size={16} />
                  <span className="panel-title">Memproses Dokumen...</span>
                </div>
              </div>
              <div className="p-6 bg-[#0A1310]">
                <div className="w-full h-2 bg-[#1a3325] mb-4 overflow-hidden rounded-full">
                  <div className="h-full bg-[#D4AF37] transition-all duration-200" style={{ width: `${progress}%` }}></div>
                </div>
                <div className="h-40 bg-[#040806] border border-[#1a3325] p-3 font-mono-data text-[10px] text-[#839b8e] flex flex-col justify-end">
                  <div className="flex flex-col gap-1">
                    <div>&gt; INITIALIZING OCR ENGINE... OK</div>
                    <div>&gt; DECRYPTING STREAM... {progress}%</div>
                    {progress > 50 && <div>&gt; EXTRACTING ENTITIES... OK</div>}
                    {progress > 90 && <div>&gt; BUIDLING RELATIONAL GRAPH... DONE</div>}
                  </div>
                  <div className="mt-1 text-white animate-pulse">_</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LEFT: DOKUMEN OCR */}
        <section className={`tactical-panel col-span-12 lg:col-span-5 h-full transition-opacity duration-1000 ${stage === 'workspace' ? 'opacity-100' : 'opacity-20 pointer-events-none'}`}>
          <div className="panel-header">
            <div className="flex items-center gap-2">
              <FileText className="text-[#D4AF37]" size={16} />
              <span className="panel-title">Dokumen Projustitia (OCR)</span>
            </div>
            <div className="font-mono-data text-[9px] text-[#839b8e]">NO: <span className="text-white">BAP-088</span></div>
          </div>
          <div className="p-2 border-b border-[#1a3325] flex gap-2">
            <span className="px-2 py-1 bg-[#1a3325] text-[9px] font-mono-data">AKURASI: <span className="text-[#10b981]">94.2%</span></span>
            <span className="px-2 py-1 bg-[#1a3325] text-[9px] font-mono-data">EKSTRAKSI: <span className={isStreamingComplete ? 'text-[#10b981]' : 'text-[#D4AF37] animate-pulse'}>{isStreamingComplete ? 'TERVERIFIKASI' : 'STREAMING...'}</span></span>
          </div>
          <div ref={containerRef} className="flex-1 overflow-y-auto p-4 font-mono-data text-[11px] leading-relaxed text-[#839b8e] bg-[#040806]">
            {blocks.map((html, idx) => (
              <div key={idx} dangerouslySetInnerHTML={{ __html: html }} className="animate-in fade-in slide-in-from-bottom-2 duration-500" />
            ))}
            {!isStreamingComplete && stage === 'workspace' && (
              <div className="flex items-center gap-2 mt-4 text-[#D4AF37]">
                <span className="w-2 h-2 bg-[#D4AF37] animate-ping rounded-full"></span> 
                <span className="animate-pulse">Mengurai teks...</span>
              </div>
            )}
          </div>
        </section>

        {/* RIGHT: VALIDASI & GRAF */}
        <section className={`col-span-12 lg:col-span-7 flex flex-col gap-4 h-full min-h-0 transition-opacity duration-1000 delay-300 ${stage === 'workspace' ? 'opacity-100' : 'opacity-20 pointer-events-none'}`}>
          
          {/* EDITOR ENTITAS */}
          <div className="tactical-panel flex-1 min-h-[250px]">
            <div className="panel-header">
              <div className="flex items-center gap-2">
                <ListTree className="text-[#D4AF37]" size={16} />
                <span className="panel-title">Pemetaan Entitas & Relasi</span>
              </div>
              <span className="px-2 py-0.5 bg-[#ef4444] text-white text-[9px] font-bold uppercase animate-pulse">Menunggu Otorisasi</span>
            </div>
            <div className="flex-1 overflow-y-auto p-2 md:p-3 flex flex-col md:flex-row gap-2 md:gap-4">
              <div className="flex-1 border border-[#1a3325] bg-[#0A1310] flex flex-col min-h-[150px]">
                <div className="p-2 border-b border-[#1a3325] font-mono-data text-[9px] text-[#D4AF37] flex justify-between items-center bg-[#0d1a13]">
                  <span>SUBJEK/OBJEK (NODES)</span>
                  <button className="text-[#839b8e] hover:text-white"><Plus size={14}/></button>
                </div>
                <ul className="p-2 font-mono-data text-[10px] gap-2 flex flex-col overflow-y-auto flex-1">
                  {isStreamingComplete && nodesData.map((n, i) => (
                    <li key={i} className="flex flex-col p-1.5 border border-[#1a3325] bg-[#040806] hover:border-[#D4AF37] transition-colors cursor-pointer group">
                      <span className="text-[#D4AF37] font-bold">{n.id}</span>
                      <span className="text-[#839b8e] text-[8px]">{n.type}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex-1 border border-[#1a3325] bg-[#0A1310] flex flex-col min-h-[150px]">
                <div className="p-2 border-b border-[#1a3325] font-mono-data text-[9px] text-[#D4AF37] flex justify-between items-center bg-[#0d1a13]">
                  <span>ALIRAN DANA (EDGES)</span>
                  <button className="text-[#839b8e] hover:text-white"><Plus size={14}/></button>
                </div>
                <ul className="p-2 font-mono-data text-[10px] gap-2 flex flex-col overflow-y-auto flex-1">
                  {isStreamingComplete && linksData.map((l, i) => (
                    <li key={i} className="flex flex-col p-1.5 border border-[#1a3325] bg-[#040806] hover:border-[#D4AF37] transition-colors cursor-pointer">
                      <div className="flex items-center gap-1 text-white">
                        <span className="max-w-[70px] truncate text-[#839b8e]">{l.source}</span>
                        <span className="text-[#D4AF37]">-&gt;</span>
                        <span className="max-w-[70px] truncate text-[#839b8e]">{l.target}</span>
                      </div>
                      <span className="text-[#ef4444] font-bold mt-1">{l.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* PREVIEW GRAF */}
          <div className="tactical-panel h-48 md:h-64 shrink-0">
            <div className="panel-header">
              <div className="flex items-center gap-2">
                {/* @ts-ignore */}
                <Network className="text-[#D4AF37]" size={16} />
                <span className="panel-title">Topologi Jaringan (Input Model)</span>
              </div>
            </div>
            <div ref={d3Container} className="w-full h-full relative cursor-move bg-[radial-gradient(#1a3325_1px,transparent_1px)] [background-size:20px_20px] flex items-center justify-center">
               {!isStreamingComplete && (
                 <div className="text-[#839b8e] font-mono-data text-xs animate-pulse">Menunggu data...</div>
               )}
            </div>
          </div>
          
          {/* ACTION BAR */}
          <div className="flex gap-2 shrink-0">
            <button className="flex-1 py-2 md:py-3 bg-[#D4AF37] text-[#070e0a] font-mono-data font-bold hover:bg-[#b5952f] transition flex justify-center items-center gap-2 text-xs md:text-sm shadow-[0_0_15px_rgba(212,175,55,0.2)]">
              <Check size={18} className="font-bold" /> OTORISASI & INTEGRASIKAN
            </button>
            <button onClick={resetWorkspace} className="px-4 md:px-6 py-2 md:py-3 border border-[#ef4444] text-[#ef4444] font-mono-data text-xs hover:bg-[#ef4444] hover:text-white transition flex items-center gap-2">
              <Trash size={16} /> BATALKAN
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
