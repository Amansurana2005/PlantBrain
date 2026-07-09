import React, { useState, useEffect } from 'react';
import { 
  Send, Loader2, ExternalLink, HelpCircle
} from 'lucide-react';
import { StorageService } from '../store';
import { Investigation, EvidenceCard } from '../types';

interface PlantCopilotProps {
  onNavigate: (page: string, params?: any) => void;
  selectedInvestigationId?: string;
}

export const PlantCopilot: React.FC<PlantCopilotProps> = ({ onNavigate, selectedInvestigationId }) => {
  const [query, setQuery] = useState('');
  const [activeInvestigation, setActiveInvestigation] = useState<Investigation | null>(null);
  const [loading, setLoading] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const [investigations, setInvestigations] = useState<Investigation[]>([]);

  useEffect(() => {
    setInvestigations(StorageService.state.investigations);
    const unsub = StorageService.subscribe(() => {
      setInvestigations(StorageService.state.investigations);
    });
    return unsub;
  }, []);

  useEffect(() => {
    // If navigated here with a specific investigation id from elsewhere
    if (selectedInvestigationId) {
      const found = StorageService.state.investigations.find(inv => inv.id === selectedInvestigationId);
      if (found) {
        setActiveInvestigation(found);
      }
    } else if (StorageService.state.investigations.length > 0 && !activeInvestigation) {
      // Load the latest by default (should be the Line 2 production loss)
      setActiveInvestigation(StorageService.state.investigations[0]);
    }
  }, [selectedInvestigationId, investigations]);

  const steps = [
    'Reviewing production history...',
    'Comparing batch performance...',
    'Checking process deviations...',
    'Searching equipment events...',
    'Reviewing maintenance history...',
    'Searching Plant Memory...',
    'Connecting safety observations...',
    'Reviewing quality signals...',
    'Checking supply-chain context...',
    'Building evidence chain...'
  ];

  const suggestedQueries = [
    'Why was production lower yesterday?',
    'Analyse P-204.',
    'Why is Product X quality variation increasing?',
    'What safety patterns are repeating?',
    'Compare Apex Additives and PrimeChem Industries.'
  ];

  const handleQuerySubmit = (text: string) => {
    if (!text.trim()) return;
    setLoading(true);
    setCurrentStepIndex(0);
    setActiveInvestigation(null);
    setQuery(text);

    // Simulate progressive analysis sequence
    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step < steps.length) {
        setCurrentStepIndex(step);
      } else {
        clearInterval(interval);
        // Create actual database entry
        const inv = StorageService.addInvestigation(text);
        setActiveInvestigation(inv);
        setLoading(false);
      }
    }, 450); // 450ms per step
  };

  const getSourceIconColor = (sourceType: EvidenceCard['sourceType']) => {
    switch (sourceType) {
      case 'PROCESS HISTORIAN': return 'text-cyan-400 border-cyan-400/25';
      case 'PRODUCTION RECORD': return 'text-amber-500 border-amber-500/25';
      case 'EQUIPMENT TREND': return 'text-red-400 border-red-400/25';
      case 'MAINTENANCE EVENT': return 'text-slate-400 border-slate-650';
      case 'SAFETY CLUSTER': return 'text-amber-600 border-amber-600/25';
      case 'QUALITY RECORD': return 'text-green-400 border-green-400/25';
      case 'INVENTORY RECORD': return 'text-red-500 border-red-500/25';
      default: return 'text-gray-400 border-industrial-border';
    }
  };

  const handleEvidenceClick = (card: EvidenceCard) => {
    if (card.entityTag === 'P-204') {
      onNavigate('equipment', 'eq-p204');
    } else if (card.entityTag === 'B2407') {
      onNavigate('batchDetail', 'b-rec-1049');
    } else if (card.entityTag === 'RM-14') {
      onNavigate('supplychain');
    } else if (card.sourceType === 'SAFETY CLUSTER') {
      onNavigate('safety');
    } else if (card.sourceType === 'QUALITY RECORD') {
      onNavigate('quality');
    } else if (card.entityTag === 'B-101') {
      onNavigate('equipment', 'eq-b101');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-130px)] overflow-hidden -m-6 bg-industrial-bg">
      
      {/* 1. LEFT PANEL: Investigation History */}
      <div className="lg:col-span-3 border-r border-industrial-border bg-industrial-surface flex flex-col h-full overflow-y-auto p-4 space-y-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-gray-500">Investigation Logs</span>
          <p className="text-[10px] text-gray-500 mt-0.5">Retrieved historical and active analytical runs</p>
        </div>

        <div className="space-y-2 flex-grow overflow-y-auto pr-1 select-none">
          {investigations.map((inv) => (
            <button
              key={inv.id}
              onClick={() => {
                if (!loading) setActiveInvestigation(inv);
              }}
              disabled={loading}
              className={`w-full text-left p-3 rounded border text-xs flex flex-col space-y-1.5 transition ${
                activeInvestigation?.id === inv.id
                  ? 'bg-industrial-surfaceLighter border-industrial-amber/50 text-gray-100 shadow'
                  : 'bg-industrial-surface border-transparent text-gray-400 hover:bg-industrial-surfaceLighter/40 hover:text-gray-200'
              }`}
            >
              <div className="font-semibold truncate">{inv.query}</div>
              <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono">
                <span>{new Date(inv.timestamp).toLocaleDateString()}</span>
                <span className="text-industrial-green font-semibold">SUCCESS</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 2. CENTRE PANEL: Investigation Workspace */}
      <div className="lg:col-span-6 flex flex-col h-full bg-industrial-bg border-r border-industrial-border overflow-hidden">
        
        {/* Ask Bar Top */}
        <div className="p-4 border-b border-industrial-border bg-industrial-surface">
          <div className="relative">
            <input
              type="text"
              placeholder="Ask about production, equipment, safety, quality, or supply continuity..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleQuerySubmit(query);
              }}
              disabled={loading}
              className="w-full bg-industrial-surfaceLighter text-gray-200 placeholder-gray-500 text-xs border border-industrial-border focus:border-industrial-amber rounded-lg py-3 pl-4 pr-24 outline-none transition"
            />
            <div className="absolute right-2 top-2 flex items-center space-x-1">
              <button 
                onClick={() => handleQuerySubmit(query)}
                disabled={loading || !query.trim()}
                className={`p-1.5 rounded bg-industrial-amber hover:bg-industrial-amberLight text-industrial-surface transition ${loading || !query.trim() ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <Send size={12} />
              </button>
            </div>
          </div>

          {/* Suggested Queries */}
          <div className="mt-3 flex flex-wrap gap-2 items-center">
            <span className="text-[10px] text-gray-500 font-mono">Suggestions:</span>
            {suggestedQueries.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleQuerySubmit(q)}
                disabled={loading}
                className="text-[10px] bg-industrial-surfaceLighter hover:bg-industrial-surfaceLighter/80 hover:text-industrial-amber border border-industrial-border text-gray-400 px-2 py-0.5 rounded font-sans transition"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Content Stream (Dynamic findings outcome) */}
        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          
          {/* Scanning loader cascade */}
          {loading && (
            <div className="flex flex-col items-center justify-center h-full space-y-4">
              <Loader2 className="animate-spin text-industrial-amber h-8 w-8" />
              <div className="space-y-1 text-center">
                <div className="text-xs font-mono font-bold text-gray-300">INVESTIGATION STARTED</div>
                <div className="text-xs font-mono text-industrial-amber animate-pulse-slow">
                  {steps[currentStepIndex]}
                </div>
              </div>
              
              {/* Progress bar */}
              <div className="h-1.5 w-64 bg-industrial-surfaceLighter rounded-full border border-industrial-border overflow-hidden mt-2">
                <div 
                  className="bg-industrial-amber h-full transition-all duration-300"
                  style={{ width: `${((currentStepIndex + 1) / steps.length) * 100}%` }}
                />
              </div>
            </div>
          )}

          {/* Render Active findings */}
          {!loading && activeInvestigation && (
            <div className="space-y-6 animate-fade-in">
              
              {/* Executive Summary */}
              <div className="bg-industrial-surface border border-industrial-border p-5 rounded relative">
                <div className="text-[10px] font-mono tracking-widest text-gray-500 uppercase mb-2">Executive Summary</div>
                <p className="text-xs text-gray-300 leading-relaxed font-sans">
                  {activeInvestigation.executiveSummary}
                </p>
              </div>

              {/* Finding Classifications */}
              <div className="space-y-4">
                <div className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">PLANTBRAIN ANALYTICAL RISKS</div>
                
                {activeInvestigation.findings.map((f, index) => {
                  let badgeColor = '';
                  let textColor = '';
                  switch (f.type) {
                    case 'FACT':
                      badgeColor = 'bg-industrial-surfaceLighter border-gray-700 text-gray-300';
                      textColor = 'text-gray-250';
                      break;
                    case 'CORRELATION':
                      badgeColor = 'bg-industrial-cyan/20 border-industrial-cyan/30 text-industrial-cyan';
                      textColor = 'text-industrial-cyanLight';
                      break;
                    case 'HYPOTHESIS':
                      badgeColor = 'bg-industrial-amber/15 border-industrial-amber/25 text-industrial-amber';
                      textColor = 'text-industrial-amberLight';
                      break;
                    case 'RECOMMENDATION':
                      badgeColor = 'bg-industrial-green/20 border-industrial-green/30 text-industrial-green';
                      textColor = 'text-industrial-green';
                      break;
                  }

                  return (
                    <div 
                      key={index}
                      className="bg-industrial-surface/50 border border-industrial-border p-4 rounded space-y-1.5 flex flex-col"
                    >
                      <div className="flex items-center justify-between">
                        <span className={`text-[9px] font-mono border px-2 py-0.5 rounded uppercase font-bold select-none ${badgeColor}`}>
                          {f.type}
                        </span>
                        <span className="text-[10px] font-mono text-gray-500">Confidence: {f.confidence}%</span>
                      </div>
                      <h4 className={`text-xs font-bold ${textColor}`}>{f.title}</h4>
                      <p className="text-[11px] text-gray-400 leading-relaxed">{f.details}</p>
                      
                      <div className="text-[10px] text-gray-500 bg-industrial-surface px-3 py-1.5 rounded flex flex-col font-mono mt-1 border border-industrial-border/60">
                        <span><strong className="text-gray-400">Evidence Link: </strong>{f.evidenceText}</span>
                        <span className="mt-1"><strong className="text-gray-400">Sources Assessed: </strong>{f.sources.join(', ')}</span>
                      </div>
                      
                      {f.entityTag && (
                        <div className="pt-2 flex justify-end">
                          <button
                            onClick={() => {
                              if (f.entityTag === 'P-204') onNavigate('equipment', 'eq-p204');
                              else if (f.entityTag === 'B2407') onNavigate('batchDetail', 'b-rec-1049');
                              else if (f.entityTag === 'RM-14') onNavigate('supplychain');
                              else if (f.entityTag === 'ST-14') onNavigate('equipment', 'eq-p204'); // Redirect to Line 2 eq
                            }}
                            className="text-[9px] text-industrial-amber font-mono font-bold hover:underline inline-flex items-center space-x-1"
                          >
                            <span>Inspect {f.entityTag} Profile</span>
                            <ExternalLink size={10} />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Professional Advisory Disclaimer */}
              <div className="text-[10px] text-center text-gray-600 font-mono tracking-wide border-t border-industrial-border/60 pt-4">
                PLANTBRAIN SUPPORTS ENGINEERING DECISIONS. IT DOES NOT REPLACE PHYSICAL COMPONENT INSPECTION.
              </div>

            </div>
          )}

          {!loading && !activeInvestigation && (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-2">
              <HelpCircle className="text-gray-600 h-10 w-10" />
              <div className="text-xs text-gray-400">Ask your plant's data repository regarding Line 2 anomalies.</div>
            </div>
          )}
          
        </div>

        {/* Floating actions footer */}
        {activeInvestigation && !loading && (
          <div className="p-4 border-t border-industrial-border bg-industrial-surface flex flex-wrap gap-2 justify-end">
            <button 
              onClick={() => onNavigate('presentation')}
              className="text-[10px] bg-industrial-surfaceLighter border border-industrial-borderLight hover:bg-industrial-surfaceLighter/80 hover:text-white px-3 py-1.5 rounded transition uppercase tracking-wider font-semibold font-mono"
            >
              Generate Executive Report
            </button>
            <button 
              onClick={() => onNavigate('timeline')}
              className="text-[10px] bg-industrial-surfaceLighter border border-industrial-borderLight hover:bg-industrial-surfaceLighter/80 hover:text-white px-3 py-1.5 rounded transition uppercase tracking-wider font-semibold font-mono"
            >
              Open Plant Timeline
            </button>
            <button 
              onClick={() => onNavigate('memory')}
              className="text-[10px] bg-industrial-amber/15 border border-industrial-amber/25 hover:bg-industrial-amber/25 text-industrial-amber px-3 py-1.5 rounded transition uppercase tracking-wider font-semibold font-mono"
            >
              Save Finding to Plant Memory
            </button>
          </div>
        )}
      </div>

      {/* 3. RIGHT PANEL: Evidence Chain */}
      <div className="lg:col-span-3 border-l border-industrial-border bg-industrial-surface h-full overflow-y-auto p-4 flex flex-col space-y-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-gray-500 font-bold">Evidence Chain</span>
          <p className="text-[10px] text-gray-500 mt-0.5">Click signal cards to investigate tags.</p>
        </div>

        <div className="space-y-3 flex-grow overflow-y-auto pr-1">
          {activeInvestigation && activeInvestigation.evidenceChain.map((ev, index) => (
            <div
              key={index}
              onClick={() => handleEvidenceClick(ev)}
              className="bg-industrial-surfaceLight hover:bg-industrial-surfaceLighter border border-industrial-border p-3.5 rounded space-y-2 cursor-pointer transition select-none"
            >
              <div className="flex items-center justify-between">
                <span className={`text-[8px] font-mono border px-2 py-0.5 rounded font-semibold ${getSourceIconColor(ev.sourceType)}`}>
                  {ev.sourceType}
                </span>
                <span className="text-[9px] text-industrial-amber font-mono font-bold">{ev.relevance} RELEVANCE</span>
              </div>
              <div className="text-[11px] font-bold text-gray-200">{ev.title}</div>
              <div className="text-[10px] font-mono text-gray-400">Value: <span className="text-gray-200 font-bold">{ev.metric}</span></div>
              <p className="text-[10px] text-gray-500 leading-tight">{ev.details}</p>
            </div>
          ))}

          {(!activeInvestigation || loading) && (
            <div className="text-xs text-gray-600 font-mono text-center pt-8">
              Waiting for analysis...
            </div>
          )}
        </div>
      </div>

    </div>
  );
};
