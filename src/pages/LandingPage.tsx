import React, { useState } from 'react';
import { 
  Database, ShieldCheck, GitMerge, FileText, 
  Activity, Sliders, ChevronRight, HelpCircle, HardHat
} from 'lucide-react';

interface LandingPageProps {
  onEnter: (targetPage: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onEnter }) => {
  const [activeSignal, setActiveSignal] = useState<string>('process');

  const signals = [
    { id: 'process', label: 'Process Data', icon: Sliders, desc: 'DCS, SCADA, historian tags, temperature & pressure sensor profiles.', color: 'text-cyan-400' },
    { id: 'maint', label: 'Maintenance Log', icon: Activity, desc: 'CMMS records, past work orders, bearing vibration failures, parts replacement details.', color: 'text-amber-500' },
    { id: 'safety', label: 'Safety Reports', icon: HardHat, desc: 'EHS observations, oil leaks near pump bays, unsafe conditions, shift logs.', color: 'text-red-400' },
    { id: 'quality', label: 'Quality Analytics', icon: ShieldCheck, desc: 'LIMS measurements, Product X impurity deviation, Certificate of Analysis records.', color: 'text-green-400' },
    { id: 'docs', label: 'Plant Documents', icon: FileText, desc: 'P&IDs, equipment SOPs, valve parameters manuals, engineering drawings.', color: 'text-gray-400' },
  ];

  return (
    <div className="min-h-screen bg-industrial-bg text-gray-100 flex flex-col font-sans relative overflow-hidden tech-grid">
      <div className="absolute inset-0 tech-grid-glow pointer-events-none" />

      {/* Header */}
      <header className="border-b border-industrial-border w-full py-4 px-6 md:px-12 flex justify-between items-center z-10 bg-industrial-bg/85 backdrop-blur">
        <div className="flex items-center space-x-3">
          {/* Logo abstract node */}
          <div className="h-9 w-9 bg-industrial-surface border border-industrial-amber flex items-center justify-center rounded">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L4 7L12 12L20 7L12 2Z" stroke="#E2861F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M4 12L12 17L20 12" stroke="#E2861F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M4 17L12 22L20 17" stroke="#E2861F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="text-xl font-bold tracking-wider font-sans text-gray-200">PLANT<span className="text-industrial-amber font-medium">BRAIN</span></span>
        </div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => onEnter('presentation')}
            className="text-xs uppercase tracking-wider font-semibold border border-industrial-border hover:bg-industrial-surface text-gray-300 py-2 px-4 rounded transition"
          >
            Executive Demo
          </button>
          <button 
            onClick={() => onEnter('dashboard')}
            className="text-xs uppercase tracking-wider font-semibold bg-industrial-amber hover:bg-industrial-amberLight text-industrial-surface font-sans py-2 px-5 rounded transition"
          >
            Enter Command Centre
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex-1 max-w-7xl mx-auto w-full px-6 md:px-12 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center space-x-2 bg-industrial-amber/10 border border-industrial-amber/20 rounded px-3 py-1 text-xs text-industrial-amber font-mono">
            <span>OPERATIONAL MEMORY & PLATFORM OVERLAY</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight font-sans text-gray-150 leading-tight">
            YOUR FACTORY <br />
            <span className="text-industrial-amber">REMEMBERS EVERYTHING.</span>
          </h1>
          <p className="text-base md:text-lg text-gray-400 max-w-xl leading-relaxed">
            PLANTBRAIN connects manufacturing systems, process logs, maintenance work orders, safety incidents, quality reports, supplier metrics, and operator observations into one unified, intelligent operational memory.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
            <button 
              onClick={() => onEnter('dashboard')}
              className="flex items-center justify-center space-x-2 bg-industrial-amber hover:bg-industrial-amberLight text-industrial-surface font-semibold py-3 px-6 rounded transition"
            >
              <span>Enter Plant Command Centre</span>
              <ChevronRight size={16} />
            </button>
            <button 
              onClick={() => onEnter('presentation')}
              className="flex items-center justify-center space-x-2 border border-industrial-borderLight hover:bg-industrial-surface hover:text-white py-3 px-6 rounded transition"
            >
              <span>View Executive Demo</span>
            </button>
          </div>
          <div className="pt-2 text-xs text-gray-500 font-mono flex items-center space-x-4">
            <span className="flex items-center"><span className="h-2 w-2 bg-industrial-green rounded-full mr-2 animate-pulse"></span>Read-Only Overlay</span>
            <span>•</span>
            <span>Nashik Refinery NSC-01</span>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-center">
          {/* Schematic visual representing integration */}
          <div className="bg-[#121418]/90 border border-industrial-border p-6 rounded-lg shadow-2xl relative">
            <div className="absolute top-3 left-4 flex space-x-1.5 pointer-events-none">
              <span className="h-2 w-2 bg-industrial-red/40 rounded-full" />
              <span className="h-2 w-2 bg-industrial-amber/40 rounded-full" />
              <span className="h-2 w-2 bg-industrial-green/45 rounded-full" />
            </div>
            <div className="text-right text-[10px] text-gray-500 font-mono tracking-widest pb-4 uppercase">
              PLANTBRAIN DATA CONNECTOR
            </div>

            <div className="grid grid-cols-5 gap-2 pb-6 border-b border-industrial-border">
              {signals.map((sig) => {
                const Icon = sig.icon;
                return (
                  <button
                    key={sig.id}
                    onClick={() => setActiveSignal(sig.id)}
                    className={`flex flex-col items-center justify-center p-3 rounded transition ${
                      activeSignal === sig.id 
                        ? 'bg-industrial-surfaceLighter border border-industrial-amber/40' 
                        : 'bg-industrial-surface border border-transparent hover:border-industrial-border'
                    }`}
                  >
                    <Icon className={`h-5 w-5 mb-1 ${sig.color}`} />
                    <span className="text-[9px] text-center text-gray-400 font-medium leading-tight">{sig.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="py-4">
              <div className="text-xs text-gray-500 font-mono mb-1">SELECTED CHANNEL DETAIL</div>
              <div className="text-sm font-semibold text-gray-200">
                {signals.find(s => s.id === activeSignal)?.label} Integration
              </div>
              <div className="text-xs text-gray-400 mt-1 min-h-[48px]">
                {signals.find(s => s.id === activeSignal)?.desc}
              </div>
            </div>

            <div className="relative mt-2 p-4 bg-industrial-surfaceLighter rounded border border-industrial-border flex flex-col items-center justify-center">
              {/* Visual convergence animation */}
              <div className="flex items-center space-x-6">
                <div className="relative flex items-center justify-center h-10 w-10 border border-gray-700 rounded-full">
                  <div className="h-6 w-6 rounded-full bg-industrial-surface flex items-center justify-center">
                    <Database size={12} className="text-gray-400" />
                  </div>
                  <div className="absolute inset-0 rounded-full border border-industrial-cyan animate-ring-pulse pointer-events-none" />
                </div>
                <div className="h-0.5 w-12 bg-gradient-to-r from-industrial-cyan to-industrial-amber relative">
                  <div className="h-1.5 w-1.5 rounded-full bg-industrial-amber absolute -top-0.5 -right-0.5" />
                </div>
                <div className="flex flex-col items-center">
                  <div className="h-12 w-12 bg-industrial-surface border border-industrial-amber flex items-center justify-center rounded shadow-lg">
                    <GitMerge size={20} className="text-industrial-amber animate-pulse" />
                  </div>
                  <span className="text-[10px] text-industrial-amber font-mono mt-1 font-bold">PLANT MEMORY</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-industrial-surface/50 border-t border-industrial-border py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight font-sans">
              YOUR FACTORY ALREADY HAS THE ANSWERS.
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm leading-relaxed">
              They are buried in historian trends, maintenance logs, safety observations, quality records, supplier data, engineering documents, and the memory of experienced operators. PLANTBRAIN connects them.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-industrial-surface/80 border border-industrial-border p-6 rounded relative overflow-hidden">
              <div className="h-10 w-10 bg-industrial-surfaceLighter border border-industrial-cyan/20 flex items-center justify-center rounded mb-4">
                <Sliders className="text-industrial-cyan" />
              </div>
              <h3 className="text-lg font-bold mb-2">Connect What is Happening</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Connect real-time reactor delays (Line 2 Batch B2407 +74 mins) with low steam pressure (3.2 bar vs 4.1 bar) and equipment friction alerts in one dashboard.
              </p>
            </div>

            <div className="bg-industrial-surface/80 border border-industrial-border p-6 rounded relative overflow-hidden">
              <div className="h-10 w-10 bg-industrial-surfaceLighter border border-industrial-amber/20 flex items-center justify-center rounded mb-4">
                <HelpCircle className="text-industrial-amber" />
              </div>
              <h3 className="text-lg font-bold mb-2">Search with Natural Language</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                “Why was production lower yesterday?” It launches a full multi-dimensional scan connecting safety oil leaks, supplier moisture, and pump diagnostics.
              </p>
            </div>

            <div className="bg-industrial-surface/80 border border-industrial-border p-6 rounded relative overflow-hidden">
              <div className="h-10 w-10 bg-industrial-surfaceLighter border border-industrial-green/20 flex items-center justify-center rounded mb-4">
                <GitMerge className="text-industrial-green" />
              </div>
              <h3 className="text-lg font-bold mb-2">Build Permanent Knowledge</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Retain maintenance lessons. When engineers resolve pump P-204 bearing anomalies, they easily save verified root causes directly to plant memory.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Scenario Preview */}
      <section className="py-16 md:py-24 px-6 md:px-12 border-t border-industrial-border max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-3xl font-extrabold tracking-tight">
              FROM EVENT <br />
              <span className="text-industrial-amber">TO UNDERSTANDING.</span>
            </h2>
            <div className="space-y-4 font-mono text-xs">
              <div className="flex items-start space-x-3">
                <span className="h-5 w-5 bg-industrial-surface border border-industrial-border flex items-center justify-center text-industrial-amber rounded">1</span>
                <div>
                  <div className="text-gray-200 uppercase font-bold">EVENT TRIGGER</div>
                  <div className="text-gray-400">Line 2 cycle lag is noted on Batch B2407 (+74 minutes).</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="h-5 w-5 bg-industrial-surface border border-industrial-border flex items-center justify-center text-industrial-amber rounded">2</span>
                <div>
                  <div className="text-gray-200 uppercase font-bold">CROSS-SYSTEM CONTEXT</div>
                  <div className="text-gray-400">Boiler header steam pressure drops to 3.2 bar during heating.</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="h-5 w-5 bg-industrial-surface border border-industrial-border flex items-center justify-center text-industrial-amber rounded">3</span>
                <div>
                  <div className="text-gray-200 uppercase font-bold">HISTORICAL RETRIEVAL</div>
                  <div className="text-gray-400">Matches 87% with P-204 vibration waveform 9 days before August 2025 bearing event.</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="h-5 w-5 bg-industrial-surface border border-industrial-border flex items-center justify-center text-industrial-amber rounded">4</span>
                <div>
                  <div className="text-gray-200 uppercase font-bold">ENGINEER VERIFICATION</div>
                  <div className="text-gray-400">Operator audits lube leakage safety logs. Team schedules bearing work.</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#121418] border border-industrial-border rounded-lg p-6 font-mono text-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-industrial-border">
              <span className="text-industrial-amber font-bold flex items-center space-x-2">
                <span className="h-2 w-2 bg-industrial-amber rounded-full animate-ping" />
                <span>PREVIEW ANALYSIS ENGINE</span>
              </span>
              <span className="text-gray-500">CONFIDENCE: 78%</span>
            </div>
            
            <div className="space-y-3 font-mono">
              <div>
                <span className="bg-industrial-amberDim text-gray-150 px-2 py-0.5 rounded text-[10px] font-bold mr-2">FACT</span>
                <span className="text-gray-300">Batch B2407 heating expanded by 41 mins under low steam-header pressure (3.2 bar).</span>
              </div>
              <div>
                <span className="bg-industrial-cyanDim text-gray-150 px-2 py-0.5 rounded text-[10px] font-bold mr-2">CORRELATION</span>
                <span className="text-gray-300">PrimeChem raw batches exhibit 2.1× higher moisture and associate with Product X concentration drops.</span>
              </div>
              <div>
                <span className="bg-industrial-surfaceLighter border border-gray-700 text-gray-300 px-2 py-0.5 rounded text-[10px] font-bold mr-2 font-mono">HYPOTHESIS</span>
                <span className="text-gray-300">P-204 vibration (+18%) suggests rolling component degradation, requiring physical inspection.</span>
              </div>
              <div>
                <span className="bg-industrial-greenDim text-gray-150 px-2 py-0.5 rounded text-[10px] font-bold mr-2">RECOMMENDATION</span>
                <span className="text-gray-300">Clean steam trap ST-14, check Line 3 boiler draw, inspect P-204 rotor, prioritize RM-14 order.</span>
              </div>
            </div>
            
            <div className="pt-4 border-t border-industrial-border flex justify-end">
              <button 
                onClick={() => onEnter('dashboard')}
                className="text-xs tracking-wider uppercase font-bold text-industrial-amber hover:text-industrial-amberLight transition"
              >
                Open Investigation Workspace →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-industrial-border mt-auto py-8 bg-industrial-surface/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 font-mono">
          <div className="mb-4 md:mb-0">
            © 2026 PLANTBRAIN Operational Overlay Inc. All industrial mock elements seeded.
          </div>
          <div className="flex space-x-6">
            <span>Plant Code: NSC-01</span>
            <span>Shift B Active</span>
            <span>Version 2.4.0</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
