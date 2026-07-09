import React from 'react';
import { 
  TrendingDown, AlertTriangle
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { StorageService, DEMO_METRICS } from '../store';

interface QualityIntelligenceProps {
  onNavigate: (page: string, params?: any) => void;
}

export const QualityIntelligence: React.FC<QualityIntelligenceProps> = ({ onNavigate }) => {
  const qualityDeviations = StorageService.state.qualityDeviations;
  const batches = StorageService.state.batches;

  // Generate rejection trend data
  const getRejectionTrendData = () => {
    const last30Days = [];
    for (let i = 30; i > 0; i--) {
      const date = new Date(Date.now() - i * 24 * 60 * 60 * 1000);
      // Product X rejection increases over time
      const rejection = 2.1 + (i * 0.15) + (Math.random() * 1 - 0.5);
      last30Days.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        productX: Math.max(0, rejection),
        productY: 1.2 + Math.random() * 0.8,
        productZ: 0.8 + Math.random() * 0.6
      });
    }
    return last30Days;
  };

  // Generate supplier comparison data
  const getSupplierComparisonData = () => {
    return [
      {
        metric: 'Concentration Deviation %',
        apexAdditives: DEMO_METRICS.APEX_DEVIATION_AVG,
        primechemiIndustries: DEMO_METRICS.PRIMECHEM_DEVIATION_AVG
      },
      {
        metric: 'Moisture Variability',
        apexAdditives: 1.0,
        primechemiIndustries: DEMO_METRICS.PRIMECHEM_MOISTURE_MULTIPLE
      }
    ];
  };

  const metrics = {
    firstPassYield: 94.2,
    rejectionRate: (qualityDeviations.length / (batches.length + qualityDeviations.length) * 100).toFixed(1),
    batchDeviations: qualityDeviations.length,
    openCapa: 2
  };

  const correlationData = getSupplierComparisonData();
  const rejectionTrend = getRejectionTrendData();

  return (
    <div className="space-y-6">
      
      <h1 className="text-2xl font-mono font-bold text-industrial-text">QUALITY INTELLIGENCE</h1>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-industrial-surface border border-industrial-border rounded p-4">
          <div className="text-xs font-mono text-gray-500">First Pass Yield</div>
          <div className="text-3xl font-mono font-bold text-industrial-green mt-2">{metrics.firstPassYield}%</div>
        </div>
        <div className="bg-industrial-surface border border-industrial-border rounded p-4">
          <div className="text-xs font-mono text-gray-500">Rejection Rate</div>
          <div className="text-3xl font-mono font-bold text-industrial-amber mt-2">{metrics.rejectionRate}%</div>
        </div>
        <div className="bg-industrial-surface border border-industrial-border rounded p-4">
          <div className="text-xs font-mono text-gray-500">Batch Deviations</div>
          <div className="text-3xl font-mono font-bold text-industrial-text mt-2">{metrics.batchDeviations}</div>
        </div>
        <div className="bg-industrial-surface border border-industrial-border rounded p-4">
          <div className="text-xs font-mono text-gray-500">Open CAPA</div>
          <div className="text-3xl font-mono font-bold text-industrial-red mt-2">{metrics.openCapa}</div>
        </div>
      </div>

      {/* Rejection Trend */}
      <div className="bg-industrial-surface border border-industrial-border rounded p-6">
        <h2 className="font-mono font-bold text-industrial-amber mb-4 flex items-center space-x-2">
          <TrendingDown size={18} />
          <span>REJECTION TREND - LAST 30 DAYS</span>
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={rejectionTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
            <XAxis dataKey="date" />
            <YAxis label={{ value: 'Rejection %', angle: -90, position: 'insideLeft' }} />
            <Tooltip contentStyle={{ backgroundColor: '#0B0C0E', border: '1px solid #1f2937' }} />
            <Line type="monotone" dataKey="productX" stroke="#E2861F" strokeWidth={2} name="Product X" />
            <Line type="monotone" dataKey="productY" stroke="#1FADB3" strokeWidth={2} name="Product Y" />
            <Line type="monotone" dataKey="productZ" stroke="#86EFAC" strokeWidth={1} name="Product Z" />
          </LineChart>
        </ResponsiveContainer>
        <div className="mt-4 text-xs text-gray-500 space-y-1">
          <p>Product X rejection rate increasing. Correlation with raw material supply variance detected.</p>
        </div>
      </div>

      {/* Quality Correlation Explorer */}
      <div className="bg-industrial-surface border border-industrial-border rounded p-6">
        <h2 className="font-mono font-bold text-industrial-amber mb-4 flex items-center space-x-2">
          <AlertTriangle size={18} />
          <span>QUALITY CORRELATION EXPLORER</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Apex Additives */}
          <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
            <h3 className="font-mono font-bold text-gray-300 mb-3">APEX ADDITIVES</h3>
            <div className="space-y-3">
              <div>
                <div className="text-xs font-mono text-gray-600 mb-1">Average Concentration Deviation</div>
                <div className="text-2xl font-mono font-bold text-industrial-green">{DEMO_METRICS.APEX_DEVIATION_AVG}%</div>
              </div>
              <div>
                <div className="text-xs font-mono text-gray-600 mb-1">Moisture Variability</div>
                <div className="text-lg font-mono font-bold text-gray-300">Baseline (1.0x)</div>
              </div>
              <div className="bg-industrial-surface p-2 rounded border border-industrial-border/50 text-xs text-gray-500">
                Consistent supplier performance. Lower variability in COA metrics.
              </div>
            </div>
          </div>

          {/* PrimeChem Industries */}
          <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-amber">
            <h3 className="font-mono font-bold text-industrial-amber mb-3">PRIMECHEM INDUSTRIES</h3>
            <div className="space-y-3">
              <div>
                <div className="text-xs font-mono text-gray-600 mb-1">Average Concentration Deviation</div>
                <div className="text-2xl font-mono font-bold text-industrial-amber">{DEMO_METRICS.PRIMECHEM_DEVIATION_AVG}%</div>
              </div>
              <div>
                <div className="text-xs font-mono text-gray-600 mb-1">Moisture Variability</div>
                <div className="text-lg font-mono font-bold text-industrial-amber">{DEMO_METRICS.PRIMECHEM_MOISTURE_MULTIPLE}x Higher</div>
              </div>
              <div className="bg-industrial-red/10 p-2 rounded border border-industrial-red/50 text-xs text-industrial-red">
                Elevated COA variability. Moisture levels inconsistent batch-to-batch.
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Chart */}
        <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border mb-6">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={correlationData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
              <XAxis dataKey="metric" />
              <YAxis />
              <Tooltip contentStyle={{ backgroundColor: '#0B0C0E', border: '1px solid #1f2937' }} />
              <Bar dataKey="apexAdditives" fill="#86EFAC" name="Apex Additives" />
              <Bar dataKey="primechemiIndustries" fill="#E2861F" name="PrimeChem Industries" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Correlation Assessment */}
        <div className="space-y-3">
          <div className="bg-industrial-surface p-3 rounded border border-industrial-border">
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <div className="text-xs font-mono text-gray-600 mb-1">CORRELATION</div>
                <div className="font-mono font-bold text-industrial-amber">STRONG</div>
              </div>
              <div>
                <div className="text-xs font-mono text-gray-600 mb-1">CAUSATION</div>
                <div className="font-mono font-bold text-industrial-text">NOT CONFIRMED</div>
              </div>
              <div>
                <div className="text-xs font-mono text-gray-600 mb-1">CONFIDENCE</div>
                <div className="font-mono font-bold text-industrial-amber">82%</div>
              </div>
            </div>
          </div>

          <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
            <h4 className="font-mono font-bold text-industrial-amber mb-2">PLANTBRAIN HYPOTHESIS</h4>
            <p className="text-sm text-gray-300 leading-relaxed">
              Raw-material moisture variability from PrimeChem Industries may contribute to Product X concentration deviation. Recommend performing a controlled raw-material comparison while maintaining equivalent process conditions to confirm causation.
            </p>
          </div>
        </div>
      </div>

      {/* Supplier Batch Traceability */}
      <div className="bg-industrial-surface border border-industrial-border rounded p-6">
        <h2 className="font-mono font-bold text-industrial-amber mb-4">SUPPLIER BATCH TRACEABILITY</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-industrial-border">
                <th className="text-left py-3 px-3 font-mono text-gray-500">Batch Code</th>
                <th className="text-left py-3 px-3 font-mono text-gray-500">Supplier</th>
                <th className="text-left py-3 px-3 font-mono text-gray-500">Material</th>
                <th className="text-left py-3 px-3 font-mono text-gray-500">COA Moisture</th>
                <th className="text-left py-3 px-3 font-mono text-gray-500">Product Batches</th>
                <th className="text-left py-3 px-3 font-mono text-gray-500">Avg Deviation</th>
                <th className="text-left py-3 px-3 font-mono text-gray-500">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-industrial-border/50 hover:bg-industrial-surfaceLight">
                <td className="py-3 px-3 font-mono text-industrial-amber">RM-14-062401</td>
                <td className="py-3 px-3 text-gray-300">Apex Additives</td>
                <td className="py-3 px-3 text-gray-300">RM-14</td>
                <td className="py-3 px-3 font-mono">0.8%</td>
                <td className="py-3 px-3 font-mono text-industrial-cyan">B2398</td>
                <td className="py-3 px-3 font-mono text-industrial-green">4.1%</td>
                <td className="py-3 px-3"><span className="px-2 py-1 rounded bg-industrial-green/20 text-industrial-green font-mono text-xs">OK</span></td>
              </tr>
              <tr className="border-b border-industrial-border/50 hover:bg-industrial-surfaceLight">
                <td className="py-3 px-3 font-mono text-industrial-amber">RM-14-062402</td>
                <td className="py-3 px-3 text-gray-300">PrimeChem Industries</td>
                <td className="py-3 px-3 text-gray-300">RM-14</td>
                <td className="py-3 px-3 font-mono text-industrial-amber">2.2%</td>
                <td className="py-3 px-3 font-mono text-industrial-cyan">B2407</td>
                <td className="py-3 px-3 font-mono text-industrial-red">13.7%</td>
                <td className="py-3 px-3"><span className="px-2 py-1 rounded bg-industrial-red/20 text-industrial-red font-mono text-xs">FLAG</span></td>
              </tr>
              <tr className="border-b border-industrial-border/50 hover:bg-industrial-surfaceLight">
                <td className="py-3 px-3 font-mono text-industrial-amber">RM-14-062403</td>
                <td className="py-3 px-3 text-gray-300">PrimeChem Industries</td>
                <td className="py-3 px-3 text-gray-300">RM-14</td>
                <td className="py-3 px-3 font-mono text-industrial-amber">2.1%</td>
                <td className="py-3 px-3 font-mono text-industrial-cyan">B2405, B2406</td>
                <td className="py-3 px-3 font-mono text-industrial-amber">12.9%</td>
                <td className="py-3 px-3"><span className="px-2 py-1 rounded bg-industrial-amber/20 text-industrial-amber font-mono text-xs">WATCH</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Call to Action */}
      <button
        onClick={() => onNavigate('supply')}
        className="w-full px-6 py-3 bg-industrial-amber/20 border border-industrial-amber text-industrial-amber font-mono font-bold rounded hover:bg-industrial-amber/30 transition text-sm"
      >
        REVIEW SUPPLIER INTELLIGENCE & RECOMMEND MATERIAL COMPARISON
      </button>
    </div>
  );
};

export default QualityIntelligence;
