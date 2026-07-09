import React, { useState, useEffect } from 'react';
import { 
  Search
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip as ChartTooltip, ResponsiveContainer, ReferenceLine 
} from 'recharts';
import { StorageService, DEMO_METRICS } from '../store';
import { Batch } from '../types';

export const ProductionIntelligence: React.FC = () => {
  const [batches, setBatches] = useState<Batch[]>([]);
  const [selectedBatchId, setSelectedBatchId] = useState<string>('b-rec-1049'); // Default to B2407
  const [compareBatchId, setCompareBatchId] = useState<string>('b-rec-1040'); // Default to B2398
  const [activeTab, setActiveTab] = useState<'explorer' | 'details' | 'compare'>('explorer');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setBatches(StorageService.state.batches);
    const unsub = StorageService.subscribe(() => {
      setBatches(StorageService.state.batches);
    });
    return unsub;
  }, []);

  const selectedBatch = batches.find(b => b.id === selectedBatchId) || batches[batches.length - 1];
  const compareBatch = batches.find(b => b.id === compareBatchId) || batches[40]; // B2398

  const filteredBatches = batches.filter(b => {
    if (searchTerm) {
      return b.code.toLowerCase().includes(searchTerm.toLowerCase()) || 
             b.productName.toLowerCase().includes(searchTerm.toLowerCase());
    }
    return true;
  });

  // Prepare comparison data for charts
  const getComparisonData = () => {
    if (!selectedBatch || !compareBatch) return [];
    
    const count = Math.min(selectedBatch.trends.timestamps.length, compareBatch.trends.timestamps.length);
    const list = [];
    
    for (let i = 0; i < count; i++) {
      list.push({
        tick: i,
        time1: selectedBatch.trends.timestamps[i],
        temp1: selectedBatch.trends.temperature[i],
        steam1: selectedBatch.trends.steamPressure[i],
        time2: compareBatch.trends.timestamps[i],
        temp2: compareBatch.trends.temperature[i],
        steam2: compareBatch.trends.steamPressure[i]
      });
    }
    return list;
  };

  const getStageDecomposition = (b: Batch) => {
    return b.stages;
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">PRODUCTION INTELLIGENCE</h1>
          <p className="text-xs text-gray-500 font-mono mt-0.5">BATCH TRACKING, DEVIATIONS ANALYSIS, AND CYCLES WATERFALL.</p>
        </div>
        
        {/* Navigation tabs */}
        <div className="flex space-x-1.5 bg-industrial-surface border border-industrial-border p-1 rounded">
          {[
            { id: 'explorer', label: 'Batch Explorer' },
            { id: 'details', label: `Batch Details (${selectedBatch?.code || 'B2407'})` },
            { id: 'compare', label: 'Compare Batches' }
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`text-xs font-mono px-3 py-1.5 rounded transition ${
                activeTab === t.id 
                  ? 'bg-industrial-amber text-industrial-surface font-bold' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Production KPIs Bar */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
        {[
          { label: 'TODAY\'S OUTPUT', val: '441.5 MT', status: 'ATTENTION' },
          { label: 'DAILY TARGET', val: '500.0 MT', status: 'INFO' },
          { label: 'ACHIEVEMENT', val: '88.3%', status: 'ATTENTION' },
          { label: '30-DAY AVG GAP', val: '-11.7%', status: 'CRITICAL' },
          { label: 'CYCLE TIMELINE LAG', val: '+74 min', status: 'CRITICAL' },
          { label: 'FAILED BATCHES', val: '0', status: 'HEALTHY' }
        ].map((kpi, idx) => (
          <div key={idx} className="bg-industrial-surface border border-industrial-border p-3.5 rounded">
            <span className="text-[9px] font-mono text-gray-500 block uppercase">{kpi.label}</span>
            <div className="text-xs font-mono font-bold text-gray-200 mt-1 select-none">{kpi.val}</div>
            <div className={`text-[8px] font-mono mt-1 ${
              kpi.status === 'CRITICAL' ? 'text-industrial-red' : 
              kpi.status === 'ATTENTION' ? 'text-industrial-amber' : 
              kpi.status === 'HEALTHY' ? 'text-industrial-green' : 'text-gray-500'
            }`}>
              {kpi.status}
            </div>
          </div>
        ))}
      </div>

      {/* 2. TAB CONTENT */}
      {activeTab === 'explorer' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in">
          
          {/* Waterfall Chart Column */}
          <div className="lg:col-span-4 bg-industrial-surface border border-industrial-border p-5 rounded space-y-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-gray-400">Production Loss Waterfall</span>
              <p className="text-[10px] text-gray-500 mt-0.5">Quantifying operational factors affecting daily targets (Product X/Y/Z)</p>
            </div>
            
            {/* Detailed styled custom waterfall HTML graphic */}
            <div className="space-y-3 pt-4 select-none font-mono text-xs">
              <div className="space-y-1">
                <div className="flex justify-between text-gray-300">
                  <span>Target Load Base</span>
                  <span className="text-gray-200 font-bold">500.0 MT</span>
                </div>
                <div className="w-full bg-[#121418] h-3 rounded-sm border border-industrial-border">
                  <div className="bg-industrial-cyan h-full" style={{ width: '100%' }} />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-industrial-amber">
                  <span>Line 2 Batch Delays (B2407)</span>
                  <span className="font-bold">-31.0 MT</span>
                </div>
                <div className="w-full bg-[#121418] h-3 rounded-sm border border-industrial-border relative flex justify-end">
                  <div className="bg-industrial-amber h-full" style={{ width: '6.2%', marginRight: '0%' }} />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-industrial-red">
                  <span>Equipment Unavailability (P-204)</span>
                  <span className="font-bold">-12.0 MT</span>
                </div>
                <div className="w-full bg-[#121418] h-3 rounded-sm border border-industrial-border relative flex justify-end">
                  <div className="bg-industrial-red h-full" style={{ width: '2.4%', marginRight: '6.2%' }} />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-industrial-red">
                  <span>Product Transfer Latency</span>
                  <span className="font-bold">-8.0 MT</span>
                </div>
                <div className="w-full bg-[#121418] h-3 rounded-sm border border-industrial-border relative flex justify-end">
                  <div className="bg-industrial-red h-full" style={{ width: '1.6%', marginRight: '8.6%' }} />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-gray-500">
                  <span>Other Ancillary variance</span>
                  <span className="font-bold">-7.5 MT</span>
                </div>
                <div className="w-full bg-[#121418] h-3 rounded-sm border border-industrial-border relative flex justify-end">
                  <div className="bg-gray-700 h-full" style={{ width: '1.5%', marginRight: '10.2%' }} />
                </div>
              </div>

              <div className="space-y-1 border-t border-industrial-border pt-3 mt-4">
                <div className="flex justify-between text-industrial-green">
                  <span>Actual Net Production</span>
                  <span className="font-bold text-gray-200">441.5 MT</span>
                </div>
                <div className="w-full bg-[#121418] h-3 rounded-sm border border-industrial-border">
                  <div className="bg-industrial-green h-full" style={{ width: '88.3%' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Batch Explorer Table Column */}
          <div className="lg:col-span-8 bg-industrial-surface border border-industrial-border p-5 rounded space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-gray-400">Seeded Batch database</span>
                <p className="text-[10px] text-gray-500 mt-0.5">Showing 50 recent operation cycles</p>
              </div>

              {/* Table search bar */}
              <div className="relative">
                <Search className="absolute left-2.5 top-2 text-gray-500" size={14} />
                <input
                  type="text"
                  placeholder="Filter by code or chemical name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-industrial-surfaceLighter text-[11px] border border-industrial-border focus:border-industrial-amber rounded py-1.5 pl-8 pr-3 outline-none w-[200px] transition"
                />
              </div>
            </div>

            <div className="overflow-y-auto max-h-[360px] border border-industrial-border rounded no-scrollbar font-mono text-[10px]">
              <table className="w-full text-left border-collapse">
                <thead className="bg-[#121418] text-gray-500 uppercase sticky top-0 border-b border-industrial-border">
                  <tr>
                    <th className="p-3">Batch Code</th>
                    <th className="p-3">Product Name</th>
                    <th className="p-3">Start Date</th>
                    <th className="p-3">Duration (mins)</th>
                    <th className="p-3 text-right">Deviation</th>
                    <th className="p-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-industrial-border">
                  {filteredBatches.map((b) => {
                    const isSelected = selectedBatchId === b.id;
                    const isAnomalous = b.code === DEMO_METRICS.B2407_CODE;
                    return (
                      <tr 
                        key={b.id}
                        onClick={() => {
                          setSelectedBatchId(b.id);
                          setActiveTab('details');
                        }}
                        className={`cursor-pointer transition select-none ${
                          isAnomalous 
                            ? 'bg-industrial-amber/10 hover:bg-industrial-amber/15 text-industrial-amber font-bold' 
                            : isSelected ? 'bg-industrial-surfaceLighter' : 'hover:bg-industrial-surfaceLighter/40 text-gray-300'
                        }`}
                      >
                        <td className="p-3">{b.code}</td>
                        <td className="p-3">{b.productName}</td>
                        <td className="p-3">{new Date(b.startTime).toLocaleString().substring(0, 17)}</td>
                        <td className="p-3">{b.actualCycleTime} min</td>
                        <td className={`p-3 text-right font-bold ${b.deviation > 30 ? 'text-industrial-red' : (b.deviation > 0 ? 'text-industrial-amber' : 'text-gray-400')}`}>
                          {b.deviation > 0 ? `+${b.deviation}` : b.deviation}
                        </td>
                        <td className="p-3 text-right">
                          <span className={`px-2 py-0.5 rounded text-[8px] border font-bold uppercase ${
                            b.status === 'REVIEW' ? 'bg-industrial-amber/15 border-industrial-amber/35 text-industrial-amber animate-pulse' : 
                            b.status === 'COMPLETED' ? 'bg-industrial-green/10 border-industrial-green/20 text-industrial-green' : 'bg-industrial-surfaceLighter border-industrial-border text-gray-500'
                          }`}>
                            {b.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'details' && selectedBatch && (
        <div className="space-y-6 animate-fade-in">
          
          {/* Header B2407 */}
          <div className="bg-industrial-surface border border-industrial-border p-5 rounded flex flex-col md:flex-row justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[9px] font-mono text-industrial-cyan uppercase font-bold tracking-widest">Selected batch analysis</span>
              <h2 className="text-lg font-extrabold text-gray-200">
                BATCH #{selectedBatch.code} — <span className="text-industrial-amber">{selectedBatch.productName}</span>
              </h2>
              <div className="text-[10px] text-gray-500 font-mono flex items-center space-x-4">
                <span>LINE: Line 2 - Process Additives</span>
                <span>•</span>
                <span>CYCLE STATUS: <span className="text-industrial-amber font-bold">{selectedBatch.status}</span></span>
              </div>
            </div>

            <div className="flex space-x-6 text-right font-mono self-end">
              <div>
                <span className="text-[9px] text-gray-500 block uppercase">EXPECTED CYCLE</span>
                <span className="text-xs font-bold text-gray-300">{selectedBatch.expectedCycleTime} minutes</span>
              </div>
              <div>
                <span className="text-[9px] text-gray-500 block uppercase">ACTUAL CYCLE</span>
                <span className="text-xs font-bold text-gray-300">{selectedBatch.actualCycleTime} minutes</span>
              </div>
              <div>
                <span className="text-[9px] text-gray-500 block uppercase">STAGE TIME LAG</span>
                <span className="text-xs font-extrabold text-industrial-red">+{selectedBatch.deviation} minutes</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Col: Cycle Decomposition */}
            <div className="lg:col-span-5 bg-industrial-surface border border-industrial-border p-5 rounded space-y-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-gray-400">Expected vs Actual Stage decomposition</span>
                <p className="text-[10px] text-gray-500 mt-0.5">Analyzing process segment delays</p>
              </div>

              <div className="space-y-4 font-mono text-[10px] pt-2">
                {getStageDecomposition(selectedBatch).map((stage, idx) => (
                  <div key={idx} className="space-y-1.5 border-b border-industrial-border/60 pb-3 last:border-0 last:pb-0">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-gray-300">{stage.name}</span>
                      <span className={`font-bold ${stage.deviation > 30 ? 'text-industrial-red' : (stage.deviation > 0 ? 'text-industrial-amber' : 'text-gray-400')}`}>
                        {stage.deviation > 0 ? `+${stage.deviation} min` : 'Normal'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[9px] text-gray-500">
                      <span>Expected: {stage.expectedDuration} mins</span>
                      <span>Actual: {stage.actualDuration} mins</span>
                    </div>

                    <div className="grid grid-cols-2 gap-1 items-center">
                      <div className="w-full bg-[#121418] h-1.5 rounded overflow-hidden">
                        <div className="bg-gray-500 h-full" style={{ width: `${(stage.expectedDuration / selectedBatch.expectedCycleTime) * 100}%` }} />
                      </div>
                      <div className="w-full bg-[#121418] h-1.5 rounded overflow-hidden">
                        <div className={`h-full ${stage.deviation > 30 ? 'bg-industrial-red' : (stage.deviation > 0 ? 'bg-industrial-amber' : 'bg-industrial-green')}`} style={{ width: `${(stage.actualDuration / selectedBatch.actualCycleTime) * 100}%` }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Col: Process Historian Trends (Multi-axis overlay chart) */}
            <div className="lg:col-span-7 bg-industrial-surface border border-industrial-border p-5 rounded space-y-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-gray-400">Process Historian Trends</span>
                <p className="text-[10px] text-gray-500 mt-0.5">Correlation: Reactor Temperature vs Steam-Header Supply Pressure</p>
              </div>

              {/* Recharts chart */}
              <div className="h-56 w-full bg-[#121418] rounded border border-industrial-border p-2">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={selectedBatch.trends.timestamps.map((t, idx) => ({
                    time: t,
                    temperature: selectedBatch.trends.temperature[idx],
                    steamPressure: selectedBatch.trends.steamPressure[idx]
                  }))}>
                    <XAxis dataKey="time" tick={{ fill: '#8E9A86', fontSize: 8 }} />
                    <YAxis yAxisId="left" tick={{ fill: '#8E9A86', fontSize: 8 }} orientation="left" domain={[20, 100]} label={{ value: 'Temp (°C)', angle: -90, position: 'insideLeft', fill: '#8E9A86', fontSize: 8 }} />
                    <YAxis yAxisId="right" tick={{ fill: '#8E9A86', fontSize: 8 }} orientation="right" domain={[1.5, 5]} label={{ value: 'Steam (bar)', angle: 90, position: 'insideRight', fill: '#8E9A86', fontSize: 8 }} />
                    <CartesianGrid stroke="#242930" strokeDasharray="3 3" />
                    <ChartTooltip 
                      contentStyle={{ backgroundColor: '#121418', border: '1px solid #242930', fontSize: '9px', fontFamily: 'monospace' }}
                    />
                    <Line yAxisId="left" type="monotone" dataKey="temperature" stroke="#1FADB3" strokeWidth={1.5} dot={false} name="Temperature" />
                    <Line yAxisId="right" type="monotone" dataKey="steamPressure" stroke="#E2861F" strokeWidth={1.5} dot={false} name="Steam Pressure" />
                    
                    {selectedBatch.code === 'B2407' && (
                      <>
                        <ReferenceLine yAxisId="right" y={3.2} stroke="#EF4444" strokeDasharray="3 3" label={{ value: '3.2 bar drop', fill: '#EF4444', fontSize: 7, position: 'bottom' }} />
                        <ReferenceLine yAxisId="left" x="09:18" stroke="#E2861F" label={{ value: 'heating rate dev', fill: '#E2861F', fontSize: 7 }} />
                      </>
                    )}
                  </LineChart>
                </ResponsiveContainer>
              </div>
              
              <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono border-t border-industrial-border/60 pt-3">
                <span className="flex items-center"><span className="h-1.5 w-1.5 bg-industrial-cyan rounded-full mr-2" />Reactor Vessel Temp (°C)</span>
                <span className="flex items-center"><span className="h-1.5 w-1.5 bg-industrial-amber rounded-full mr-2" />Boiler Steam Header Pressure (bar)</span>
              </div>
            </div>
          </div>

          {/* Raw Material Traceability */}
          <div className="bg-industrial-surface border border-industrial-border p-5 rounded space-y-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-gray-400">Raw Material Quality Traceability</span>
              <p className="text-[10px] text-gray-500 mt-0.5">Certificates of Analysis (COA) correlations for active batch charges</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-[10px]">
              {selectedBatch.rawMaterials.map((mat, idx) => {
                const isPrimeChem = mat.supplierName === 'PrimeChem Industries';
                return (
                  <div key={idx} className="bg-industrial-surfaceLight border border-industrial-border p-4 rounded space-y-2">
                    <div className="flex justify-between items-center border-b border-industrial-border/60 pb-2">
                      <span className="text-xs font-bold text-gray-250">{mat.materialName}</span>
                      <span className="text-gray-450 bg-[#121418] px-2 py-0.5 rounded border border-industrial-border">{mat.batchNumber}</span>
                    </div>

                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500">Supplier:</span>
                      <span className={`font-bold ${isPrimeChem ? 'text-industrial-amber' : 'text-gray-300'}`}>{mat.supplierName}</span>
                    </div>

                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500">Moisture Content:</span>
                      <span className={`font-bold ${isPrimeChem && mat.moistureContent > 0.3 ? 'text-industrial-red' : 'text-industrial-green'}`}>
                        {mat.moistureContent}%
                      </span>
                    </div>

                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500">Quantity Charged:</span>
                      <span className="text-gray-300 font-bold">{mat.quantityUsed} {mat.materialName === 'Isopar-L' ? 'L' : 'kg'}</span>
                    </div>
                    
                    {isPrimeChem && (
                      <div className="text-[9px] text-industrial-amber bg-industrial-amber/10 border border-industrial-amber/20 p-2 rounded mt-2">
                        ⚠ PrimeChem batches correlate with +2.1× higher moisture variance across Line 2 process runs.
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'compare' && (
        <div className="space-y-6 animate-fade-in">
          
          <div className="bg-industrial-surface border border-industrial-border p-5 rounded space-y-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-gray-400">Batch Comparison Tool</span>
              <p className="text-[10px] text-gray-500 mt-0.5">Select and overlay a normal batch against an abnormal batch</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div>
                <span className="text-[9px] text-gray-500 block uppercase">Anomalous Batch Profile (Target)</span>
                <select
                  value={selectedBatchId}
                  onChange={(e) => setSelectedBatchId(e.target.value)}
                  className="w-full bg-[#121418] text-xs font-mono border border-industrial-border rounded-lg py-2.5 px-3 outline-none text-industrial-amber font-bold"
                >
                  {batches.filter(b => b.deviation > 30).map(b => (
                    <option key={b.id} value={b.id}>Batch {b.code} ({b.productName}) — Deviation +{b.deviation} min</option>
                  ))}
                </select>
              </div>

              <div>
                <span className="text-[9px] text-gray-500 block uppercase">Normal Reference Batch Profile (Control)</span>
                <select
                  value={compareBatchId}
                  onChange={(e) => setCompareBatchId(e.target.value)}
                  className="w-full bg-[#121418] text-xs font-mono border border-industrial-border rounded-lg py-2.5 px-3 outline-none text-industrial-green font-bold"
                >
                  {batches.filter(b => b.deviation === 0).map(b => (
                    <option key={b.id} value={b.id}>Batch {b.code} ({b.productName}) — Expected Cycle ({b.expectedCycleTime} mins)</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Process overlay curves */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 font-mono text-[10px]">
            
            {/* Compare Metrics */}
            <div className="lg:col-span-4 bg-industrial-surface border border-industrial-border p-5 rounded space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-gray-400">Metric Comparison Matrix</span>
              
              <div className="space-y-3 pt-2">
                <div className="grid grid-cols-3 border-b border-industrial-border/60 pb-2 text-gray-500 uppercase">
                  <span>Parameter</span>
                  <span>Batch {selectedBatch?.code}</span>
                  <span>Batch {compareBatch?.code}</span>
                </div>

                <div className="grid grid-cols-3 border-b border-industrial-border/60 pb-2">
                  <span className="text-gray-400 font-bold">Total Duration</span>
                  <span className="text-industrial-amber font-bold">{selectedBatch?.actualCycleTime} min</span>
                  <span className="text-industrial-green font-bold">{compareBatch?.actualCycleTime} min</span>
                </div>

                <div className="grid grid-cols-3 border-b border-industrial-border/60 pb-2">
                  <span className="text-gray-400 font-bold">Heating Stage</span>
                  <span className="text-industrial-red font-bold">125 min</span>
                  <span className="text-industrial-green font-bold">84 min</span>
                </div>

                <div className="grid grid-cols-3 border-b border-industrial-border/60 pb-2">
                  <span className="text-gray-400 font-bold">Transfer Stage</span>
                  <span className="text-industrial-red font-bold">59 min</span>
                  <span className="text-industrial-green font-bold">34 min</span>
                </div>

                <div className="grid grid-cols-3 border-b border-industrial-border/60 pb-2">
                  <span className="text-gray-400 font-bold">Moisture Content</span>
                  <span className="text-industrial-red font-bold">0.46% (Prime)</span>
                  <span className="text-industrial-green font-bold">0.18% (Apex)</span>
                </div>

                <div className="grid grid-cols-3">
                  <span className="text-gray-400 font-bold">Steam Pressure</span>
                  <span className="text-industrial-red font-bold">3.2 bar (avg)</span>
                  <span className="text-industrial-green font-bold">4.1 bar (avg)</span>
                </div>
              </div>
            </div>

            {/* Compare Graph overlays (Recharts) */}
            <div className="lg:col-span-8 bg-industrial-surface border border-industrial-border p-5 rounded space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-gray-400">Reactor Steam-Pressure and Temp curves overlay</span>

              <div className="h-56 w-full bg-[#121418] rounded border border-industrial-border p-2">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={getComparisonData()}>
                    <XAxis dataKey="time1" tick={{ fill: '#8E9A86', fontSize: 8 }} label={{ value: 'Process steps (ticks)', position: 'insideBottom', offset: -5 }} />
                    <YAxis yAxisId="left" tick={{ fill: '#8E9A86', fontSize: 8 }} domain={[20, 100]} />
                    <YAxis yAxisId="right" tick={{ fill: '#8E9A86', fontSize: 8 }} orientation="right" domain={[1.5, 5]} />
                    <CartesianGrid stroke="#242930" strokeDasharray="3 3" />
                    <ChartTooltip contentStyle={{ backgroundColor: '#121418', border: '1px solid #242930', fontSize: '9px', fontFamily: 'monospace' }} />
                    
                    <Line yAxisId="left" type="monotone" dataKey="temp1" stroke="#EF4444" strokeWidth={1.5} dot={false} name={`B${selectedBatch?.code} Temp`} />
                    <Line yAxisId="left" type="monotone" dataKey="temp2" stroke="#10B981" strokeWidth={1.5} dot={false} name={`B${compareBatch?.code} Temp`} />
                    <Line yAxisId="right" type="monotone" dataKey="steam1" stroke="#BA6D14" strokeWidth={1.2} strokeDasharray="4 4" dot={false} name={`B${selectedBatch?.code} Steam`} />
                    <Line yAxisId="right" type="monotone" dataKey="steam2" stroke="#059669" strokeWidth={1.2} strokeDasharray="4 4" dot={false} name={`B${compareBatch?.code} Steam`} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="flex justify-between items-center text-[9px] text-gray-500 font-mono">
                <span className="flex items-center"><span className="h-1.5 w-1.5 bg-industrial-red rounded-full mr-1.5" />B{selectedBatch?.code} (Anomalous temp temp ramp delay)</span>
                <span className="flex items-center"><span className="h-1.5 w-1.5 bg-industrial-green rounded-full mr-1.5" />B{compareBatch?.code} (Control reference temp ramp curve)</span>
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};
