import React, { useState, useEffect } from 'react';
import { Globe2, Trees, Car, Droplets } from 'lucide-react';

export const CommunityImpact: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'friends' | 'cities' | 'global'>('friends');

  // Real-time ticking statistics (Wow factor!)
  const [liveTrees, setLiveTrees] = useState(2458920);
  const [liveCO2, setLiveCO2] = useState(84980200); // in kg
  const [liveWater, setLiveWater] = useState(41258900); // in gallons
  const [liveCars, setLiveCars] = useState(18590);

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveTrees((prev) => prev + (Math.random() > 0.6 ? 1 : 0));
      setLiveCO2((prev) => prev + Math.round(Math.random() * 5 + 1));
      setLiveWater((prev) => prev + Math.round(Math.random() * 8 + 2));
      setLiveCars((prev) => prev + (Math.random() > 0.95 ? 1 : 0));
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  const friendsData = [
    { rank: 1, name: 'Clara Oswald', score: 94, co2Saved: 850, location: 'London' },
    { rank: 2, name: 'Lucas Sinclair (You)', score: 72, co2Saved: 610, location: 'Chicago' },
    { rank: 3, name: 'Dustin Henderson', score: 62, co2Saved: 490, location: 'Indiana' },
    { rank: 4, name: 'Mike Wheeler', score: 38, co2Saved: 220, location: 'Indiana' },
    { rank: 5, name: 'Will Byers', score: 32, co2Saved: 180, location: 'California' },
  ];

  const citiesData = [
    { rank: 1, name: 'Copenhagen, Denmark', score: 89, co2Saved: '14.2M tons', activeTwins: 42000 },
    { rank: 2, name: 'Amsterdam, Netherlands', score: 85, co2Saved: '12.8M tons', activeTwins: 38500 },
    { rank: 3, name: 'Seattle, USA', score: 71, co2Saved: '8.4M tons', activeTwins: 29000 },
    { rank: 4, name: 'London, UK', score: 64, co2Saved: '9.1M tons', activeTwins: 31000 },
    { rank: 5, name: 'Tokyo, Japan', score: 58, co2Saved: '11.5M tons', activeTwins: 52000 },
  ];

  const globalData = [
    { rank: 1, name: 'Patagonia Inc.', score: 96, co2Saved: '2.5M tons', type: 'Enterprise' },
    { rank: 2, name: 'EcoAlliance Co-op', score: 91, co2Saved: '1.2M tons', type: 'Community' },
    { rank: 3, name: 'City of Stockholm', score: 88, co2Saved: '850K tons', type: 'Municipality' },
    { rank: 4, name: 'Ecosia Network', score: 84, co2Saved: '1.8M tons', type: 'Enterprise' },
    { rank: 5, name: 'GreenSpace India', score: 81, co2Saved: '920K tons', type: 'Community' },
  ];

  // Community-wide GitHub contribution graph: 7 rows x 32 columns
  const generateCommunityHeatmap = () => {
    const cells = [];
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 48; c++) {
        // High density of activity representing the whole community
        const level = (r * 7 + c * 3) % 5;
        cells.push(level);
      }
    }
    return cells;
  };
  const communityHeatmapCells = generateCommunityHeatmap();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', paddingBottom: '32px' }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Community Impact</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '4px', fontSize: '0.9rem' }}>
          Compare rankings, coordinate clean projects, and monitor global cumulative offset trackers
        </p>
      </div>

      {/* Planet Impact Meter Row (Live counters) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
        <div className="glass-panel glow-pulse-green" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className="flex-center" style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(16,185,129,0.1)', color: 'var(--accent-green)' }}>
            <Trees size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Trees Planted</span>
            <div style={{ fontSize: '1.3rem', fontWeight: 800 }}>
              {liveTrees.toLocaleString()}
            </div>
            <span style={{ fontSize: '0.65rem', color: 'var(--accent-green)', fontWeight: 600 }}>Ticking up live</span>
          </div>
        </div>

        <div className="glass-panel glow-pulse-green" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className="flex-center" style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(59,130,246,0.1)', color: 'var(--accent-blue)' }}>
            <Globe2 size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>CO₂ Saved (kg)</span>
            <div style={{ fontSize: '1.3rem', fontWeight: 800 }}>
              {liveCO2.toLocaleString()}
            </div>
            <span style={{ fontSize: '0.65rem', color: 'var(--accent-green)', fontWeight: 600 }}>Ticking up live</span>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className="flex-center" style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(234,179,8,0.1)', color: 'var(--accent-yellow)' }}>
            <Car size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Cars Retired</span>
            <div style={{ fontSize: '1.3rem', fontWeight: 800 }}>
              {liveCars.toLocaleString()}
            </div>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>From EV retrofits</span>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className="flex-center" style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(139,92,246,0.1)', color: 'var(--accent-purple)' }}>
            <Droplets size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Water Saved (gal)</span>
            <div style={{ fontSize: '1.3rem', fontWeight: 800 }}>
              {liveWater.toLocaleString()}
            </div>
            <span style={{ fontSize: '0.65rem', color: 'var(--accent-green)', fontWeight: 600 }}>Ticking up live</span>
          </div>
        </div>
      </div>

      <div className="grid-cols-2">
        {/* Left: Leaderboard rankings */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Impact Leaderboards</h3>
            
            {/* Tabs */}
            <div style={{ display: 'flex', gap: '4px', background: 'rgba(255,255,255,0.04)', padding: '2px', borderRadius: '6px' }}>
              {(['friends', 'cities', 'global'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    border: 'none',
                    background: activeTab === tab ? 'rgba(255,255,255,0.08)' : 'transparent',
                    color: activeTab === tab ? 'var(--text-primary)' : 'var(--text-secondary)',
                    padding: '6px 12px',
                    borderRadius: '4px',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    textTransform: 'capitalize',
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* List display */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {activeTab === 'friends' &&
              friendsData.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 16px',
                    background: item.rank === 2 ? 'rgba(16,185,129,0.08)' : 'rgba(255,255,255,0.02)',
                    border: item.rank === 2 ? '1px solid rgba(16,185,129,0.2)' : '1px solid transparent',
                    borderRadius: '8px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 800, color: idx === 0 ? 'var(--accent-yellow)' : 'var(--text-muted)' }}>
                      #{item.rank}
                    </span>
                    <div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{item.name}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Location: {item.location}</div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-green)' }}>{item.score}/100</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Saved {item.co2Saved}kg/mo</div>
                  </div>
                </div>
              ))}

            {activeTab === 'cities' &&
              citiesData.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 16px',
                    background: 'rgba(255,255,255,0.02)',
                    borderRadius: '8px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 800, color: idx === 0 ? 'var(--accent-yellow)' : 'var(--text-muted)' }}>
                      #{item.rank}
                    </span>
                    <div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{item.name}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{item.activeTwins.toLocaleString()} active twins</div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-green)' }}>{item.score}/100</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Saved {item.co2Saved}</div>
                  </div>
                </div>
              ))}

            {activeTab === 'global' &&
              globalData.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 16px',
                    background: 'rgba(255,255,255,0.02)',
                    borderRadius: '8px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 800, color: idx === 0 ? 'var(--accent-yellow)' : 'var(--text-muted)' }}>
                      #{item.rank}
                    </span>
                    <div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{item.name}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Sector: {item.type}</div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-green)' }}>{item.score}/100</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Saved {item.co2Saved}</div>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Right: Community heatmaps and projects */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Community activity graph */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '8px' }}>Community Activity Graph</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginBottom: '16px' }}>
              Collective ecological contributions made across all global regions today
            </p>

            <div className="contribution-grid" style={{ gridTemplateRows: 'repeat(7, 10px)' }}>
              {communityHeatmapCells.map((level, idx) => (
                <div
                  key={idx}
                  className={`contribution-cell level-${level}`}
                  style={{ width: '10px', height: '10px' }}
                />
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '6px', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '8px' }}>
              <span>Less</span>
              <div className="contribution-cell"></div>
              <div className="contribution-cell level-1"></div>
              <div className="contribution-cell level-2"></div>
              <div className="contribution-cell level-3"></div>
              <div className="contribution-cell level-4"></div>
              <span>More</span>
            </div>
          </div>

          {/* Active community project */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '4px' }}>Active Community Project</h3>
            <span style={{ fontSize: '0.7rem', color: 'var(--accent-orange)', fontWeight: 600 }}>🔥 94% Funded</span>

            <div className="glass-card" style={{ padding: '16px', marginTop: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600, fontSize: '0.85rem' }}>
                <span>Andean Rainforest Reforestation</span>
                <span>$24,500 / $26,000</span>
              </div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: '8px 0' }}>
                Acquiring agricultural plots to plant 25,000 native broadleaf trees in Colombia.
              </p>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '12px 0 16px 0' }}>
                <div style={{ flex: 1, height: '6px', background: 'rgba(255,255,255,0.06)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: '94%', height: '100%', background: 'var(--accent-green)', borderRadius: '3px' }}></div>
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>94%</span>
              </div>

              <button
                onClick={() => alert('Project contribution mock screen! In production, this opens a Stripe billing dialog.')}
                className="glass-btn glass-btn-primary"
                style={{ fontSize: '0.75rem', padding: '8px 14px', width: '100%', display: 'flex', justifyContent: 'center' }}
              >
                Donate carbon offset credits
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
