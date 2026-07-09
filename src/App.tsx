import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronLeft, ChevronRight, Bell, User, Search, LogOut,
  Zap, Brain, Clock, Activity, Gauge, Box, Wrench, Shield, Beaker, Truck, Database, FileText, BarChart3, Settings, ClipboardList, Wifi
} from 'lucide-react';
import {
  Equipment, Batch, Material, Supplier, WorkOrder, Document as PlantDocument
} from './types';
import { LandingPage } from './pages/LandingPage';
import { CommandCentre } from './pages/CommandCentre';
import { PlantCopilot } from './pages/PlantCopilot';
import { PlantTimeline } from './pages/PlantTimeline';
import { LiveOperations } from './pages/LiveOperations';
import { ProductionIntelligence } from './pages/ProductionIntelligence';
import { EquipmentIntelligence } from './pages/EquipmentIntelligence';
import { MaintenanceIntelligence } from './pages/MaintenanceIntelligence';
import { SafetyIntelligence } from './pages/SafetyIntelligence';
import { QualityIntelligence } from './pages/QualityIntelligence';
import { SupplyChainIntelligence } from './pages/SupplyChainIntelligence';
import { PlantMemory } from './pages/PlantMemory';
import { DocumentIntelligence } from './pages/DocumentIntelligence';
import { PresentationMode } from './pages/PresentationMode';
import { Reports } from './pages/Reports';
import { ShiftHandover } from './pages/ShiftHandover';
import { Integrations } from './pages/Integrations';
import { Administration } from './pages/Administration';
import { StorageService } from './store';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  page: string;
}

const ROLES = [
  'CEO / Executive',
  'Plant Manager',
  'Production Engineer',
  'Maintenance Engineer',
  'EHS Manager',
  'Quality Manager',
  'Supply Chain Manager',
  'Shift Engineer'
];

const navItems: NavItem[] = [
  { id: 'command', label: 'COMMAND CENTRE', icon: <Zap size={18} />, page: 'command' },
  { id: 'copilot', label: 'PLANT COPILOT', icon: <Brain size={18} />, page: 'copilot' },
  { id: 'timeline', label: 'PLANT TIMELINE', icon: <Clock size={18} />, page: 'timeline' },
  { id: 'live', label: 'LIVE OPERATIONS', icon: <Activity size={18} />, page: 'live' },
  { id: 'production', label: 'PRODUCTION', icon: <Gauge size={18} />, page: 'production' },
  { id: 'equipment', label: 'EQUIPMENT', icon: <Box size={18} />, page: 'equipment' },
  { id: 'maintenance', label: 'MAINTENANCE', icon: <Wrench size={18} />, page: 'maintenance' },
  { id: 'safety', label: 'SAFETY', icon: <Shield size={18} />, page: 'safety' },
  { id: 'quality', label: 'QUALITY', icon: <Beaker size={18} />, page: 'quality' },
  { id: 'supply', label: 'SUPPLY CHAIN', icon: <Truck size={18} />, page: 'supply' },
  { id: 'handover', label: 'SHIFT HANDOVER', icon: <ClipboardList size={18} />, page: 'handover' },
  { id: 'memory', label: 'PLANT MEMORY', icon: <Database size={18} />, page: 'memory' },
  { id: 'docs', label: 'DOCUMENTS', icon: <FileText size={18} />, page: 'docs' },
  { id: 'integrations', label: 'INTEGRATIONS', icon: <Wifi size={18} />, page: 'integrations' },
  { id: 'reports', label: 'REPORTS', icon: <BarChart3 size={18} />, page: 'reports' },
  { id: 'admin', label: 'ADMINISTRATION', icon: <Settings size={18} />, page: 'admin' }
];

export const App: React.FC = () => {
  const [activePage, setActivePage] = useState<string>('landing');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [role, setRole] = useState<string>(ROLES[0]);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);
  const [commandSearch, setCommandSearch] = useState<string>('');
  const [notificationsOpen, setNotificationsOpen] = useState<boolean>(false);
  const [notificationList, setNotificationList] = useState(StorageService.state.notifications);
  const commandPaletteInputRef = useRef<HTMLInputElement>(null);

  // Handle Ctrl+K for command palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
      }
      if (e.key === 'Escape') {
        setCommandPaletteOpen(false);
        setNotificationsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [commandPaletteOpen]);

  useEffect(() => {
    const unsub = StorageService.subscribe(() => {
      setNotificationList(StorageService.state.notifications);
    });
    return unsub;
  }, []);

  const handleNavigate = (page: string, _params?: any) => {
    setActivePage(page);
    setCommandPaletteOpen(false);
    setNotificationsOpen(false);
  };

  const handleAcknowledgeNotification = (id: string) => {
    StorageService.acknowledgeNotification(id);
  };

  const unreadCount = notificationList.filter(n => !n.isRead).length;

  // Get searchable items from store
  const getSearchItems = () => {
    const items: Array<{ type: string; name: string; page: string; params?: string }> = [];

    StorageService.state.equipment.forEach((eq: Equipment) => {
      items.push({ type: 'Equipment', name: `${eq.tag} - ${eq.name}`, page: 'equipment', params: eq.id });
    });

    StorageService.state.batches.forEach((batch: Batch) => {
      items.push({ type: 'Batch', name: `${batch.code} - ${batch.productName}`, page: 'production', params: batch.id });
    });

    StorageService.state.materials.forEach((mat: Material) => {
      items.push({ type: 'Material', name: `${mat.code} - ${mat.name}`, page: 'supply' });
    });

    StorageService.state.suppliers.forEach((sup: Supplier) => {
      items.push({ type: 'Supplier', name: sup.name, page: 'supply' });
    });

    StorageService.state.workOrders.forEach((wo: WorkOrder) => {
      items.push({ type: 'Work Order', name: `${wo.code} - ${wo.title}`, page: 'maintenance', params: wo.id });
    });

    StorageService.state.documents.forEach((doc: PlantDocument) => {
      items.push({ type: 'Document', name: `${doc.code} - ${doc.title}`, page: 'docs', params: doc.id });
    });

    return items;
  };

  const allSearchItems = getSearchItems();
  const filteredItems = commandSearch.trim() === '' 
    ? allSearchItems.slice(0, 12)
    : allSearchItems.filter(item => 
        item.name.toLowerCase().includes(commandSearch.toLowerCase()) ||
        item.type.toLowerCase().includes(commandSearch.toLowerCase())
      ).slice(0, 12);

  const groupedItems = filteredItems.reduce((acc, item) => {
    if (!acc[item.type]) acc[item.type] = [];
    acc[item.type].push(item);
    return acc;
  }, {} as Record<string, typeof filteredItems>);

  // Render appropriate page
  const renderPage = () => {
    switch (activePage) {
      case 'landing':
        return <LandingPage onEnter={handleNavigate} />;
      case 'command':
        return <CommandCentre onNavigate={handleNavigate} role={role} />;
      case 'copilot':
        return <PlantCopilot onNavigate={handleNavigate} />;
      case 'timeline':
        return <PlantTimeline onNavigate={handleNavigate} />;
      case 'live':
        return <LiveOperations onNavigate={handleNavigate} />;
      case 'production':
        return <ProductionIntelligence />;
      case 'equipment':
        return <EquipmentIntelligence onNavigate={handleNavigate} />;
      case 'maintenance':
        return <MaintenanceIntelligence onNavigate={handleNavigate} />;
      case 'safety':
        return <SafetyIntelligence onNavigate={handleNavigate} />;
      case 'quality':
        return <QualityIntelligence onNavigate={handleNavigate} />;
      case 'supply':
        return <SupplyChainIntelligence onNavigate={handleNavigate} />;
      case 'handover':
        return <ShiftHandover onNavigate={handleNavigate} />;
      case 'memory':
        return <PlantMemory />;
      case 'docs':
        return <DocumentIntelligence />;
      case 'integrations':
        return <Integrations onNavigate={handleNavigate} />;
      case 'reports':
        return <Reports onNavigate={handleNavigate} />;
      case 'admin':
        return <Administration onNavigate={handleNavigate} />;
      case 'presentation':
        return <PresentationMode onNavigate={handleNavigate} />;
      default:
        return <CommandCentre onNavigate={handleNavigate} role={role} />;
    }
  };

  const handleLogout = () => {
    handleNavigate('landing');
  };

  // If presentation mode, render it full-screen without chrome
  if (activePage === 'presentation') {
    return renderPage();
  }

  // If landing page, render without shell
  if (activePage === 'landing') {
    return renderPage();
  }

  return (
    <div className="flex h-screen bg-industrial-bg text-industrial-text">
      
      {/* ===== SIDEBAR ===== */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-24'} bg-industrial-surface border-r border-industrial-border transition-all duration-300 flex flex-col overflow-hidden`}>
        
        {/* Logo / Brand */}
        <div className="p-4 border-b border-industrial-border flex items-center justify-between">
          <div className={`flex items-center space-x-2 ${!sidebarOpen && 'hidden'}`}>
            <div className="w-8 h-8 bg-industrial-amber rounded flex items-center justify-center">
              <div className="w-6 h-6 border-2 border-industrial-bg rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-industrial-amber rounded-full"></div>
              </div>
            </div>
            <div className="font-mono font-bold text-industrial-amber text-sm tracking-wider">PLANTBRAIN</div>
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1 hover:bg-industrial-surfaceLight rounded transition"
          >
            {sidebarOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 space-y-1 px-2">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => handleNavigate(item.page)}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded text-xs font-mono transition ${
                activePage === item.page
                  ? 'bg-industrial-amber/20 border-l-2 border-industrial-amber text-industrial-amber'
                  : 'text-gray-400 hover:bg-industrial-surfaceLight'
              }`}
              title={sidebarOpen ? '' : item.label}
            >
              <span className="flex-shrink-0">{item.icon}</span>
              {sidebarOpen && <span className="truncate">{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-industrial-border space-y-3">
          <div className={`text-xs font-mono text-gray-500 ${!sidebarOpen && 'hidden'}`}>
            <div>NSC-01</div>
            <div className="text-industrial-amber">{role}</div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center space-x-2 px-2 py-2 rounded text-xs text-gray-400 hover:text-gray-300 hover:bg-industrial-surfaceLight transition"
          >
            <LogOut size={16} />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </div>

      {/* ===== MAIN AREA ===== */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* HEADER */}
        <header className="bg-industrial-surface border-b border-industrial-border px-8 py-4 flex items-center justify-between h-20 flex-shrink-0">
          
          {/* Left: Plant Info */}
          <div className="flex items-center space-x-6">
            <div>
              <div className="font-mono font-bold text-sm text-industrial-text">Nashik Specialty Chemicals Plant</div>
              <div className="text-xs text-gray-500">NSC-01 • RUNNING • Last Update: 8 seconds ago</div>
            </div>
            <div className="border-l border-industrial-border pl-6 text-xs space-y-1">
              <div className="text-gray-400">Shift: <span className="text-industrial-text font-mono">SHIFT B</span></div>
              <div className="text-gray-400">Risks: <span className="text-industrial-amber font-mono font-bold">5</span></div>
            </div>
            <div className="border-l border-industrial-border pl-6 text-xs space-y-1">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-industrial-green rounded-full"></div>
                <span className="text-gray-400">Data: <span className="text-industrial-green font-mono">LIVE</span></span>
              </div>
              <div className="text-gray-400">Updated: <span className="text-industrial-text font-mono text-xs">8s ago</span></div>
            </div>
          </div>

          {/* Right: Controls */}
          <div className="flex items-center space-x-4">
            
            {/* Global Search */}
            <button
              onClick={() => setCommandPaletteOpen(true)}
              className="px-3 py-2 bg-industrial-surfaceLight hover:bg-industrial-surfaceLighter border border-industrial-border rounded flex items-center space-x-2 text-xs text-gray-400 hover:text-gray-300 transition group"
            >
              <Search size={14} />
              <span>Search... <span className="text-gray-600">Ctrl K</span></span>
            </button>

            {/* Role Switcher */}
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="px-3 py-2 bg-industrial-surfaceLight border border-industrial-border rounded text-xs text-gray-300 hover:text-industrial-text focus:outline-none focus:ring-2 focus:ring-industrial-amber transition cursor-pointer"
            >
              {ROLES.map(r => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>

            {/* Notifications */}
            <div className="relative">
              <button 
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="p-2 hover:bg-industrial-surfaceLight rounded relative transition group"
              >
                <Bell size={16} className="text-gray-400 group-hover:text-gray-300" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-industrial-amber rounded-full"></span>
                )}
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-industrial-surface border border-industrial-border rounded-lg shadow-2xl z-50">
                  <div className="p-3 border-b border-industrial-border">
                    <div className="font-mono font-bold text-industrial-amber text-xs">NOTIFICATIONS</div>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {notificationList.map(n => (
                      <div 
                        key={n.id} 
                        className={`p-3 border-b border-industrial-border/50 text-xs hover:bg-industrial-surfaceLight cursor-pointer ${!n.isRead ? 'bg-industrial-amber/5' : ''}`}
                        onClick={() => {
                          handleAcknowledgeNotification(n.id);
                          if (n.entityPage) handleNavigate(n.entityPage);
                        }}
                      >
                        <div className="flex items-start space-x-2">
                          <span className={`w-2 h-2 rounded-full mt-1 flex-shrink-0 ${
                            n.type === 'CRITICAL' ? 'bg-industrial-red' :
                            n.type === 'ATTENTION' ? 'bg-industrial-amber' :
                            'bg-industrial-cyan'
                          }`} />
                          <div>
                            <div className="font-bold text-gray-200">{n.title}</div>
                            <div className="text-gray-500 mt-0.5">{n.description}</div>
                            <div className="text-gray-600 mt-1">{new Date(n.timestamp).toLocaleTimeString()}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* User Profile */}
            <button className="p-2 hover:bg-industrial-surfaceLight rounded transition">
              <User size={16} className="text-gray-400 hover:text-gray-300" />
            </button>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 overflow-auto">
          <div className="p-8">
            {renderPage()}
          </div>
        </main>
      </div>

      {/* ===== COMMAND PALETTE MODAL ===== */}
      {commandPaletteOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-center pt-32"
          onClick={(e) => e.target === e.currentTarget && setCommandPaletteOpen(false)}
        >
          <div className="w-full max-w-2xl bg-industrial-surface border border-industrial-border rounded-lg shadow-2xl overflow-hidden">
            
            {/* Search Input */}
            <div className="border-b border-industrial-border p-4 flex items-center space-x-3">
              <Search size={18} className="text-industrial-amber flex-shrink-0" />
              <input
                ref={commandPaletteInputRef}
                type="text"
                placeholder="Search equipment, batches, materials, suppliers, work orders..."
                value={commandSearch}
                onChange={(e) => setCommandSearch(e.target.value)}
                className="flex-1 bg-transparent outline-none text-sm text-industrial-text placeholder-gray-500"
              />
              <span className="text-xs text-gray-500 font-mono">ESC</span>
            </div>

            {/* Results */}
            <div className="max-h-96 overflow-y-auto">
              {Object.entries(groupedItems).length === 0 ? (
                <div className="p-8 text-center text-gray-500 text-sm">
                  {commandSearch.trim() === '' ? 'Start typing to search...' : 'No results found'}
                </div>
              ) : (
                Object.entries(groupedItems).map(([type, items]) => (
                  <div key={type}>
                    <div className="px-4 py-2 text-xs font-mono text-gray-600 bg-industrial-surfaceLight border-t border-industrial-border">
                      {type}
                    </div>
                    {items.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleNavigate(item.page, item.params)}
                        className="w-full text-left px-4 py-3 hover:bg-industrial-surfaceLight transition border-b border-industrial-border/50 last:border-b-0 text-sm text-gray-300 hover:text-industrial-amber"
                      >
                        <div className="font-mono text-xs text-industrial-amber">{item.name}</div>
                      </button>
                    ))}
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="px-4 py-3 border-t border-industrial-border text-xs text-gray-600 bg-industrial-surfaceLight">
              Press <span className="font-mono bg-industrial-surface px-1 py-0.5 rounded">ESC</span> to close
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
