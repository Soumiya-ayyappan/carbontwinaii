import React, { useState } from 'react';
import { useCarbonTwin, type Habits } from '../context/CarbonTwinContext';
import { Car, Utensils, Zap, ShoppingBag, Plane, RefreshCw, CheckCircle2, AlertTriangle, HeartPulse } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const CarbonTwinProfile: React.FC = () => {
  const { userTwin, updateHabits } = useCarbonTwin();
  const [isCalibrating, setIsCalibrating] = useState(false);
  const [calibrationProgress, setCalibrationProgress] = useState(0);

  const [localHabits, setLocalHabits] = useState<Habits>(userTwin.habits);

  const handleHabitChange = (category: keyof Habits, value: string) => {
    setLocalHabits((prev) => ({ ...prev, [category]: value }));
  };

  const startCalibration = () => {
    setIsCalibrating(true);
    setCalibrationProgress(0);
    
    const interval = setInterval(() => {
      setCalibrationProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            updateHabits(localHabits);
            setIsCalibrating(false);
          }, 300);
          return 100;
        }
        return prev + 5;
      });
    }, 80);
  };

  const { transportation, food, energy, shopping, travel } = localHabits;
  const score = userTwin.lifestyleScore;
  const { emissions } = userTwin;

  const transportOptions = [
    { value: 'car-gas', label: 'Gasoline Combustion Vehicle', desc: 'Single commuter, standard sedan' },
    { value: 'car-ev', label: 'Electric Vehicle (EV)', desc: 'Zero tailpipe emissions, grid charged' },
    { value: 'public-transit', label: 'Public Rapid Transit', desc: 'Subway, train, or city buses' },
    { value: 'bicycle', label: 'Bicycle / Micro-mobility', desc: '100% active mechanical transit' },
  ];

  const foodOptions = [
    { value: 'heavy-meat', label: 'Meat-Heavy Omnivore', desc: 'Regular beef, pork, and dairy intake' },
    { value: 'low-meat', label: 'Low-Meat Flexitarian', desc: 'Primarily chicken, fish, and greens' },
    { value: 'vegetarian', label: 'Vegetarian Diet', desc: 'Zero meat consumption, includes dairy/eggs' },
    { value: 'vegan', label: '100% Plant-Based Vegan', desc: 'No animal products, low agricultural impact' },
  ];

  const energyOptions = [
    { value: 'coal-grid', label: 'Standard Coal-Powered Grid', desc: 'Utility power from fossil fuels' },
    { value: 'hybrid-grid', label: 'Mixed Grid + Clean Energy Co-op', desc: 'Nuclear, wind, and gas mix' },
    { value: 'solar-panels', label: 'Residential Solar Array', desc: 'On-site generation, solar self-reliance' },
  ];

  const shoppingOptions = [
    { value: 'high', label: 'Frequent Buyer / Trend Follower', desc: 'Regular electronics, fast fashion shipping' },
    { value: 'moderate', label: 'Conscious Consumer', desc: 'Occasional purchases, durability focused' },
    { value: 'minimalist', label: 'Circular Minimalist', desc: 'Buying second-hand, zero-waste products' },
  ];

  const travelOptions = [
    { value: 'frequent-flights', label: 'Frequent Aviation (4+ / yr)', desc: 'Long haul business/leisure flights' },
    { value: 'occasional-flights', label: 'Occasional Aviation (1-3 / yr)', desc: 'Limited short-haul vacation flights' },
    { value: 'train-only', label: 'Aviation-Free / Ground Travel', desc: 'Cross-country train, bus, or carpools' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', paddingBottom: '32px' }}>
      {/* Page Header */}
      <div>
        <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Digital Twin Configurator</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '4px', fontSize: '0.9rem' }}>
          Tune your real-world habits to re-calibrate your virtual carbon replica
        </p>
      </div>

      <div className="grid-cols-2">
        {/* Left Side: Inputs questionnaire */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, borderBottom: '1px solid var(--glass-border)', paddingBottom: '12px' }}>
            Habits Questionnaire
          </h2>

          {/* Transportation */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Car size={16} /> Mobility & Commuting
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {transportOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => handleHabitChange('transportation', opt.value)}
                  style={{
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: '1px solid',
                    borderColor: transportation === opt.value ? 'var(--accent-green)' : 'var(--glass-border)',
                    background: transportation === opt.value ? 'rgba(16, 185, 129, 0.08)' : 'rgba(255, 255, 255, 0.02)',
                    color: transportation === opt.value ? 'var(--text-primary)' : 'var(--text-secondary)',
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                  }}
                >
                  <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{opt.label}</div>
                  <div style={{ fontSize: '0.7rem', opacity: 0.7, marginTop: '2px' }}>{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Food */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Utensils size={16} /> Diet & Food Habits
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {foodOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => handleHabitChange('food', opt.value)}
                  style={{
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: '1px solid',
                    borderColor: food === opt.value ? 'var(--accent-green)' : 'var(--glass-border)',
                    background: food === opt.value ? 'rgba(16, 185, 129, 0.08)' : 'rgba(255, 255, 255, 0.02)',
                    color: food === opt.value ? 'var(--text-primary)' : 'var(--text-secondary)',
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                  }}
                >
                  <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{opt.label}</div>
                  <div style={{ fontSize: '0.7rem', opacity: 0.7, marginTop: '2px' }}>{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Home Energy */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Zap size={16} /> Home Energy Infrastructure
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {energyOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => handleHabitChange('energy', opt.value)}
                  style={{
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: '1px solid',
                    borderColor: energy === opt.value ? 'var(--accent-green)' : 'var(--glass-border)',
                    background: energy === opt.value ? 'rgba(16, 185, 129, 0.08)' : 'rgba(255, 255, 255, 0.02)',
                    color: energy === opt.value ? 'var(--text-primary)' : 'var(--text-secondary)',
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                  }}
                >
                  <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{opt.label}</div>
                  <div style={{ fontSize: '0.7rem', opacity: 0.7, marginTop: '2px' }}>{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Shopping */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ShoppingBag size={16} /> Shopping & Consumables
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {shoppingOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => handleHabitChange('shopping', opt.value)}
                  style={{
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: '1px solid',
                    borderColor: shopping === opt.value ? 'var(--accent-green)' : 'var(--glass-border)',
                    background: shopping === opt.value ? 'rgba(16, 185, 129, 0.08)' : 'rgba(255, 255, 255, 0.02)',
                    color: shopping === opt.value ? 'var(--text-primary)' : 'var(--text-secondary)',
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                  }}
                >
                  <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{opt.label}</div>
                  <div style={{ fontSize: '0.7rem', opacity: 0.7, marginTop: '2px' }}>{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Travel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Plane size={16} /> Aviation Frequency
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {travelOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => handleHabitChange('travel', opt.value)}
                  style={{
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: '1px solid',
                    borderColor: travel === opt.value ? 'var(--accent-green)' : 'var(--glass-border)',
                    background: travel === opt.value ? 'rgba(16, 185, 129, 0.08)' : 'rgba(255, 255, 255, 0.02)',
                    color: travel === opt.value ? 'var(--text-primary)' : 'var(--text-secondary)',
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                  }}
                >
                  <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{opt.label}</div>
                  <div style={{ fontSize: '0.7rem', opacity: 0.7, marginTop: '2px' }}>{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Trigger Twin Generation */}
          <button
            onClick={startCalibration}
            disabled={isCalibrating}
            className="glass-btn glass-btn-primary flex-center"
            style={{ width: '100%', padding: '14px', fontWeight: 600, marginTop: '12px' }}
          >
            <RefreshCw size={18} className={isCalibrating ? 'scan-line' : ''} style={{ animation: isCalibrating ? 'spin 1s linear infinite' : 'none' }} />
            {isCalibrating ? `Calibrating Twin (${calibrationProgress}%)` : 'Synchronize Digital Twin'}
          </button>
        </div>

        {/* Right Side: Digital twin showcase */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Main Twin Profile Card */}
          <AnimatePresence mode="wait">
            {isCalibrating ? (
              <motion.div
                key="calibrating"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-panel"
                style={{
                  height: '240px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '24px',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div className="scan-line"></div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '8px' }}>Scanning Neural Carbon Net...</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textAlign: 'center', maxWidth: '300px' }}>
                  Injecting activity datasets, resolving local grid dependencies, and generating emission matrices.
                </p>
                {/* Progress bar */}
                <div style={{ width: '80%', height: '8px', background: 'rgba(255,255,255,0.06)', borderRadius: '4px', overflow: 'hidden', marginTop: '20px' }}>
                  <div style={{ width: `${calibrationProgress}%`, height: '100%', background: 'var(--accent-green)', transition: 'width 0.1s ease' }}></div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="twin-display"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass-panel"
                style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div
                    className="flex-center glow-pulse-green"
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '50%',
                      background: 'rgba(16,185,129,0.1)',
                      border: '2px solid var(--accent-green)',
                      fontSize: '1.5rem',
                    }}
                  >
                    👤
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>CarbonTwin #7209-A</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '2px' }}>
                      Status: Active & Calibrated
                    </p>
                  </div>
                </div>

                {/* Score Indicator */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Lifestyle Efficiency Score</span>
                    <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--accent-green)' }}>
                      {score} <span style={{ fontSize: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>/ 100</span>
                    </div>
                  </div>
                  <HeartPulse size={40} style={{ color: 'var(--accent-green)' }} />
                </div>

                {/* Top Emission Sources list */}
                <div>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '12px' }}>Emission Distribution</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {[
                      { name: 'Mobility', value: emissions.transportation, max: 450, color: '#10b981' },
                      { name: 'Nutrition', value: emissions.food, max: 240, color: '#3b82f6' },
                      { name: 'Home Energy', value: emissions.energy, max: 380, color: '#eab308' },
                      { name: 'Shopping', value: emissions.shopping, max: 180, color: '#8b5cf6' },
                      { name: 'Travel (Aviation)', value: emissions.travel, max: 400, color: '#f97316' },
                    ].map((item, idx) => {
                      const percentage = (item.value / (emissions.total || 1)) * 100;
                      return (
                        <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                            <span style={{ color: 'var(--text-secondary)' }}>{item.name}</span>
                            <span style={{ fontWeight: 600 }}>{item.value} kg / month ({Math.round(percentage)}%)</span>
                          </div>
                          <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.06)', borderRadius: '4px', overflow: 'hidden' }}>
                            <div style={{ width: `${(item.value / item.max) * 100}%`, height: '100%', backgroundColor: item.color, borderRadius: '4px' }}></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Strengths & Weaknesses Cards */}
          <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 800 }}>Twin Observations</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {/* Strengths */}
              <div>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-green)' }}>Strengths</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '6px' }}>
                  {userTwin.strengths.length > 0 ? (
                    userTwin.strengths.map((str, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        <CheckCircle2 size={14} style={{ color: 'var(--accent-green)', flexShrink: 0 }} />
                        <span>{str}</span>
                      </div>
                    ))
                  ) : (
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>None observed. Update habits to establish strengths.</div>
                  )}
                </div>
              </div>

              {/* Weaknesses */}
              <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '12px' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-red)' }}>Weaknesses</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '6px' }}>
                  {userTwin.weaknesses.length > 0 ? (
                    userTwin.weaknesses.map((weak, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        <AlertTriangle size={14} style={{ color: 'var(--accent-red)', flexShrink: 0 }} />
                        <span>{weak}</span>
                      </div>
                    ))
                  ) : (
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>None observed. Your twin is perfectly clean!</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};
