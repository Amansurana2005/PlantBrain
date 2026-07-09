import React, { useState, useEffect } from 'react';
import { 
  Settings, Users, Shield, Clock, RefreshCw, 
  CheckCircle, AlertTriangle
} from 'lucide-react';
import { StorageService } from '../store';
import { AuditLogEntry } from '../types';

interface AdministrationProps {
  onNavigate: (page: string, params?: any) => void;
}

export const Administration: React.FC<AdministrationProps> = ({ onNavigate }) => {
  const [auditLog, setAuditLog] = useState<AuditLogEntry[]>([]);

  useEffect(() => {
    setAuditLog(StorageService.state.auditLog);
    const unsub = StorageService.subscribe(() => {
      setAuditLog(StorageService.state.auditLog);
    });
    return unsub;
  }, []);

  const roles = [
    { role: 'CEO / Executive', users: 1, permissions: 'Full access - all modules' },
    { role: 'Plant Manager', users: 2, permissions: 'Operations, maintenance, safety' },
    { role: 'Production Engineer', users: 4, permissions: 'Production, batch analysis' },
    { role: 'Maintenance Engineer', users: 3, permissions: 'Equipment, work orders' },
    { role: 'EHS Manager', users: 2, permissions: 'Safety, incident management' },
    { role: 'Quality Manager', users: 2, permissions: 'Quality, supplier COA' },
    { role: 'Supply Chain Manager', users: 2, permissions: 'Inventory, suppliers' },
    { role: 'Shift Engineer', users: 4, permissions: 'Timeline, handover' },
    { role: 'Operator', users: 8, permissions: 'Observation reporting, SOP access' },
    { role: 'System Administrator', users: 1, permissions: 'All system configuration' }
  ];

  const plantConfig = {
    name: 'Nashik Specialty Chemicals Plant',
    code: 'NSC-01',
    location: 'Nashik, Maharashtra, India',
    timezone: 'Asia/Kolkata (UTC+5:30)',
    dataSources: 5,
    documentsIndexed: 48,
    equipmentRegistered: 10,
    lastFullSync: new Date().toLocaleString()
  };

  return (
    <div className="space-y-6">
      
      <h1 className="text-2xl font-mono font-bold text-industrial-text">ADMINISTRATION</h1>

      {/* Plant Configuration */}
      <div className="bg-industrial-surface border border-industrial-border rounded p-6">
        <h2 className="font-mono font-bold text-industrial-amber mb-4 flex items-center space-x-2">
          <Settings size={18} />
          <span>PLANT CONFIGURATION</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
            <div className="text-xs font-mono text-gray-600">Plant Name</div>
            <div className="font-mono font-bold text-gray-200 mt-1">{plantConfig.name}</div>
          </div>
          <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
            <div className="text-xs font-mono text-gray-600">Code</div>
            <div className="font-mono font-bold text-industrial-amber mt-1">{plantConfig.code}</div>
          </div>
          <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
            <div className="text-xs font-mono text-gray-600">Location</div>
            <div className="font-mono font-bold text-gray-200 mt-1">{plantConfig.location}</div>
          </div>
          <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
            <div className="text-xs font-mono text-gray-600">Timezone</div>
            <div className="font-mono font-bold text-gray-200 mt-1">{plantConfig.timezone}</div>
          </div>
          <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
            <div className="text-xs font-mono text-gray-600">Data Sources</div>
            <div className="font-mono font-bold text-gray-200 mt-1">{plantConfig.dataSources}</div>
          </div>
          <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
            <div className="text-xs font-mono text-gray-600">Documents Indexed</div>
            <div className="font-mono font-bold text-gray-200 mt-1">{plantConfig.documentsIndexed}</div>
          </div>
          <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
            <div className="text-xs font-mono text-gray-600">Equipment Registered</div>
            <div className="font-mono font-bold text-gray-200 mt-1">{plantConfig.equipmentRegistered}</div>
          </div>
          <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
            <div className="text-xs font-mono text-gray-600">Last Full Sync</div>
            <div className="font-mono font-bold text-gray-200 mt-1 text-xs">{plantConfig.lastFullSync}</div>
          </div>
        </div>
      </div>

      {/* Role-Based Access Control */}
      <div className="bg-industrial-surface border border-industrial-border rounded p-6">
        <h2 className="font-mono font-bold text-industrial-amber mb-4 flex items-center space-x-2">
          <Users size={18} />
          <span>ROLES & PERMISSIONS</span>
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-industrial-border">
                <th className="text-left py-3 px-3 font-mono text-gray-500">Role</th>
                <th className="text-left py-3 px-3 font-mono text-gray-500">Users</th>
                <th className="text-left py-3 px-3 font-mono text-gray-500">Permissions</th>
                <th className="text-left py-3 px-3 font-mono text-gray-500">Status</th>
              </tr>
            </thead>
            <tbody>
              {roles.map((r, idx) => (
                <tr key={idx} className="border-b border-industrial-border/50 hover:bg-industrial-surfaceLight">
                  <td className="py-3 px-3 font-mono font-bold text-gray-300">{r.role}</td>
                  <td className="py-3 px-3 text-gray-400">{r.users}</td>
                  <td className="py-3 px-3 text-gray-400">{r.permissions}</td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-1 rounded bg-industrial-green/10 text-industrial-green border border-industrial-green/30 text-[9px] font-mono font-bold">
                      ACTIVE
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Audit Log */}
      <div className="bg-industrial-surface border border-industrial-border rounded p-6">
        <h2 className="font-mono font-bold text-industrial-amber mb-4 flex items-center space-x-2">
          <Clock size={18} />
          <span>AUDIT LOG</span>
        </h2>

        <div className="space-y-2">
          {auditLog.map((entry) => (
            <div key={entry.id} className="flex items-start space-x-3 text-xs p-3 bg-industrial-surfaceLight rounded border border-industrial-border">
              <div className="flex-shrink-0 mt-0.5">
                <Clock size={14} className="text-gray-500" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-gray-300">{entry.action}</span>
                  <span className="text-gray-500 font-mono">{new Date(entry.timestamp).toLocaleTimeString()}</span>
                </div>
                <p className="text-gray-500 mt-1">{entry.details}</p>
                <div className="text-[10px] text-gray-600 mt-1">
                  <span className="font-mono">{entry.user}</span>
                  {entry.entityType && <span> • {entry.entityType}: {entry.entityId}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Administration;