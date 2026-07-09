import React from 'react';
import { 
  Cpu, Database, FileSpreadsheet, FileText, 
  MessageSquare, CheckCircle, AlertTriangle, Clock, Wifi
} from 'lucide-react';

interface IntegrationsProps {
  onNavigate: (page: string, params?: any) => void;
}

export const Integrations: React.FC<IntegrationsProps> = ({ onNavigate }) => {
  void onNavigate;
  const integrationGroups = [
    {
      title: 'INDUSTRIAL DATA',
      description: 'Real-time process data connections',
      items: [
        { icon: <Wifi size={16} />, name: 'OPC UA', status: 'CONNECTED', detail: '124 tags • Last sync: 8 seconds ago' },
        { icon: <Wifi size={16} />, name: 'MQTT', status: 'CONNECTED', detail: '48 topics • Last sync: 12 seconds ago' },
        { icon: <Wifi size={16} />, name: 'Modbus TCP', status: 'ACTION REQUIRED', detail: 'Connection timeout. Check firewall rules.' },
        { icon: <Cpu size={16} />, name: 'SCADA Historian', status: 'CONNECTED', detail: '30-day archive • Sync: 2 minutes ago' },
        { icon: <FileSpreadsheet size={16} />, name: 'CSV Import', status: 'CONNECTED', detail: 'Production_July_2026.xlsx indexed' }
      ]
    },
    {
      title: 'BUSINESS SYSTEMS',
      description: 'ERP and enterprise software connections',
      items: [
        { icon: <Database size={16} />, name: 'ERP', status: 'CONNECTED', detail: 'Inventory • Purchase Orders • Suppliers' },
        { icon: <Database size={16} />, name: 'SAP', status: 'NOT CONNECTED', detail: 'Integration requires SAP PI configuration' },
        { icon: <Database size={16} />, name: 'Tally', status: 'CONNECTED', detail: 'Financial data • Vendor records' },
        { icon: <Cpu size={16} />, name: 'Custom REST API', status: 'CONNECTED', detail: 'Production API v2.4.1' }
      ]
    },
    {
      title: 'DATA FILES',
      description: 'Flat file and document data sources',
      items: [
        { icon: <FileSpreadsheet size={16} />, name: 'Excel', status: 'SYNCED', detail: 'Production logs • Quality records' },
        { icon: <FileText size={16} />, name: 'CSV', status: 'SYNCED', detail: 'Batch data • Sensor calibration logs' }
      ]
    },
    {
      title: 'DOCUMENTS',
      description: 'Document management system connections',
      items: [
        { icon: <FileText size={16} />, name: 'PDF', status: 'INDEXED', detail: 'SOPs • Manuals • Safety procedures' },
        { icon: <FileText size={16} />, name: 'DOCX', status: 'INDEXED', detail: 'Shift reports • Incident investigations' }
      ]
    },
    {
      title: 'COMMUNICATION',
      description: 'Notifications and messaging integrations',
      items: [
        { icon: <MessageSquare size={16} />, name: 'Email', status: 'CONNECTED', detail: 'Alert notifications • Daily reports' },
        { icon: <MessageSquare size={16} />, name: 'Microsoft Teams', status: 'NOT CONNECTED', detail: 'Webhook URL not configured' }
      ]
    }
  ];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'CONNECTED': return 'bg-industrial-green/10 text-industrial-green border border-industrial-green/30';
      case 'SYNCED': return 'bg-industrial-cyan/10 text-industrial-cyan border border-industrial-cyan/30';
      case 'INDEXED': return 'bg-industrial-amber/10 text-industrial-amber border border-industrial-amber/30';
      case 'ACTION REQUIRED': return 'bg-industrial-amber/10 text-industrial-amber border border-industrial-amber/30 animate-pulse';
      case 'NOT CONNECTED': return 'bg-industrial-red/10 text-industrial-red border border-industrial-red/30';
      default: return 'bg-gray-500/10 text-gray-500 border border-gray-500/30';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'CONNECTED': return <CheckCircle size={12} />;
      case 'SYNCED': return <CheckCircle size={12} />;
      case 'INDEXED': return <Clock size={12} />;
      case 'ACTION REQUIRED': return <AlertTriangle size={12} />;
      case 'NOT CONNECTED': return <AlertTriangle size={12} />;
      default: return <AlertTriangle size={12} />;
    }
  };

  return (
    <div className="space-y-6">
      
      <h1 className="text-2xl font-mono font-bold text-industrial-text">INTEGRATIONS</h1>
      <p className="text-sm text-gray-500 -mt-4">Data source connections to PLANTBRAIN operational intelligence</p>

      <div className="space-y-8">
        {integrationGroups.map((group, gIdx) => (
          <div key={gIdx} className="bg-industrial-surface border border-industrial-border rounded p-6">
            <div className="mb-4">
              <h2 className="font-mono font-bold text-industrial-amber text-lg">{group.title}</h2>
              <p className="text-xs text-gray-500 mt-1">{group.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {group.items.map((item, idx) => (
                <div key={idx} className="bg-industrial-surfaceLight border border-industrial-border rounded p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-400">{item.icon}</span>
                      <h3 className="font-mono font-bold text-gray-300 text-sm">{item.name}</h3>
                    </div>
                    <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded text-[9px] font-mono font-bold ${getStatusStyle(item.status)}`}>
                      {getStatusIcon(item.status)}
                      <span>{item.status}</span>
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Integrations;
