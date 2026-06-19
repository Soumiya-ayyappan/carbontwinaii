import React from 'react';
import { useCarbonTwin } from '../context/CarbonTwinContext';
import { Trophy, Flame, Zap, Award, CheckCircle, Play } from 'lucide-react';

export const EcoChallenges: React.FC = () => {
  const {
    xp,
    level,
    streak,
    badges,
    challenges,
    startChallenge,
    claimChallengeReward
  } = useCarbonTwin();

  // Separate challenges by status
  const activeChallenges = challenges.filter((c) => c.status === 'active');
  const completedChallenges = challenges.filter((c) => c.status === 'completed');
  const availableChallenges = challenges.filter((c) => c.status === 'available');

  // XP Progress Calculation
  const xpRemaining = 1000 - xp;
  const progressPercent = (xp / 1000) * 100;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', paddingBottom: '32px' }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Eco Challenge Arena</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '4px', fontSize: '0.9rem' }}>
          Commit to green missions, level up, and win collectible conservation badges
        </p>
      </div>

      {/* Gamification Dashboard Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
        {/* XP Status Card */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-blue)', textTransform: 'uppercase' }}>XP Progression</span>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginTop: '4px' }}>Level {level} Elite</h2>
          <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.06)', borderRadius: '4px', overflow: 'hidden', margin: '14px 0 6px 0' }}>
            <div style={{ width: `${progressPercent}%`, height: '100%', background: 'linear-gradient(90deg, var(--accent-blue), var(--accent-purple))', borderRadius: '4px' }}></div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            <span>{xp} XP Earned</span>
            <span>{xpRemaining} XP to next level</span>
          </div>
        </div>

        {/* Streak details */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className="flex-center" style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(249,115,22,0.1)', color: 'var(--accent-orange)' }}>
            <Flame size={26} fill="var(--accent-orange)" />
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Current Streak</span>
            <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{streak} Days Active</div>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Keep logging actions to lock multiplier</span>
          </div>
        </div>

        {/* Badge counter */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className="flex-center" style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(16,185,129,0.1)', color: 'var(--accent-green)' }}>
            <Award size={26} />
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Unlocked Badges</span>
            <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{badges.length} Badges</div>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Collect rare awards from challenges</span>
          </div>
        </div>
      </div>

      <div className="grid-cols-2">
        {/* Left Side: Active & Completed Claims */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Active Challenges */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Zap size={18} style={{ color: 'var(--accent-yellow)' }} /> Active Missions ({activeChallenges.length})
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {activeChallenges.length > 0 ? (
                activeChallenges.map((c) => (
                  <div key={c.id} className="glass-card" style={{ padding: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div style={{ display: 'flex', gap: '12px' }}>
                        <span style={{ fontSize: '1.8rem' }}>{c.icon}</span>
                        <div>
                          <h4 style={{ fontSize: '0.9rem', fontWeight: 700 }}>{c.name}</h4>
                          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', background: 'rgba(255,255,255,0.05)', padding: '2px 6px', borderRadius: '4px' }}>
                            {c.category} • {c.duration}
                          </span>
                        </div>
                      </div>
                      <span style={{ fontSize: '0.8rem', color: 'var(--accent-green)', fontWeight: 700 }}>+{c.xpReward} XP</span>
                    </div>

                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '10px 0' }}>{c.description}</p>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ flex: 1, height: '6px', background: 'rgba(255,255,255,0.06)', borderRadius: '3px', overflow: 'hidden' }}>
                        <div style={{ width: `${c.progress}%`, height: '100%', background: 'var(--accent-green)', borderRadius: '3px' }}></div>
                      </div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{c.progress}%</span>
                    </div>
                  </div>
                ))
              ) : (
                <div style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  No active challenges. Choose a mission below to begin!
                </div>
              )}
            </div>
          </div>

          {/* Completed but unclaimed reward list */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle size={18} style={{ color: 'var(--accent-green)' }} /> Unclaimed Rewards ({completedChallenges.length})
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {completedChallenges.length > 0 ? (
                completedChallenges.map((c) => (
                  <div
                    key={c.id}
                    className="glass-card"
                    style={{
                      padding: '16px',
                      border: '1px solid rgba(16,185,129,0.3)',
                      background: 'rgba(16,185,129,0.04)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <span style={{ fontSize: '1.8rem' }}>{c.icon}</span>
                      <div>
                        <h4 style={{ fontSize: '0.9rem', fontWeight: 700 }}>{c.name}</h4>
                        <span style={{ fontSize: '0.75rem', color: 'var(--accent-green)', fontWeight: 600 }}>
                          +{c.xpReward} XP Reward Ready
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => claimChallengeReward(c.id)}
                      className="glass-btn glass-btn-primary"
                      style={{ fontSize: '0.75rem', padding: '8px 14px' }}
                    >
                      Claim Reward
                    </button>
                  </div>
                ))
              ) : (
                <div style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  Complete active challenge milestones to unlock rewards.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Available Missions & Badges Cabinet */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Available Challenges */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '16px' }}>Available Missions</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {availableChallenges.map((c) => (
                <div key={c.id} className="glass-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <span style={{ fontSize: '1.8rem' }}>{c.icon}</span>
                      <div>
                        <h4 style={{ fontSize: '0.9rem', fontWeight: 700 }}>{c.name}</h4>
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{c.category} • {c.duration}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => startChallenge(c.id)}
                      className="glass-btn"
                      style={{ fontSize: '0.75rem', padding: '6px 12px', display: 'flex', alignItems: 'center', gap: '4px' }}
                    >
                      <Play size={10} fill="var(--text-primary)" /> Accept
                    </button>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{c.description}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', borderTop: '1px solid var(--glass-border)', paddingTop: '8px' }}>
                    <span>Projected Offset: <b>{c.co2Saving} kg CO₂</b></span>
                    <span>Reward: <b>{c.xpReward} XP</b></span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Unlocked Badges Cabinet */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Trophy size={18} style={{ color: 'var(--accent-yellow)' }} /> Badge Cabinet
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))', gap: '16px' }}>
              {badges.map((badge) => (
                <div
                  key={badge.id}
                  className="glass-card"
                  style={{
                    padding: '12px 8px',
                    textAlign: 'center',
                    borderRadius: '8px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    cursor: 'help',
                  }}
                  title={`${badge.name}: ${badge.desc} (Unlocked: ${badge.date})`}
                >
                  <span style={{ fontSize: '2rem', marginBottom: '8px', filter: 'drop-shadow(0 0 5px rgba(255,255,255,0.15))' }}>
                    {badge.icon}
                  </span>
                  <span style={{ fontSize: '0.65rem', fontWeight: 600, color: 'var(--text-primary)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {badge.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
