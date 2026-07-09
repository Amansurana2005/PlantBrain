import React from 'react';
import { 
  Eye, Printer, AlertTriangle, CheckCircle, TrendingDown
} from 'lucide-react';

interface ReportsProps {
  onNavigate: (page: string, params?: any) => void;
}

export const Reports: React.FC<ReportsProps> = ({ onNavigate }) => {

  const handlePrintReport = () => {
    window.print();
  };

  const handlePresentationMode = () => {
    onNavigate('presentation');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      <h1 className="text-2xl font-mono font-bold text-industrial-text">REPORTS & INTELLIGENCE</h1>

      {/* Report Controls */}
      <div className="flex space-x-3">
        <button
          onClick={handlePresentationMode}
          className="flex-1 px-4 py-3 bg-industrial-amber text-industrial-bg font-mono font-bold rounded hover:bg-industrial-amber/90 transition text-sm flex items-center justify-center space-x-2"
        >
          <Eye size={18} />
          <span>BOARDROOM PRESENTATION MODE</span>
        </button>
        <button
          onClick={handlePrintReport}
          className="px-4 py-3 bg-industrial-surfaceLight border border-industrial-border text-gray-300 font-mono font-bold rounded hover:bg-industrial-surface transition text-sm flex items-center space-x-2"
        >
          <Printer size={18} />
          <span>PRINT</span>
        </button>
      </div>

      {/* Morning Intelligence Report */}
      <div className="bg-industrial-surface border border-industrial-border rounded p-8 space-y-8 print:shadow-none">
        
        {/* Header */}
        <div className="border-b border-industrial-border pb-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="w-8 h-8 bg-industrial-amber rounded flex items-center justify-center">
              <div className="w-6 h-6 border-2 border-industrial-bg rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-industrial-amber rounded-full"></div>
              </div>
            </div>
          </div>
          <h1 className="font-mono font-bold text-2xl text-industrial-amber">PLANTBRAIN MORNING INTELLIGENCE</h1>
          <p className="text-sm text-gray-500 mt-2 font-mono">Nashik Specialty Chemicals Plant • NSC-01</p>
          <p className="text-xs text-gray-600 mt-1 font-mono">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>

        {/* Executive Summary */}
        <div className="space-y-4">
          <h2 className="font-mono font-bold text-industrial-amber text-lg">EXECUTIVE SUMMARY</h2>
          <p className="text-sm text-gray-300 leading-relaxed">
            Plant production closed 11.7% below the 30-day operating average. Line 2 was the primary contributor. Batch B2407 exceeded expected cycle time by 74 minutes, with 41 minutes associated with extended heating. Steam-header pressure was below baseline during the affected period. P-204 remains under attention due to increasing vibration and historical pattern similarity to a past bearing failure. RM-14 inventory coverage has fallen below average supplier lead time, creating production continuity risk within 3 days.
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
            <div className="text-xs font-mono text-gray-600">Production Achievement</div>
            <div className="text-2xl font-mono font-bold text-industrial-text mt-2">88.3%</div>
            <div className="text-xs text-industrial-red mt-1">-11.7% vs 30-day</div>
          </div>
          <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
            <div className="text-xs font-mono text-gray-600">Line 2 Status</div>
            <div className="text-lg font-mono font-bold text-industrial-amber mt-2">ATTENTION</div>
            <div className="text-xs text-gray-600 mt-1">Primary issue</div>
          </div>
          <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
            <div className="text-xs font-mono text-gray-600">Active Risks</div>
            <div className="text-2xl font-mono font-bold text-industrial-red mt-2">5</div>
            <div className="text-xs text-gray-600 mt-1">Require attention</div>
          </div>
          <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
            <div className="text-xs font-mono text-gray-600">Data Status</div>
            <div className="text-lg font-mono font-bold text-industrial-green mt-2">LIVE</div>
            <div className="text-xs text-gray-600 mt-1">Updated 8s ago</div>
          </div>
        </div>

        {/* Production Risk */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <TrendingDown size={20} className="text-industrial-amber" />
            <h2 className="font-mono font-bold text-industrial-amber text-lg">PRODUCTION ANALYSIS</h2>
          </div>
          <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border space-y-3">
            <p className="text-sm text-gray-300">
              <strong>Batch B2407 Performance:</strong> Expected cycle time of 262 minutes extended to 336 minutes (+74 minutes, +28% deviation).
            </p>
            <p className="text-sm text-gray-300">
              <strong>Stage Breakdown:</strong> Heating stage responsible for 41-minute extension (normal: 84 min → actual: 125 min). Transfer stage contributed 25 minutes (normal: 34 min → actual: 59 min).
            </p>
            <p className="text-sm text-gray-300">
              <strong>Root Factor Detected:</strong> Steam-header pressure averaged 3.2 bar during heating (baseline: 4.1 bar, variance: -22%). Low steam availability extended heat transfer efficiency by 41 minutes.
            </p>
          </div>
        </div>

        {/* Equipment Risk */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <AlertTriangle size={20} className="text-industrial-amber" />
            <h2 className="font-mono font-bold text-industrial-amber text-lg">EQUIPMENT INTELLIGENCE</h2>
          </div>
          <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border space-y-3">
            <p className="text-sm text-gray-300">
              <strong>P-204 Vibration Trend:</strong> Current measurement 7.2 mm/s vs 30-day baseline of 5.8 mm/s (+18% over 7 days). Drive-end bearing temperature elevated to 84°C.
            </p>
            <p className="text-sm text-gray-300">
              <strong>Historical Similarity:</strong> Current vibration pattern matches 87% to the August 2025 bearing failure event. That failure occurred 9 days after similar vibration signature was first detected.
            </p>
            <p className="text-sm text-gray-300">
              <strong>Recommendation:</strong> Inspect P-204 drive-end bearing condition during next planned production window. Do not delay inspection beyond current shift if bearing temperature continues to rise.
            </p>
          </div>
        </div>

        {/* Safety Analysis */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <AlertTriangle size={20} className="text-industrial-amber" />
            <h2 className="font-mono font-bold text-industrial-amber text-lg">SAFETY PATTERN ANALYSIS</h2>
          </div>
          <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border space-y-3">
            <p className="text-sm text-gray-300">
              <strong>Line 2 Pump Area Leakage:</strong> 8 observations logged. 6 identified as seal leakage. 5 of the 8 observations occurred within 14 days of maintenance activity on pumps P-201 to P-205.
            </p>
            <p className="text-sm text-gray-300">
              <strong>Pattern Interpretation:</strong> Temporal clustering suggests possible maintenance execution quality issue. This is not a determination of blame but rather a data-driven pattern requiring root cause investigation by maintenance leadership.
            </p>
            <p className="text-sm text-gray-300">
              <strong>Action:</strong> Schedule maintenance quality review. Examine post-maintenance seal installation procedures and training. Confidence in pattern: 72%.
            </p>
          </div>
        </div>

        {/* Quality & Supply */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <CheckCircle size={20} className="text-industrial-amber" />
            <h2 className="font-mono font-bold text-industrial-amber text-lg">QUALITY & SUPPLY CHAIN RISK</h2>
          </div>
          <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border space-y-3">
            <p className="text-sm text-gray-300">
              <strong>Material Quality Correlation:</strong> Product X concentration deviation correlates with supplier source. PrimeChem Industries batches show 2.1× higher moisture variability (average 2.2% vs Apex 0.8%). Concentration deviation: PrimeChem 13.8% vs Apex 4.2%.
            </p>
            <p className="text-sm text-gray-300">
              <strong>RM-14 Inventory Crisis:</strong> Stock coverage 2.3 days at current consumption. Supplier lead time 6.2 days. Purchase order delayed. Production continuity risk window: within 3 days.
            </p>
            <p className="text-sm text-gray-300">
              <strong>Action Items:</strong> (1) Escalate delayed RM-14 PO immediately. (2) Perform controlled raw-material comparison (Apex vs PrimeChem) at constant process conditions. (3) Consider dual-sourcing strategy to reduce supplier concentration risk.
            </p>
          </div>
        </div>

        {/* Top Management Priorities */}
        <div className="space-y-4 bg-industrial-amber/10 border-2 border-industrial-amber p-6 rounded">
          <h2 className="font-mono font-bold text-industrial-amber text-lg">TOP MANAGEMENT PRIORITIES (Next 24 Hours)</h2>
          <ol className="space-y-3 text-sm text-gray-300 list-decimal list-inside">
            <li><strong>CRITICAL:</strong> Escalate RM-14 purchase order. Inventory falls below safe operating window within 3 days.</li>
            <li><strong>URGENT:</strong> Authorize P-204 bearing inspection during next production window. Vibration pattern shows 87% similarity to previous bearing failure.</li>
            <li><strong>HIGH:</strong> Investigate steam system performance. Confirm Steam Trap ST-14 status and utility demand from Line 3 during B2407 heating period.</li>
            <li><strong>HIGH:</strong> Review Line 2 pump seal maintenance procedures and technician training. Temporal clustering of leakage observations suggests quality issue.</li>
            <li><strong>MEDIUM:</strong> Schedule controlled raw-material comparison trial: Apex Additives vs PrimeChem Industries under identical process conditions.</li>
          </ol>
        </div>

        {/* PLANTBRAIN Principle */}
        <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border text-xs text-gray-500 font-mono text-center">
          PLANTBRAIN SUPPORTS ENGINEERING DECISIONS. IT DOES NOT REPLACE ENGINEERING VERIFICATION.
        </div>

        {/* Footer */}
        <div className="border-t border-industrial-border pt-6 text-xs text-gray-600 font-mono">
          <p>Report Generated: {new Date().toLocaleString()}</p>
          <p>Data Source: PLANTBRAIN Operational Intelligence System</p>
          <p>Classification: Plant Operations Internal Use</p>
        </div>
      </div>

      {/* Additional Reports Available */}
      <div className="space-y-4">
        <h2 className="font-mono font-bold text-industrial-amber">ADDITIONAL REPORTS AVAILABLE</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button className="p-4 rounded border border-industrial-border bg-industrial-surface hover:bg-industrial-surfaceLight hover:border-industrial-amber transition text-left">
            <div className="font-mono font-bold text-industrial-amber mb-1">Equipment Health Report</div>
            <div className="text-xs text-gray-500">Detailed equipment status and maintenance recommendations</div>
          </button>
          <button className="p-4 rounded border border-industrial-border bg-industrial-surface hover:bg-industrial-surfaceLight hover:border-industrial-amber transition text-left">
            <div className="font-mono font-bold text-industrial-amber mb-1">Quality Performance Report</div>
            <div className="text-xs text-gray-500">Batch deviation analysis and supplier quality metrics</div>
          </button>
          <button className="p-4 rounded border border-industrial-border bg-industrial-surface hover:bg-industrial-surfaceLight hover:border-industrial-amber transition text-left">
            <div className="font-mono font-bold text-industrial-amber mb-1">Supply Chain Risk Assessment</div>
            <div className="text-xs text-gray-500">Material inventory projections and supplier performance</div>
          </button>
          <button className="p-4 rounded border border-industrial-border bg-industrial-surface hover:bg-industrial-surfaceLight hover:border-industrial-amber transition text-left">
            <div className="font-mono font-bold text-industrial-amber mb-1">Safety Observations Summary</div>
            <div className="text-xs text-gray-500">EHS metrics and incident trend analysis</div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reports;
