import React, { useState, useEffect, useRef } from 'react';
import { useCarbonTwin } from '../context/CarbonTwinContext';
import { Search, Flame, Globe2, ShoppingBag, Fingerprint, CalendarRange, User, Trophy, LayoutDashboard, Sparkles, MessageSquare, Lightbulb, FileText, Command } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const CommandPalette: React.FC = () => {
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    setActivePage,
    toggleTheme,
    triggerMilestoneConfetti,
    triggerDetectiveScan
  } = useCarbonTwin();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const commands = [
    { id: 'dashboard', name: 'Go to Dashboard', icon: LayoutDashboard, category: 'Navigation', action: () => setActivePage('dashboard'), shortcut: 'G D' },
    { id: 'twin', name: 'Go to Carbon Twin Profile', icon: User, category: 'Navigation', action: () => setActivePage('twin'), shortcut: 'G T' },
    { id: 'simulator', name: 'Go to Future Simulator', icon: CalendarRange, category: 'Navigation', action: () => setActivePage('simulator'), shortcut: 'G S' },
    { id: 'coach', name: 'Go to AI Coach Chat', icon: MessageSquare, category: 'Navigation', action: () => setActivePage('coach'), shortcut: 'G C' },
    { id: 'challenges', name: 'Go to Eco Challenges', icon: Trophy, category: 'Navigation', action: () => setActivePage('challenges'), shortcut: 'G L' },
    { id: 'detective', name: 'Go to Carbon Detective Scanner', icon: Fingerprint, category: 'Navigation', action: () => setActivePage('detective'), shortcut: 'G E' },
    { id: 'community', name: 'Go to Community Impact', icon: Globe2, category: 'Navigation', action: () => setActivePage('community'), shortcut: 'G M' },
    { id: 'recommendations', name: 'Go to Smart Recommendations', icon: Lightbulb, category: 'Navigation', action: () => setActivePage('recommendations'), shortcut: 'G R' },
    { id: 'marketplace', name: 'Go to Eco Marketplace', icon: ShoppingBag, category: 'Navigation', action: () => setActivePage('marketplace'), shortcut: 'G P' },
    { id: 'reports', name: 'Go to Reports Center', icon: FileText, category: 'Navigation', action: () => setActivePage('reports'), shortcut: 'G F' },
    { id: 'toggle-theme', name: 'Toggle Light / Dark Theme', icon: Sparkles, category: 'Preferences', action: () => toggleTheme(), shortcut: 'T T' },
    { id: 'confetti', name: 'Launch Celebration Confetti', icon: Flame, category: 'Actions', action: () => triggerMilestoneConfetti(), shortcut: 'C O' },
    { id: 'scan', name: 'Scan for Suspicious Emissions', icon: Fingerprint, category: 'Actions', action: () => { setActivePage('detective'); triggerDetectiveScan(); }, shortcut: 'S C' },
  ];

  // Shortcut hooks
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle palette: Ctrl+K
      if (e.key === 'k' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
      }
      
      // Close palette: Escape
      if (e.key === 'Escape' && commandPaletteOpen) {
        e.preventDefault();
        setCommandPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [commandPaletteOpen]);

  // Global hotkeys when palette is closed
  useEffect(() => {
    if (commandPaletteOpen) return;
    
    let keyBuffer = '';
    let timeout: any;

    const handleGlobalHotkeys = (e: KeyboardEvent) => {
      // Ignore if user is typing in input fields
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA' ||
        document.activeElement?.getAttribute('contenteditable') === 'true'
      ) {
        return;
      }

      keyBuffer += e.key.toLowerCase();
      
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        keyBuffer = '';
      }, 1000);

      // Match hotkeys
      if (keyBuffer === 'gd') { setActivePage('dashboard'); keyBuffer = ''; }
      else if (keyBuffer === 'gt') { setActivePage('twin'); keyBuffer = ''; }
      else if (keyBuffer === 'gs') { setActivePage('simulator'); keyBuffer = ''; }
      else if (keyBuffer === 'gc') { setActivePage('coach'); keyBuffer = ''; }
      else if (keyBuffer === 'gl') { setActivePage('challenges'); keyBuffer = ''; }
      else if (keyBuffer === 'ge') { setActivePage('detective'); keyBuffer = ''; }
      else if (keyBuffer === 'gm') { setActivePage('community'); keyBuffer = ''; }
      else if (keyBuffer === 'gr') { setActivePage('recommendations'); keyBuffer = ''; }
      else if (keyBuffer === 'gp') { setActivePage('marketplace'); keyBuffer = ''; }
      else if (keyBuffer === 'gf') { setActivePage('reports'); keyBuffer = ''; }
      else if (keyBuffer === 'tt') { toggleTheme(); keyBuffer = ''; }
      else if (keyBuffer === 'co') { triggerMilestoneConfetti(); keyBuffer = ''; }
      else if (keyBuffer === 'sc') { setActivePage('detective'); triggerDetectiveScan(); keyBuffer = ''; }
    };

    window.addEventListener('keydown', handleGlobalHotkeys);
    return () => {
      window.removeEventListener('keydown', handleGlobalHotkeys);
      clearTimeout(timeout);
    };
  }, [commandPaletteOpen]);

  // Focus input when opened
  useEffect(() => {
    if (commandPaletteOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setSelectedIndex(0);
    }
  }, [commandPaletteOpen]);

  // Filter commands
  const filteredCommands = commands.filter((cmd) =>
    cmd.name.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  // Handle keyboard navigation inside palette
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredCommands[selectedIndex]) {
        filteredCommands[selectedIndex].action();
        setCommandPaletteOpen(false);
      }
    }
  };

  // Scroll into view
  useEffect(() => {
    const listNode = listRef.current;
    if (!listNode) return;
    const selectedElement = listNode.children[selectedIndex] as HTMLElement;
    if (selectedElement) {
      selectedElement.scrollIntoView({ block: 'nearest' });
    }
  }, [selectedIndex]);

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <div
          onClick={() => setCommandPaletteOpen(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(0, 0, 0, 0.6)',
            backdropFilter: 'blur(10px)',
            zIndex: 9999,
            display: 'flex',
            justifyContent: 'center',
            paddingTop: '15vh',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.15 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel"
            style={{
              width: '600px',
              maxHeight: '450px',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              borderRadius: '16px',
              border: '1px solid var(--glass-border-hover)',
              boxShadow: '0 30px 60px rgba(0, 0, 0, 0.6)',
            }}
          >
            {/* Input Bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '16px',
                borderBottom: '1px solid var(--glass-border)',
                gap: '12px',
              }}
            >
              <Search size={20} style={{ color: 'var(--text-muted)' }} />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Type a command or search sections..."
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '1.05rem',
                }}
              />
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.08)',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <Command size={12} />
                <span>K</span>
              </div>
            </div>

            {/* Commands List */}
            <div
              ref={listRef}
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '8px',
                display: 'flex',
                flexDirection: 'column',
                gap: '2px',
              }}
            >
              {filteredCommands.length > 0 ? (
                filteredCommands.map((cmd, index) => {
                  const Icon = cmd.icon;
                  const isSelected = index === selectedIndex;
                  return (
                    <div
                      key={cmd.id}
                      onClick={() => {
                        cmd.action();
                        setCommandPaletteOpen(false);
                      }}
                      onMouseEnter={() => setSelectedIndex(index)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '12px 16px',
                        borderRadius: '8px',
                        background: isSelected ? 'rgba(16, 185, 129, 0.15)' : 'transparent',
                        cursor: 'pointer',
                        transition: 'background 0.1s ease',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <Icon
                          size={18}
                          style={{
                            color: isSelected ? 'var(--accent-green)' : 'var(--text-secondary)',
                          }}
                        />
                        <div>
                          <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 500 }}>
                            {cmd.name}
                          </span>
                          <span
                            style={{
                              marginLeft: '8px',
                              fontSize: '0.7rem',
                              color: 'var(--text-muted)',
                              background: 'rgba(255, 255, 255, 0.05)',
                              padding: '2px 6px',
                              borderRadius: '4px',
                            }}
                          >
                            {cmd.category}
                          </span>
                        </div>
                      </div>
                      
                      {/* Keyboard suggestion */}
                      <span
                        style={{
                          fontSize: '0.75rem',
                          color: isSelected ? 'var(--text-primary)' : 'var(--text-muted)',
                          fontFamily: 'monospace',
                          letterSpacing: '0.05em',
                          opacity: isSelected ? 1 : 0.6,
                        }}
                      >
                        {cmd.shortcut}
                      </span>
                    </div>
                  );
                })
              ) : (
                <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  No commands found matching "{query}"
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
