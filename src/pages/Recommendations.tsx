import React, { useState } from 'react';
import { useCarbonTwin } from '../context/CarbonTwinContext';
import { ArrowRight, Sliders } from 'lucide-react';

interface Recommendation {
  id: string;
  title: string;
  category: 'quick' | 'medium' | 'long';
  impact: 'High' | 'Medium' | 'Low';
  cost: 'Free' | '$' | '$$' | '$$$';
  ease: 'Easy' | 'Moderate' | 'Hard';
  co2Saving: number; // kg/mo
  cashSaving: number; // USD/mo
  description: string;
  actionText: string;
  targetPage: string;
}

export const Recommendations: React.FC = () => {
  const { setActivePage } = useCarbonTwin();
  const [filterCategory, setFilterCategory] = useState<'all' | 'quick' | 'medium' | 'long'>('all');
  const [sortBy, setSortBy] = useState<'impact' | 'cost' | 'savings'>('savings');

  const list: Recommendation[] = [
    {
      id: 'veg-week',
      title: 'Substitute Red Meat for flexitarian alternatives',
      category: 'quick',
      impact: 'High',
      cost: 'Free',
      ease: 'Easy',
      co2Saving: 60,
      cashSaving: 45,
      description: 'Replacing beef and dairy with poultry, grains, or plant alternatives 4 days a week directly reduces agricultural demand.',
      actionText: 'Start Vegetarian Challenge',
      targetPage: 'challenges',
    },
    {
      id: 'smart-plugs',
      title: 'Deploy carbon-aware smart plugs',
      category: 'quick',
      impact: 'Medium',
      cost: '$',
      ease: 'Easy',
      co2Saving: 25,
      cashSaving: 15,
      description: 'Smart plugs kill power to gaming rigs, entertainment systems, and chargers when they enter vampire standby modes at night.',
      actionText: 'View Smart Plugs',
      targetPage: 'marketplace',
    },
    {
      id: 'bike-commute',
      title: 'Cycle for trips under 3 miles',
      category: 'quick',
      impact: 'High',
      cost: 'Free',
      ease: 'Easy',
      co2Saving: 80,
      cashSaving: 50,
      description: 'Replace short grocery runs and close-range commutes with active cycling or walking to bypass combustion startups.',
      actionText: 'Open Future Simulator',
      targetPage: 'simulator',
    },
    {
      id: 'energy-coop',
      title: 'Transition utilities to a clean energy co-op',
      category: 'medium',
      impact: 'High',
      cost: '$',
      ease: 'Moderate',
      co2Saving: 180,
      cashSaving: 20,
      description: 'Instruct your utility supplier to allocate your residential account to local wind, hybrid-gas, or nuclear energy grids.',
      actionText: 'Consult AI Coach',
      targetPage: 'coach',
    },
    {
      id: 'smart-thermostat',
      title: 'Install an AI Smart Thermostat',
      category: 'medium',
      impact: 'High',
      cost: '$$',
      ease: 'Moderate',
      co2Saving: 80,
      cashSaving: 35,
      description: 'Optimizes furnace cycles based on time-of-use pricing and clean-energy grid generation windows.',
      actionText: 'View Smart Thermostats',
      targetPage: 'marketplace',
    },
    {
      id: 'solar-panel-array',
      title: 'Adopt Residential Solar Panels',
      category: 'long',
      impact: 'High',
      cost: '$$$',
      ease: 'Hard',
      co2Saving: 350,
      cashSaving: 120,
      description: 'Produce local monocrystalline electricity on-site to fully exit fossil-fuel coal grid dependencies.',
      actionText: 'Simulate Solar Impact',
      targetPage: 'simulator',
    },
    {
      id: 'electric-vehicle',
      title: 'Transition combustion car to an EV',
      category: 'long',
      impact: 'High',
      cost: '$$$',
      ease: 'Hard',
      co2Saving: 330,
      cashSaving: 140,
      description: 'Exit gasoline tailpipe exhaust entirely. Charging off clean solar panels provides 100% clean transit loops.',
      actionText: 'Configure Twin Profile',
      targetPage: 'twin',
    },
  ];

  // Sorting logic
  const sortMap = {
    impact: (a: Recommendation, b: Recommendation) => {
      const rank = { High: 3, Medium: 2, Low: 1 };
      return rank[b.impact] - rank[a.impact];
    },
    cost: (a: Recommendation, b: Recommendation) => {
      const rank = { Free: 0, $: 1, '$$': 2, '$$$': 3 };
      return rank[a.cost] - rank[b.cost];
    },
    savings: (a: Recommendation, b: Recommendation) => b.co2Saving - a.co2Saving,
  };

  const filteredList = list
    .filter((item) => filterCategory === 'all' || item.category === filterCategory)
    .sort(sortMap[sortBy]);

  // Aggregate stats
  const totalCo2Savings = filteredList.reduce((acc, c) => acc + c.co2Saving, 0);
  const totalCashSavings = filteredList.reduce((acc, c) => acc + c.cashSaving, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', paddingBottom: '32px' }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Smart Recommendations</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '4px', fontSize: '0.9rem' }}>
          AI-prioritized green modifications tailored to your twin's carbon weaknesses
        </p>
      </div>

      {/* Aggregate Savings panel */}
      <div className="glass-panel" style={{ padding: '24px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
        <div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Potential Carbon Offsets</span>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--accent-green)', marginTop: '4px' }}>
            {totalCo2Savings} kg CO₂ / mo
          </div>
          <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Cumulative potential reductions</span>
        </div>

        <div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Monthly Utility Cash Savings</span>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--accent-blue)', marginTop: '4px' }}>
            ${totalCashSavings} / mo
          </div>
          <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Recouped from fuel & electricity bills</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Current Profile Health Grade</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
            <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>B- Class</div>
            <span style={{ fontSize: '0.75rem', background: 'rgba(16,185,129,0.1)', color: 'var(--accent-green)', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 }}>Optimizable</span>
          </div>
        </div>
      </div>

      {/* Filter and sorting controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        {/* Category Filter tabs */}
        <div style={{ display: 'flex', gap: '6px', background: 'rgba(255,255,255,0.04)', padding: '4px', borderRadius: '8px' }}>
          {[
            { id: 'all', name: 'All Actions' },
            { id: 'quick', name: 'Quick Wins' },
            { id: 'medium', name: 'Medium Term' },
            { id: 'long', name: 'Long Term' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilterCategory(cat.id as any)}
              className="glass-btn"
              style={{
                background: filterCategory === cat.id ? 'rgba(255,255,255,0.08)' : 'transparent',
                border: 'none',
                padding: '8px 16px',
                fontSize: '0.8rem',
                fontWeight: filterCategory === cat.id ? 600 : 500,
                color: filterCategory === cat.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                borderRadius: '6px',
              }}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Sorting selector */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.8rem' }}>
          <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Sliders size={14} /> Sort Criteria:
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="glass-input"
            style={{ padding: '6px 12px', fontSize: '0.8rem', borderRadius: '6px' }}
          >
            <option value="savings" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>CO₂ Savings (High to Low)</option>
            <option value="impact" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>Impact Severity</option>
            <option value="cost" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>Cost (Low to High)</option>
          </select>
        </div>
      </div>

      {/* Recommendations Cards list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {filteredList.length > 0 ? (
          filteredList.map((rec) => (
            <div
              key={rec.id}
              className="glass-panel"
              style={{
                padding: '20px',
                display: 'grid',
                gridTemplateColumns: '1fr auto',
                gap: '24px',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: 800 }}>{rec.title}</h3>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <span style={{ fontSize: '0.65rem', background: 'rgba(16,185,129,0.1)', color: 'var(--accent-green)', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 }}>
                      Impact: {rec.impact}
                    </span>
                    <span style={{ fontSize: '0.65rem', background: 'rgba(59,130,246,0.1)', color: 'var(--accent-blue)', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 }}>
                      Cost: {rec.cost}
                    </span>
                    <span style={{ fontSize: '0.65rem', background: 'rgba(234,179,8,0.1)', color: 'var(--accent-yellow)', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 }}>
                      Ease: {rec.ease}
                    </span>
                  </div>
                </div>
                
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '8px', lineHeight: 1.4 }}>
                  {rec.description}
                </p>
              </div>

              {/* Offset value highlights & Navigation button */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '28px', borderLeft: '1px solid var(--glass-border)', paddingLeft: '24px' }}>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Offset Impact</div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--accent-green)' }}>-{rec.co2Saving} kg/mo</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--accent-blue)', fontWeight: 600 }}>Save ${rec.cashSaving}/mo</div>
                </div>
                
                <button
                  onClick={() => setActivePage(rec.targetPage)}
                  className="glass-btn glass-btn-primary"
                  style={{ fontSize: '0.75rem', padding: '10px 16px' }}
                >
                  {rec.actionText} <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div style={{ textAlign: 'center', padding: '48px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            No recommendations match the selected filters.
          </div>
        )}
      </div>
    </div>
  );
};
