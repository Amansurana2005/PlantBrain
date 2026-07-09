import React, { useState } from 'react';
import { 
  Wrench, Shield
} from 'lucide-react';
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart, ReferenceLine } from 'recharts';
import { StorageService, DEMO_METRICS } from '../store';
import { Equipment } from '../types';

interface EquipmentIntelligenceProps {
  onNavigate: (page: string, params?: any) => void;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'HEALTHY':
      return { bg: 'bg-industrial-green/10', border: 'border-industrial-green', text: 'text-industrial-green', label: 'HEALTHY' };
    case 'MONITOR':
      return { bg: 'bg-industrial-cyan/10', border: 'border-industrial-cyan', text: 'text-industrial-cyan', label: 'MONITOR' };
    case 'ATTENTION':
      return { bg: 'bg-industrial-amber/10', border: 'border-industrial-amber', text: 'text-industrial-amber', label: 'ATTENTION' };
    case 'ELEVATED RISK':
      return { bg: 'bg-industrial-red/10', border: 'border-industrial-red', text: 'text-industrial-red', label: 'ELEVATED RISK' };
    default:
      return { bg: 'bg-gray-500/10', border: 'border-gray-500', text: 'text-gray-500', label: 'UNKNOWN' };
  }
};

export const EquipmentIntelligence: React.FC<EquipmentIntelligenceProps> = ({ onNavigate }) => {
  const [selectedEquipment, setSelectedEquipment] = useState<string | null>('eq-p204');

  const equipment: Equipment[] = StorageService.state.equipment;
  const selectedEq = equipment.find((e: Equipment) => e.id === selectedEquipment);

  // Generate 30-day vibration trend data for P-204
  const generateVibrationTrend = () => {
    const data = [];
    const baseVibration = DEMO_METRICS.P204_VIBRATION_BASELINE;
    const currentVibration = DEMO_METRICS.P204_VIBRATION;
    const increasePerDay = (currentVibration - baseVibration) / 30;
    
    for (let i = 0; i < 30; i++) {
      const vibration = baseVibration + (increasePerDay * i) + (Math.random() * 0.3 - 0.15);
      data.push({
        day: i + 1,
        vibration: Math.max(0, vibration),
        baseline: baseVibration,
        limit: 8.5
      });
    }
    return data;
  };

  if (!selectedEq) {
    return (
      <div className="text-center text-gray-400 py-12">
        Select equipment to view details
      </div>
    );
  }

  const statusColor = getStatusColor(selectedEq.status);
  const vibrationTrend = selectedEq.tag === 'P-204' ? generateVibrationTrend() : [];

  const historyData = {
    'P-204': [
      { id: 1, type: 'Bearing degradation', count: 2 },
      { id: 2, type: 'Suction blockage', count: 3 },
      { id: 3, type: 'Coupling misalignment', count: 1 },
      { id: 4, type: 'Unknown', count: 1 }
    ]
  };

  const relatedObservations = [
    { id: 1, date: '2026-07-07', observer: 'Shift B Operator', text: 'Oil leakage at P-204 pump seals' },
    { id: 2, date: '2026-07-06', observer: 'Maintenance Tech', text: 'Audible bearing noise during inspection' },
    { id: 3, date: '2026-07-05', observer: 'Shift A Operator', text: 'Excessive vibration on motor frame' }
  ];

  const relatedWorkOrders = [
    { id: 1, wo: 'WO-24071', status: 'IN PROGRESS', issue: 'Elevated vibration and drive-end bearing temperature', date: '2026-07-07' }
  ];

  return (
    <div className="space-y-6">
      
      {/* Equipment List */}
      <div>
        <h1 className="text-2xl font-mono font-bold text-industrial-text mb-4">EQUIPMENT INTELLIGENCE</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-8">
          {equipment.map((eq: any) => (
            <button
              key={eq.id}
              onClick={() => setSelectedEquipment(eq.id)}
              className={`p-4 rounded border-2 transition text-left ${
                selectedEquipment === eq.id
                  ? `${statusColor.bg} ${statusColor.border} border-2`
                  : 'bg-industrial-surface border-industrial-border hover:border-industrial-amber/50'
              }`}
            >
              <div className={`text-sm font-mono font-bold ${selectedEquipment === eq.id ? statusColor.text : 'text-industrial-amber'}`}>
                {eq.tag}
              </div>
              <div className="text-xs text-gray-400 mt-1">{eq.name}</div>
              <div className={`inline-block mt-2 px-2 py-1 rounded text-xs font-mono font-bold ${statusColor.bg} ${statusColor.border} border ${statusColor.text}`}>
                {statusColor.label}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Equipment Detail */}
      {selectedEq && (
        <div className="space-y-6">
          
          {/* Header */}
          <div className="bg-industrial-surface border border-industrial-border rounded p-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-3xl font-mono font-bold text-industrial-amber">{selectedEq.tag}</h2>
                <p className="text-lg text-gray-300 mt-1">{selectedEq.name}</p>
                <p className="text-xs text-gray-500 mt-2">{selectedEq.area}</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="text-4xl font-mono font-bold text-industrial-text">{selectedEq.healthScore}</div>
                  <div className="text-xs text-gray-500 font-mono">/ 100</div>
                </div>
                <div className={`w-24 h-24 rounded-full border-4 ${statusColor.border} flex items-center justify-center`}>
                  <div className="text-center">
                    <div className={`text-xs font-mono font-bold ${statusColor.text}`}>{statusColor.label}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Current Measurements */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {selectedEq.measurements.vibration !== undefined && (
                <div className="bg-industrial-surfaceLight p-3 rounded border border-industrial-border">
                  <div className="text-xs text-gray-500 font-mono">Vibration</div>
                  <div className="text-xl font-mono font-bold text-industrial-amber mt-1">{selectedEq.measurements.vibration.toFixed(1)}</div>
                  <div className="text-xs text-gray-600 mt-1">mm/s</div>
                  {selectedEq.measurements.vibrationBaseline && (
                    <div className="text-xs text-gray-500 mt-2">
                      Baseline: <span className="font-mono">{selectedEq.measurements.vibrationBaseline.toFixed(1)}</span>
                    </div>
                  )}
                </div>
              )}
              {selectedEq.measurements.bearingTemp !== undefined && (
                <div className={`p-3 rounded border ${selectedEq.measurements.bearingTemp > 80 ? 'border-industrial-amber bg-industrial-amber/10' : 'border-industrial-border bg-industrial-surfaceLight'}`}>
                  <div className="text-xs text-gray-500 font-mono">Bearing Temp</div>
                  <div className={`text-xl font-mono font-bold mt-1 ${selectedEq.measurements.bearingTemp > 80 ? 'text-industrial-amber' : 'text-industrial-text'}`}>{selectedEq.measurements.bearingTemp}°C</div>
                </div>
              )}
              {selectedEq.measurements.motorCurrent !== undefined && (
                <div className="bg-industrial-surfaceLight p-3 rounded border border-industrial-border">
                  <div className="text-xs text-gray-500 font-mono">Motor Current</div>
                  <div className="text-xl font-mono font-bold text-industrial-text mt-1">{selectedEq.measurements.motorCurrent.toFixed(1)}</div>
                  <div className="text-xs text-gray-600 mt-1">A</div>
                </div>
              )}
              {selectedEq.measurements.dischargePressure !== undefined && (
                <div className="bg-industrial-surfaceLight p-3 rounded border border-industrial-border">
                  <div className="text-xs text-gray-500 font-mono">Discharge Pressure</div>
                  <div className="text-xl font-mono font-bold text-industrial-text mt-1">{selectedEq.measurements.dischargePressure.toFixed(1)}</div>
                  <div className="text-xs text-gray-600 mt-1">bar</div>
                </div>
              )}
              {selectedEq.measurements.suctionPressure !== undefined && (
                <div className="bg-industrial-surfaceLight p-3 rounded border border-industrial-border">
                  <div className="text-xs text-gray-500 font-mono">Suction Pressure</div>
                  <div className="text-xl font-mono font-bold text-industrial-text mt-1">{selectedEq.measurements.suctionPressure.toFixed(1)}</div>
                  <div className="text-xs text-gray-600 mt-1">bar</div>
                </div>
              )}
              {selectedEq.measurements.temperature !== undefined && (
                <div className="bg-industrial-surfaceLight p-3 rounded border border-industrial-border">
                  <div className="text-xs text-gray-500 font-mono">Temperature</div>
                  <div className="text-xl font-mono font-bold text-industrial-text mt-1">{selectedEq.measurements.temperature.toFixed(1)}°C</div>
                </div>
              )}
              {selectedEq.measurements.steamPressure !== undefined && (
                <div className={`p-3 rounded border ${selectedEq.measurements.steamPressure < 4.0 ? 'border-industrial-amber bg-industrial-amber/10' : 'border-industrial-border bg-industrial-surfaceLight'}`}>
                  <div className="text-xs text-gray-500 font-mono">Steam Pressure</div>
                  <div className={`text-xl font-mono font-bold mt-1 ${selectedEq.measurements.steamPressure < 4.0 ? 'text-industrial-amber' : 'text-industrial-text'}`}>{selectedEq.measurements.steamPressure.toFixed(1)}</div>
                  <div className="text-xs text-gray-600 mt-1">bar</div>
                </div>
              )}
            </div>
          </div>

          {/* Vibration Trend for P-204 */}
          {selectedEq.tag === 'P-204' && vibrationTrend.length > 0 && (
            <div className="bg-industrial-surface border border-industrial-border rounded p-6">
              <h3 className="font-mono font-bold text-industrial-amber mb-4">30-DAY VIBRATION TREND</h3>
              <ResponsiveContainer width="100%" height={300}>
                <ComposedChart data={vibrationTrend} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
                  <XAxis dataKey="day" label={{ value: 'Days', position: 'insideBottomRight', offset: -5 }} />
                  <YAxis label={{ value: 'Vibration (mm/s)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip contentStyle={{ backgroundColor: '#0B0C0E', border: '1px solid #1f2937' }} />
                  <ReferenceLine y={DEMO_METRICS.P204_VIBRATION_BASELINE} stroke="#666" strokeDasharray="5 5" label="Baseline" />
                  <ReferenceLine y={8.5} stroke="#DC2626" strokeDasharray="5 5" label="Alarm" />
                  <Line type="monotone" dataKey="vibration" stroke="#E2861F" strokeWidth={2} dot={false} name="Vibration" />
                </ComposedChart>
              </ResponsiveContainer>
              <div className="mt-4 text-xs text-gray-500 space-y-1">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-1 bg-industrial-amber"></div>
                  <span>Measured Vibration</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-1 bg-gray-600" style={{backgroundImage: 'repeating-linear-gradient(90deg, currentColor 0px, currentColor 2px, transparent 2px, transparent 5px)'}}></div>
                  <span>30-Day Baseline</span>
                </div>
              </div>
            </div>
          )}

          {/* PlantBrain Assessment for P-204 */}
          {selectedEq.tag === 'P-204' && (
            <div className="bg-industrial-surface border border-industrial-border rounded p-6">
              <h3 className="font-mono font-bold text-industrial-amber mb-4">PLANTBRAIN EQUIPMENT ASSESSMENT</h3>
              
              <div className="bg-industrial-surfaceLight p-4 rounded border-l-2 border-industrial-amber mb-6 text-sm text-gray-300 leading-relaxed">
                <p>
                  {selectedEq.tag} vibration has increased {DEMO_METRICS.P204_VIBRATION_PCT}% over seven days. The increase is primarily visible at the drive-end bearing measurement. Motor-current variability has also increased. The current signal pattern has {DEMO_METRICS.HISTORICAL_SIMILARITY}% similarity to the equipment behaviour observed nine days before the August 2025 bearing event.
                </p>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
                    <div className="inline-block px-2 py-1 rounded text-xs font-mono font-bold bg-green-500/20 text-industrial-green border border-industrial-green mb-3">FACT</div>
                    <p className="text-sm text-gray-300">Vibration increased {DEMO_METRICS.P204_VIBRATION_PCT}%</p>
                  </div>
                  <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
                    <div className="inline-block px-2 py-1 rounded text-xs font-mono font-bold bg-green-500/20 text-industrial-green border border-industrial-green mb-3">FACT</div>
                    <p className="text-sm text-gray-300">Drive-end bearing temperature increased 9°C</p>
                  </div>
                </div>

                <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
                  <div className="inline-block px-2 py-1 rounded text-xs font-mono font-bold bg-cyan-500/20 text-industrial-cyan border border-industrial-cyan mb-3">HISTORICAL SIMILARITY</div>
                  <p className="text-sm text-gray-300">{DEMO_METRICS.HISTORICAL_SIMILARITY}% match to August 2025 bearing event</p>
                </div>

                <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
                  <div className="inline-block px-2 py-1 rounded text-xs font-mono font-bold bg-amber-500/20 text-industrial-amber border border-industrial-amber mb-3">HYPOTHESIS</div>
                  <p className="text-sm text-gray-300">Bearing degradation may be developing based on current vibration signature</p>
                </div>

                <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
                  <div className="inline-block px-2 py-1 rounded text-xs font-mono font-bold bg-amber-500/20 text-industrial-amber border border-industrial-amber mb-3">RECOMMENDATION</div>
                  <p className="text-sm text-gray-300">Inspect drive-end bearing condition during the next planned production window</p>
                </div>
              </div>

              <div className="mt-4 p-3 rounded bg-industrial-surfaceLighter border border-industrial-border text-xs text-gray-500 font-mono">
                AI-generated operational hypothesis. Confirm through plant inspection before action.
              </div>
            </div>
          )}

          {/* Equipment Memory */}
          {selectedEq.tag === 'P-204' && (
            <div className="bg-industrial-surface border border-industrial-border rounded p-6">
              <h3 className="font-mono font-bold text-industrial-amber mb-4">EQUIPMENT MEMORY</h3>
              <div className="grid grid-cols-4 gap-4">
                {historyData['P-204'].map(item => (
                  <div key={item.id} className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border text-center">
                    <div className="text-2xl font-mono font-bold text-industrial-amber">{item.count}</div>
                    <div className="text-xs text-gray-400 mt-2">{item.type}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Related Safety Observations */}
          {selectedEq.tag === 'P-204' && (
            <div className="bg-industrial-surface border border-industrial-border rounded p-6">
              <h3 className="font-mono font-bold text-industrial-amber mb-4 flex items-center space-x-2">
                <Shield size={18} />
                <span>RELATED SAFETY OBSERVATIONS</span>
              </h3>
              <div className="space-y-3">
                {relatedObservations.map(obs => (
                  <div key={obs.id} className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-sm text-gray-300">{obs.text}</p>
                        <div className="text-xs text-gray-500 mt-2">{obs.observer} • {obs.date}</div>
                      </div>
                      <button className="px-2 py-1 text-xs text-industrial-amber hover:bg-industrial-amber/20 rounded transition">
                        View
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Related Work Orders */}
          {selectedEq.tag === 'P-204' && (
            <div className="bg-industrial-surface border border-industrial-border rounded p-6">
              <h3 className="font-mono font-bold text-industrial-amber mb-4 flex items-center space-x-2">
                <Wrench size={18} />
                <span>RELATED WORK ORDERS</span>
              </h3>
              <div className="space-y-3">
                {relatedWorkOrders.map(wo => (
                  <div key={wo.id} className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="font-mono font-bold text-industrial-amber">{wo.wo}</div>
                        <p className="text-sm text-gray-300 mt-1">{wo.issue}</p>
                        <div className="text-xs text-gray-500 mt-2">Status: <span className="text-industrial-amber">{wo.status}</span> • {wo.date}</div>
                      </div>
                      <button 
                        onClick={() => onNavigate('maintenance', wo.id)}
                        className="px-3 py-1 text-xs text-industrial-amber hover:bg-industrial-amber/20 rounded transition"
                      >
                        Open
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Ask PlantBrain */}
          {selectedEq.tag === 'P-204' && (
            <button
              onClick={() => onNavigate('copilot')}
              className="w-full bg-industrial-amber text-industrial-bg font-mono font-bold py-3 rounded hover:bg-industrial-amber/90 transition text-sm"
            >
              ASK PLANTBRAIN ABOUT {selectedEq.tag}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default EquipmentIntelligence;
