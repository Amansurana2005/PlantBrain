import React, { useState, useEffect } from 'react';
import { 
  Database, Search, Plus, Link as LinkIcon, CheckCircle, X
} from 'lucide-react';
import { StorageService } from '../store';
import { PlantMemoryEntry } from '../types';

export const PlantMemory: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [showTeachForm, setShowTeachForm] = useState(false);
  const [formData, setFormData] = useState<any>({});
  const [memories, setMemories] = useState<PlantMemoryEntry[]>([]);

  useEffect(() => {
    setMemories(StorageService.state.memory);
    const unsub = StorageService.subscribe(() => {
      setMemories(StorageService.state.memory);
    });
    return unsub;
  }, []);
  
  const categories = [
    { id: 'all', label: 'ALL' },
    { id: 'EQUIPMENT', label: 'EQUIPMENT' },
    { id: 'PROCESS', label: 'PROCESS' },
    { id: 'SAFETY', label: 'SAFETY' },
    { id: 'QUALITY', label: 'QUALITY' },
    { id: 'SUPPLIER', label: 'SUPPLIER' },
    { id: 'ENGINEER_OBS', label: 'ENGINEER OBSERVATIONS' },
    { id: 'INVESTIGATIONS', label: 'VERIFIED INVESTIGATIONS' }
  ];

  const filteredMemories = memories.filter((mem) => {
    const matchesSearch = searchQuery === '' || 
      (mem.title && mem.title.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (mem.description && mem.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
      mem.entityTag.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mem.confirmedRootCause.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || (mem.category && mem.category === activeCategory);
    return matchesSearch && matchesCategory;
  });

  const handleSaveMemory = () => {
    if (formData.happened && formData.rootCause) {
      StorageService.addMemoryEntry({
        entityTag: formData.entityTag || 'GENERAL',
        symptom: formData.happened,
        operatingCondition: formData.operatingCondition || 'Standard operations',
        confirmedRootCause: formData.rootCause,
        actionTaken: formData.action || 'Corrective action completed',
        resultFeedback: formData.result || 'Issue resolved',
        verifiedBy: 'Engineer',
        isVerified: true,
        title: formData.happened,
        description: formData.rootCause,
        category: 'EQUIPMENT',
        confidence: 90
      });
      setFormData({});
      setShowTeachForm(false);
    }
  };

  return (
    <div className="space-y-6">
      
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-mono font-bold text-industrial-text">PLANT MEMORY</h1>
          <p className="text-sm text-gray-500 mt-1">THE OPERATIONAL MEMORY OF YOUR FACTORY</p>
        </div>
        <button
          onClick={() => setShowTeachForm(true)}
          className="px-4 py-2 bg-industrial-amber text-industrial-bg font-mono font-bold rounded hover:bg-industrial-amber/90 transition text-sm flex items-center space-x-2"
        >
          <Plus size={16} />
          <span>TEACH PLANTBRAIN</span>
        </button>
      </div>

      {/* Search */}
      <div className="bg-industrial-surface border border-industrial-border rounded p-4">
        <div className="flex items-center space-x-3">
          <Search size={18} className="text-industrial-amber flex-shrink-0" />
          <input
            type="text"
            placeholder="Search every failure, batch, incident, observation, document, and investigation…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent outline-none text-sm text-industrial-text placeholder-gray-500"
          />
        </div>
      </div>

      {/* Category Filters */}
      <div className="flex space-x-2 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-3 py-2 rounded text-xs font-mono font-bold whitespace-nowrap transition ${
              activeCategory === cat.id
                ? 'bg-industrial-amber text-industrial-bg'
                : 'bg-industrial-surface border border-industrial-border text-gray-400 hover:text-gray-300'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Memory Entries */}
      <div className="space-y-4">
        {filteredMemories.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <Database size={32} className="mx-auto mb-4 opacity-50" />
            <p className="text-sm">No memory entries found</p>
          </div>
        ) : (
          filteredMemories.map((mem) => (
            <div key={mem.id} className={`bg-industrial-surface border rounded p-4 ${mem.isVerified ? 'border-industrial-green' : 'border-industrial-border'}`}>
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-mono font-bold text-industrial-amber">{mem.title || mem.symptom}</h3>
                    {mem.isVerified && (
                      <span className="px-2 py-1 rounded bg-industrial-green/20 text-industrial-green border border-industrial-green text-xs font-mono font-bold flex items-center space-x-1">
                        <CheckCircle size={12} />
                        <span>VERIFIED</span>
                      </span>
                    )}
                    {!mem.isVerified && (
                      <span className="px-2 py-1 rounded bg-industrial-amber/20 text-industrial-amber border border-industrial-amber text-xs font-mono font-bold">
                        AI-INFERRED
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-300 mt-2">{mem.description || mem.confirmedRootCause}</p>
                  <div className="text-xs text-gray-500 mt-2">
                    <span className="font-mono text-industrial-amber">{mem.entityTag}</span>
                    <span className="mx-2">•</span>
                    {mem.confirmedRootCause}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 text-xs text-gray-600 mt-4 pt-4 border-t border-industrial-border">
                <span className="font-mono">{mem.category || 'GENERAL'}</span>
                {mem.verifiedBy && <span>Verified by {mem.verifiedBy}</span>}
                <span>{mem.verifiedDate}</span>
                <div className="ml-auto">
                  <span className="inline-block px-2 py-1 rounded bg-industrial-surfaceLight border border-industrial-border">
                    {mem.confidence || 90}% confidence
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Entity Relationship Example */}
      <div className="bg-industrial-surface border border-industrial-border rounded p-6">
        <h2 className="font-mono font-bold text-industrial-amber mb-4 flex items-center space-x-2">
          <LinkIcon size={18} />
          <span>ENTITY RELATIONSHIPS - P-204</span>
        </h2>

        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
              <div className="text-xs font-mono text-gray-600 mb-3">BELONGS TO</div>
              <div className="font-mono font-bold text-industrial-amber">Line 2</div>
              <div className="text-xs text-gray-600 mt-2">Process Additives Production</div>
            </div>
            <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
              <div className="text-xs font-mono text-gray-600 mb-3">FEEDS</div>
              <div className="font-mono font-bold text-industrial-amber">R-201</div>
              <div className="text-xs text-gray-600 mt-2">Batch Reactor 201</div>
            </div>
            <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
              <div className="text-xs font-mono text-gray-600 mb-3">ASSOCIATED BATCHES</div>
              <div className="font-mono font-bold text-industrial-text">18</div>
              <div className="text-xs text-gray-600 mt-2">Last 90 days</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
              <div className="text-xs font-mono text-gray-600 mb-3">MAINTENANCE EVENTS</div>
              <div className="font-mono font-bold text-industrial-text">12</div>
              <button className="text-xs text-industrial-amber hover:underline mt-2">View history</button>
            </div>
            <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
              <div className="text-xs font-mono text-gray-600 mb-3">FAILURE EVENTS</div>
              <div className="font-mono font-bold text-industrial-red">7</div>
              <button className="text-xs text-industrial-amber hover:underline mt-2">View patterns</button>
            </div>
            <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
              <div className="text-xs font-mono text-gray-600 mb-3">SAFETY OBSERVATIONS</div>
              <div className="font-mono font-bold text-industrial-amber">4</div>
              <button className="text-xs text-industrial-amber hover:underline mt-2">View all</button>
            </div>
          </div>
        </div>
      </div>

      {/* Teach PlantBrain Modal */}
      {showTeachForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-industrial-surface border border-industrial-border rounded p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-mono font-bold text-industrial-amber">TEACH PLANTBRAIN</h2>
              <button onClick={() => setShowTeachForm(false)} className="p-1 hover:bg-industrial-surfaceLight rounded">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              
              <div>
                <label className="block text-xs font-mono text-gray-500 mb-2">Equipment Tag (e.g. P-204)</label>
                <input
                  type="text"
                  placeholder="Equipment tag"
                  value={formData.entityTag || ''}
                  onChange={(e) => setFormData({...formData, entityTag: e.target.value})}
                  className="w-full bg-industrial-surfaceLight border border-industrial-border rounded px-3 py-2 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-industrial-amber"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-500 mb-2">What happened?</label>
                <input
                  type="text"
                  placeholder="Describe the operational event or issue"
                  value={formData.happened || ''}
                  onChange={(e) => setFormData({...formData, happened: e.target.value})}
                  className="w-full bg-industrial-surfaceLight border border-industrial-border rounded px-3 py-2 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-industrial-amber"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-500 mb-2">What was the confirmed root cause?</label>
                <textarea
                  placeholder="Describe the confirmed root cause"
                  value={formData.rootCause || ''}
                  onChange={(e) => setFormData({...formData, rootCause: e.target.value})}
                  rows={3}
                  className="w-full bg-industrial-surfaceLight border border-industrial-border rounded px-3 py-2 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-industrial-amber"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-500 mb-2">What evidence confirmed it?</label>
                <input
                  type="text"
                  placeholder="Describe the evidence or measurements"
                  value={formData.evidence || ''}
                  onChange={(e) => setFormData({...formData, evidence: e.target.value})}
                  className="w-full bg-industrial-surfaceLight border border-industrial-border rounded px-3 py-2 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-industrial-amber"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-500 mb-2">What action resolved the issue?</label>
                <input
                  type="text"
                  placeholder="Describe the corrective action"
                  value={formData.action || ''}
                  onChange={(e) => setFormData({...formData, action: e.target.value})}
                  className="w-full bg-industrial-surfaceLight border border-industrial-border rounded px-3 py-2 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-industrial-amber"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-500 mb-2">Operating condition when issue occurred</label>
                <input
                  type="text"
                  placeholder="e.g. High production load, summer conditions"
                  value={formData.operatingCondition || ''}
                  onChange={(e) => setFormData({...formData, operatingCondition: e.target.value})}
                  className="w-full bg-industrial-surfaceLight border border-industrial-border rounded px-3 py-2 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-industrial-amber"
                />
              </div>

              <div className="flex space-x-3 pt-4 border-t border-industrial-border">
                <button
                  onClick={handleSaveMemory}
                  className="flex-1 px-4 py-2 bg-industrial-amber text-industrial-bg font-mono font-bold rounded hover:bg-industrial-amber/90 transition text-sm"
                >
                  SAVE TO PLANT MEMORY
                </button>
                <button
                  onClick={() => setShowTeachForm(false)}
                  className="px-4 py-2 bg-industrial-surfaceLight border border-industrial-border text-gray-300 rounded hover:bg-industrial-surface transition text-sm"
                >
                  CANCEL
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlantMemory;