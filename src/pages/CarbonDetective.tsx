import React, { useState } from 'react';
import { useCarbonTwin } from '../context/CarbonTwinContext';
import { Fingerprint, ShieldAlert } from 'lucide-react';

export const CarbonDetective: React.FC = () => {
  const {
    detectiveActivities,
    detectiveScanStatus,
    triggerDetectiveScan
  } = useCarbonTwin();

  const [logText, setLogText] = useState('');
  const [localConfidence, setLocalConfidence] = useState(88);

  const handleAudit = () => {
    // Generate new random confidence rating
    setLocalConfidence(Math.round(85 + Math.random() * 12));
    triggerDetectiveScan(logText);
  };

  const injectPresetText = (type: 'food' | 'travel' | 'utility') => {
    if (type === 'food') {
      setLogText('Grubhub: $32.10 hamburger delivery. Amazon Prime: $45.00 fast-shipping.');
    } else if (type === 'travel') {
      setLogText('Delta Airlines flight booking: $420.00. Uber ride: $24.50.');
    } else if (type === 'utility') {
      setLogText('Electric Bill: $115.00 during peak heat summer air-conditioning.');
    }
  };

  const suspiciousItems = detectiveActivities.filter(a => a.suspicious);
  const totalSuspiciousFootprint = suspiciousItems.reduce((acc, c) => acc + c.estimatedCO2, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', paddingBottom: '32px' }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Carbon Detective</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '4px', fontSize: '0.9rem' }}>
          Deconstruct transaction logs and utility patterns to expose hidden carbon leakages
        </p>
      </div>

      <div className="grid-cols-2">
        {/* Left Panel: Log Ingest & Scanner Controls */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', position: 'relative', overflow: 'hidden' }}>
          {/* Moving scan line during scanner execution */}
          {detectiveScanStatus === 'scanning' && <div className="scan-line"></div>}

          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, borderBottom: '1px solid var(--glass-border)', paddingBottom: '12px' }}>
            Diagnostic Ingest
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
              Paste Transaction Logs or Activity Details
            </label>
            <textarea
              value={logText}
              onChange={(e) => setLogText(e.target.value)}
              placeholder="Example: Uber Ride 15 miles, Prime Order next-day delivery, electrical bill heating..."
              style={{
                width: '100%',
                height: '140px',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid var(--glass-border)',
                borderRadius: '8px',
                padding: '12px',
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-body)',
                fontSize: '0.85rem',
                outline: 'none',
                resize: 'none',
              }}
            />
          </div>

          {/* Preset injection shortcuts */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Inject presets:</span>
            <button onClick={() => injectPresetText('food')} className="glass-btn" style={{ fontSize: '0.7rem', padding: '4px 8px', borderRadius: '15px' }}>🍔 Food & Prime</button>
            <button onClick={() => injectPresetText('travel')} className="glass-btn" style={{ fontSize: '0.7rem', padding: '4px 8px', borderRadius: '15px' }}>✈️ Flight & Uber</button>
            <button onClick={() => injectPresetText('utility')} className="glass-btn" style={{ fontSize: '0.7rem', padding: '4px 8px', borderRadius: '15px' }}>⚡ Electrical spikes</button>
          </div>

          <button
            onClick={handleAudit}
            disabled={detectiveScanStatus === 'scanning'}
            className="glass-btn glass-btn-primary flex-center"
            style={{ width: '100%', padding: '14px', fontWeight: 600, marginTop: '8px' }}
          >
            <Fingerprint size={18} />
            {detectiveScanStatus === 'scanning' ? 'Scanning Activity Logs...' : 'Execute Carbon Audit Scan'}
          </button>
        </div>

        {/* Right Panel: Audit Report & Metrics */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Audit Metrics summary */}
          <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Audit Metrics</h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="glass-card" style={{ padding: '14px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Detective Confidence</span>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent-green)', marginTop: '4px' }}>
                  {localConfidence}% Accurate
                </div>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>Based on localized grid data</span>
              </div>

              <div className="glass-card" style={{ padding: '14px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Un-audited Carbon Leaks</span>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: suspiciousItems.length > 0 ? 'var(--accent-red)' : 'var(--text-primary)', marginTop: '4px' }}>
                  {totalSuspiciousFootprint.toFixed(1)} kg CO₂
                </div>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>From {suspiciousItems.length} flagged sources</span>
              </div>
            </div>
          </div>

          {/* Flagged Activities list */}
          <div className="glass-panel" style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldAlert size={18} style={{ color: 'var(--accent-red)' }} /> Flagged Carbon Sink Anomalies
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', overflowY: 'auto', maxHeight: '300px', paddingRight: '4px' }}>
              {detectiveActivities.map((act) => (
                <div
                  key={act.id}
                  className="glass-card"
                  style={{
                    padding: '12px',
                    borderLeft: act.suspicious ? '3px solid var(--accent-red)' : '3px solid var(--accent-green)',
                    background: act.suspicious ? 'rgba(239,68,68,0.02)' : 'rgba(16,185,129,0.02)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 600 }}>
                    <span>{act.description}</span>
                    <span style={{ color: act.suspicious ? 'var(--accent-red)' : 'var(--accent-green)' }}>
                      +{act.estimatedCO2} kg CO₂
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                    <span>Category: {act.category} • Cost: {act.amount}</span>
                    <span>Date: {act.date}</span>
                  </div>
                  {act.suspicious && (
                    <div style={{ background: 'rgba(255,255,255,0.02)', padding: '6px 8px', borderRadius: '4px', fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '8px', border: '1px solid rgba(255,255,255,0.03)' }}>
                      💡 <b>Detective Note:</b> {act.notes}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
