import React, { useState, useEffect } from 'react';
import { 
  Lock, Thermometer, ShieldAlert, Droplets, Zap, Clock
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { DEMO_METRICS } from '../store';

interface LiveOperationsProps {
  onNavigate: (page: string, params?: any) => void;
}

export const LiveOperations: React.FC<LiveOperationsProps> = ({ onNavigate }) => {
  const [ticks, setTicks] = useState<any[]>([]);
  const [telemetryTime, setTelemetryTime] = useState<string>('');
  
  // Seed initial 10 points for live charts
  useEffect(() => {
    const list: any[] = [];
    const baseTime = Date.now() - 30 * 1000;
    for (let i = 0; i < 10; i++) {
      const timeStr = new Date(baseTime + i * 3000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      list.push({
        time: timeStr,
        vibration: parseFloat((DEMO_METRICS.P204_VIBRATION + (Math.random() - 0.5) * 0.15).toFixed(2)),
        steamPressure: parseFloat((DEMO_METRICS.STEAM_PRESSURE_AFFECTED + (Math.random() - 0.5) * 0.08).toFixed(2)),
        bearingTemp: Math.round(84 + (Math.random() - 0.5) * 2),
      });
    }
    setTicks(list);
    
    // Updates every 3 seconds
    const timer = setInterval(() => {
      const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      setTelemetryTime(nowStr);
      setTicks(prev => {
        const next = [...prev.slice(1)];
        next.push({
          time: nowStr,
          vibration: parseFloat((DEMO_METRICS.P204_VIBRATION + (Math.random() - 0.5) * 0.15).toFixed(2)),
          steamPressure: parseFloat((DEMO_METRICS.STEAM_PRESSURE_AFFECTED + (Math.random() - 0.5) * 0.08).toFixed(2)),
          bearingTemp: Math.round(84 + (Math.random() - 0.5) * 2),
        });
        return next;
      });
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const [controlWarning, setControlWarning] = useState<string | null>(null);
  
  const triggerControlError = (controlName: string) => {
    setControlWarning(`ACCESS REDIRECT BLOCKED: Command '${controlName}' halted. PLANTBRAIN is connected in read-only mode to prevent PLC safety logic bypass.`);
    setTimeout(() => setControlWarning(null), 4000);
  };

  return (
    <div className="space-y-6">
      
      {/* Read-Only Banner */}
      <div className="bg-industrial-surfaceLight border border-industrial-border p-4 rounded flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 bg-industrial-amber/10 border border-industrial-amber/25 flex items-center justify-center rounded text-industrial-amber">
            <Lock size={16} />
          </div>
          <div>
            <div className="text-xs uppercase font-mono font-bold tracking-wider text-industrial-amber flex items-center">
              OPERATIONAL INTELLIGENCE MODE • READ-ONLY PROCESS CONNECTION
            </div>
            <p className="text-[10px] text-gray-500 font-mono mt-0.5">
              PLANTBRAIN is analytical overlay software. Direct process adjustments are disabled at the DCS gateway level.
            </p>
          </div>
        </div>
        <div className="text-[10px] font-mono bg-industrial-green/10 text-industrial-green border border-industrial-green/20 px-3 py-1 rounded flex items-center">
          <span className="h-1.5 w-1.5 bg-industrial-green rounded-full mr-2 animate-ping" />
          <span>DATA STATUS: LIVE TELEMETRY</span>
        </div>
      </div>

      {/* Warning Overlay toast if control clicked */}
      {controlWarning && (
        <div className="fixed top-6 right-6 max-w-sm bg-industrial-surface border-l-4 border-industrial-red p-4 rounded shadow-2xl z-50 animate-bounce">
          <div className="flex space-x-2">
            <ShieldAlert className="text-industrial-red shrink-0" size={18} />
            <div className="text-[10px] font-mono text-gray-300">{controlWarning}</div>
          </div>
        </div>
      )}

      {/* Plant Area Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
        {[
          { name: 'RAW MATS', count: '5 Tanks', status: 'HEALTHY' },
          { name: 'LINE 1', count: 'Running', status: 'HEALTHY' },
          { name: 'LINE 2', count: 'Attention', status: 'ATTENTION' },
          { name: 'LINE 3', count: 'Running', status: 'HEALTHY' },
          { name: 'UTILITIES', count: 'Attention', status: 'ATTENTION' },
          { name: 'PACKAGING', count: 'Running', status: 'HEALTHY' },
          { name: 'WAREHOUSE', count: 'Closed', status: 'HEALTHY' }
        ].map((area, idx) => (
          <div 
            key={idx}
            className={`border p-3 rounded relative flex flex-col justify-between select-none ${
              area.status === 'ATTENTION' 
                ? 'bg-industrial-amber/5 border-industrial-amber/35' 
                : 'bg-industrial-surface border-industrial-border'
            }`}
          >
            <span className="text-[9px] font-mono text-gray-500 uppercase">{area.name}</span>
            <div className="text-xs font-bold text-gray-200 mt-1">{area.count}</div>
            
            <div className="flex justify-between items-center mt-2 pt-2 border-t border-industrial-border/60">
              <span className={`text-[8px] font-mono ${area.status === 'ATTENTION' ? 'text-industrial-amber font-bold' : 'text-industrial-green'}`}>
                {area.status}
              </span>
              {area.status === 'ATTENTION' && (
                <span className="h-1.5 w-1.5 bg-industrial-amber rounded-full animate-ping" />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Telemetry Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* R-201 */}
        <div className="lg:col-span-4 bg-industrial-surface border border-industrial-border p-5 rounded space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[9px] font-mono text-industrial-cyan uppercase font-bold">Reactor Loop</span>
              <h3 className="text-xs font-extrabold text-gray-200 mt-0.5">R-201 Glass-Lined Vessel</h3>
            </div>
            <span className="text-[10px] font-mono bg-industrial-surfaceLighter border border-industrial-border px-2 py-0.5 text-gray-300 rounded font-bold">
              HEATING STAGE
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#121418] p-3 rounded border border-industrial-border flex items-center space-x-3">
              <Thermometer className="text-cyan-400 shrink-0" size={18} />
              <div>
                <span className="text-[8px] font-mono text-gray-500 block uppercase">Temperature</span>
                <span className="text-sm font-mono font-bold text-gray-200">84.7 °C</span>
              </div>
            </div>

            <div className="bg-[#121418] p-3 rounded border border-industrial-border flex items-center space-x-3">
              <Droplets className="text-gray-400 shrink-0" size={18} />
              <div>
                <span className="text-[8px] font-mono text-gray-500 block uppercase">Pressure</span>
                <span className="text-sm font-mono font-bold text-gray-200">3.8 bar</span>
              </div>
            </div>

            <div className="bg-[#121418] p-3 rounded border border-industrial-border flex items-center space-x-3">
              <Zap className="text-industrial-amber shrink-0" size={18} />
              <div>
                <span className="text-[8px] font-mono text-gray-500 block uppercase">Agitator Speed</span>
                <span className="text-sm font-mono font-bold text-gray-200">182 RPM</span>
              </div>
            </div>

            <div className="bg-[#121418] p-3 rounded border border-industrial-border flex items-center space-x-3">
              <Clock className="text-gray-400 shrink-0" size={18} />
              <div>
                <span className="text-[8px] font-mono text-gray-500 block uppercase">Active Batch</span>
                <span 
                  onClick={() => onNavigate('batchDetail', 'b-rec-1049')}
                  className="text-xs font-mono font-bold text-industrial-amber hover:underline cursor-pointer"
                >
                  B2407
                </span>
              </div>
            </div>
          </div>

          {/* Control Mock Block */}
          <div className="pt-2">
            <span className="text-[9px] font-mono text-gray-500 uppercase">Process Interlocks</span>
            <div className="grid grid-cols-2 gap-2 mt-1.5">
              <button 
                onClick={() => triggerControlError('SHUTDOWN R-201')}
                className="text-[10px] font-mono font-bold bg-industrial-redDim/25 border border-industrial-red/20 hover:bg-industrial-redDim/35 text-industrial-red py-1.5 rounded transition uppercase select-none"
              >
                HEATER SHUTDOWN
              </button>
              <button 
                onClick={() => triggerControlError('SET AGITATOR TRIP')}
                className="text-[10px] font-mono font-bold bg-industrial-surfaceLighter border border-industrial-border hover:bg-industrial-surfaceLighter/80 text-gray-500 py-1.5 rounded transition uppercase select-none"
              >
                AGITATOR STOP
              </button>
            </div>
          </div>
        </div>

        {/* P-204 Feed Pump */}
        <div className="lg:col-span-4 bg-industrial-surface border border-industrial-amber/40 p-5 rounded space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[9px] font-mono text-industrial-red uppercase font-bold">Equipment Monitor</span>
              <h3 className="text-xs font-extrabold text-gray-200 mt-0.5">P-204 Reactor Feed Pump</h3>
            </div>
            <span className="text-[10px] font-mono bg-industrial-redDim/30 border border-industrial-red px-2 py-0.5 text-industrial-red rounded font-bold animate-pulse">
              ATTENTION
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono">
            <div className="bg-[#121418] p-2.5 rounded border border-industrial-border">
              <span className="text-[8px] text-gray-500 block uppercase">Vibration Speed</span>
              <div className="text-sm font-bold text-industrial-red mt-0.5">
                {ticks.length > 0 ? ticks[ticks.length - 1].vibration : DEMO_METRICS.P204_VIBRATION} mm/s
              </div>
              <span className="text-[8px] text-gray-500">Baseline: 5.8 mm/s (+18%)</span>
            </div>

            <div className="bg-[#121418] p-2.5 rounded border border-industrial-border">
              <span className="text-[8px] text-gray-500 block uppercase">Bearing Temp</span>
              <div className="text-sm font-bold text-industrial-amber mt-0.5">
                {ticks.length > 0 ? ticks[ticks.length - 1].bearingTemp : 84}°C
              </div>
              <span className="text-[8px] text-gray-500">Peak threshold: 90°C</span>
            </div>

            <div className="bg-[#121418] p-2.5 rounded border border-industrial-border">
              <span className="text-[8px] text-gray-500 block uppercase">Motor Current</span>
              <div className="text-sm font-bold text-gray-200 mt-0.5">48.2 A</div>
              <span className="text-[8px] text-gray-500">Load rating: 50.0A max</span>
            </div>

            <div className="bg-[#121418] p-2.5 rounded border border-industrial-border">
              <span className="text-[8px] text-gray-500 block uppercase">Discharge Pres</span>
              <div className="text-sm font-bold text-gray-200 mt-0.5">4.1 bar</div>
              <span className="text-[8px] text-gray-500">Suction: 1.9 bar</span>
            </div>
          </div>

          {/* Sparkline trend for vibration */}
          <div className="h-16 w-full bg-[#121418] rounded border border-industrial-border p-1">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={ticks}>
                <XAxis dataKey="time" hide />
                <YAxis domain={[5, 8.5]} hide />
                <Line type="monotone" dataKey="vibration" stroke="#EF4444" strokeWidth={1.5} dot={false} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Control Mock Block */}
          <div>
            <div className="grid grid-cols-2 gap-2">
              <button 
                onClick={() => triggerControlError('SHUTDOWN P-204')}
                className="text-[10px] font-mono font-bold bg-industrial-redDim/25 border border-industrial-red/20 hover:bg-industrial-redDim/35 text-industrial-red py-1.5 rounded transition uppercase select-none"
              >
                PUMP TRIP STOP
              </button>
              <button 
                onClick={() => triggerControlError('STANDBY P-205 TRIGGER')}
                className="text-[10px] font-mono font-bold bg-industrial-surfaceLighter border border-industrial-border hover:bg-industrial-surfaceLighter/80 text-gray-500 py-1.5 rounded transition uppercase select-none"
              >
                ENGAGE BACKUP
              </button>
            </div>
          </div>
        </div>

        {/* Boiler B-101 */}
        <div className="lg:col-span-4 bg-industrial-surface border border-industrial-border p-5 rounded space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[9px] font-mono text-industrial-amber uppercase font-bold">Utilities Node</span>
              <h3 className="text-xs font-extrabold text-gray-200 mt-0.5">B-101 Utility Steam Boiler</h3>
            </div>
            <span className="text-[10px] font-mono bg-industrial-amber/15 border border-industrial-amber px-2 py-0.5 text-industrial-amber rounded font-bold">
              MONITOR
            </span>
          </div>

          <div className="bg-[#121418] p-4 rounded border border-industrial-border space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-500 font-mono">STEAM HEADER PRESSURE</span>
              <span className="font-mono text-sm font-bold text-industrial-red">
                {ticks.length > 0 ? ticks[ticks.length - 1].steamPressure : DEMO_METRICS.STEAM_PRESSURE_AFFECTED} bar
              </span>
            </div>
            <div className="w-full bg-industrial-surfaceLighter h-2 rounded overflow-hidden">
              <div 
                className="bg-industrial-red h-full transition-all duration-300"
                style={{ width: `${(DEMO_METRICS.STEAM_PRESSURE_AFFECTED / 5.0) * 100}%` }}
              />
            </div>
            <div className="flex justify-between items-center text-[9px] text-gray-500 font-mono">
              <span>Low Range Limits: 3.5 bar</span>
              <span>Target: {DEMO_METRICS.STEAM_PRESSURE_BASELINE} bar</span>
            </div>
          </div>

          {/* Steampressure Line trend */}
          <div className="h-20 w-full bg-[#121418] rounded border border-industrial-border p-1">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={ticks}>
                <XAxis dataKey="time" hide />
                <YAxis domain={[2.5, 4.8]} hide />
                <Line type="monotone" dataKey="steamPressure" stroke="#E2861F" strokeWidth={1.5} dot={false} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Interlocks */}
          <div>
            <span className="text-[9px] font-mono text-gray-500 uppercase">Boiler Override Controls</span>
            <div className="grid grid-cols-1 gap-2 mt-1">
              <button 
                onClick={() => triggerControlError('BYPASS B-101 STEAM VALVE')}
                className="text-[10px] font-mono font-bold bg-[#121418] border border-industrial-border hover:bg-industrial-surfaceLighter text-gray-500 py-1.5 rounded transition uppercase select-none"
              >
                ISOLATE STEAM HEADER SYSTEM
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Real-time Telemetry Event stream */}
      <div className="bg-industrial-surface border border-industrial-border p-5 rounded space-y-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-gray-400">Read-Only Operations Event Stream</span>
          <p className="text-[10px] text-gray-500 mt-0.5">Capturing raw event signals from the DCS log broker.</p>
        </div>

        <div className="font-mono text-[10px] space-y-2 max-h-[140px] overflow-y-auto pr-1">
          <div className="flex items-center space-x-4 border-b border-industrial-border/60 pb-1.5 text-industrial-amber">
            <span>[{telemetryTime || '14:42:18'}]</span>
            <span className="font-bold">[WARNING]</span>
            <span className="text-gray-300">P-204 vibration level registered above operating baseline (current: {DEMO_METRICS.P204_VIBRATION} mm/s).</span>
          </div>
          <div className="flex items-center space-x-4 border-b border-industrial-border/60 pb-1.5 text-industrial-amber">
            <span>[14:41:52]</span>
            <span className="font-bold">[WARNING]</span>
            <span className="text-gray-300">R-201 heat ramp rate is 0.48°C/min, falling below expected profile limit (0.72°C/min).</span>
          </div>
          <div className="flex items-center space-x-4 border-b border-industrial-border/60 pb-1.5 text-industrial-red">
            <span>[14:38:12]</span>
            <span className="font-bold">[CRITICAL]</span>
            <span className="text-gray-300">Steam-header line pressure dropping (measured at {DEMO_METRICS.STEAM_PRESSURE_AFFECTED} bar due to utilities draw).</span>
          </div>
          <div className="flex items-center space-x-4 pb-0.5 text-gray-500">
            <span>[14:31:05]</span>
            <span>[INFO]</span>
            <span>Line 2 feed control loop shifted to automatic modulation mode.</span>
          </div>
        </div>
      </div>

    </div>
  );
};

export default LiveOperations;