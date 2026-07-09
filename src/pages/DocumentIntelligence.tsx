import React, { useState } from 'react';
import { 
  FileText, Search, BookOpen, AlertTriangle
} from 'lucide-react';
import { StorageService } from '../store';

export const DocumentIntelligence: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [sopQuestion, setSopQuestion] = useState('');
  const [sopResponse, setSopResponse] = useState<any>(null);
  const [showSopSimulation, setShowSopSimulation] = useState(false);

  const documents = StorageService.state.documents;

  const docTypes = [
    { id: 'all', label: 'ALL DOCUMENTS' },
    { id: 'SOP', label: 'STANDARD OPERATING PROCEDURE' },
    { id: 'SDS', label: 'SAFETY DATA SHEET' },
    { id: 'MANUAL', label: 'EQUIPMENT MANUAL' },
    { id: 'PID', label: 'P&ID' },
    { id: 'PROC', label: 'SAFETY PROCEDURE' },
    { id: 'COA', label: 'CERTIFICATE OF ANALYSIS' }
  ];

  const filteredDocs = documents.filter((doc) => {
    const matchesSearch = searchQuery === '' || 
      doc.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || 
      doc.type === selectedType || 
      (selectedType === 'MANUAL' && doc.type === 'Equipment Manual') ||
      (selectedType === 'PID' && doc.type === 'P&ID') ||
      (selectedType === 'PROC' && doc.type === 'Safety Procedure') ||
      (selectedType === 'COA' && doc.type === 'COA');
    return matchesSearch && matchesType;
  });

  const getDocTypeStyle = (type: string) => {
    switch (type) {
      case 'SOP': return 'text-cyan-400 border-cyan-400/30';
      case 'SDS': return 'text-red-400 border-red-400/30';
      case 'Equipment Manual': return 'text-blue-400 border-blue-400/30';
      case 'P&ID': return 'text-purple-400 border-purple-400/30';
      case 'Safety Procedure': return 'text-amber-400 border-amber-400/30';
      case 'Quality Procedure': return 'text-green-400 border-green-400/30';
      case 'COA': return 'text-orange-400 border-orange-400/30';
      default: return 'text-gray-400 border-gray-400/30';
    }
  };

  const handleSopQuestion = () => {
    if (sopQuestion.toLowerCase().includes('p-204') && sopQuestion.toLowerCase().includes('start')) {
      setSopResponse({
        found: true,
        source: 'SOP-PMP-04',
        revision: 3,
        section: '4.2',
        page: 7,
        question: sopQuestion,
        content: `
        PROCEDURE: Start P-204 Reactor Feed Pump
        
        1. Verify suction line is connected and foot valve is submerged
        2. Check discharge line is clear
        3. Confirm motor is isolated (lockout/tagout)
        4. Prime pump per SOP-PMP-02
        5. Open suction valve slowly
        6. Open discharge valve to 50%
        7. Ensure motor power available at panel
        8. Start pump via control interface
        9. Monitor discharge pressure
        10. Gradually increase discharge valve opening
        11. Verify no leakage from seals
        12. Record start time in shift log
        
        CRITICAL: Do not exceed 4.5 bar discharge pressure during startup.
        `
      });
    } else {
      setSopResponse({
        found: false,
        question: sopQuestion
      });
    }
    setShowSopSimulation(true);
  };

  return (
    <div className="space-y-6">
      
      <h1 className="text-2xl font-mono font-bold text-industrial-text">DOCUMENT INTELLIGENCE</h1>

      {/* Document Library */}
      <div className="space-y-4">
        
        {/* Search & Filter */}
        <div className="bg-industrial-surface border border-industrial-border rounded p-4 space-y-4">
          <div className="flex items-center space-x-3">
            <Search size={18} className="text-industrial-amber flex-shrink-0" />
            <input
              type="text"
              placeholder="Search documents by code or title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent outline-none text-sm text-industrial-text placeholder-gray-500"
            />
          </div>

          <div className="flex space-x-2 overflow-x-auto pb-2">
            {docTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                className={`px-3 py-2 rounded text-xs font-mono whitespace-nowrap transition ${
                  selectedType === type.id
                    ? 'bg-industrial-amber text-industrial-bg font-bold'
                    : 'bg-industrial-surfaceLight border border-industrial-border text-gray-400 hover:text-gray-300'
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>

        {/* Document Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDocs.slice(0, 24).map((doc) => (
            <button
              key={doc.id}
              onClick={() => {}}
              className="p-4 rounded border border-industrial-border bg-industrial-surface hover:bg-industrial-surfaceLight hover:border-industrial-amber transition text-left"
            >
              <div className="flex items-start space-x-3">
                <FileText className="text-industrial-amber flex-shrink-0 mt-1" size={20} />
                <div className="flex-1 min-w-0">
                  <div className="font-mono font-bold text-industrial-amber text-sm">{doc.code}</div>
                  <h3 className="text-sm text-gray-300 mt-1 line-clamp-2">{doc.title}</h3>
                  <div className="text-xs text-gray-600 mt-2 space-y-1">
                    <div>Revision: {doc.revision}</div>
                    <div className={`inline-block px-2 py-0.5 rounded border text-[9px] font-mono font-bold mt-1 ${getDocTypeStyle(doc.type)}`}>
                      {doc.type}
                    </div>
                    <div className="mt-1">Updated: {doc.lastUpdated || doc.publishDate}</div>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {filteredDocs.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <FileText size={32} className="mx-auto mb-4 opacity-50" />
            <p className="text-sm">No documents found</p>
          </div>
        )}
      </div>

      {/* SOP Copilot */}
      <div className="bg-industrial-surface border border-industrial-border rounded p-6">
        <h2 className="font-mono font-bold text-industrial-amber mb-4 flex items-center space-x-2">
          <BookOpen size={18} />
          <span>SOP COPILOT</span>
        </h2>

        <div className="space-y-4">
          <p className="text-sm text-gray-400">
            Ask a question about plant procedures. The system will search approved SOPs and provide the relevant procedure.
          </p>

          <div className="flex space-x-3">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Ask about a procedure... e.g., 'How do I start P-204?'"
                value={sopQuestion}
                onChange={(e) => setSopQuestion(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSopQuestion()}
                className="w-full bg-industrial-surfaceLight border border-industrial-border rounded px-3 py-2 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-industrial-amber"
              />
            </div>
            <button
              onClick={handleSopQuestion}
              className="px-4 py-2 bg-industrial-amber text-industrial-bg font-mono font-bold rounded hover:bg-industrial-amber/90 transition text-sm"
            >
              SEARCH
            </button>
          </div>

          {/* SOP Response */}
          {showSopSimulation && sopResponse && (
            <div className="mt-6 p-4 rounded border border-industrial-border bg-industrial-surfaceLight">
              {sopResponse.found ? (
                <div className="space-y-4">
                  <div className="flex items-center space-x-2 mb-3">
                    <div className="px-2 py-1 rounded bg-industrial-green/20 text-industrial-green border border-industrial-green text-xs font-mono font-bold">
                      SOP FOUND
                    </div>
                    <div className="px-2 py-1 rounded bg-industrial-amber/20 text-industrial-amber border border-industrial-amber text-xs font-mono font-bold">
                      DEMO PLANT PROCEDURE
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-3 bg-industrial-surface p-3 rounded border border-industrial-border/50 text-xs">
                    <div>
                      <div className="text-gray-600 font-mono">SOP</div>
                      <div className="font-mono font-bold text-industrial-amber">{sopResponse.source}</div>
                    </div>
                    <div>
                      <div className="text-gray-600 font-mono">Revision</div>
                      <div className="font-mono font-bold text-gray-300">{sopResponse.revision}</div>
                    </div>
                    <div>
                      <div className="text-gray-600 font-mono">Section</div>
                      <div className="font-mono font-bold text-gray-300">{sopResponse.section}</div>
                    </div>
                    <div>
                      <div className="text-gray-600 font-mono">Page</div>
                      <div className="font-mono font-bold text-gray-300">{sopResponse.page}</div>
                    </div>
                  </div>

                  <div className="bg-industrial-surface p-4 rounded border border-industrial-border/50 text-sm text-gray-300 whitespace-pre-wrap font-mono text-xs leading-relaxed">
                    {sopResponse.content}
                  </div>

                  <button
                    onClick={() => setShowSopSimulation(false)}
                    className="text-xs text-industrial-amber hover:underline"
                  >
                    Clear Response
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle size={16} className="text-amber-500" />
                    <span className="font-mono font-bold text-amber-500">NO PROCEDURE FOUND</span>
                  </div>
                  <p className="text-sm text-gray-400">
                    I could not find an approved plant procedure for: <span className="text-gray-300 italic">"{sopResponse.question}"</span>
                  </p>
                  <div className="text-xs text-gray-600 bg-industrial-surface p-3 rounded border border-industrial-border/50">
                    Procedure not found in document library. Consider creating a new SOP if this is a repeated operational need.
                  </div>
                  <button
                    onClick={() => setShowSopSimulation(false)}
                    className="text-xs text-industrial-amber hover:underline"
                  >
                    Close
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Document Revision Warnings */}
      <div className="bg-industrial-surface border border-industrial-border rounded p-6">
        <h2 className="font-mono font-bold text-industrial-amber mb-4 flex items-center space-x-2">
          <AlertTriangle size={18} />
          <span>DOCUMENT REVISION WARNINGS</span>
        </h2>

        <div className="space-y-2">
          <div className="bg-industrial-amber/10 border border-industrial-amber/50 p-3 rounded text-sm text-gray-300">
            <span className="font-mono text-industrial-amber">SOP-PMP-04</span> has not been reviewed for 120+ days. Recommend verification by Process Engineering.
          </div>
          <div className="bg-industrial-amber/10 border border-industrial-amber/50 p-3 rounded text-sm text-gray-300">
            <span className="font-mono text-industrial-amber">PROC-LINE2-STARTUP</span> references outdated equipment model. Update recommended.
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentIntelligence;