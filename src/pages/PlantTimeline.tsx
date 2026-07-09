import React, { useState, useEffect } from 'react';
import { 
  SlidersHorizontal, HardHat, ShieldAlert, Cpu, Heart, 
  HelpCircle, Settings, ClipboardList, TrendingUp, Search
} from 'lucide-react';
import { StorageService } from '../store';
import { PlantEvent } from '../types';

interface PlantTimelineProps {
  onNavigate: (page: string, params?: any) => void;
}

export const PlantTimeline: React.FC<PlantTimelineProps> = ({ onNavigate }) => {
  const [events, setEvents] = useState<PlantEvent[]>([]);
  const [expandedEventId, setExpandedEventId] = useState<string | null>(null);
  
  // States for filters
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [severityFilter, setSeverityFilter] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState<string>('');

  useEffect(() => {
    setEvents(StorageService.state.events);
    const unsub = StorageService.subscribe(() => {
      setEvents(StorageService.state.events);
    });
    return unsub;
  }, []);

  const categories = [
    'ALL', 'PROCESS', 'PRODUCTION', 'EQUIPMENT', 'MAINTENANCE', 
    'SAFETY', 'QUALITY', 'SUPPLY CHAIN', 'AI DETECTION'
  ];

  const severities = ['ALL', 'INFO', 'WARNING', 'CRITICAL'];

  const getEventIcon = (category: PlantEvent['category']) => {
    switch (category) {
      case 'PROCESS': return <TrendingUp className="text-cyan-400" size={14} />;
      case 'PRODUCTION': return <ClipboardList className="text-amber-500" size={14} />;
      case 'EQUIPMENT': return <Settings className="text-red-400" size={14} />;
      case 'MAINTENANCE': return <Heart className="text-slate-400" size={14} />;
      case 'SAFETY': return <HardHat className="text-amber-600" size={14} />;
      case 'QUALITY': return <ShieldAlert className="text-green-400" size={14} />;
      case 'SUPPLY CHAIN': return <SlidersHorizontal className="text-red-500" size={14} />;
      case 'AI DETECTION': return <Cpu className="text-industrial-amber" size={14} />;
      default: return <HelpCircle className="text-gray-400" size={14} />;
    }
  };

  const getSeverityStyle = (severity: PlantEvent['severity']) => {
    switch (severity) {
      case 'CRITICAL': return 'bg-industrial-redDim/30 border-industrial-red border text-industrial-red font-bold animate-pulse';
      case 'WARNING': return 'bg-industrial-amber/10 border-industrial-amber/30 border text-industrial-amber';
      default: return 'bg-industrial-surfaceLighter border-industrial-border border text-gray-400';
    }
  };

  const filteredEvents = events.filter(e => {
    if (categoryFilter !== 'ALL' && e.category !== categoryFilter) return false;
    if (severityFilter !== 'ALL' && e.severity !== severityFilter) return false;
    if (searchTerm && !e.title.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !e.description.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !(e.entityTag && e.entityTag.toLowerCase().includes(searchTerm.toLowerCase()))) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">PLANT TIMELINE</h1>
        <p className="text-xs text-gray-500 font-mono mt-0.5">ONE OPERATIONAL HISTORY OF YOUR FACTORY.</p>
      </div>

      {/* Filter Action Hub */}
      <div className="bg-industrial-surface border border-industrial-border p-4 rounded space-y-4">
        
        {/* Search & Severity */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <div className="relative flex-grow max-w-md">
            <Search className="absolute left-3 top-2.5 text-gray-500" size={16} />
            <input
              type="text"
              placeholder="Search timeline events, entities, descriptions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-industrial-surfaceLighter text-xs border border-industrial-border focus:border-industrial-amber rounded-lg py-2.5 pl-10 pr-4 outline-none transition"
            />
          </div>

          {/* Severity selector */}
          <div className="flex items-center space-x-2">
            <span className="text-[10px] uppercase font-mono text-gray-500">Severity:</span>
            <div className="flex space-x-1.5">
              {severities.map(sev => (
                <button
                  key={sev}
                  onClick={() => setSeverityFilter(sev)}
                  className={`text-[10px] font-mono border px-2.5 py-1 rounded transition ${
                    severityFilter === sev 
                      ? 'bg-industrial-amber border-industrial-amber text-industrial-surface font-bold' 
                      : 'bg-industrial-surfaceLighter border-industrial-border text-gray-400 hover:text-white'
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Category filtering pills */}
        <div className="flex items-center space-x-2 flex-wrap gap-y-2 border-t border-industrial-border/60 pt-3">
          <span className="text-[10px] uppercase font-mono text-gray-500 mr-2">Category:</span>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`text-[10px] font-mono px-3 py-1 rounded-full border transition ${
                categoryFilter === cat 
                  ? 'bg-industrial-amber border-industrial-amber text-industrial-surface font-bold' 
                  : 'bg-industrial-surfaceLighter border-industrial-border text-gray-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

      </div>

      {/* Timeline Stream */}
      <div className="bg-industrial-surface border border-industrial-border p-6 rounded relative">
        
        {/* Core Vertical Timeline Strip Line */}
        <div className="absolute left-9 top-8 bottom-8 w-0.5 bg-industrial-border pointer-events-none" />

        <div className="space-y-4">
          {filteredEvents.length > 0 ? (
            filteredEvents.map((e) => {
              const isExpanded = expandedEventId === e.id;
              
              return (
                <div key={e.id} className="relative pl-12 transition">
                  
                  {/* Left Circle Tag Bullet */}
                  <div className="absolute left-4 top-1.5 h-6 w-6 rounded-full bg-industrial-surface border border-industrial-border flex items-center justify-center z-10 shrink-0 shadow">
                    {getEventIcon(e.category)}
                  </div>

                  {/* Bubble Container */}
                  <div className="bg-industrial-surfaceLight hover:bg-industrial-surfaceLighter/60 border border-industrial-border rounded-lg p-4 transition-all">
                    
                    <div 
                      onClick={() => setExpandedEventId(isExpanded ? null : e.id)}
                      className="flex flex-col md:flex-row md:items-center justify-between gap-2 cursor-pointer select-none"
                    >
                      <div className="flex items-center space-x-3">
                        <span className="font-mono text-xs text-gray-400 font-bold bg-[#121418] px-2 py-0.5 rounded border border-industrial-border">
                          {e.timestamp}
                        </span>
                        <span className="text-xs font-mono text-industrial-amber font-semibold tracking-wider font-bold">
                          {e.category}
                        </span>
                        <h3 className="text-xs font-bold text-gray-200">{e.title}</h3>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        {e.entityTag && (
                          <span className="text-[10px] font-mono bg-[#121418] text-industrial-cyan border border-industrial-cyan/20 px-2 py-0.5 rounded uppercase font-bold">
                            {e.entityTag}
                          </span>
                        )}
                        <span className={`text-[9px] font-mono px-2 py-0.5 rounded uppercase font-semibold ${getSeverityStyle(e.severity)}`}>
                          {e.severity}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-gray-400 mt-2 font-sans leading-relaxed">
                      {e.description}
                    </p>

                    {/* Expandable Panel */}
                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t border-industrial-border select-text font-mono text-[10px] text-gray-400 space-y-3 bg-[#121418] p-4 rounded border">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <span className="text-gray-500 uppercase font-bold text-[9px]">Sensor Trends & Real-Time metrics</span>
                            <div className="mt-1 text-gray-300">
                              {e.category === 'PROCESS' ? (
                                <span>Tag values registered fluctuations: 3.2 bar steam pressure drop vs 4.1 bar target. Flow rate normal limits.</span>
                              ) : e.category === 'EQUIPMENT' ? (
                                <span>Telemetry: Vibration speed 7.2 mm/s (Peak velocity limit reached), Bearing surface temperature 84°C.</span>
                              ) : (
                                <span>Steady-state process margins in range. Telemetry tags validated on NSC-01 Line 2 network.</span>
                              )}
                            </div>
                          </div>
                          <div>
                            <span className="text-gray-500 uppercase font-bold text-[9px]">Historical Similarity Matrix</span>
                            <div className="mt-1 text-gray-300">
                              {e.entityTag === 'P-204' ? (
                                <span>Telemetry shares 87% pattern similarity to historical Drive-End bearing seizure event date: August 14, 2025.</span>
                              ) : e.category === 'PROCESS' ? (
                                <span>Pattern matches 88% with utilities boiler header lockouts date: May 18, 2026.</span>
                              ) : (
                                <span>No identical signature found. Standard operation records check out.</span>
                              )}
                            </div>
                          </div>
                        </div>

                        {e.expandedDetails && (
                          <div className="pt-2 border-t border-industrial-border/60">
                            <span className="text-gray-500 uppercase font-bold text-[9px]">Operations Log Details</span>
                            <p className="text-gray-300 mt-1">{e.expandedDetails}</p>
                          </div>
                        )}

                        <div className="pt-2 border-t border-industrial-border/60">
                          <span className="text-gray-500 uppercase font-bold text-[9px]">AI Diagnostic Assessment</span>
                          <p className="text-industrial-amber mt-1">
                            Correlation detected: Low boiler steam header pressure (3.2 bar) directly matches reactor thermal ramp limits. Recommended action: inspect steam loop trap line ST-14.
                          </p>
                        </div>

                        <div className="pt-3 border-t border-industrial-border/40 flex justify-between items-center flex-wrap gap-2">
                          <button
                            onClick={() => {
                              if (e.entityTag === 'P-204') onNavigate('equipment', 'eq-p204');
                              else if (e.entityTag === 'B2407') onNavigate('batchDetail', 'b-rec-1049');
                            }}
                            className="bg-industrial-surfaceLighter border border-industrial-borderLight hover:text-white px-2 py-1 rounded text-[9px] font-bold uppercase transition"
                          >
                            Investigate Entity {e.entityTag || 'Profile'}
                          </button>

                          <button
                            onClick={() => {
                              const queryStr = e.entityTag 
                                ? `Why did ${e.entityTag} trigger warning: ${e.title}?` 
                                : `Explain event: ${e.title}`;
                              StorageService.addInvestigation(queryStr);
                              onNavigate('copilot');
                            }}
                            className="bg-industrial-amber/15 border border-industrial-amber/25 hover:bg-industrial-amber/25 text-industrial-amber px-3.5 py-1 rounded text-[9px] font-bold uppercase transition inline-flex items-center space-x-1"
                          >
                            <span>Ask PlantBrain About This Event</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-8 text-xs text-gray-500 font-mono">
              No timeline logs found matching active search criteria.
            </div>
          )}
        </div>
      </div>

    </div>
  );
};
