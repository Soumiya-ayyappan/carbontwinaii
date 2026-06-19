import React from 'react';
import { useCarbonTwin } from '../context/CarbonTwinContext';
import {
  LayoutDashboard,
  User,
  Gauge,
  MessageSquareCode,
  Trophy,
  Fingerprint,
  Users,
  Lightbulb,
  ShoppingBag,
  FileText,
  Sun,
  Moon,
  Flame,
  Globe2
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const {
    activePage,
    setActivePage,
    theme,
    toggleTheme,
    xp,
    level,
    streak,
    userTwin
  } = useCarbonTwin();

  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'twin', name: 'Carbon Twin', icon: User },
    { id: 'simulator', name: 'Future Simulator', icon: Gauge },
    { id: 'coach', name: 'AI Coach', icon: MessageSquareCode },
    { id: 'challenges', name: 'Eco Challenges', icon: Trophy },
    { id: 'detective', name: 'Carbon Detective', icon: Fingerprint },
    { id: 'community', name: 'Community Impact', icon: Users },
    { id: 'recommendations', name: 'Recommendations', icon: Lightbulb },
    { id: 'marketplace', name: 'Eco Marketplace', icon: ShoppingBag },
    { id: 'reports', name: 'Reports Center', icon: FileText },
  ];

  // Calculate percentage of XP to next level (out of 1000)
  const xpPercentage = (xp / 1000) * 100;

  return (
    <aside
      className="glass-panel"
      style={{
        width: '280px',
        height: 'calc(100vh - 32px)',
        margin: '16px 0 16px 16px',
        display: 'flex',
        flexDirection: 'column',
        padding: '24px 16px',
        justifyContent: 'space-between',
        zIndex: 20,
        position: 'relative',
        flexShrink: 0,
      }}
    >
      {/* Brand Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '28px', paddingLeft: '8px' }}>
        <div 
          className="flex-center" 
          style={{ 
            width: '40px', 
            height: '40px', 
            borderRadius: '12px', 
            background: 'linear-gradient(135deg, var(--accent-green), var(--accent-blue))',
            color: 'white',
            boxShadow: 'var(--glow-shadow)'
          }}
        >
          <Globe2 size={22} />
        </div>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, background: 'linear-gradient(135deg, #10b981, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            CarbonTwin AI
          </h2>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.05em' }}>
            EARTH PRESERVATION
          </span>
        </div>
      </div>

      {/* Menu Navigation Items */}
      <nav 
        style={{ 
          flex: 1, 
          overflowY: 'auto', 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '4px',
          paddingRight: '4px',
          marginBottom: '20px'
        }}
      >
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                width: '100%',
                padding: '12px 14px',
                border: 'none',
                background: isActive ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(59, 130, 246, 0.05))' : 'transparent',
                borderLeft: isActive ? '3px solid var(--accent-green)' : '3px solid transparent',
                borderRadius: '8px',
                color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                fontWeight: isActive ? 600 : 500,
                fontSize: '0.9rem',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all var(--transition-fast)',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                  e.currentTarget.style.color = 'var(--text-primary)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                }
              }}
            >
              <Icon size={18} style={{ color: isActive ? 'var(--accent-green)' : 'inherit' }} />
              {item.name}
            </button>
          );
        })}
      </nav>

      {/* Footer Controls & User Profiler */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', borderTop: '1px solid var(--glass-border)', paddingTop: '16px' }}>
        {/* Level & Streak Panel */}
        <div className="glass-card" style={{ padding: '12px', borderRadius: '12px', fontSize: '0.8rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Level {level}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--accent-orange)', fontWeight: 700 }}>
              <Flame size={14} fill="var(--accent-orange)" />
              <span>{streak} Day Streak</span>
            </div>
          </div>
          {/* XP Bar */}
          <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.08)', borderRadius: '3px', overflow: 'hidden', marginBottom: '6px' }}>
            <div style={{ width: `${xpPercentage}%`, height: '100%', background: 'linear-gradient(90deg, var(--accent-green), var(--accent-blue))', borderRadius: '3px', transition: 'width 0.5s ease-out' }}></div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.7rem' }}>
            <span>{xp} XP</span>
            <span>1000 XP Goal</span>
          </div>
        </div>

        {/* Global twin score quick summary */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 8px' }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Twin Score</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--accent-green)' }}>
              {userTwin.lifestyleScore}/100
            </div>
          </div>
          {/* Theme Switcher Toggle */}
          <button
            onClick={toggleTheme}
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              border: '1px solid var(--glass-border)',
              background: 'rgba(255, 255, 255, 0.04)',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all var(--transition-fast)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--accent-green)';
              e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--glass-border)';
              e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
            }}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>
    </aside>
  );
};
