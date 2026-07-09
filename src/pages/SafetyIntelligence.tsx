import React, { useState } from 'react';
import { 
  Shield, AlertTriangle, Mic, Image, Upload, CheckCircle, Plus, X
} from 'lucide-react';
import { StorageService } from '../store';

interface SafetyIntelligenceProps {
  onNavigate: (page: string, params?: any) => void;
}

export const SafetyIntelligence: React.FC<SafetyIntelligenceProps> = ({ onNavigate }) => {
  const storage = StorageService.state;
  const [showObservationForm, setShowObservationForm] = useState(false);
  const [formStep, setFormStep] = useState<'input' | 'review'>('input');
  const [formData, setFormData] = useState<any>({});
  const [voiceTranscription, setVoiceTranscription] = useState('');
  const [showVoiceSimulation, setShowVoiceSimulation] = useState(false);

  const safetyObs = storage.safetyObservations;
  const metrics = {
    openHighRisk: safetyObs.filter((o: any) => o.riskRating === 'HIGH').length,
    nearMisses: safetyObs.filter((o: any) => o.type === 'Near Miss').length,
    unsafeConditions: safetyObs.filter((o: any) => o.type === 'Unsafe Condition').length,
    incidentFrequency: safetyObs.filter((o: any) => o.type === 'Incident').length,
    avgClosureTime: 3.2 // days
  };

  // Count Line 2 pump area leakage observations
  const pumpAreaLeakage = safetyObs.filter((o: any) => 
    o.location.includes('Line 2') && o.description.toLowerCase().includes('leak')
  );
  
  const maintenanceRelated = pumpAreaLeakage.filter((o: any) => {
    const date = new Date(o.timestamp);
    const fourteenDaysAgo = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000);
    return date > fourteenDaysAgo;
  });

  const handleVoiceSimulation = () => {
    setShowVoiceSimulation(true);
    setVoiceTranscription('P-204 ke paas seal se oil leak ho raha hai aur floor slippery hai.');
  };

  const handleAcceptTranscription = () => {
    setFormData({
      ...formData,
      voiceInput: voiceTranscription
    });
    setShowVoiceSimulation(false);
    // AI structuring
    setFormData({
      ...formData,
      voiceInput: voiceTranscription,
      type: 'Unsafe Condition',
      location: 'Line 2 Pump Area',
      equipment: 'P-204',
      hazard: 'Oil leakage and slippery walking surface',
      consequence: 'Slip and fall',
      initialRisk: 'MEDIUM',
      immediateAction: 'Barricade and clean the affected area',
      suggestedOwner: 'Maintenance'
    });
    setFormStep('review');
  };

  const handleSubmitObservation = () => {
    StorageService.addSafetyObservation({
      type: formData.type,
      riskRating: formData.initialRisk === 'CRITICAL' ? 'HIGH' : formData.initialRisk === 'MEDIUM' ? 'MEDIUM' : 'LOW',
      location: formData.location,
      description: formData.hazard + ' - ' + formData.consequence,
      reportedBy: 'Operator',
      equipmentTag: formData.equipment,
      consequence: formData.immediateAction
    });
    setShowObservationForm(false);
    setFormData({});
    setFormStep('input');
  };

  return (
    <div className="space-y-6">
      
      <h1 className="text-2xl font-mono font-bold text-industrial-text">SAFETY INTELLIGENCE</h1>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-industrial-surface border border-industrial-border rounded p-4">
          <div className="text-xs font-mono text-gray-500">Open High-Risk Actions</div>
          <div className="text-3xl font-mono font-bold text-industrial-red mt-2">{metrics.openHighRisk}</div>
        </div>
        <div className="bg-industrial-surface border border-industrial-border rounded p-4">
          <div className="text-xs font-mono text-gray-500">Near Misses</div>
          <div className="text-3xl font-mono font-bold text-industrial-amber mt-2">{metrics.nearMisses}</div>
        </div>
        <div className="bg-industrial-surface border border-industrial-border rounded p-4">
          <div className="text-xs font-mono text-gray-500">Unsafe Conditions</div>
          <div className="text-3xl font-mono font-bold text-industrial-text mt-2">{metrics.unsafeConditions}</div>
        </div>
        <div className="bg-industrial-surface border border-industrial-border rounded p-4">
          <div className="text-xs font-mono text-gray-500">Incident Frequency</div>
          <div className="text-3xl font-mono font-bold text-industrial-text mt-2">{metrics.incidentFrequency}</div>
        </div>
        <div className="bg-industrial-surface border border-industrial-border rounded p-4">
          <div className="text-xs font-mono text-gray-500">Avg Closure Time</div>
          <div className="text-3xl font-mono font-bold text-industrial-text mt-2">{metrics.avgClosureTime}</div>
          <div className="text-xs text-gray-600 mt-1">days</div>
        </div>
      </div>

      {/* Safety Pattern Detected */}
      <div className="bg-industrial-surface border-2 border-industrial-amber rounded p-6">
        <h2 className="font-mono font-bold text-industrial-amber mb-4 flex items-center space-x-2">
          <AlertTriangle size={20} />
          <span>SAFETY PATTERN DETECTED</span>
        </h2>

        <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border mb-6">
          <h3 className="font-mono font-bold text-industrial-amber text-lg mb-3">LINE 2 PUMP AREA LEAKAGE</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 text-sm">
            <div>
              <div className="text-gray-500 text-xs font-mono">Related Observations</div>
              <div className="font-mono font-bold text-industrial-amber text-lg mt-1">{pumpAreaLeakage.length}</div>
            </div>
            <div>
              <div className="text-gray-500 text-xs font-mono">Equipment Involved</div>
              <div className="font-mono font-bold text-industrial-text text-lg mt-1">P-201 to P-205</div>
            </div>
            <div>
              <div className="text-gray-500 text-xs font-mono">Seal Leakage Refs</div>
              <div className="font-mono font-bold text-industrial-text text-lg mt-1">{pumpAreaLeakage.length}</div>
            </div>
            <div>
              <div className="text-gray-500 text-xs font-mono">Within 14 Days Maintenance</div>
              <div className="font-mono font-bold text-industrial-amber text-lg mt-1">{maintenanceRelated.length}</div>
            </div>
          </div>

          <div className="bg-industrial-surface p-4 rounded border border-industrial-border/50">
            <div className="text-xs font-mono text-gray-500 mb-2">PLANTBRAIN OBSERVATION:</div>
            <p className="text-sm text-gray-300 leading-relaxed">
              "Repeated leakage observations following maintenance activity may indicate a systemic maintenance-quality pattern. Investigation recommended."
            </p>
            <div className="mt-4 flex items-center space-x-4">
              <div>
                <div className="text-xs font-mono text-gray-600">Confidence</div>
                <div className="font-mono font-bold text-industrial-amber">72%</div>
              </div>
              <div>
                <div className="text-xs font-mono text-gray-600">Status</div>
                <div className="font-mono font-bold text-industrial-amber">REQUIRES INVESTIGATION</div>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={() => onNavigate('equipment', 'eq-p204')}
          className="px-4 py-2 bg-industrial-amber/20 border border-industrial-amber text-industrial-amber text-xs font-mono rounded hover:bg-industrial-amber/30 transition"
        >
          VIEW P-204 DETAILS
        </button>
      </div>

      {/* Recent Safety Observations */}
      <div className="bg-industrial-surface border border-industrial-border rounded p-6">
        <h2 className="font-mono font-bold text-industrial-amber mb-4 flex items-center space-x-2">
          <Shield size={18} />
          <span>RECENT SAFETY OBSERVATIONS</span>
        </h2>

        <div className="space-y-3">
          {safetyObs.slice(0, 5).map(obs => (
            <div key={obs.id} className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className={`px-2 py-1 rounded text-xs font-mono font-bold ${
                      obs.riskRating === 'HIGH' ? 'bg-industrial-red/20 text-industrial-red' :
                      'bg-industrial-amber/20 text-industrial-amber'
                    }`}>
                      {obs.type}
                    </span>
                  </div>
                  <p className="text-sm text-gray-300">{obs.description}</p>
                  <div className="text-xs text-gray-600 mt-2">{obs.location} • {new Date(obs.timestamp).toLocaleDateString()}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Report Safety Observation Button */}
      {!showObservationForm && (
        <button
          onClick={() => setShowObservationForm(true)}
          className="w-full px-6 py-4 bg-industrial-amber text-industrial-bg font-mono font-bold rounded hover:bg-industrial-amber/90 transition text-sm flex items-center justify-center space-x-2"
        >
          <Plus size={18} />
          <span>REPORT SAFETY OBSERVATION</span>
        </button>
      )}

      {/* Safety Observation Form */}
      {showObservationForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-industrial-surface border border-industrial-border rounded p-8 max-w-2xl w-full my-8">
            
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-mono font-bold text-industrial-amber">REPORT SAFETY OBSERVATION</h2>
              <button onClick={() => { setShowObservationForm(false); setFormStep('input'); }} className="p-1 hover:bg-industrial-surfaceLight rounded">
                <X size={20} />
              </button>
            </div>

            {formStep === 'input' && !voiceTranscription && (
              <div className="space-y-6">
                
                {/* Input Methods */}
                <div className="grid grid-cols-3 gap-4">
                  <button className="p-4 rounded border-2 border-industrial-border hover:border-industrial-amber bg-industrial-surfaceLight hover:bg-industrial-amber/10 transition text-sm">
                    <Image size={24} className="mx-auto mb-2 text-gray-400" />
                    <div className="font-mono text-xs text-gray-400">Photo Upload</div>
                  </button>
                  
                  <button
                    onClick={handleVoiceSimulation}
                    className="p-4 rounded border-2 border-industrial-border hover:border-industrial-amber bg-industrial-surfaceLight hover:bg-industrial-amber/10 transition text-sm"
                  >
                    <Mic size={24} className="mx-auto mb-2 text-industrial-amber" />
                    <div className="font-mono text-xs text-industrial-amber">Voice Input</div>
                  </button>

                  <button className="p-4 rounded border-2 border-industrial-border hover:border-industrial-amber bg-industrial-surfaceLight hover:bg-industrial-amber/10 transition text-sm">
                    <Upload size={24} className="mx-auto mb-2 text-gray-400" />
                    <div className="font-mono text-xs text-gray-400">Manual Entry</div>
                  </button>
                </div>

                <div className="p-4 bg-industrial-surfaceLight rounded border border-industrial-border text-xs text-gray-500 text-center">
                  Select an input method to report your observation
                </div>
              </div>
            )}

            {/* Voice Simulation Dialog */}
            {showVoiceSimulation && (
              <div className="space-y-6 mb-6 p-4 rounded bg-industrial-surfaceLight border border-industrial-border">
                <div>
                  <div className="text-xs font-mono text-gray-500 mb-2">Transcribed Voice Input:</div>
                  <div className="bg-industrial-surface p-3 rounded border border-industrial-border text-sm text-gray-300 italic font-serif">
                    "{voiceTranscription}"
                  </div>
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={handleAcceptTranscription}
                    className="flex-1 px-4 py-2 bg-industrial-green/20 text-industrial-green border border-industrial-green rounded text-xs font-mono font-bold hover:bg-industrial-green/30 transition"
                  >
                    ACCEPT & CONTINUE
                  </button>
                  <button
                    onClick={() => setShowVoiceSimulation(false)}
                    className="px-4 py-2 bg-industrial-surfaceLight border border-industrial-border text-gray-300 rounded text-xs font-mono hover:bg-industrial-surface transition"
                  >
                    CANCEL
                  </button>
                </div>
              </div>
            )}

            {formStep === 'review' && (
              <div className="space-y-4">
                <div className="bg-industrial-surfaceLight p-4 rounded border border-industrial-border space-y-4">
                  
                  <div>
                    <label className="text-xs font-mono text-gray-500 block mb-2">TYPE</label>
                    <div className="font-mono text-sm text-industrial-amber">{formData.type}</div>
                  </div>

                  <div>
                    <label className="text-xs font-mono text-gray-500 block mb-2">LOCATION</label>
                    <div className="font-mono text-sm text-gray-300">{formData.location}</div>
                  </div>

                  <div>
                    <label className="text-xs font-mono text-gray-500 block mb-2">EQUIPMENT</label>
                    <div className="font-mono text-sm text-gray-300">{formData.equipment}</div>
                  </div>

                  <div>
                    <label className="text-xs font-mono text-gray-500 block mb-2">HAZARD DESCRIPTION</label>
                    <div className="font-mono text-sm text-gray-300">{formData.hazard}</div>
                  </div>

                  <div>
                    <label className="text-xs font-mono text-gray-500 block mb-2">POTENTIAL CONSEQUENCE</label>
                    <div className="font-mono text-sm text-gray-300">{formData.consequence}</div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-industrial-border">
                    <div>
                      <label className="text-xs font-mono text-gray-500 block mb-2">INITIAL RISK</label>
                      <div className={`inline-block px-3 py-1 rounded text-xs font-mono font-bold ${
                        formData.initialRisk === 'HIGH' ? 'bg-industrial-red/20 text-industrial-red border border-industrial-red' :
                        formData.initialRisk === 'MEDIUM' ? 'bg-industrial-amber/20 text-industrial-amber border border-industrial-amber' :
                        'bg-industrial-green/20 text-industrial-green border border-industrial-green'
                      }`}>
                        {formData.initialRisk}
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-mono text-gray-500 block mb-2">SUGGESTED OWNER</label>
                      <div className="font-mono text-sm text-gray-300">{formData.suggestedOwner}</div>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-mono text-gray-500 block mb-2">RECOMMENDED IMMEDIATE ACTION</label>
                    <div className="font-mono text-sm text-gray-300">{formData.immediateAction}</div>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={handleSubmitObservation}
                    className="flex-1 px-4 py-3 bg-industrial-amber text-industrial-bg font-mono font-bold rounded hover:bg-industrial-amber/90 transition text-sm flex items-center justify-center space-x-2"
                  >
                    <CheckCircle size={16} />
                    <span>REVIEW & SUBMIT</span>
                  </button>
                  <button
                    onClick={() => { setFormStep('input'); setVoiceTranscription(''); }}
                    className="px-4 py-3 bg-industrial-surfaceLight border border-industrial-border text-gray-300 rounded hover:bg-industrial-surface transition text-sm"
                  >
                    BACK
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SafetyIntelligence;
