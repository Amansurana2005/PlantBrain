import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface PresentationModeProps {
  onNavigate: (page: string, params?: any) => void;
}

const slides = [
  {
    title: 'PLANTBRAIN OPERATIONAL ASSESSMENT',
    subtitle: 'Nashik Specialty Chemicals Plant | NSC-01',
    content: `Plant is currently in stable operating state. However, multiple connected operational risks have been identified that require management attention.

Key Status:
• Production: 88.3% of target (-11.7% vs 30-day average)
• Active Risks: 5
• Data Status: LIVE (updated 8 seconds ago)
• Current Shift: SHIFT B`
  },
  {
    title: 'PRODUCTION RISK',
    subtitle: 'Line 2 Production Loss Analysis',
    content: `Batch B2407 exceeded expected cycle time by 74 minutes.

Cycle Breakdown:
• Charging: 0 minutes deviation (32 actual vs 32 expected)
• Heating: +41 minutes deviation (125 actual vs 84 expected)
• Reaction: +8 minutes deviation (100 actual vs 92 expected)
• Transfer: +25 minutes deviation (59 actual vs 34 expected)

Primary impact during heating phase suggests steam system or equipment thermal management issue.`
  },
  {
    title: 'STEAM SYSTEM PERFORMANCE',
    subtitle: 'Low Steam Header Pressure Detection',
    content: `Steam header pressure measured at 3.2 bar during B2407 heating period.

Baseline Operating Pressure: 4.1 bar
Variance: -22% below baseline
Duration: 41 minutes of elevated heating time

Historical Context:
• Two similar events in previous 60 days
• Both resulted in extended batch cycle times
• One event associated with Steam Trap ST-14 inspection`
  },
  {
    title: 'P-204 EQUIPMENT RISK',
    subtitle: 'Vibration Increase & Historical Pattern Matching',
    content: `P-204 Reactor Feed Pump showing elevated vibration:

Current Measurement: 7.2 mm/s
30-Day Baseline: 5.8 mm/s
7-Day Increase: 18%

Historical Similarity: 87% match to August 2025 bearing failure event that occurred 9 days before catastrophic failure.

Recommendation: Immediate bearing inspection during next production window.`
  },
  {
    title: 'SAFETY PATTERN DETECTION',
    subtitle: 'Line 2 Pump Area Leakage Cluster',
    content: `PLANTBRAIN identified systematic safety pattern:

• 8 oil leakage observations in Line 2 pump area (P-201 to P-205)
• 6 observations involved seal leakage
• 5 occurrences within 14 days of maintenance activity

Pattern Interpretation: Possible maintenance quality execution issue requiring investigation. Not a maintenance team performance accusation, but a data-driven pattern requiring root cause analysis.

Confidence: 72%`
  },
  {
    title: 'QUALITY & SUPPLY CORRELATION',
    subtitle: 'Raw Material Variability Impact on Product X',
    content: `Quality analysis reveals correlation between supplier material variance and product deviation:

Apex Additives (RM-14):
• Moisture Variability: Baseline
• Product X Concentration Deviation: 4.2%

PrimeChem Industries (RM-14):
• Moisture Variability: 2.1x Higher
• Product X Concentration Deviation: 13.8%

Correlation Strength: STRONG
Causation Confirmation: PENDING (controlled comparison recommended)`
  },
  {
    title: 'SUPPLY CONTINUITY RISK',
    subtitle: 'RM-14 Inventory Below Safe Operating Window',
    content: `Material RM-14 (Process Additive) approaching critical inventory:

Current Stock: 2,300 kg
Daily Consumption: 1,000 kg/day
Production Coverage: 2.3 days

Average Supplier Lead Time: 6.2 days
Purchase Order Status: DELAYED

Risk Window: Within 3 days. Stock will fall critically below supplier lead time.

Action Required: Escalate PO with Apex Additives as primary supplier.`
  },
  {
    title: 'PLANTBRAIN EXECUTIVE ASSESSMENT',
    subtitle: 'Integrated Operational Finding Summary',
    content: `FACTS ESTABLISHED:
1. Batch B2407 heating delayed by 41 minutes
2. Steam header pressure 22% below baseline during heating
3. P-204 vibration increased 18% over 7 days
4. 8 pump seal leakage observations in 14-day window
5. RM-14 inventory coverage 3.9 days below supplier lead time

CORRELATIONS DETECTED:
1. Low steam pressure correlates with increased reactor heating time
2. PrimeChem material variability correlates with Product X deviation
3. Maintenance activity timing correlates with seal leakage cluster

HYPOTHESES FORMULATED:
1. Steam system performance may be contributing factor (78% confidence)
2. P-204 bearing degradation may be developing (87% similarity to historical failure)
3. Maintenance quality pattern requires investigation (72% confidence)
4. Raw material supplier variability may influence quality (82% correlation)

RECOMMENDATION: Multi-disciplinary investigation team required to confirm hypotheses through plant verification.

PLANTBRAIN PRINCIPLE: This assessment supports engineering decisions but does NOT replace engineering verification.`
  }
];

export const PresentationMode: React.FC<PresentationModeProps> = ({ onNavigate }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'Escape') onNavigate('command');
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) setCurrentSlide(currentSlide + 1);
  };

  const prevSlide = () => {
    if (currentSlide > 0) setCurrentSlide(currentSlide - 1);
  };

  const slide = slides[currentSlide];

  return (
    <div className="fixed inset-0 bg-industrial-bg overflow-hidden">
      
      {/* Content */}
      <div className="h-full flex flex-col justify-between p-16">
        
        {/* Header with Exit */}
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-industrial-amber rounded flex items-center justify-center">
              <div className="w-6 h-6 border-2 border-industrial-bg rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-industrial-amber rounded-full"></div>
              </div>
            </div>
            <div className="font-mono font-bold text-industrial-amber text-lg tracking-wider">PLANTBRAIN</div>
          </div>
          <button
            onClick={() => onNavigate('command')}
            className="p-2 hover:bg-industrial-surfaceLight rounded transition"
          >
            <X size={24} className="text-gray-400" />
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col justify-center">
          <h1 className="text-6xl font-mono font-bold text-industrial-amber mb-4">{slide.title}</h1>
          <h2 className="text-2xl font-mono text-gray-400 mb-12">{slide.subtitle}</h2>
          <p className="text-lg text-gray-300 leading-relaxed whitespace-pre-wrap font-serif max-w-4xl">{slide.content}</p>
        </div>

        {/* Navigation Bar */}
        <div className="flex items-center justify-between mt-12">
          
          {/* Left: Previous Button */}
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className={`px-6 py-3 rounded font-mono font-bold text-sm transition flex items-center space-x-2 ${
              currentSlide === 0
                ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                : 'bg-industrial-surfaceLight hover:bg-industrial-surface text-gray-300'
            }`}
          >
            <ChevronLeft size={20} />
            <span>PREVIOUS</span>
          </button>

          {/* Center: Slide Counter */}
          <div className="text-center">
            <div className="font-mono text-industrial-amber font-bold text-lg">
              {currentSlide + 1} / {slides.length}
            </div>
            <div className="text-xs text-gray-600 mt-1 font-mono">Use arrow keys to navigate • ESC to exit</div>
          </div>

          {/* Right: Next Button */}
          <button
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className={`px-6 py-3 rounded font-mono font-bold text-sm transition flex items-center space-x-2 ${
              currentSlide === slides.length - 1
                ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                : 'bg-industrial-amber text-industrial-bg hover:bg-industrial-amber/90'
            }`}
          >
            <span>NEXT</span>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`w-3 h-3 rounded-full transition ${
              idx === currentSlide ? 'bg-industrial-amber w-8' : 'bg-gray-700 hover:bg-gray-600'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default PresentationMode;
