import React from 'react';
import { CarbonTwinProvider, useCarbonTwin } from './context/CarbonTwinContext';
import { Sidebar } from './components/Sidebar';
import { CommandPalette } from './components/CommandPalette';
import { ParticleBackground } from './components/ParticleBackground';

// Pages
import { Dashboard } from './pages/Dashboard';
import { CarbonTwinProfile } from './pages/CarbonTwinProfile';
import { FutureSimulator } from './pages/FutureSimulator';
import { SustainabilityCoach } from './pages/SustainabilityCoach';
import { EcoChallenges } from './pages/EcoChallenges';
import { CarbonDetective } from './pages/CarbonDetective';
import { CommunityImpact } from './pages/CommunityImpact';
import { Recommendations } from './pages/Recommendations';
import { EcoMarketplace } from './pages/EcoMarketplace';
import { ReportsCenter } from './pages/ReportsCenter';

const AppContent: React.FC = () => {
  const { activePage } = useCarbonTwin();

  const renderActivePage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard />;
      case 'twin':
        return <CarbonTwinProfile />;
      case 'simulator':
        return <FutureSimulator />;
      case 'coach':
        return <SustainabilityCoach />;
      case 'challenges':
        return <EcoChallenges />;
      case 'detective':
        return <CarbonDetective />;
      case 'community':
        return <CommunityImpact />;
      case 'recommendations':
        return <Recommendations />;
      case 'marketplace':
        return <EcoMarketplace />;
      case 'reports':
        return <ReportsCenter />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app-container">
      {/* Bioluminescent canvas particles */}
      <ParticleBackground />

      {/* Floating glass navigation sidebar */}
      <Sidebar />

      {/* Main scrolling viewport content */}
      <main className="main-content">
        {renderActivePage()}
      </main>

      {/* Keyboard-navigable Command Palette */}
      <CommandPalette />
    </div>
  );
};

function App() {
  return (
    <CarbonTwinProvider>
      <AppContent />
    </CarbonTwinProvider>
  );
}

export default App;
