import React, { useState } from 'react';
import { Zap } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { StorageService, DEMO_METRICS } from '../store';

interface SupplyChainIntelligenceProps {
  onNavigate?: (page: string, params?: any) => void;
}

export const SupplyChainIntelligence: React.FC<SupplyChainIntelligenceProps> = () => {
  const [productionIncrease, setProductionIncrease] = useState(0);
  const [supplierDelay, setSupplierDelay] = useState(0);

  const materials = StorageService.state.materials;
  const purchaseOrders = StorageService.state.pos;

  // Scenario Analysis
  const getScenarioRM14 = () => {
    const baseConsumption = DEMO_METRICS.RM14_CONSUMPTION;
    const adjustedConsumption = baseConsumption * (1 + productionIncrease / 100);
    const adjustedCoverage = DEMO_METRICS.RM14_STOCK / adjustedConsumption;
    const adjustedLeadTime = DEMO_METRICS.SUPPLIER_LEAD_TIME + supplierDelay;
    const riskWindow = adjustedCoverage < adjustedLeadTime ? 'CRITICAL' : adjustedCoverage < adjustedLeadTime * 1.5 ? 'HIGH' : 'MEDIUM';
    return {
      consumption: adjustedConsumption,
      coverage: adjustedCoverage,
      leadTime: adjustedLeadTime,
      riskWindow
    };
  };

  // Supplier comparison data
  const getSupplierComparisonData = () => {
    return StorageService.state.suppliers.map(s => ({
      supplier: s.name,
      deliveryReliability: s.deliveryReliability,
      qualityAcceptance: s.qualityAcceptance,
      leadTime: s.leadTimeDays,
      openIssues: s.openIssuesCount
    }));
  };

  const scenarioData = getScenarioRM14();
  const supplierComparison = getSupplierComparisonData();
  const rm14 = materials.find((m: any) => m.code === 'RM-14');
  const delayedPO = purchaseOrders.find((po: any) => po.status === 'DELAYED');

  return (
    <div className="space-y-6">
      
      <h1 className="text-2xl font-mono font-bold text-industrial-text">SUPPLY CHAIN INTELLIGENCE</h1>

      {/* Hero: What Can Stop Production */}
      <div className="bg-gradient-to-r from-industrial-amber/20 to-industrial-red/20 border-2 border-industrial-amber rounded p-6">
        <h2 className="font-mono font-bold text-2xl text-industrial-amber mb-2">WHAT CAN STOP PRODUCTION?</h2>
        <p className="text-sm text-gray-300">
          Inventory coverage below supplier lead times creates production continuity risk. PLANTBRAIN tracks material exposure across the supply network.
        </p>
      </div>

      {/* Production Continuity Risks */}
      <div className="space-y-4">
        <h2 className="font-mono font-bold text-industrial-amber">PRODUCTION CONTINUITY RISKS</h2>
        
        {/* RM-14 CRITICAL */}
        <div className="bg-industrial-surface border-2 border-industrial-red rounded p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-mono font-bold text-2xl text-industrial-red">RM-14</h3>
              <p className="text-gray-300 mt-1">{rm14?.name}</p>
            </div>
            <div className="px-3 py-1 rounded bg-industrial-red/20 text-industrial-red border border-industrial-red font-mono text-xs font-bold">
              CRITICAL RISK
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
              <div className="text-xs font-mono text-gray-600">Current Stock</div>
              <div className="text-2xl font-mono font-bold text-industrial-text mt-1">{DEMO_METRICS.RM14_STOCK.toLocaleString()}</div>
              <div className="text-xs text-gray-600 mt-1">kg</div>
            </div>
            <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
              <div className="text-xs font-mono text-gray-600">Daily Consumption</div>
              <div className="text-2xl font-mono font-bold text-industrial-text mt-1">{DEMO_METRICS.RM14_CONSUMPTION}</div>
              <div className="text-xs text-gray-600 mt-1">kg/day</div>
            </div>
            <div className="bg-industrial-red/20 p-4 rounded border-2 border-industrial-red">
              <div className="text-xs font-mono text-gray-600">Production Coverage</div>
              <div className="text-2xl font-mono font-bold text-industrial-red mt-1">{DEMO_METRICS.RM14_COVERAGE}</div>
              <div className="text-xs text-industrial-red mt-1">days</div>
            </div>
            <div className="bg-industrial-red/20 p-4 rounded border-2 border-industrial-red">
              <div className="text-xs font-mono text-gray-600">Supplier Lead Time</div>
              <div className="text-2xl font-mono font-bold text-industrial-red mt-1">{DEMO_METRICS.SUPPLIER_LEAD_TIME}</div>
              <div className="text-xs text-industrial-red mt-1">days</div>
            </div>
          </div>

          <div className="bg-industrial-red/10 border border-industrial-red/50 rounded p-4 mb-6 text-sm text-gray-300 leading-relaxed">
            <span className="font-mono text-industrial-red font-bold">RISK WINDOW:</span> Within <span className="font-mono font-bold">3 days</span>. Production coverage falls <span className="text-industrial-red font-bold">3.9 days below</span> supplier lead time.
          </div>

          {delayedPO && (
            <div className="bg-industrial-red/10 border border-industrial-red/50 rounded p-4 text-sm">
              <div className="text-xs font-mono text-gray-600 mb-1">Current Purchase Order Status</div>
              <div className="font-mono text-sm">
                <span className="text-industrial-amber">{delayedPO.orderNumber}</span>
                <span className="text-gray-500"> • </span>
                <span className="text-industrial-red font-bold">DELAYED</span>
              </div>
              <div className="text-xs text-gray-500 mt-2">Original Due: {new Date(delayedPO.dueDate).toLocaleDateString()}</div>
            </div>
          )}

          <div className="mt-4 pt-4 border-t border-industrial-border">
            <div className="text-xs font-mono text-gray-600 mb-2">Affected Production Lines</div>
            <div className="flex space-x-2">
              <span className="px-2 py-1 rounded bg-industrial-red/20 text-industrial-red border border-industrial-red text-xs font-mono">Line 2</span>
            </div>
          </div>
        </div>

        {/* Other Materials */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {materials.filter((m: any) => m.code !== 'RM-14').map((mat: any) => (
            <div key={mat.id} className="bg-industrial-surface border border-industrial-border rounded p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-mono font-bold text-industrial-amber">{mat.code}</h4>
                  <p className="text-xs text-gray-500 mt-1">{mat.name}</p>
                </div>
                <div className={`px-2 py-1 rounded text-xs font-mono font-bold ${
                  mat.coverageDays < mat.minBufferDays ? 'bg-industrial-amber/20 text-industrial-amber border border-industrial-amber' :
                  'bg-industrial-green/20 text-industrial-green border border-industrial-green'
                }`}>
                  {mat.coverageDays < mat.minBufferDays ? 'WATCH' : 'OK'}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <div className="text-gray-600 font-mono">Coverage</div>
                  <div className="font-mono font-bold text-gray-300">{mat.coverageDays.toFixed(1)}d</div>
                </div>
                <div>
                  <div className="text-gray-600 font-mono">Min Buffer</div>
                  <div className="font-mono font-bold text-gray-300">{mat.minBufferDays}d</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scenario Analysis */}
      <div className="bg-industrial-surface border border-industrial-border rounded p-6">
        <h2 className="font-mono font-bold text-industrial-amber mb-4 flex items-center space-x-2">
          <Zap size={18} />
          <span>SCENARIO ANALYSIS</span>
        </h2>

        <div className="space-y-6">
          
          {/* Production Increase Slider */}
          <div>
            <label className="text-xs font-mono text-gray-600 block mb-3">
              What if production increases by <span className="text-industrial-amber font-bold">{productionIncrease}%</span>?
            </label>
            <input
              type="range"
              min="0"
              max="50"
              value={productionIncrease}
              onChange={(e) => setProductionIncrease(Number(e.target.value))}
              className="w-full accent-industrial-amber"
            />
            <div className="flex justify-between text-xs text-gray-600 mt-2">
              <span>0%</span>
              <span>25%</span>
              <span>50%</span>
            </div>
          </div>

          {/* Supplier Delay Slider */}
          <div>
            <label className="text-xs font-mono text-gray-600 block mb-3">
              What if the supplier is delayed by <span className="text-industrial-amber font-bold">{supplierDelay}</span> more days?
            </label>
            <input
              type="range"
              min="0"
              max="14"
              value={supplierDelay}
              onChange={(e) => setSupplierDelay(Number(e.target.value))}
              className="w-full accent-industrial-amber"
            />
            <div className="flex justify-between text-xs text-gray-600 mt-2">
              <span>0d</span>
              <span>7d</span>
              <span>14d</span>
            </div>
          </div>

          {/* Scenario Results */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-6 border-t border-industrial-border">
            <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
              <div className="text-xs font-mono text-gray-600">Adjusted Daily Consumption</div>
              <div className="text-lg font-mono font-bold text-industrial-text mt-2">{scenarioData.consumption.toFixed(0)}</div>
              <div className="text-xs text-gray-600 mt-1">kg/day</div>
            </div>
            <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
              <div className="text-xs font-mono text-gray-600">Adjusted Coverage</div>
              <div className="text-lg font-mono font-bold text-industrial-text mt-2">{scenarioData.coverage.toFixed(1)}</div>
              <div className="text-xs text-gray-600 mt-1">days</div>
            </div>
            <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
              <div className="text-xs font-mono text-gray-600">Adjusted Lead Time</div>
              <div className="text-lg font-mono font-bold text-industrial-text mt-2">{scenarioData.leadTime.toFixed(1)}</div>
              <div className="text-xs text-gray-600 mt-1">days</div>
            </div>
            <div className={`p-4 rounded border-2 ${
              scenarioData.riskWindow === 'CRITICAL' ? 'bg-industrial-red/10 border-industrial-red' :
              scenarioData.riskWindow === 'HIGH' ? 'bg-industrial-amber/10 border-industrial-amber' :
              'bg-industrial-green/10 border-industrial-green'
            }`}>
              <div className="text-xs font-mono text-gray-600">Risk Level</div>
              <div className={`text-lg font-mono font-bold mt-2 ${
                scenarioData.riskWindow === 'CRITICAL' ? 'text-industrial-red' :
                scenarioData.riskWindow === 'HIGH' ? 'text-industrial-amber' :
                'text-industrial-green'
              }`}>{scenarioData.riskWindow}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Supplier Comparison */}
      <div className="bg-industrial-surface border border-industrial-border rounded p-6">
        <h2 className="font-mono font-bold text-industrial-amber mb-4">SUPPLIER INTELLIGENCE</h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={supplierComparison}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
            <XAxis dataKey="supplier" angle={-45} textAnchor="end" height={80} />
            <YAxis yAxisId="left" label={{ value: 'Reliability %', angle: -90, position: 'insideLeft' }} />
            <YAxis yAxisId="right" orientation="right" label={{ value: 'Lead Time (days)', angle: 90, position: 'insideRight' }} />
            <Tooltip contentStyle={{ backgroundColor: '#0B0C0E', border: '1px solid #1f2937' }} />
            <Legend />
            <Bar yAxisId="left" dataKey="deliveryReliability" fill="#86EFAC" name="Delivery Reliability %" />
            <Bar yAxisId="left" dataKey="qualityAcceptance" fill="#1FADB3" name="Quality Acceptance %" />
            <Bar yAxisId="right" dataKey="leadTime" fill="#E2861F" name="Lead Time (days)" />
          </BarChart>
        </ResponsiveContainer>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
            <h3 className="font-mono font-bold text-industrial-green mb-3">Recommended: Apex Additives</h3>
            <div className="text-xs space-y-2 text-gray-300">
              <div><span className="text-gray-600">Delivery Reliability:</span> 96.4%</div>
              <div><span className="text-gray-600">Quality Acceptance:</span> 98.2%</div>
              <div><span className="text-gray-600">Lead Time:</span> 4.5 days</div>
              <div><span className="text-gray-600">Open Issues:</span> 0</div>
            </div>
          </div>

          <div className="bg-industrial-red/10 p-4 rounded border border-industrial-red/50">
            <h3 className="font-mono font-bold text-industrial-red mb-3">At Risk: PrimeChem Industries</h3>
            <div className="text-xs space-y-2 text-gray-300">
              <div><span className="text-gray-600">Delivery Reliability:</span> 81.3%</div>
              <div><span className="text-gray-600">Quality Acceptance:</span> 88.5%</div>
              <div><span className="text-gray-600">Lead Time:</span> 6.2 days</div>
              <div><span className="text-industrial-red font-bold">Open Issues:</span> 3</div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Supplier Assessment */}
      <div className="bg-industrial-surface border border-industrial-border rounded p-6">
        <h2 className="font-mono font-bold text-industrial-amber mb-4">AI SUPPLIER ASSESSMENT</h2>

        <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border space-y-4 text-sm text-gray-300 leading-relaxed">
          
          <p>
            <span className="font-mono text-industrial-amber font-bold">Apex Additives</span> demonstrates the most reliable supply chain performance. 96.4% delivery reliability and 98.2% quality acceptance provide low production continuity risk. Lead time of 4.5 days supports current production requirements.
          </p>

          <p>
            <span className="font-mono text-industrial-amber font-bold">PrimeChem Industries</span> exhibits performance variability. 81.3% delivery reliability represents a 15% gap versus Apex. Quality acceptance of 88.5% correlates with increased Product X concentration deviation observed in recent batch data. Three open issues suggest systemic supply chain challenges. 6.2-day lead time approaches the critical threshold for RM-14 inventory.
          </p>

          <p>
            <span className="font-mono text-industrial-amber font-bold">Recommendation:</span> Escalate RM-14 purchase order with Apex Additives as primary supplier. Implement dual-sourcing strategy with reduced PrimeChem volume until quality and delivery issues are resolved. Current supply risk window is 3 days; action required within 24 hours.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SupplyChainIntelligence;
