import React, { useState } from 'react';
import { 
  Wrench, AlertTriangle, Clock, ChevronRight, Save, X
} from 'lucide-react';
import { StorageService } from '../store';
import { WorkOrder } from '../types';

interface MaintenanceIntelligenceProps {
  onNavigate: (page: string, params?: any) => void;
}

const STATUS_PIPELINE: Array<'OPEN' | 'ASSIGNED' | 'IN PROGRESS' | 'WAITING FOR PART' | 'COMPLETED' | 'VERIFIED'> = ['OPEN', 'ASSIGNED', 'IN PROGRESS', 'WAITING FOR PART', 'COMPLETED', 'VERIFIED'];

export const MaintenanceIntelligence: React.FC<MaintenanceIntelligenceProps> = ({ onNavigate }) => {
  const [selectedWO, setSelectedWO] = useState<string>('wo-1'); // WO-24071
  const [completionForm, setCompletionForm] = useState<any>(null);
  const [showMemoryDialog, setShowMemoryDialog] = useState(false);

  const workOrders = StorageService.state.workOrders;
  const equipment = StorageService.state.equipment;

  const selectedWorkOrder = workOrders.find((wo: any) => wo.id === selectedWO);

  const equipmentNeedingAttention = equipment.filter((eq: any) => 
    eq.status === 'ATTENTION' || eq.status === 'ELEVATED RISK'
  );

  const openWorkOrders = workOrders.filter((wo: any) => 
    wo.status !== 'VERIFIED' && wo.status !== 'COMPLETED'
  );

  const overdueWorkOrders = workOrders.filter((wo: any) => 
    new Date(wo.createdDate) < new Date(Date.now() - 14 * 24 * 60 * 60 * 1000) && wo.status !== 'COMPLETED'
  );

  const handleStatusAdvance = () => {
    if (selectedWorkOrder) {
      const currentIndex = STATUS_PIPELINE.indexOf(selectedWorkOrder.status);
      if (currentIndex < STATUS_PIPELINE.length - 1) {
        const nextStatus = STATUS_PIPELINE[currentIndex + 1] as WorkOrder['status'];
        StorageService.updateWorkOrderStatus(selectedWO, nextStatus);
        // Refresh
        setSelectedWO(selectedWO);
      }
    }
  };

  const handleCompleteWorkOrder = () => {
    if (selectedWorkOrder && completionForm) {
      StorageService.updateWorkOrderStatus(selectedWO, 'COMPLETED');
      setCompletionForm(null);
      setShowMemoryDialog(true);
    }
  };

  const handleSaveToMemory = () => {
    if (selectedWorkOrder && completionForm) {
      StorageService.addMemoryEntry({
        entityTag: selectedWorkOrder.equipmentTag,
        symptom: `${selectedWorkOrder.code} - ${selectedWorkOrder.title}`,
        operatingCondition: 'Process operations',
        confirmedRootCause: completionForm.rootCause,
        actionTaken: 'Work order completion',
        resultFeedback: 'Task completed and verified',
        verifiedBy: 'Maintenance Engineer',
        isVerified: true
      });
      setShowMemoryDialog(false);
      setSelectedWO(selectedWO); // Reset
    }
  };

  return (
    <div className="space-y-6">
      
      <h1 className="text-2xl font-mono font-bold text-industrial-text">MAINTENANCE INTELLIGENCE</h1>

      {/* Equipment Requiring Attention */}
      <div className="bg-industrial-surface border border-industrial-border rounded p-6">
        <h2 className="font-mono font-bold text-industrial-amber mb-4 flex items-center space-x-2">
          <AlertTriangle size={18} />
          <span>EQUIPMENT REQUIRING ATTENTION</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {equipmentNeedingAttention.map(eq => (
            <button
              key={eq.id}
              onClick={() => onNavigate('equipment', eq.id)}
              className="p-4 rounded border-2 border-industrial-amber bg-industrial-amber/10 hover:bg-industrial-amber/20 transition text-left"
            >
              <div className="font-mono font-bold text-industrial-amber">{eq.tag}</div>
              <div className="text-sm text-gray-300 mt-1">{eq.name}</div>
              <div className="text-xs text-gray-500 mt-2">Health: <span className="font-mono">{eq.healthScore}/100</span></div>
            </button>
          ))}
        </div>
      </div>

      {/* Overdue Preventive Maintenance */}
      {overdueWorkOrders.length > 0 && (
        <div className="bg-industrial-surface border border-industrial-red/50 rounded p-6">
          <h2 className="font-mono font-bold text-industrial-red mb-4 flex items-center space-x-2">
            <Clock size={18} />
            <span>OVERDUE PREVENTIVE MAINTENANCE</span>
          </h2>
          <div className="space-y-3">
            {overdueWorkOrders.slice(0, 3).map((wo: any) => (
              <div key={wo.id} className="bg-industrial-surfaceLight p-3 rounded border border-industrial-border text-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-mono font-bold text-industrial-red">{wo.code}</div>
                    <div className="text-gray-400">{wo.title}</div>
                  </div>
                  <button 
                    onClick={() => setSelectedWO(wo.id)}
                    className="text-industrial-amber text-xs hover:underline"
                  >
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Open Work Orders Table */}
      <div className="bg-industrial-surface border border-industrial-border rounded p-6">
        <h2 className="font-mono font-bold text-industrial-amber mb-4 flex items-center space-x-2">
          <Wrench size={18} />
          <span>OPEN WORK ORDERS</span>
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-industrial-border">
                <th className="text-left py-3 px-3 font-mono text-gray-500">WO</th>
                <th className="text-left py-3 px-3 font-mono text-gray-500">Equipment</th>
                <th className="text-left py-3 px-3 font-mono text-gray-500">Issue</th>
                <th className="text-left py-3 px-3 font-mono text-gray-500">Status</th>
                <th className="text-left py-3 px-3 font-mono text-gray-500">Priority</th>
                <th className="text-left py-3 px-3 font-mono text-gray-500">Assigned</th>
              </tr>
            </thead>
            <tbody>
              {openWorkOrders.map(wo => (
                <tr 
                  key={wo.id} 
                  onClick={() => setSelectedWO(wo.id)}
                  className={`border-b border-industrial-border/50 hover:bg-industrial-surfaceLight transition cursor-pointer ${wo.id === selectedWO ? 'bg-industrial-surfaceLight' : ''}`}
                >
                  <td className="py-3 px-3 font-mono font-bold text-industrial-amber">{wo.code}</td>
                  <td className="py-3 px-3 text-gray-300">{wo.equipmentTag}</td>
                  <td className="py-3 px-3 text-gray-300">{wo.title}</td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-1 rounded text-xs font-mono ${
                      wo.status === 'IN PROGRESS' ? 'bg-industrial-cyan/20 text-industrial-cyan' :
                      wo.status === 'OPEN' ? 'bg-gray-500/20 text-gray-300' :
                      'bg-industrial-amber/20 text-industrial-amber'
                    }`}>
                      {wo.status}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-1 rounded text-xs font-mono ${
                      wo.priority === 'HIGH' ? 'bg-industrial-red/20 text-industrial-red' :
                      wo.priority === 'MEDIUM' ? 'bg-industrial-amber/20 text-industrial-amber' :
                      'bg-industrial-green/20 text-industrial-green'
                    }`}>
                      {wo.priority}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-gray-300">{wo.assignedTo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Work Order Detail */}
      {selectedWorkOrder && (
        <div className="bg-industrial-surface border border-industrial-border rounded p-6 space-y-6">
          
          {/* Header */}
          <div className="border-b border-industrial-border pb-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-2xl font-mono font-bold text-industrial-amber">{selectedWorkOrder.code}</h2>
                <p className="text-gray-300 mt-2">{selectedWorkOrder.title}</p>
              </div>
              <div className="text-right">
                <div className={`inline-block px-3 py-1 rounded text-xs font-mono font-bold ${
                  selectedWorkOrder.priority === 'HIGH' ? 'bg-industrial-red/20 text-industrial-red border border-industrial-red' :
                  'bg-industrial-amber/20 text-industrial-amber border border-industrial-amber'
                }`}>
                  {selectedWorkOrder.priority} PRIORITY
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4 text-xs">
              <div className="bg-industrial-surfaceLight p-3 rounded border border-industrial-border">
                <div className="text-gray-500 font-mono">Equipment</div>
                <div className="font-mono font-bold text-industrial-amber mt-1">{selectedWorkOrder.equipmentTag}</div>
              </div>
              <div className="bg-industrial-surfaceLight p-3 rounded border border-industrial-border">
                <div className="text-gray-500 font-mono">Assigned To</div>
                <div className="font-mono font-bold text-industrial-text mt-1">{selectedWorkOrder.assignedTo}</div>
              </div>
              <div className="bg-industrial-surfaceLight p-3 rounded border border-industrial-border">
                <div className="text-gray-500 font-mono">Created</div>
                <div className="font-mono font-bold text-industrial-text mt-1">{new Date(selectedWorkOrder.createdDate).toLocaleDateString()}</div>
              </div>
              <div className="bg-industrial-surfaceLight p-3 rounded border border-industrial-border">
                <div className="text-gray-500 font-mono">Status</div>
                <div className={`font-mono font-bold mt-1 ${
                  selectedWorkOrder.status === 'IN PROGRESS' ? 'text-industrial-cyan' :
                  selectedWorkOrder.status === 'COMPLETED' ? 'text-industrial-green' :
                  'text-industrial-amber'
                }`}>{selectedWorkOrder.status}</div>
              </div>
            </div>
          </div>

          {/* Status Pipeline */}
          <div>
            <h3 className="font-mono font-bold text-industrial-amber mb-4">STATUS PIPELINE</h3>
            <div className="flex items-center space-x-2 overflow-x-auto pb-4">
              {STATUS_PIPELINE.map((status, idx) => {
                const statusIndex = STATUS_PIPELINE.indexOf(selectedWorkOrder.status);
                const isPassed = idx <= statusIndex;
                return (
                  <div key={status} className="flex items-center space-x-2 flex-shrink-0">
                    <button
                      onClick={() => {
                        if (idx === statusIndex + 1 && selectedWorkOrder.status !== 'COMPLETED') {
                          handleStatusAdvance();
                        }
                      }}
                      disabled={idx > statusIndex + 1 || selectedWorkOrder.status === 'VERIFIED'}
                      className={`px-3 py-2 rounded font-mono text-xs font-bold transition ${
                        isPassed
                          ? 'bg-industrial-green/20 text-industrial-green border border-industrial-green'
                          : idx === statusIndex + 1
                          ? 'bg-industrial-amber/20 text-industrial-amber border border-industrial-amber hover:bg-industrial-amber/30 cursor-pointer'
                          : 'bg-industrial-surfaceLight text-gray-500 border border-industrial-border opacity-50 cursor-not-allowed'
                      }`}
                    >
                      {status}
                    </button>
                    {idx < STATUS_PIPELINE.length - 1 && (
                      <ChevronRight size={16} className={isPassed ? 'text-industrial-green' : 'text-gray-600'} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Work Order Description */}
          <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
            <h3 className="font-mono font-bold text-industrial-amber mb-2">WORK ORDER DETAILS</h3>
            <p className="text-sm text-gray-300 leading-relaxed">{selectedWorkOrder.description}</p>
          </div>

          {/* Completion Form (only when status is IN PROGRESS) */}
          {selectedWorkOrder.status === 'COMPLETED' && !completionForm && (
            <button
              onClick={() => setCompletionForm({})}
              className="w-full px-4 py-3 bg-industrial-amber/20 border border-industrial-amber text-industrial-amber font-mono font-bold rounded hover:bg-industrial-amber/30 transition"
            >
              MARK AS VERIFIED & SAVE TO PLANT MEMORY
            </button>
          )}

          {completionForm !== null && (
            <div className="bg-industrial-surfaceLight border border-industrial-border rounded p-6 space-y-4">
              <h3 className="font-mono font-bold text-industrial-amber">WORK ORDER COMPLETION</h3>
              
              <div>
                <label className="block text-xs font-mono text-gray-500 mb-2">Confirmed Root Cause</label>
                <input
                  type="text"
                  placeholder="Describe the confirmed root cause"
                  value={completionForm.rootCause || ''}
                  onChange={(e) => setCompletionForm({...completionForm, rootCause: e.target.value})}
                  className="w-full bg-industrial-surface border border-industrial-border rounded px-3 py-2 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-industrial-amber"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-500 mb-2">Evidence / Observations</label>
                <textarea
                  placeholder="Document evidence that confirms the root cause"
                  value={completionForm.evidence || ''}
                  onChange={(e) => setCompletionForm({...completionForm, evidence: e.target.value})}
                  rows={3}
                  className="w-full bg-industrial-surface border border-industrial-border rounded px-3 py-2 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-industrial-amber"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-500 mb-2">Action Taken</label>
                <input
                  type="text"
                  placeholder="Describe the corrective action"
                  value={completionForm.action || ''}
                  onChange={(e) => setCompletionForm({...completionForm, action: e.target.value})}
                  className="w-full bg-industrial-surface border border-industrial-border rounded px-3 py-2 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-industrial-amber"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-gray-500 mb-2">Parts Replaced</label>
                  <input
                    type="text"
                    placeholder="e.g. Drive-end bearing"
                    value={completionForm.parts || ''}
                    onChange={(e) => setCompletionForm({...completionForm, parts: e.target.value})}
                    className="w-full bg-industrial-surface border border-industrial-border rounded px-3 py-2 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-industrial-amber"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-gray-500 mb-2">Downtime (hours)</label>
                  <input
                    type="number"
                    placeholder="2.5"
                    value={completionForm.downtime || ''}
                    onChange={(e) => setCompletionForm({...completionForm, downtime: e.target.value})}
                    className="w-full bg-industrial-surface border border-industrial-border rounded px-3 py-2 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-industrial-amber"
                  />
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={handleCompleteWorkOrder}
                  className="flex-1 px-4 py-2 bg-industrial-amber text-industrial-bg font-mono font-bold rounded hover:bg-industrial-amber/90 transition text-sm flex items-center justify-center space-x-2"
                >
                  <Save size={16} />
                  <span>SAVE TO PLANT MEMORY</span>
                </button>
                <button
                  onClick={() => setCompletionForm(null)}
                  className="px-4 py-2 bg-industrial-surfaceLight border border-industrial-border text-gray-300 rounded hover:bg-industrial-surface transition"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Save to Memory Dialog */}
          {showMemoryDialog && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
              <div className="bg-industrial-surface border border-industrial-border rounded p-6 max-w-md">
                <h3 className="font-mono font-bold text-industrial-amber mb-4">SAVE VERIFIED LEARNING</h3>
                <p className="text-sm text-gray-300 mb-6">
                  Do you want to save this verified work order learning to PLANTBRAIN's Plant Memory? This will help future investigations when similar equipment patterns are detected.
                </p>
                <div className="flex space-x-3">
                  <button
                    onClick={handleSaveToMemory}
                    className="flex-1 px-4 py-2 bg-industrial-amber text-industrial-bg font-mono font-bold rounded hover:bg-industrial-amber/90 transition text-sm"
                  >
                    YES, SAVE
                  </button>
                  <button
                    onClick={() => setShowMemoryDialog(false)}
                    className="px-4 py-2 bg-industrial-surfaceLight border border-industrial-border text-gray-300 rounded hover:bg-industrial-surface transition text-sm"
                  >
                    SKIP
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MaintenanceIntelligence;
