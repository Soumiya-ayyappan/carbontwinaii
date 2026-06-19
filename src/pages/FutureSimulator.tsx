import React, { useState } from 'react';
import { useCarbonTwin } from '../context/CarbonTwinContext';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Info, Compass, Bike, Utensils, Zap, Plane, Earth } from 'lucide-react';

export const FutureSimulator: React.FC = () => {
  const { userTwin } = useCarbonTwin();

  // Simulator Sliders
  const [bikePercent, setBikePercent] = useState(10); // % commute by bike
  const [meatlessDays, setMeatlessDays] = useState(1); // days/wk vegetarian
  const [transitPercent, setTransitPercent] = useState(20); // % transit usage
  const [solarPercent, setSolarPercent] = useState(0); // % solar dependency
  const [flightReduce, setFlightReduce] = useState(0); // % flight reduction

  // Time Machine Year Slider
  const [timeMachineYear, setTimeMachineYear] = useState(2026);

  // Re-calculate projected emissions
  const calculateSimulatedEmissions = () => {
    const base = userTwin.emissions;
    
    // 1. Mobility calculations
    // bike reduces car-gas footprint, transit reduces it too.
    const bikeFactor = bikePercent / 100;
    const transitFactor = transitPercent / 100;
    const totalMobilityReduction = Math.min(0.95, bikeFactor * 0.9 + transitFactor * 0.7);
    const simTransportation = Math.max(5, Math.round(base.transportation * (1 - totalMobilityReduction)));

    // 2. Food calculations
    // meatless days reduces food footprint. Max vegetarian is 7 days.
    const foodFactor = meatlessDays / 7;
    // max reduction if going full vegetarian is around 70%
    const simFood = Math.max(45, Math.round(base.food * (1 - foodFactor * 0.7)));

    // 3. Energy calculations
    const energyFactor = solarPercent / 100;
    const simEnergy = Math.max(30, Math.round(base.energy * (1 - energyFactor * 0.9)));

    // 4. Shopping
    // shopping footprint remains constant in simulator, but slightly reduced by general eco-awareness (e.g. 5%)
    const simShopping = Math.round(base.shopping * 0.95);

    // 5. Travel calculations
    const flightFactor = flightReduce / 100;
    const simTravel = Math.max(15, Math.round(base.travel * (1 - flightFactor * 0.9)));

    const simTotal = simTransportation + simFood + simEnergy + simShopping + simTravel;
    const baseTotal = base.total;
    const reductionPercent = Math.round(((baseTotal - simTotal) / (baseTotal || 1)) * 100);

    return {
      total: simTotal,
      reductionPercent: Math.max(0, reductionPercent),
    };
  };

  const { total: simTotal, reductionPercent } = calculateSimulatedEmissions();

  // Generate chart data for 1, 6, 12, 60 months
  const getTimelineData = () => {
    // Current trajectory (worst case)
    const baseTotal = userTwin.emissions.total;
    
    // We will simulate total cumulative emissions saved over time
    return [
      {
        name: 'Start',
        'Worst Case': 0,
        'Expected Case': 0,
        'Best Case': 0,
      },
      {
        name: '1 Month',
        'Worst Case': Math.round(baseTotal * 0.001 * 1),
        'Expected Case': Math.round(simTotal * 0.001 * 1),
        'Best Case': Math.round(simTotal * 0.95 * 0.001 * 1),
      },
      {
        name: '6 Months',
        'Worst Case': Math.round(baseTotal * 0.001 * 6),
        'Expected Case': Math.round(simTotal * 0.001 * 6),
        'Best Case': Math.round(simTotal * 0.9 * 0.001 * 6), // assuming grid decarbonizes over time
      },
      {
        name: '1 Year',
        'Worst Case': Math.round(baseTotal * 0.001 * 12),
        'Expected Case': Math.round(simTotal * 0.001 * 12),
        'Best Case': Math.round(simTotal * 0.85 * 0.001 * 12),
      },
      {
        name: '5 Years',
        'Worst Case': Math.round(baseTotal * 0.001 * 60),
        'Expected Case': Math.round(simTotal * 0.001 * 60),
        'Best Case': Math.round(simTotal * 0.75 * 0.001 * 60),
      },
    ];
  };

  const timelineData = getTimelineData();

  // Timeline year mapping data
  const getPlanetFutureReport = (year: number) => {
    const progress = (year - 2026) / 24; // 0 to 1
    
    // If user has high reduction (>30%)
    if (reductionPercent >= 35) {
      return {
        path: 'Optimized Path (Regenerative)',
        status: 'Safe Zone',
        color: 'var(--accent-green)',
        temp: `+${(1.1 + progress * 0.2).toFixed(2)}°C`,
        forest: `${Math.round(31 - progress * 1)}%`,
        airQuality: 'Excellent (Green index)',
        desc: 'Global carbon sink stabilized. Forestation covers remain healthy, urban smog dissipated.',
      };
    } else {
      return {
        path: 'Current Path (High Emissions)',
        status: 'Catastrophic Risk',
        color: 'var(--accent-red)',
        temp: `+${(1.1 + progress * 1.4).toFixed(2)}°C`,
        forest: `${Math.round(31 - progress * 8)}%`,
        airQuality: 'Hazardous PM2.5 spikes',
        desc: 'Accelerated thermal heating triggers massive ice-sheet collapse. Frequent forest fires, crop yields dropping.',
      };
    }
  };

  const planetReport = getPlanetFutureReport(timeMachineYear);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', paddingBottom: '32px' }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Future Simulator</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '4px', fontSize: '0.9rem' }}>
          Simulate carbon habit corrections and forecast local planetary health trends
        </p>
      </div>

      <div className="grid-cols-2">
        {/* Left: Simulators Controls */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 800, borderBottom: '1px solid var(--glass-border)', paddingBottom: '12px' }}>
            Modify Habits Parameters
          </h2>

          {/* Bike commute slider */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Bike size={16} /> Bicycle Commute %
              </span>
              <span style={{ color: 'var(--accent-green)', fontWeight: 700 }}>{bikePercent}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={bikePercent}
              onChange={(e) => setBikePercent(Number(e.target.value))}
              style={{
                width: '100%',
                height: '6px',
                background: 'rgba(255,255,255,0.06)',
                borderRadius: '3px',
                outline: 'none',
                accentColor: 'var(--accent-green)',
                cursor: 'pointer',
              }}
            />
          </div>

          {/* Meatless days slider */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Utensils size={16} /> Vegetarian Days / Wk
              </span>
              <span style={{ color: 'var(--accent-green)', fontWeight: 700 }}>{meatlessDays} days</span>
            </div>
            <input
              type="range"
              min="0"
              max="7"
              value={meatlessDays}
              onChange={(e) => setMeatlessDays(Number(e.target.value))}
              style={{
                width: '100%',
                height: '6px',
                background: 'rgba(255,255,255,0.06)',
                borderRadius: '3px',
                outline: 'none',
                accentColor: 'var(--accent-green)',
                cursor: 'pointer',
              }}
            />
          </div>

          {/* Public Transit slider */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Compass size={16} /> Public Transit %
              </span>
              <span style={{ color: 'var(--accent-green)', fontWeight: 700 }}>{transitPercent}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={transitPercent}
              onChange={(e) => setTransitPercent(Number(e.target.value))}
              style={{
                width: '100%',
                height: '6px',
                background: 'rgba(255,255,255,0.06)',
                borderRadius: '3px',
                outline: 'none',
                accentColor: 'var(--accent-green)',
                cursor: 'pointer',
              }}
            />
          </div>

          {/* Solar Panel energy Dependency */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Zap size={16} /> Solar Panel Dependency %
              </span>
              <span style={{ color: 'var(--accent-green)', fontWeight: 700 }}>{solarPercent}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={solarPercent}
              onChange={(e) => setSolarPercent(Number(e.target.value))}
              style={{
                width: '100%',
                height: '6px',
                background: 'rgba(255,255,255,0.06)',
                borderRadius: '3px',
                outline: 'none',
                accentColor: 'var(--accent-green)',
                cursor: 'pointer',
              }}
            />
          </div>

          {/* Aviation Reduction */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Plane size={16} /> Flight Reduction %
              </span>
              <span style={{ color: 'var(--accent-green)', fontWeight: 700 }}>{flightReduce}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={flightReduce}
              onChange={(e) => setFlightReduce(Number(e.target.value))}
              style={{
                width: '100%',
                height: '6px',
                background: 'rgba(255,255,255,0.06)',
                borderRadius: '3px',
                outline: 'none',
                accentColor: 'var(--accent-green)',
                cursor: 'pointer',
              }}
            />
          </div>

          {/* Savings summary */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(16,185,129,0.06)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(16,185,129,0.2)', marginTop: '8px' }}>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Calculated Footprint Saved</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--accent-green)' }}>
                {reductionPercent}% Reduction
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>New Twin Footprint</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                {simTotal} kg / mo
              </div>
            </div>
          </div>
        </div>

        {/* Right: Projections Charts */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 800, borderBottom: '1px solid var(--glass-border)', paddingBottom: '12px' }}>
            Cumulative Emissions Saved (Metric Tons)
          </h2>

          <div style={{ width: '100%', height: '260px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timelineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} label={{ value: 'Tons CO₂', angle: -90, position: 'insideLeft', offset: 10, style: { fill: 'var(--text-muted)', fontSize: 10 } }} />
                <Tooltip
                  contentStyle={{
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: '8px',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-body)',
                  }}
                />
                <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: 11 }} />
                <Area type="monotone" dataKey="Worst Case" stroke="var(--accent-red)" strokeWidth={2} fill="rgba(239, 68, 68, 0.05)" />
                <Area type="monotone" dataKey="Expected Case" stroke="var(--accent-blue)" strokeWidth={2} fill="rgba(59, 130, 246, 0.05)" />
                <Area type="monotone" dataKey="Best Case" stroke="var(--accent-green)" strokeWidth={2} fill="rgba(16, 185, 129, 0.05)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            <Info size={16} style={{ color: 'var(--accent-blue)', flexShrink: 0, marginTop: '2px' }} />
            <span>
              Best case factors in local utility grid decarbonization paths under international climate policies combined with your green choices.
            </span>
          </div>
        </div>
      </div>

      {/* WOW Feature: Carbon Time Machine Timeline */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Earth size={20} style={{ color: 'var(--accent-blue)' }} /> Carbon Time Machine (2026 - 2050)
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '24px' }}>
          Drag the timeline to see projections of the global physical environment based on your current simulator settings
        </p>

        {/* Timeline Slider */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '0 8px', marginBottom: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: 700 }}>
            <span>Year 2026 (Present)</span>
            <span style={{ color: 'var(--accent-blue)' }}>Year {timeMachineYear}</span>
            <span>Year 2050 (Future)</span>
          </div>
          <input
            type="range"
            min="2026"
            max="2050"
            value={timeMachineYear}
            onChange={(e) => setTimeMachineYear(Number(e.target.value))}
            style={{
              width: '100%',
              height: '8px',
              background: 'rgba(255,255,255,0.06)',
              borderRadius: '4px',
              outline: 'none',
              accentColor: 'var(--accent-blue)',
              cursor: 'pointer',
            }}
          />
        </div>

        {/* Time machine report card */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px' }}>
          <div
            className="glass-card"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              borderLeft: `4px solid ${planetReport.color}`,
              textAlign: 'center',
              padding: '24px',
            }}
          >
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600 }}>Trajectory State</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: planetReport.color, marginTop: '4px' }}>
              {planetReport.path}
            </div>
            <div style={{ fontSize: '0.8rem', background: 'rgba(255,255,255,0.04)', padding: '4px 10px', borderRadius: '4px', marginTop: '8px', fontWeight: 600 }}>
              {planetReport.status}
            </div>
          </div>

          <div className="glass-card" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', padding: '24px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Avg. Temp Increase</span>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: planetReport.color }}>{planetReport.temp}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Global Forest Cover</span>
              <span style={{ fontSize: '1.25rem', fontWeight: 800 }}>{planetReport.forest}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Air Quality Standard</span>
              <span style={{ fontSize: '1rem', fontWeight: 700 }}>{planetReport.airQuality}</span>
            </div>

            <div style={{ gridColumn: 'span 3', borderTop: '1px solid var(--glass-border)', paddingTop: '12px', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
              {planetReport.desc}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
