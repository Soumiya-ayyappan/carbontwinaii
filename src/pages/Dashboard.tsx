import React, { useState, useEffect } from 'react';
import { useCarbonTwin } from '../context/CarbonTwinContext';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';
import { Trees, Car, Zap, Droplets, Info, Search, HelpCircle, ArrowRight, ShieldCheck, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';

export const Dashboard: React.FC = () => {
  const {
    userTwin,
    setCommandPaletteOpen,
    setActivePage,
    challenges
  } = useCarbonTwin();

  const [earthRotation, setEarthRotation] = useState(0);

  // Rotate the 3D-like Earth SVG
  useEffect(() => {
    const interval = setInterval(() => {
      setEarthRotation((prev) => (prev + 0.8) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // Format emissions values
  const { transportation, food, energy, shopping, travel, total } = userTwin.emissions;
  const score = userTwin.lifestyleScore;

  // Mock Trend Data based on habits
  const trendData = [
    { name: 'Mon', emissions: Math.round(total / 30 * 1.1) },
    { name: 'Tue', emissions: Math.round(total / 30 * 0.95) },
    { name: 'Wed', emissions: Math.round(total / 30 * 0.9) },
    { name: 'Thu', emissions: Math.round(total / 30 * 1.05) },
    { name: 'Fri', emissions: Math.round(total / 30 * 0.8) }, // vegetarian day
    { name: 'Sat', emissions: Math.round(total / 30 * 1.15) },
    { name: 'Sun', emissions: Math.round(total / 30 * 0.7) }, // minimal travel day
  ];

  // Pie chart data
  const pieData = [
    { name: 'Mobility', value: transportation, color: '#10b981' },
    { name: 'Nutrition', value: food, color: '#3b82f6' },
    { name: 'Home Energy', value: energy, color: '#eab308' },
    { name: 'Shopping', value: shopping, color: '#8b5cf6' },
    { name: 'Travel', value: travel, color: '#f97316' },
  ];

  // Heatmap: 24 columns x 7 rows = 168 days
  const heatmapRows = 7;
  const heatmapCols = 32;
  const generateHeatmap = () => {
    const cells = [];
    for (let r = 0; r < heatmapRows; r++) {
      for (let c = 0; c < heatmapCols; c++) {
        // Pseudo-random level of green based on row/col index
        const hash = (r * 12 + c * 7) % 5;
        cells.push({
          row: r,
          col: c,
          level: hash === 0 ? 0 : hash, // 0 to 4
          date: `Day -${(heatmapCols - c) * 7 + r}`,
        });
      }
    }
    return cells;
  };
  const heatmapCells = generateHeatmap();

  // Dynamic Earth Color based on Footprint score
  const getEarthColors = () => {
    if (score >= 75) {
      return { ocean: '#1e3a8a', land: '#059669', atmosphere: 'rgba(16, 185, 129, 0.2)' }; // Clean Green
    } else if (score >= 50) {
      return { ocean: '#1e40af', land: '#ca8a04', atmosphere: 'rgba(234, 179, 8, 0.15)' }; // Moderate Yellowish
    } else {
      return { ocean: '#311010', land: '#b91c1c', atmosphere: 'rgba(239, 68, 68, 0.2)' }; // Polluted Red
    }
  };

  const earthColors = getEarthColors();

  // Active challenges
  const activeChallengesCount = challenges.filter(c => c.status === 'active').length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Top Banner Search / Command Palette */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, margin: 0 }}>Carbon Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '4px', fontSize: '0.9rem' }}>
            Real-time synchronization of your ecological digital twin
          </p>
        </div>

        {/* Command Search Hook */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            onClick={() => setCommandPaletteOpen(true)}
            className="glass-panel"
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '10px 16px',
              gap: '12px',
              cursor: 'pointer',
              width: '280px',
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
            }}
          >
            <Search size={16} />
            <span>Search or command (Ctrl + K)</span>
          </div>

          <div
            onClick={() => alert('Global hotkeys:\ng+d: Dashboard\ng+t: Carbon Twin\ng+s: Simulator\ng+c: Coach\ng+l: Challenges\ng+e: Detective\ng+m: Community\ng+r: Recommendations\ng+p: Marketplace\ng+f: Reports\nt+t: Toggle Theme\nc+o: Confetti Burst\ns+c: Scan activities')}
            className="glass-btn"
            style={{ padding: '10px', borderRadius: '50%' }}
            title="Keyboard Shortcuts"
          >
            <HelpCircle size={16} />
          </div>
        </div>
      </div>

      {/* Grid: Twin Radial Score & 3D Earth Globe */}
      <div className="grid-cols-2">
        {/* Core Digital Twin Score */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel"
          style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '360px' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-green)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Lifestyle Score
              </span>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginTop: '4px' }}>Digital Twin Health</h2>
            </div>
            <div className="glass-card" style={{ padding: '6px 12px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 600 }}>
              {score >= 70 ? '🟢 Eco Elite' : score >= 40 ? '🟡 Transitioning' : '🔴 Critical Impact'}
            </div>
          </div>

          {/* Radial score layout */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1, margin: '20px 0', gap: '32px' }}>
            <div style={{ position: 'relative', width: '150px', height: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {/* Radial Circle */}
              <svg width="150" height="150" viewBox="0 0 150 150">
                <circle cx="75" cy="75" r="65" stroke="rgba(255,255,255,0.05)" strokeWidth="12" fill="none" />
                <circle
                  cx="75"
                  cy="75"
                  r="65"
                  stroke="url(#scoreGradient)"
                  strokeWidth="12"
                  strokeDasharray={`${2 * Math.PI * 65}`}
                  strokeDashoffset={`${2 * Math.PI * 65 * (1 - score / 100)}`}
                  strokeLinecap="round"
                  fill="none"
                  transform="rotate(-90 75 75)"
                  style={{ transition: 'stroke-dashoffset 0.8s ease-in-out' }}
                />
                <defs>
                  <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
              </svg>
              <div style={{ position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1 }}>{score}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px', fontWeight: 500 }}>out of 100</span>
              </div>
            </div>

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Current Footprint</span>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: score >= 50 ? 'var(--text-primary)' : 'var(--accent-red)' }}>
                  {total} kg CO₂ / mo
                </div>
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Target Budget</span>
                <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--accent-green)' }}>
                  600 kg CO₂ / mo
                </div>
              </div>
              <button
                onClick={() => setActivePage('twin')}
                className="glass-btn"
                style={{ fontSize: '0.8rem', padding: '8px 12px', alignSelf: 'flex-start', marginTop: '4px' }}
              >
                Refine Profile <ArrowRight size={14} />
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--glass-border)', paddingTop: '12px' }}>
            <Info size={14} style={{ color: 'var(--accent-blue)' }} />
            <span>
              {score >= 70
                ? 'Your footprint is outstanding! Below typical global average.'
                : 'High aviation & meat footprint detected. Check Recommendations.'}
            </span>
          </div>
        </motion.div>

        {/* 3D Earth Globe Visualizer */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-panel glow-pulse-green"
          style={{ padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '360px', overflow: 'hidden', position: 'relative' }}
        >
          {/* Atmosphere overlay glow */}
          <div
            style={{
              position: 'absolute',
              width: '240px',
              height: '240px',
              borderRadius: '50%',
              background: earthColors.atmosphere,
              filter: 'blur(30px)',
              zIndex: 0,
              pointerEvents: 'none',
              transition: 'background 1s ease',
            }}
          />

          <div style={{ width: '220px', height: '220px', zIndex: 5, transform: `rotate(${earthRotation}deg)`, transition: 'transform 0.05s linear' }}>
            <svg viewBox="0 0 100 100" width="100%" height="100%">
              {/* Ocean */}
              <circle cx="50" cy="50" r="45" fill={earthColors.ocean} style={{ transition: 'fill 1s ease' }} />
              {/* Landmass 1 */}
              <path
                d="M 25 40 Q 30 25 45 30 Q 55 20 65 30 Q 60 45 45 45 Q 35 55 25 40 Z"
                fill={earthColors.land}
                style={{ transition: 'fill 1s ease' }}
              />
              {/* Landmass 2 */}
              <path
                d="M 50 65 Q 60 55 70 60 Q 80 70 70 80 Q 55 80 50 65 Z"
                fill={earthColors.land}
                style={{ transition: 'fill 1s ease' }}
              />
              {/* Landmass 3 */}
              <path
                d="M 70 30 Q 80 20 85 30 Q 90 45 80 40 Q 75 35 70 30 Z"
                fill={earthColors.land}
                style={{ transition: 'fill 1s ease' }}
              />
              {/* Grid lines */}
              <circle cx="50" cy="50" r="45" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" fill="none" />
              <line x1="5" y1="50" x2="95" y2="50" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
              <line x1="50" y1="5" x2="50" y2="95" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
            </svg>
          </div>

          <div style={{ marginTop: '16px', zIndex: 10, textAlign: 'center' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Planet Twin Health Gauge</div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: score >= 50 ? 'var(--accent-green)' : 'var(--accent-red)', marginTop: '2px' }}>
              {score >= 70 ? 'Climate Regenerative' : score >= 40 ? 'Sustainable Threshold' : 'Atmospheric Strain'}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Mini Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className="flex-center" style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(16,185,129,0.1)', color: 'var(--accent-green)' }}>
            <Trees size={22} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Trees Offset Equivalent</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800 }}>{Math.round(total / 22)} trees / yr</div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className="flex-center" style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(59,130,246,0.1)', color: 'var(--accent-blue)' }}>
            <Car size={22} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Gas Car Miles Saved</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800 }}>980 miles / mo</div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className="flex-center" style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(234,179,8,0.1)', color: 'var(--accent-yellow)' }}>
            <Zap size={22} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Grid Electricity Saved</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800 }}>450 kWh</div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className="flex-center" style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(139,92,246,0.1)', color: 'var(--accent-purple)' }}>
            <Droplets size={22} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Water Conserved</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800 }}>1,250 Gallons</div>
          </div>
        </div>
      </div>

      {/* Grid: Charts Area */}
      <div className="grid-cols-2">
        {/* Footprint Trends Area Chart */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '16px' }}>Weekly Footprint Trend</h3>
          <div style={{ width: '100%', height: '240px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorEmissions" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="5%" stopColor="var(--accent-green)" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="var(--accent-green)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: '8px',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-body)',
                  }}
                />
                <Area type="monotone" dataKey="emissions" stroke="var(--accent-green)" strokeWidth={2} fillOpacity={1} fill="url(#colorEmissions)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Source breakdown chart */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '16px' }}>Carbon Source Distribution</h3>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '24px', flex: 1 }}>
            <div style={{ width: '150px', height: '150px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            {/* Legend */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
              {pieData.map((d, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: d.color }}></div>
                    <span style={{ color: 'var(--text-secondary)' }}>{d.name}</span>
                  </div>
                  <span style={{ fontWeight: 600 }}>{Math.round(d.value)} kg ({Math.round((d.value / (total || 1)) * 100)}%)</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* GitHub Contribution Heatmap */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Green Habits Heatmap</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '2px' }}>
              Your daily streak and carbon-reduction logs for the past 224 days
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
            <span>Less</span>
            <div className="contribution-cell" style={{ background: 'rgba(255,255,255,0.05)' }}></div>
            <div className="contribution-cell level-1"></div>
            <div className="contribution-cell level-2"></div>
            <div className="contribution-cell level-3"></div>
            <div className="contribution-cell level-4"></div>
            <span>More</span>
          </div>
        </div>

        {/* Heatmap Grid */}
        <div className="contribution-grid">
          {heatmapCells.map((cell, idx) => (
            <div
              key={idx}
              className={`contribution-cell level-${cell.level}`}
              title={`${cell.date}: Level ${cell.level} green activities recorded.`}
            />
          ))}
        </div>
      </div>

      {/* Bottom Section: Active Challenges and Leaderboard */}
      <div className="grid-cols-2" style={{ marginBottom: '24px' }}>
        {/* Quick Challenge widget */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldCheck size={18} style={{ color: 'var(--accent-green)' }} /> Active Mission
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '2px' }}>
              Completing missions directly increases your carbon twin score
            </p>
            
            {activeChallengesCount > 0 ? (
              <div className="glass-card" style={{ marginTop: '20px', padding: '16px', borderLeft: '4px solid var(--accent-green)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>No-Plastic Week</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--accent-green)', fontWeight: 600 }}>+300 XP</span>
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Avoid single-use plastics for 7 full days. Buy reusable items in the marketplace.
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '12px' }}>
                  <div style={{ flex: 1, height: '6px', background: 'rgba(255,255,255,0.06)', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ width: '40%', height: '100%', background: 'var(--accent-green)' }}></div>
                  </div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>40%</span>
                </div>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                No active challenges. Head to Eco Challenges to activate one!
              </div>
            )}
          </div>

          <button
            onClick={() => setActivePage('challenges')}
            className="glass-btn glass-btn-primary"
            style={{ fontSize: '0.8rem', padding: '10px 16px', marginTop: '16px', display: 'flex', alignSelf: 'flex-start' }}
          >
            Browse Eco Challenges <ArrowRight size={14} />
          </button>
        </div>

        {/* Global Leaderboard widget */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Trophy size={18} style={{ color: 'var(--accent-yellow)' }} /> Local Leaderboard
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '2px' }}>
              Top performers in your area based on Twin Score
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '16px' }}>
              {[
                { rank: 1, name: 'Clara Oswald', score: 94, isSelf: false },
                { rank: 2, name: 'Lucas Sinclair (You)', score: score, isSelf: true },
                { rank: 3, name: 'Dustin Henderson', score: 62, isSelf: false },
                { rank: 4, name: 'Mike Wheeler', score: 38, isSelf: false },
              ]
                .sort((a, b) => b.score - a.score)
                .map((user, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      background: user.isSelf ? 'rgba(16,185,129,0.08)' : 'rgba(255,255,255,0.02)',
                      border: user.isSelf ? '1px solid rgba(16,185,129,0.3)' : '1px solid transparent',
                      fontSize: '0.8rem',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontWeight: 700, color: idx === 0 ? 'var(--accent-yellow)' : 'var(--text-secondary)' }}>
                        #{idx + 1}
                      </span>
                      <span style={{ fontWeight: user.isSelf ? 700 : 500 }}>{user.name}</span>
                    </div>
                    <span style={{ fontWeight: 700, color: 'var(--accent-green)' }}>{user.score} / 100</span>
                  </div>
                ))}
            </div>
          </div>

          <button
            onClick={() => setActivePage('community')}
            className="glass-btn"
            style={{ fontSize: '0.8rem', padding: '10px 16px', marginTop: '16px', display: 'flex', alignSelf: 'flex-start' }}
          >
            Explore Community Rankings <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
