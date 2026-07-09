import React from 'react';
import {
  AlertTriangle, TrendingDown, Clock, Activity,
  ShieldCheck, ShoppingCart, Info, ExternalLink, ArrowRight 
} from 'lucide-react';


interface CommandCentreProps {
  onNavigate: (page: string, params?: any) => void;
  role: string;
}

export const CommandCentre: React.FC<CommandCentreProps> = ({ onNavigate, role }) => {
  
  // Custom briefings depending on user role
  const getBriefing = () => {
    switch (role) {
      case 'EHS Manager':
        return `EHS priority focuses on Line 2 pump base leakages (8 observations logged). Six of these occurred within 14 days of maintenance intervention, representing a potential quality execution systematic risk. Clean-up crews deployed around P-204.`;
      case 'Quality Manager':
        return `Quality assurance reports elevated moisture standard deviation (2.1× Apex) on batches supplied by PrimeChem Industries. This correlates with Product X concentration fluctuations. Line 2 batch cycle time remains high.`;
      case 'Supply Chain Manager':
        return `Logistics risk identified: additive RM-14 inventory coverage has plummeted to 2.3 days against average lead time of 6.2 days due to delays on purchase order PO-2026-8801 at the terminal. Line 2 operations at risk.`;
      default:
        return `Line 2 is the primary contributor to today's production gap. Batch B2407 exceeded expected cycle time by 74 minutes, with the largest deviation occurring during reactor heating. Steam-header pressure was below its 30-day baseline during the affected period. P-204 vibration remains 18% above baseline and shows 87% historical pattern similarity to the August 2025 bearing event. RM-14 inventory coverage has fallen to 2.3 days while the incoming purchase order remains delayed.`;
    }
  };

  const parseEntityText = (text: string) => {
    // Splits text to make entities clickable
    const keywords = [
      { word: 'Line 2', page: 'production', params: undefined },
      { word: 'B2407', page: 'batchDetail', params: 'b-rec-1049' }, // B2407 is index 49 (which has loop index + 1000 = b-rec-1049)
      { word: 'P-204', page: 'equipment', params: 'eq-p204' },
      { word: 'RM-14', page: 'supplychain', params: undefined },
    ];

    let segments: React.ReactNode[] = [text];
    
    keywords.forEach(keyword => {
      const newSegments: React.ReactNode[] = [];
      segments.forEach(seg => {
        if (typeof seg === 'string') {
          const parts = seg.split(keyword.word);
          parts.forEach((part, index) => {
            newSegments.push(part);
            if (index < parts.length - 1) {
              newSegments.push(
                <button
                  key={`${keyword.word}-${index}`}
                  onClick={() => onNavigate(keyword.page, keyword.params)}
                  className="mx-1 px-1 bg-industrial-surfaceLighter hover:bg-industrial-amber/25 border-b-2 border-industrial-amber text-industrial-amber font-mono font-bold inline-flex items-center text-xs rounded transition"
                >
                  {keyword.word}
                  <ExternalLink size={10} className="ml-1" />
                </button>
              );
            }
          });
        } else {
          newSegments.push(seg);
        }
      });
      segments = newSegments;
    });

    return segments;
  };

  return (
    <div className="space-y-6">
      
      {/* Risk Alert Bar */}
      <div className="bg-industrial-surface border-l-4 border-industrial-amber p-4 flex items-center justify-between rounded-r">
        <div className="flex items-center space-x-3">
          <AlertTriangle className="text-industrial-amber" size={20} />
          <div>
            <div className="text-xs uppercase font-mono tracking-widest text-gray-500">SYSTEM OUTCOMES STATUS</div>
            <div className="text-xs text-gray-300">
              Line 2 production backlog detected. Multiple connected risks actively impacting NSC-01 processing window.
            </div>
          </div>
        </div>
        <button 
          onClick={() => onNavigate('copilot')}
          className="text-xs text-industrial-amber font-mono hover:underline flex items-center space-x-1"
        >
          <span>Ask PlantBrain</span>
          <ArrowRight size={12} />
        </button>
      </div>

      {/* Grid: Briefing + Connected Risk Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Daily Brief Card */}
        <div className="lg:col-span-7 bg-industrial-surface border border-industrial-border p-6 rounded relative flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-widest text-gray-400 flex items-center">
                <Info size={14} className="mr-1 text-industrial-amber" />
                PlantBrain Daily Brief
              </span>
              <span className="text-[10px] font-mono bg-industrial-amber/15 text-industrial-amber border border-industrial-amber/20 px-2 py-0.5 rounded">
                DETECTION MODE: ACTIVE
              </span>
            </div>
            
            <p className="text-sm text-gray-300 leading-relaxed font-sans mt-2">
              {parseEntityText(getBriefing())}
            </p>
          </div>

          <div className="pt-6 border-t border-industrial-border/60 mt-6 flex justify-between items-center text-xs">
            <span className="text-gray-500 font-mono">Last updated: 8 seconds ago</span>
            <button 
              onClick={() => onNavigate('presentation')}
              className="bg-industrial-surfaceLighter border border-industrial-borderLight hover:bg-industrial-surfaceLighter/80 hover:text-white px-3 py-1.5 rounded transition uppercase tracking-wider font-semibold text-[10px]"
            >
              Enter Boardroom Mode
            </button>
          </div>
        </div>

        {/* Connected Risk Map (Dynamic Graphic Node Graph) */}
        <div className="lg:col-span-5 bg-industrial-surface border border-industrial-border p-5 rounded flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-gray-400">Connected Risk Map (Interactive)</span>
            <p className="text-[10px] text-gray-500 mt-0.5">Click associated risk nodes to check telemetry and metrics.</p>
          </div>
          
          <div className="flex items-center justify-center py-2 h-[220px] relative">
            {/* SVG Network Drawing */}
            <svg viewBox="0 0 280 220" width="100%" height="100%" className="max-w-[320px]">
              {/* Connection Lines */}
              <line x1="140" y1="110" x2="140" y2="40" stroke="#E2861F" strokeWidth="1.5" strokeDasharray="3 3"/> {/* R-201 */}
              <line x1="140" y1="110" x2="60" y2="70" stroke="#EF4444" strokeWidth="1.5" />  {/* P-204 */}
              <line x1="140" y1="110" x2="220" y2="70" stroke="#1FADB3" strokeWidth="1.5" /> {/* PrimeChem */}
              <line x1="140" y1="110" x2="50" y2="150" stroke="#E2861F" strokeWidth="1.5" />  {/* Safety */}
              <line x1="140" y1="110" x2="230" y2="150" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="3 3"/> {/* RM-14 */}
              
              {/* Central Node: LINE 2 */}
              <g className="cursor-pointer" onClick={() => onNavigate('production')}>
                <circle cx="140" cy="110" r="26" fill="#121418" stroke="#E2861F" strokeWidth="2" />
                <text x="140" y="107" fill="#EEEEEE" fontSize="8" fontWeight="bold" fontFamily="monospace" textAnchor="middle">LINE 2</text>
                <text x="140" y="117" fill="#E2861F" fontSize="7" fontWeight="bold" fontFamily="monospace" textAnchor="middle">RISK: 72%</text>
              </g>

              {/* R-201 (Production Node) */}
              <g className="cursor-pointer" onClick={() => onNavigate('batchDetail', 'b-rec-1049')}>
                <circle cx="140" cy="40" r="18" fill="#121418" stroke="#E2861F" strokeWidth="1.5" />
                <text x="140" y="43" fill="#E2861F" fontSize="7" fontWeight="bold" fontFamily="monospace" textAnchor="middle">B2407</text>
                <circle cx="152" cy="28" r="4.5" fill="#E2861F" />
                <text x="152" y="30.5" fill="#121418" fontSize="6.5" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">⏱</text>
              </g>

              {/* P-204 (Equipment Node) */}
              <g className="cursor-pointer" onClick={() => onNavigate('equipment', 'eq-p204')}>
                <circle cx="60" cy="70" r="18" fill="#121418" stroke="#EF4444" strokeWidth="1.5" />
                <text x="60" y="73" fill="#EF4444" fontSize="7" fontWeight="bold" fontFamily="monospace" textAnchor="middle">P-204</text>
                <circle cx="72" cy="58" r="4.5" fill="#EF4444" />
                <text x="72" y="60.5" fill="#ffffff" fontSize="6.5" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">⚠</text>
              </g>

              {/* PrimeChem (Quality Node) */}
              <g className="cursor-pointer" onClick={() => onNavigate('quality')}>
                <circle cx="220" cy="70" r="18" fill="#121418" stroke="#1FADB3" strokeWidth="1.5" />
                <text x="220" y="73" fill="#1FADB3" fontSize="6" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">PRIME</text>
              </g>

              {/* Safety Node */}
              <g className="cursor-pointer" onClick={() => onNavigate('safety')}>
                <circle cx="50" cy="150" r="18" fill="#121418" stroke="#E2861F" strokeWidth="1.5" />
                <text x="50" y="153" fill="#E2861F" fontSize="7" fontWeight="bold" fontFamily="monospace" textAnchor="middle">SLIP</text>
              </g>

              {/* RM-14 Node */}
              <g className="cursor-pointer" onClick={() => onNavigate('supplychain')}>
                <circle cx="230" cy="150" r="18" fill="#121418" stroke="#EF4444" strokeWidth="1.5" />
                <text x="230" y="153" fill="#EF4444" fontSize="7" fontWeight="bold" fontFamily="monospace" textAnchor="middle">RM-14</text>
                <circle cx="242" cy="138" r="4.5" fill="#EF4444" />
                <text x="242" y="140.5" fill="#ffffff" fontSize="6.5" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">⚓</text>
              </g>
            </svg>
          </div>
          
          <div className="text-[10px] text-gray-500 font-mono flex items-center justify-between border-t border-industrial-border/60 pt-3">
            <span className="flex items-center"><span className="h-1.5 w-1.5 rounded-full bg-industrial-red mr-1.5 animate-pulse" />Critical Path</span>
            <span className="flex items-center"><span className="h-1.5 w-1.5 rounded-full bg-industrial-amber mr-1.5" />Attention</span>
            <span className="flex items-center"><span className="h-1.5 w-1.5 rounded-full bg-industrial-cyan mr-1.5" />Correlations</span>
          </div>
        </div>
      </div>

      {/* Grid: Priorities + Shift Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Today's Priorities */}
        <div className="lg:col-span-8 bg-industrial-surface border border-industrial-border p-6 rounded">
          <span className="text-xs font-mono uppercase tracking-widest text-gray-400">Today's Priorities</span>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            
            {/* Priority 1 */}
            <div className="bg-industrial-surfaceLight hover:bg-industrial-surfaceLighter border border-industrial-border p-4 rounded flex space-x-3 transition cursor-pointer" onClick={() => onNavigate('equipment', 'eq-p204')}>
              <span className="h-6 w-6 font-mono font-bold bg-industrial-redDim text-industrial-red border border-industrial-red/35 flex items-center justify-center rounded text-xs select-none">01</span>
              <div className="space-y-1">
                <div className="text-xs font-bold text-gray-200">INSPECT P-204 DRIVE-END BEARING</div>
                <p className="text-[10px] text-gray-400 leading-tight">Vibration has risen to 7.2 mm/s. Shows 87% telemetry signature similarity to August 2025 failure.</p>
                <div className="text-[9px] text-gray-500 font-mono tracking-widest uppercase pt-1">Owner: Maintenance</div>
              </div>
            </div>

            {/* Priority 2 */}
            <div className="bg-industrial-surfaceLight hover:bg-industrial-surfaceLighter border border-industrial-border p-4 rounded flex space-x-3 transition cursor-pointer" onClick={() => onNavigate('production')}>
              <span className="h-6 w-6 font-mono font-bold bg-industrial-amber/15 text-industrial-amber border border-industrial-amber/35 flex items-center justify-center rounded text-xs select-none">02</span>
              <div className="space-y-1">
                <div className="text-xs font-bold text-gray-200">INVESTIGATE LINE 2 STEAM LOOP</div>
                <p className="text-[10px] text-gray-400 leading-tight">Pressure average registered at 3.2 bar vs 4.1 bar target during reactor heating stage of B2407.</p>
                <div className="text-[9px] text-gray-500 font-mono tracking-widest uppercase pt-1">Owner: Production / Utilities</div>
              </div>
            </div>

            {/* Priority 3 */}
            <div className="bg-industrial-surfaceLight hover:bg-industrial-surfaceLighter border border-industrial-border p-4 rounded flex space-x-3 transition cursor-pointer" onClick={() => onNavigate('supplychain')}>
              <span className="h-6 w-6 font-mono font-bold bg-industrial-redDim text-industrial-red border border-industrial-red/35 flex items-center justify-center rounded text-xs select-none">03</span>
              <div className="space-y-1">
                <div className="text-xs font-bold text-gray-200">ESCALATE RM-14 PURCHASE ORDER</div>
                <p className="text-[10px] text-gray-400 leading-tight">Current inventory coverage down to 2.3 days. PO-2026-8801 is delayed at terminal.</p>
                <div className="text-[9px] text-gray-500 font-mono tracking-widest uppercase pt-1">Owner: Supply Chain</div>
              </div>
            </div>

            {/* Priority 4 */}
            <div className="bg-industrial-surfaceLight hover:bg-industrial-surfaceLighter border border-industrial-border p-4 rounded flex space-x-3 transition cursor-pointer" onClick={() => onNavigate('quality')}>
              <span className="h-6 w-6 font-mono font-bold bg-industrial-cyan/20 text-industrial-cyan border border-industrial-cyan/35 flex items-center justify-center rounded text-xs select-none">04</span>
              <div className="space-y-1">
                <div className="text-xs font-bold text-gray-200">REVIEW PRIMECHEM VARIABILITY</div>
                <p className="text-[10px] text-gray-400 leading-tight">Product X concentration deviation correlates with 2.1× higher moisture variance from supplier.</p>
                <div className="text-[9px] text-gray-500 font-mono tracking-widest uppercase pt-1">Owner: Quality Assurance</div>
              </div>
            </div>

          </div>
        </div>

        {/* Operational Pulse */}
        <div className="lg:col-span-4 bg-industrial-surface border border-industrial-border p-5 rounded flex flex-col justify-between">
          <span className="text-xs font-mono uppercase tracking-widest text-gray-400">Operational Pulse</span>
          
          <div className="space-y-3 mt-4">
            
            {/* KPI 1 */}
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-400 flex items-center"><TrendingDown size={14} className="mr-1.5 text-industrial-red" />Production Target</span>
              <div className="text-right font-mono">
                <span className="text-gray-250 font-bold">88.3%</span>
                <span className="text-industrial-red ml-1.5 font-bold">(-11.7%)</span>
              </div>
            </div>

            {/* KPI 2 */}
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-400 flex items-center"><Clock size={14} className="mr-1.5 text-industrial-amber" />Avg Batch Cycle Lag</span>
              <div className="text-right font-mono">
                <span className="text-gray-250 font-bold">+74 min</span>
                <span className="text-industrial-amber ml-1.5 font-bold">(B2407)</span>
              </div>
            </div>

            {/* KPI 3 */}
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-400 flex items-center"><Activity size={14} className="mr-1.5 text-industrial-amber" />Equipment Health</span>
              <div className="text-right font-mono">
                <span className="text-gray-250 font-bold">P-204 Monitor</span>
                <span className="text-industrial-amber ml-1.5 font-bold">(72/100)</span>
              </div>
            </div>

            {/* KPI 4 */}
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-400 flex items-center"><AlertTriangle size={14} className="mr-1.5 text-industrial-amber" />EHS Safety Leaks</span>
              <div className="text-right font-mono">
                <span className="text-gray-250 font-bold">Line 2 Bays</span>
                <span className="text-industrial-amber ml-1.5 font-bold">(8 Spills)</span>
              </div>
            </div>

            {/* KPI 5 */}
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-400 flex items-center"><ShieldCheck size={14} className="mr-1.5 text-industrial-cyan" />Quality Rejection Target</span>
              <div className="text-right font-mono">
                <span className="text-gray-250 font-bold">Concentration Dev</span>
                <span className="text-industrial-cyan ml-1.5 font-bold">(Prime/13.8%)</span>
              </div>
            </div>

            {/* KPI 6 */}
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-400 flex items-center"><ShoppingCart size={14} className="mr-1.5 text-industrial-red" />Inventory Exp</span>
              <div className="text-right font-mono">
                <span className="text-gray-250 font-bold">RM-14 Critical</span>
                <span className="text-industrial-red ml-1.5 font-bold">(2.3 Days)</span>
              </div>
            </div>

          </div>
          
          <div className="border-t border-industrial-border/60 pt-3 mt-4 text-center">
            <button 
              onClick={() => onNavigate('timeline')}
              className="text-[10px] text-industrial-cyan font-mono hover:underline uppercase inline-flex items-center space-x-1"
            >
              <span>View Full Plant Timeline</span>
              <span>→</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
