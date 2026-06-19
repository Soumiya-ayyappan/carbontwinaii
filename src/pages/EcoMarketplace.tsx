import React from 'react';
import { useCarbonTwin } from '../context/CarbonTwinContext';
import { ShoppingBag, Sparkles, CheckCircle2, TrendingDown } from 'lucide-react';

export const EcoMarketplace: React.FC = () => {
  const { marketplaceItems, buyMarketplaceItem } = useCarbonTwin();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', paddingBottom: '32px' }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Eco Marketplace</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '4px', fontSize: '0.9rem' }}>
          Equip carbon-reduction hardware to permanently offset your digital twin emissions in real-time
        </p>
      </div>

      {/* Stats summary row */}
      <div className="glass-panel" style={{ padding: '20px', display: 'flex', gap: '40px', alignItems: 'center' }}>
        <div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Marketplace Status</span>
          <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--accent-green)', marginTop: '2px' }}>
            Fully Stocked
          </div>
        </div>
        <div style={{ height: '30px', width: '1px', background: 'var(--glass-border)' }}></div>
        <div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Offset Yield Multiplier</span>
          <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '2px' }}>
            1.2x XP Boost Active
          </div>
        </div>
        <div style={{ height: '30px', width: '1px', background: 'var(--glass-border)' }}></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          <Sparkles size={16} style={{ color: 'var(--accent-yellow)' }} />
          <span>Equipping items automatically recalibrates your twin score.</span>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid-cols-3">
        {marketplaceItems.map((item) => (
          <div
            key={item.id}
            className="glass-panel"
            style={{
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '380px',
              border: item.purchased ? '1px solid rgba(16,185,129,0.3)' : '1px solid var(--glass-border)',
              background: item.purchased ? 'rgba(16,185,129,0.02)' : 'var(--glass-bg)',
            }}
          >
            <div>
              {/* Icon and Category header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '2rem', filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.1))' }}>
                  {item.icon}
                </span>
                <span
                  style={{
                    fontSize: '0.65rem',
                    background: item.purchased ? 'rgba(16,185,129,0.1)' : 'rgba(255,255,255,0.05)',
                    color: item.purchased ? 'var(--accent-green)' : 'var(--text-secondary)',
                    padding: '2px 8px',
                    borderRadius: '4px',
                    fontWeight: 700,
                  }}
                >
                  {item.category}
                </span>
              </div>

              {/* Title & price */}
              <h3 style={{ fontSize: '1rem', fontWeight: 800, marginTop: '16px' }}>{item.name}</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)' }}>${item.price}</span>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>MSRP</span>
              </div>

              {/* Description */}
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '12px', lineHeight: 1.4 }}>
                {item.description}
              </p>
            </div>

            {/* Footprint reductions and Upgrade triggers */}
            <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '16px', marginTop: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '12px' }}>
                <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <TrendingDown size={14} style={{ color: 'var(--accent-green)' }} /> Carbon Offset
                </span>
                <span style={{ fontWeight: 700, color: 'var(--accent-green)' }}>-{item.co2Reduction} kg / month</span>
              </div>

              {item.purchased ? (
                <button
                  disabled
                  className="glass-btn flex-center"
                  style={{
                    width: '100%',
                    padding: '12px',
                    cursor: 'default',
                    border: '1px solid rgba(16,185,129,0.4)',
                    color: 'var(--accent-green)',
                    background: 'rgba(16,185,129,0.08)',
                    fontWeight: 600,
                  }}
                >
                  <CheckCircle2 size={16} /> Installed & Calibrated
                </button>
              ) : (
                <button
                  onClick={() => buyMarketplaceItem(item.id)}
                  className="glass-btn glass-btn-primary flex-center"
                  style={{ width: '100%', padding: '12px', fontWeight: 600 }}
                >
                  <ShoppingBag size={16} /> Upgrade Gear
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
