import React, { useState } from 'react';
import { useCarbonTwin } from '../context/CarbonTwinContext';
import { VoiceInput } from '../components/VoiceInput';
import { Bot, Send, ArrowRight } from 'lucide-react';

interface Message {
  sender: 'user' | 'agent-loop' | 'system';
  text: string;
  agentChain?: Array<{ agent: string; text: string; icon: string; color: string }>;
}

export const SustainabilityCoach: React.FC = () => {
  const { userTwin } = useCarbonTwin();
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'system',
      text: 'Welcome to the CarbonTwin Multi-Agent Core. Select a preset below or voice your query to activate the AI Agent analysis.',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeAgentLoop, setActiveAgentLoop] = useState<string | null>(null);

  const agentsList = [
    { name: 'Analyst Agent', role: 'Pattern Recognition', desc: 'Resolves hidden emission spikes and lifestyle correlation factors.', icon: '📊', color: '#10b981' },
    { name: 'Critic Agent', role: 'Sustainability Guard', desc: 'Challenges unsustainable behaviors and flags carbon overdraws.', icon: '⚠️', color: '#ef4444' },
    { name: 'Predictor Agent', role: 'Forecasting Node', desc: 'Projects footprints out to 2050 based on current habits.', icon: '📈', color: '#3b82f6' },
    { name: 'Coach Agent', role: 'Habit Architect', desc: 'Structures realistic, phased lifestyle corrections.', icon: '🧠', color: '#8b5cf6' },
    { name: 'Finance Agent', role: 'Ecological Ledger', desc: 'Calculates direct savings in USD from green choices.', icon: '💵', color: '#eab308' },
    { name: 'Motivation Agent', role: 'Encouragement Engine', desc: 'Inspires long-term dedication with streak rewards.', icon: '🔥', color: '#f97316' },
    { name: 'Reflection Agent', role: 'System Orchestrator', desc: 'Synthesizes all agents outputs and returns the optimized plan.', icon: '🔬', color: '#06b6d4' },
  ];

  const triggerAgentLoop = (query: string) => {
    setMessages((prev) => [...prev, { sender: 'user', text: query }]);
    setIsTyping(true);
    setInputText('');

    // Pre-calculated responses based on userTwin habits and query keyword
    setTimeout(() => {
      // Step 1: Analyst scan
      setActiveAgentLoop('Analyst');
    }, 500);

    setTimeout(() => {
      // Step 2: Critic evaluation
      setActiveAgentLoop('Critic');
    }, 1500);

    setTimeout(() => {
      // Step 3: Finance calculations
      setActiveAgentLoop('Finance');
    }, 2500);

    setTimeout(() => {
      // Step 4: Coach synthesis
      setActiveAgentLoop('Coach');
    }, 3500);

    setTimeout(() => {
      // Complete Agent Loop and render synthesized response
      setActiveAgentLoop(null);
      setIsTyping(false);

      const responseText = getAgentSynthesizedResponse(query);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'agent-loop',
          text: responseText.finalText,
          agentChain: responseText.chain,
        },
      ]);
    }, 5000);
  };

  const getAgentSynthesizedResponse = (query: string) => {
    const q = query.toLowerCase();
    const { emissions } = userTwin;

    if (q.includes('travel') || q.includes('flight') || q.includes('plane')) {
      return {
        finalText: `Based on the combined analysis of the CarbonTwin Agents, your aviation frequency constitutes the largest single source of footprint volatility. If you reduce flights by 50% and prioritize high-speed train networks for domestic trips, you will save approximately 1,200kg of CO₂ per month. The Finance Agent projects airfare savings of $1,600/year, and the Critic notes that this adjustment alone single-handedly brings you below your monthly carbon budget.`,
        chain: [
          { agent: 'Analyst Agent', text: `Scanned twin aviation matrix. Monthly travel footprint is ${emissions.travel}kg, exceeding typical regional thresholds.`, icon: '📊', color: '#10b981' },
          { agent: 'Critic Agent', text: `Frequent flying creates a carbon overdraw of 400% compared to sustainable planetary limits.`, icon: '⚠️', color: '#ef4444' },
          { agent: 'Finance Agent', text: `Reducing aviation frequency will save approximately $1,650 annually in airline booking costs.`, icon: '💵', color: '#eab308' },
          { agent: 'Coach Agent', text: `Recommend setting an annual flight cap of 2 trips and replacing domestic travel with rail networks.`, icon: '🧠', color: '#8b5cf6' },
        ],
      };
    } else if (q.includes('diet') || q.includes('food') || q.includes('meat') || q.includes('vegetarian')) {
      return {
        finalText: `The agent panel has completed evaluation of your nutrition parameters. Currently, your food carbon index stands at ${emissions.food}kg/month. Transitioning to a flexitarian or vegetarian diet (e.g. 4 meatless days a week) reduces this value by 45%. The Finance Agent notes that plant-based meals are on average 20% cheaper than red meats, resulting in $650 in monthly/annual grocery savings. The Motivation Agent encourages you to activate the Vegetarian Week Eco Challenge to claim an instant 400 XP!`,
        chain: [
          { agent: 'Analyst Agent', text: `Scanned nutrition logs. High-emissions red meat dependency contributes to 75% of your food carbon index.`, icon: '📊', color: '#10b981' },
          { agent: 'Critic Agent', text: `Beef production accounts for 60kg of greenhouse emissions per kg of food, making it highly unsustainable.`, icon: '⚠️', color: '#ef4444' },
          { agent: 'Finance Agent', text: `Substituting meat with lentils, beans, and fresh local greens reduces average meal prep cost by $12.50.`, icon: '💵', color: '#eab308' },
          { agent: 'Coach Agent', text: `Structured plan: Introduce 3 meatless weekdays first, then scale up to a Vegetarian Week Challenge.`, icon: '🧠', color: '#8b5cf6' },
        ],
      };
    } else if (q.includes('solar') || q.includes('energy') || q.includes('electricity') || q.includes('plug')) {
      return {
        finalText: `Home energy utility analysis indicates that your grid electricity dependency from coal/gas sources creates ${emissions.energy}kg of carbon output monthly. Adopting a Helios Portable Solar Array (available in the Eco Marketplace) or transitioning to a local hybrid grid co-op decreases this output by up to 90%. The Finance Agent calculates that this offsets your utility bills by $80/month, paying off solar gear within 6 months.`,
        chain: [
          { agent: 'Analyst Agent', text: `Analyzed home electricity data. Heating/cooling spikes during high carbon-intensity grid hours.`, icon: '📊', color: '#10b981' },
          { agent: 'Critic Agent', text: `Coal-grid electricity releases large amounts of sulfur dioxide and carbon. Transition to renewables is urgent.`, icon: '⚠️', color: '#ef4444' },
          { agent: 'Finance Agent', text: `Transitioning to residential solar offsets energy bills, returning $960 annually.`, icon: '💵', color: '#eab308' },
          { agent: 'Coach Agent', text: `Install smart plugs to auto-kill vampire standby draws at night and deploy portable solar chargers.`, icon: '🧠', color: '#8b5cf6' },
        ],
      };
    } else {
      return {
        finalText: `The reflection loop has evaluated your digital twin status. Your overall lifestyle score is ${userTwin.lifestyleScore}/100. To optimize: 1) Switch to bike commuting for short trips (+120 XP), 2) Replace gas grid energy with smart plugs and solar arrays (+80 score points), 3) Decrease fast-fashion purchases. The Motivation Agent notes that you are only 350 XP away from Level 4. You can do this!`,
        chain: [
          { agent: 'Analyst Agent', text: `Evaluated global profile factors. High transportation and energy footprints represent 72% of total emissions.`, icon: '📊', color: '#10b981' },
          { agent: 'Critic Agent', text: `Overall footprint is above the target budget of 600kg. Transitioning is required to avoid greenhouse accumulation.`, icon: '⚠️', color: '#ef4444' },
          { agent: 'Finance Agent', text: `Consolidated savings from proposed circular adjustments amount to $1,800 annually.`, icon: '💵', color: '#eab308' },
          { agent: 'Coach Agent', text: `Action plan details: complete the Eco-Commuter challenge and deploy smart plugs.`, icon: '🧠', color: '#8b5cf6' },
        ],
      };
    }
  };

  const handleVoiceTranscript = (text: string) => {
    setInputText(text);
    triggerAgentLoop(text);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    triggerAgentLoop(inputText);
  };

  const presets = [
    { title: 'Analyze aviation emissions', query: 'Critique my travel and flight habits' },
    { title: 'Evaluate meat footprint', query: 'How does my meat diet affect my footprint?' },
    { title: 'Project solar panel savings', query: 'Calculate my savings from solar panels' },
    { title: 'General optimization loop', query: 'Run general reflection optimization' },
  ];

  return (
    <div style={{ display: 'flex', gap: '24px', height: 'calc(100vh - 100px)', paddingBottom: '16px' }}>
      {/* Left panel: Agents registry */}
      <div
        className="glass-panel"
        style={{
          width: '320px',
          display: 'flex',
          flexDirection: 'column',
          padding: '20px',
          gap: '16px',
          overflowY: 'auto',
          flexShrink: 0,
        }}
      >
        <div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }}>AI Multi-Agent Panel</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', marginTop: '4px' }}>
            Collaboration network running autonomous reflection loops
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {agentsList.map((agent, idx) => (
            <div
              key={idx}
              className="glass-card"
              style={{
                padding: '10px 14px',
                borderRadius: '8px',
                borderLeft: `4px solid ${agent.color}`,
                background: activeAgentLoop === agent.name.split(' ')[0] ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.02)',
                boxShadow: activeAgentLoop === agent.name.split(' ')[0] ? `0 0 10px ${agent.color}44` : 'none',
                transition: 'all 0.3s ease',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>{agent.icon}</span> {agent.name}
                </span>
                {activeAgentLoop === agent.name.split(' ')[0] && (
                  <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: agent.color, animation: 'pulse 1s infinite' }} />
                )}
              </div>
              <div style={{ fontSize: '0.7rem', color: agent.color, fontWeight: 600, marginTop: '2px' }}>{agent.role}</div>
              <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '4px', lineHeight: 1.3 }}>{agent.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel: Chat UI */}
      <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Chat header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px 20px', borderBottom: '1px solid var(--glass-border)' }}>
          <div className="flex-center" style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(6,182,212,0.1)', color: '#06b6d4' }}>
            <Bot size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 800 }}>Coach Agent Communication Core</h3>
            <span style={{ fontSize: '0.7rem', color: 'var(--accent-green)', fontWeight: 600 }}>Active Agent Loop Enabled</span>
          </div>
        </div>

        {/* Message Log */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {messages.map((msg, idx) => (
            <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start', maxWidth: '80%' }}>
              <div
                style={{
                  padding: '14px 18px',
                  borderRadius: '12px',
                  background: msg.sender === 'user'
                    ? 'linear-gradient(135deg, var(--accent-green), var(--accent-blue))'
                    : 'rgba(255,255,255,0.03)',
                  border: msg.sender === 'user' ? 'none' : '1px solid var(--glass-border)',
                  color: msg.sender === 'user' ? 'white' : 'var(--text-primary)',
                  fontSize: '0.9rem',
                  lineHeight: 1.4,
                }}
              >
                {msg.text}
              </div>

              {/* Multi-Agent Collaboration breakdown */}
              {msg.agentChain && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '12px', borderLeft: '2px dashed var(--glass-border)', paddingLeft: '12px', marginLeft: '12px' }}>
                  <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>
                    Agent Discussion Log
                  </div>
                  {msg.agentChain.map((chain, cIdx) => (
                    <div key={cIdx} style={{ display: 'flex', gap: '8px', fontSize: '0.75rem' }}>
                      <span style={{ color: chain.color, fontWeight: 700, whiteSpace: 'nowrap' }}>
                        {chain.icon} {chain.agent}:
                      </span>
                      <span style={{ color: 'var(--text-secondary)' }}>{chain.text}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Typing indicator & loop feedback */}
          {isTyping && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignSelf: 'flex-start', maxWidth: '80%' }}>
              <div className="glass-card" style={{ padding: '12px 18px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span className="flex-center" style={{ animation: 'spin 1s linear infinite' }}>⚙️</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  {activeAgentLoop ? `[Agent Group] ${activeAgentLoop} computing factors...` : 'Orchestrating agent collaboration...'}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Preset selections */}
        <div style={{ padding: '12px 20px', display: 'flex', gap: '8px', overflowX: 'auto', borderTop: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.01)' }}>
          {presets.map((p, idx) => (
            <button
              key={idx}
              onClick={() => triggerAgentLoop(p.query)}
              disabled={isTyping}
              className="glass-btn"
              style={{ fontSize: '0.75rem', padding: '6px 12px', whiteSpace: 'nowrap', borderRadius: '20px' }}
            >
              {p.title} <ArrowRight size={12} />
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleFormSubmit} style={{ padding: '16px 20px', borderTop: '1px solid var(--glass-border)', display: 'flex', gap: '12px', alignItems: 'center' }}>
          {/* Voice Mic Input */}
          <VoiceInput onTranscript={handleVoiceTranscript} placeholder="Speak your command..." />

          <input
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isTyping}
            placeholder="Ask agent for a custom carbon audit..."
            style={{
              flex: 1,
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid var(--glass-border)',
              borderRadius: '8px',
              padding: '12px 16px',
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-body)',
              fontSize: '0.9rem',
              outline: 'none',
            }}
          />

          <button
            type="submit"
            disabled={isTyping || !inputText.trim()}
            className="glass-btn glass-btn-primary flex-center"
            style={{ padding: '12px', borderRadius: '8px' }}
          >
            <Send size={16} />
          </button>
        </form>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
};
