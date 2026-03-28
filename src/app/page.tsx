'use client';

import { useState } from 'react';

const PROJECT_TYPES = [
  'Residential — Single Family',
  'Residential — Multi-Family / Apartment',
  'Residential — Townhouse / Condo Development',
  'Commercial — Office Building',
  'Commercial — Retail / Shopping Center',
  'Mixed-Use Development',
  'Cultural — Museum / Gallery / Library',
  'Healthcare — Hospital / Clinic',
  'Educational — School / University Building',
  'Hospitality — Hotel / Resort',
  'Industrial — Warehouse / Manufacturing',
  'Civic — Government / Community Center',
  'Religious — Church / Temple / Mosque',
  'Sports & Recreation — Stadium / Gym / Arena',
];

const BUILDING_SCALES = [
  'Single Family (< 5,000 sq ft)',
  'Small Multi-Family (5,000–25,000 sq ft)',
  'Medium Commercial (25,000–100,000 sq ft)',
  'Large Commercial (100,000–500,000 sq ft)',
  'High-Rise / Tower (> 500,000 sq ft)',
];

const BUDGET_RANGES = [
  'Under $500K',
  '$500K – $2M',
  '$2M – $10M',
  '$10M – $50M',
  '$50M – $200M',
  '$200M+',
  'To Be Determined',
];

const TIMELINES = [
  '6 months or less',
  '6–12 months',
  '1–2 years',
  '2–5 years',
  '5+ years',
  'To Be Determined',
];

export default function ArchitecturalBriefPage() {
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [buildingScale, setBuildingScale] = useState(BUILDING_SCALES[0]);
  const [siteInfo, setSiteInfo] = useState('');
  const [clientRequirements, setClientRequirements] = useState('');
  const [budget, setBudget] = useState(BUDGET_RANGES[0]);
  const [timeline, setTimeline] = useState(TIMELINES[0]);
  const [stylePreferences, setStylePreferences] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!siteInfo.trim() || !clientRequirements.trim()) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectType, buildingScale, siteInfo, clientRequirements, budget, timeline, stylePreferences }),
      });
      const text = await res.text();
      setOutput(text);
    } catch {
      setOutput('Error generating architectural brief. Please try again.');
    }
    setLoading(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] to-[#1a1a2e] text-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent mb-2">
            🏛️ Architectural Design Brief Generator
          </h1>
          <p className="text-gray-400 text-lg">
            Generate comprehensive architectural design briefs from project requirements.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">Project Type</label>
            <select
              value={projectType}
              onChange={e => setProjectType(e.target.value)}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-purple-500 text-sm"
            >
              {PROJECT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">Building Scale</label>
            <select
              value={buildingScale}
              onChange={e => setBuildingScale(e.target.value)}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-purple-500 text-sm"
            >
              {BUILDING_SCALES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">Budget Range</label>
            <select
              value={budget}
              onChange={e => setBudget(e.target.value)}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-purple-500 text-sm"
            >
              {BUDGET_RANGES.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">Project Timeline</label>
            <select
              value={timeline}
              onChange={e => setTimeline(e.target.value)}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-purple-500 text-sm"
            >
              {TIMELINES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>

        <div className="space-y-4 mb-6">
          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Site Information <span className="text-red-400">*</span>
              <span className="text-gray-500 font-normal"> — Location, topography, zoning, orientation</span>
            </label>
            <textarea
              value={siteInfo}
              onChange={e => setSiteInfo(e.target.value)}
              placeholder="e.g., 2-acre lot in downtown Austin, TX. Mixed-use zoning. South-facing slope, mature oak trees on north edge. Adjacent to residential neighborhood to the west..."
              rows={4}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 text-sm resize-y"
            />
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Client Requirements <span className="text-red-400">*</span>
              <span className="text-gray-500 font-normal"> — Functional needs, occupant count, special requirements</span>
            </label>
            <textarea
              value={clientRequirements}
              onChange={e => setClientRequirements(e.target.value)}
              placeholder="e.g., 40-room boutique hotel with rooftop bar, lobby café, conference space for 100, underground parking for 60 vehicles, sustainable design to LEED Gold..."
              rows={4}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 text-sm resize-y"
            />
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Style Preferences
              <span className="text-gray-500 font-normal"> — Aesthetic direction, material preferences, references</span>
            </label>
            <textarea
              value={stylePreferences}
              onChange={e => setStylePreferences(e.target.value)}
              placeholder="e.g., Modern minimalist with warm material palette. Prefer natural materials: wood, stone, concrete. References: Tadao Ando, Kengo Kuma. Avoid glass curtain walls..."
              rows={3}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 text-sm resize-y"
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading || !siteInfo.trim() || !clientRequirements.trim()}
            className="w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-purple-600 to-purple-400 hover:from-purple-500 hover:to-purple-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-lg shadow-purple-900/30"
          >
            {loading ? '🔄 Generating Design Brief...' : '🏛️ Generate Architectural Brief'}
          </button>
        </div>

        {output && (
          <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <h2 className="font-bold text-purple-300">📐 Generated Architectural Brief</h2>
              <button
                onClick={handleCopy}
                className="px-4 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-sm font-semibold transition-colors"
              >
                {copied ? '✅ Copied!' : '📋 Copy'}
              </button>
            </div>
            <div className="p-6">
              <pre className="whitespace-pre-wrap text-gray-200 leading-relaxed text-sm">{output}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
