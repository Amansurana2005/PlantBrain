import React, { useState, useEffect } from 'react';
import { 
  Clock, CheckCircle, Edit2, Lock, Save, AlertTriangle
} from 'lucide-react';
import { StorageService } from '../store';

interface ShiftHandoverProps {
  onNavigate: (page: string, params?: any) => void;
}

export const ShiftHandover: React.FC<ShiftHandoverProps> = ({ onNavigate }) => {
  const [handover, setHandover] = useState(StorageService.state.shiftHandover);
  const [editing, setEditing] = useState(false);
  const [editNotes, setEditNotes] = useState('');

  useEffect(() => {
    const unsub = StorageService.subscribe(() => {
      setHandover(StorageService.state.shiftHandover);
    });
    return unsub;
  }, []);

  const handleEdit = () => {
    setEditNotes(handover.engineerNotes);
    setEditing(true);
  };

  const handleSaveNotes = () => {
    StorageService.updateShiftHandover({ engineerNotes: editNotes });
    setEditing(false);
  };

  const handleApprove = () => {
    StorageService.approveShiftHandover('Rahul Sharma (Shift A Supervisor)');
  };

  return (
    <div className="space-y-6">
      
      <h1 className="text-2xl font-mono font-bold text-industrial-text">SHIFT HANDOVER</h1>

      {/* Status Banner */}
      <div className={`border-2 rounded p-4 flex items-center space-x-3 ${
        handover.status === 'APPROVED' ? 'border-industrial-green bg-industrial-green/10' : 
        handover.status === 'LOCKED' ? 'border-industrial-cyan bg-industrial-cyan/10' :
        'border-industrial-amber bg-industrial-amber/10'
      }`}>
        {handover.status === 'APPROVED' ? <CheckCircle className="text-industrial-green" size={24} /> :
         handover.status === 'LOCKED' ? <Lock className="text-industrial-cyan" size={24} /> :
         <Clock className="text-industrial-amber" size={24} />}
        <div>
          <div className="font-mono font-bold uppercase text-sm">
            STATUS: {handover.status}
          </div>
          <div className="text-xs text-gray-500 font-mono mt-0.5">
            {handover.status === 'DRAFT' ? 'Pending review and approval by incoming shift supervisor' :
             handover.status === 'APPROVED' ? `Approved by ${handover.approvedBy} at ${new Date(handover.approvedAt || '').toLocaleString()}` :
             'Handover locked. Amendments tracked in audit log.'}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Main Handover Content */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Shift Header */}
          <div className="bg-industrial-surface border border-industrial-border rounded p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <div className="text-xs font-mono text-gray-600">Shift</div>
                <div className="font-mono font-bold text-industrial-amber text-lg">{handover.shift}</div>
              </div>
              <div>
                <div className="text-xs font-mono text-gray-600">Date</div>
                <div className="font-mono font-bold text-gray-300 text-lg">{handover.date}</div>
              </div>
              <div>
                <div className="text-xs font-mono text-gray-600">Start</div>
                <div className="font-mono font-bold text-gray-300">{handover.startTime}</div>
              </div>
              <div>
                <div className="text-xs font-mono text-gray-600">End</div>
                <div className="font-mono font-bold text-gray-300">{handover.endTime}</div>
              </div>
            </div>
          </div>

          {/* Production Summary */}
          <div className="bg-industrial-surface border border-industrial-border rounded p-6">
            <h2 className="font-mono font-bold text-industrial-amber mb-4">PRODUCTION</h2>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
                <div className="text-xs font-mono text-gray-600">Achieved</div>
                <div className="text-2xl font-mono font-bold text-gray-200">{handover.production.achieved} MT</div>
              </div>
              <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
                <div className="text-xs font-mono text-gray-600">Target</div>
                <div className="text-2xl font-mono font-bold text-gray-200">{handover.production.target} MT</div>
              </div>
              <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
                <div className="text-xs font-mono text-gray-600">Loss</div>
                <div className="text-2xl font-mono font-bold text-industrial-red">{handover.production.loss} MT</div>
              </div>
            </div>

            <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
              <h3 className="font-mono font-bold text-industrial-amber mb-2 text-sm">PRIMARY PRODUCTION LOSS</h3>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div><span className="text-gray-600">Line:</span> <span className="font-mono text-gray-300">{handover.primaryLoss.line}</span></div>
                <div><span className="text-gray-600">Downtime:</span> <span className="font-mono text-gray-300">{handover.primaryLoss.downtime} min</span></div>
                <div><span className="text-gray-600">Equipment:</span> <span className="font-mono text-industrial-amber">{handover.primaryLoss.equipment}</span></div>
                <div><span className="text-gray-600">Restart:</span> <span className="font-mono text-gray-300">{handover.primaryLoss.restartTime}</span></div>
                <div className="col-span-2"><span className="text-gray-600">Event:</span> <span className="text-gray-300">{handover.primaryLoss.event}</span></div>
              </div>
            </div>
          </div>

          {/* Safety & Inventory */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-industrial-surface border border-industrial-border rounded p-6">
              <h2 className="font-mono font-bold text-industrial-amber mb-3 flex items-center space-x-2">
                <AlertTriangle size={16} />
                <span>SAFETY</span>
              </h2>
              <p className="text-sm text-gray-300">{handover.safetyNotes}</p>
            </div>
            <div className="bg-industrial-surface border border-industrial-border rounded p-6">
              <h2 className="font-mono font-bold text-industrial-amber mb-3">INVENTORY</h2>
              <p className="text-sm text-gray-300">{handover.inventoryNotes}</p>
            </div>
          </div>

          {/* Next Shift Priorities */}
          <div className="bg-industrial-surface border border-industrial-border rounded p-6">
            <h2 className="font-mono font-bold text-industrial-amber mb-4">NEXT SHIFT PRIORITIES</h2>
            <ol className="space-y-3">
              {handover.priorities.map((p, idx) => (
                <li key={idx} className="flex items-start space-x-3 text-sm">
                  <span className="h-5 w-5 bg-industrial-amber/20 text-industrial-amber border border-industrial-amber/30 rounded flex items-center justify-center font-mono font-bold text-xs flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="text-gray-300">{p}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Engineer Notes */}
          <div className="bg-industrial-surface border border-industrial-border rounded p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-mono font-bold text-industrial-amber">ENGINEER NOTES</h2>
              {handover.status === 'DRAFT' && !editing && (
                <button onClick={handleEdit} className="text-xs text-industrial-amber hover:underline flex items-center space-x-1">
                  <Edit2 size={14} />
                  <span>Edit</span>
                </button>
              )}
            </div>
            
            {editing ? (
              <div className="space-y-3">
                <textarea
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  rows={4}
                  className="w-full bg-industrial-surfaceLight border border-industrial-border rounded px-3 py-2 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-industrial-amber"
                  placeholder="Add shift engineer notes..."
                />
                <div className="flex space-x-3">
                  <button
                    onClick={handleSaveNotes}
                    className="px-4 py-2 bg-industrial-amber text-industrial-bg font-mono font-bold rounded hover:bg-industrial-amber/90 transition text-xs flex items-center space-x-2"
                  >
                    <Save size={14} />
                    <span>SAVE</span>
                  </button>
                  <button
                    onClick={() => setEditing(false)}
                    className="px-4 py-2 bg-industrial-surfaceLight border border-industrial-border text-gray-300 rounded hover:bg-industrial-surface transition text-xs"
                  >
                    CANCEL
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-300">{handover.engineerNotes || 'No notes added.'}</p>
            )}
          </div>
        </div>

        {/* Right Panel: Actions */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-industrial-surface border border-industrial-border rounded p-6">
            <h2 className="font-mono font-bold text-industrial-amber mb-4">ACTIONS</h2>
            
            <div className="space-y-3">
              <button
                onClick={() => onNavigate('reports')}
                className="w-full px-4 py-3 bg-industrial-surfaceLight border border-industrial-border text-gray-300 rounded hover:bg-industrial-surfaceLighter transition text-xs font-mono font-bold"
              >
                GENERATE HANDOVER PDF
              </button>

              {handover.status === 'DRAFT' && (
                <button
                  onClick={handleApprove}
                  className="w-full px-4 py-3 bg-industrial-green/20 border border-industrial-green text-industrial-green rounded hover:bg-industrial-green/30 transition text-xs font-mono font-bold"
                >
                  APPROVE HANDOVER
                </button>
              )}

              <button
                onClick={() => onNavigate('timeline')}
                className="w-full px-4 py-3 bg-industrial-surfaceLight border border-industrial-border text-gray-300 rounded hover:bg-industrial-surfaceLighter transition text-xs font-mono"
              >
                OPEN PLANT TIMELINE
              </button>
            </div>
          </div>

          <div className="bg-industrial-surface border border-industrial-border rounded p-6">
            <h2 className="font-mono font-bold text-industrial-amber mb-3">HANDOVER INFO</h2>
            <div className="text-xs space-y-2 text-gray-500">
              <div><span className="text-gray-600">Created by:</span> <span className="text-gray-300">{handover.createdBy}</span></div>
              <div><span className="text-gray-600">Pending Action:</span> <span className="text-gray-300">{handover.pendingAction}</span></div>
              {handover.approvedBy && (
                <div><span className="text-gray-600">Approved by:</span> <span className="text-gray-300">{handover.approvedBy}</span></div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShiftHandover;