import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';

// Types
export interface Habits {
  transportation: string; // 'car-gas' | 'car-ev' | 'public-transit' | 'bicycle'
  food: string; // 'heavy-meat' | 'low-meat' | 'vegetarian' | 'vegan'
  energy: string; // 'coal-grid' | 'hybrid-grid' | 'solar-panels'
  shopping: string; // 'high' | 'moderate' | 'minimalist'
  travel: string; // 'frequent-flights' | 'occasional-flights' | 'train-only'
}

export interface Emissions {
  transportation: number;
  food: number;
  energy: number;
  shopping: number;
  travel: number;
  total: number;
}

export interface CarbonTwin {
  lifestyleScore: number; // 0 - 100
  strengths: string[];
  weaknesses: string[];
  habits: Habits;
  emissions: Emissions;
}

export interface Challenge {
  id: string;
  name: string;
  category: string;
  description: string;
  xpReward: number;
  co2Saving: number; // kg
  duration: string;
  icon: string;
  progress: number; // percentage
  status: 'available' | 'active' | 'completed' | 'claimed';
}

export interface MarketplaceItem {
  id: string;
  name: string;
  category: string;
  price: number; // USD
  co2Reduction: number; // kg/month
  impactScore: 'High' | 'Medium' | 'Low';
  description: string;
  icon: string;
  purchased: boolean;
}

export interface DetectiveActivity {
  id: string;
  date: string;
  description: string;
  category: string;
  amount: string;
  estimatedCO2: number; // kg
  suspicious: boolean;
  notes: string;
}

interface CarbonTwinContextType {
  activePage: string;
  setActivePage: (page: string) => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  userTwin: CarbonTwin;
  updateHabits: (newHabits: Partial<Habits>) => void;
  
  // Simulator state
  simulatorHabits: Habits;
  updateSimulatorHabits: (newHabits: Partial<Habits>) => void;
  simulatorTimeline: number; // in months
  setSimulatorTimeline: (months: number) => void;
  
  // Gamification state
  streak: number;
  xp: number;
  level: number;
  badges: Array<{ id: string; name: string; icon: string; date: string; desc: string }>;
  challenges: Challenge[];
  startChallenge: (id: string) => void;
  claimChallengeReward: (id: string) => void;
  
  // Eco Marketplace state
  marketplaceItems: MarketplaceItem[];
  buyMarketplaceItem: (id: string) => void;
  
  // Carbon Detective state
  detectiveActivities: DetectiveActivity[];
  detectiveScanStatus: 'idle' | 'scanning' | 'success';
  triggerDetectiveScan: (activitiesText?: string) => void;
  
  // Command Palette & voice
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
  triggerMilestoneConfetti: () => void;
}

const CarbonTwinContext = createContext<CarbonTwinContextType | undefined>(undefined);

// Initial State Constants
const initialHabits: Habits = {
  transportation: 'car-gas',
  food: 'heavy-meat',
  energy: 'coal-grid',
  shopping: 'high',
  travel: 'frequent-flights',
};

const initialChallenges: Challenge[] = [
  {
    id: 'no-plastic',
    name: 'No-Plastic Week',
    category: 'Shopping',
    description: 'Avoid single-use plastics for 7 full days.',
    xpReward: 300,
    co2Saving: 12,
    duration: '7 Days',
    icon: '🥤',
    progress: 40,
    status: 'active',
  },
  {
    id: 'public-transport',
    name: 'Eco-Commuter',
    category: 'Transportation',
    description: 'Use public transport or bicycle instead of driving for a week.',
    xpReward: 500,
    co2Saving: 45,
    duration: '7 Days',
    icon: '🚌',
    progress: 0,
    status: 'available',
  },
  {
    id: 'veg-week',
    name: 'Vegetarian Week',
    category: 'Food',
    description: 'Substitute all meat dishes with plant-based alternatives.',
    xpReward: 400,
    co2Saving: 32,
    duration: '7 Days',
    icon: '🥗',
    progress: 100,
    status: 'completed',
  },
  {
    id: 'energy-saver',
    name: 'Vampire Draw Slayer',
    category: 'Energy',
    description: 'Unplug all standby electronics at night for 5 days.',
    xpReward: 200,
    co2Saving: 8,
    duration: '5 Days',
    icon: '🔌',
    progress: 100,
    status: 'completed',
  },
  {
    id: 'water-saving',
    name: '5-Minute Showers',
    category: 'Energy',
    description: 'Keep all showers under 5 minutes to reduce hot water usage.',
    xpReward: 250,
    co2Saving: 15,
    duration: '7 Days',
    icon: '🚿',
    progress: 60,
    status: 'active',
  },
];

const initialMarketplaceItems: MarketplaceItem[] = [
  {
    id: 'bottle',
    name: 'Aura Premium Reusable Bottle',
    category: 'Shopping',
    price: 35,
    co2Reduction: 8, // kg / month
    impactScore: 'Low',
    description: 'Double-walled insulated premium titanium steel bottle that eliminates plastic waste.',
    icon: '🧪',
    purchased: false,
  },
  {
    id: 'solar-charger',
    name: 'Helios Portable Solar Panel Array',
    category: 'Energy',
    price: 120,
    co2Reduction: 45,
    impactScore: 'Medium',
    description: 'Foldable monocrystalline solar panel for charging phones, laptops, and power banks.',
    icon: '☀️',
    purchased: false,
  },
  {
    id: 'smart-plug',
    name: 'EcoNode Smart Plugs (4-Pack)',
    category: 'Energy',
    price: 50,
    co2Reduction: 25,
    impactScore: 'Medium',
    description: 'WiFi smart plugs with carbon-aware auto shutdown schedules to kill standby power.',
    icon: '🔌',
    purchased: false,
  },
  {
    id: 'cycle-rack',
    name: 'Apex Smart Bike Commuting Pack',
    category: 'Transportation',
    price: 180,
    co2Reduction: 120,
    impactScore: 'High',
    description: 'Premium weather-proof bike pannier bags, high-vis LED lights, and security lock.',
    icon: '🚲',
    purchased: false,
  },
  {
    id: 'thermostat',
    name: 'Synapse Smart Carbon Thermostat',
    category: 'Energy',
    price: 249,
    co2Reduction: 80,
    impactScore: 'High',
    description: 'AI-enabled thermostat that optimizes heating/cooling cycles based on local grid electricity sources.',
    icon: '🌡️',
    purchased: false,
  },
];

const initialDetectiveActivities: DetectiveActivity[] = [
  { id: '1', date: '2026-06-18', description: 'Uber Trip (12.4 miles)', category: 'Transportation', amount: '$24.50', estimatedCO2: 5.2, suspicious: false, notes: 'Typical urban commute.' },
  { id: '2', date: '2026-06-17', description: 'Grubhub (Local Burger Joint)', category: 'Food', amount: '$32.10', estimatedCO2: 12.8, suspicious: true, notes: 'High beef content & single-use packaging delivery.' },
  { id: '3', date: '2026-06-16', description: 'Amazon Prime Order (Next-Day Delivery)', category: 'Shopping', amount: '$45.00', estimatedCO2: 8.5, suspicious: true, notes: 'Fast shipping requires dedicated cargo flights and half-empty delivery trucks.' },
  { id: '4', date: '2026-06-15', description: 'Monthly Utility Bill (Residential)', category: 'Energy', amount: '$115.00', estimatedCO2: 320.0, suspicious: true, notes: 'High usage spike during peak coal-grid hours.' },
  { id: '5', date: '2026-06-12', description: 'Organic Grocery Store', category: 'Food', amount: '$85.40', estimatedCO2: 4.1, suspicious: false, notes: 'Local, seasonal vegetables.' },
];

export const CarbonTwinProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activePage, setActivePage] = useState<string>('dashboard');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [userTwin, setUserTwin] = useState<CarbonTwin>({
    lifestyleScore: 42,
    strengths: [],
    weaknesses: [],
    habits: initialHabits,
    emissions: { transportation: 0, food: 0, energy: 0, shopping: 0, travel: 0, total: 0 },
  });

  const [simulatorHabits, setSimulatorHabits] = useState<Habits>(initialHabits);
  const [simulatorTimeline, setSimulatorTimeline] = useState<number>(12); // default 12 months

  // Gamification
  const [streak] = useState<number>(8);
  const [xp, setXp] = useState<number>(650);
  const [level, setLevel] = useState<number>(3);
  const [badges, setBadges] = useState<Array<{ id: string; name: string; icon: string; date: string; desc: string }>>([
    { id: 'early-adopter', name: 'Early Adopter', icon: '🚀', date: '2026-06-10', desc: 'Created a digital carbon twin.' },
    { id: 'energy-saver-1', name: 'Watt Killer', icon: '⚡', date: '2026-06-14', desc: 'Saved 20kg of home energy emissions.' },
  ]);
  const [challenges, setChallenges] = useState<Challenge[]>(initialChallenges);

  // Marketplace & Detective
  const [marketplaceItems, setMarketplaceItems] = useState<MarketplaceItem[]>(initialMarketplaceItems);
  const [detectiveActivities, setDetectiveActivities] = useState<DetectiveActivity[]>(initialDetectiveActivities);
  const [detectiveScanStatus, setDetectiveScanStatus] = useState<'idle' | 'scanning' | 'success'>('idle');

  // Command Palette
  const [commandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);

  // Initialize data-theme on mount
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Calculate emissions and score whenever habits or marketplace purchases change
  useEffect(() => {
    calculateFootprint(userTwin.habits);
  }, [marketplaceItems]);

  const calculateFootprint = (habits: Habits) => {
    // Base footprint estimations in kg CO2/month
    let transportation = 0;
    switch (habits.transportation) {
      case 'car-gas': transportation = 450; break;
      case 'car-ev': transportation = 120; break;
      case 'public-transit': transportation = 60; break;
      case 'bicycle': transportation = 5; break;
      default: transportation = 450;
    }

    let food = 0;
    switch (habits.food) {
      case 'heavy-meat': food = 240; break;
      case 'low-meat': food = 130; break;
      case 'vegetarian': food = 70; break;
      case 'vegan': food = 45; break;
      default: food = 240;
    }

    let energy = 0;
    switch (habits.energy) {
      case 'coal-grid': energy = 380; break;
      case 'hybrid-grid': energy = 220; break;
      case 'solar-panels': energy = 30; break;
      default: energy = 380;
    }

    let shopping = 0;
    switch (habits.shopping) {
      case 'high': shopping = 180; break;
      case 'moderate': shopping = 95; break;
      case 'minimalist': shopping = 30; break;
      default: shopping = 180;
    }

    let travel = 0;
    switch (habits.travel) {
      case 'frequent-flights': travel = 400; break;
      case 'occasional-flights': travel = 150; break;
      case 'train-only': travel = 15; break;
      default: travel = 400;
    }

    // Apply reductions from marketplace purchases
    marketplaceItems.forEach((item) => {
      if (item.purchased) {
        if (item.category === 'Energy') {
          energy = Math.max(0, energy - item.co2Reduction);
        } else if (item.category === 'Transportation') {
          transportation = Math.max(0, transportation - item.co2Reduction);
        } else if (item.category === 'Shopping') {
          shopping = Math.max(0, shopping - item.co2Reduction);
        }
      }
    });

    const total = transportation + food + energy + shopping + travel;

    // Calculate score: perfect green score (lowest carbon footprint) is around ~120kg/month.
    // Carbon heavy footprint is > 1650kg/month.
    // Score scales linearly: 100 at 120kg/month, 0 at 1650kg/month.
    const maxEmissions = 1650;
    const minEmissions = 120;
    let score = Math.round(100 - ((total - minEmissions) / (maxEmissions - minEmissions)) * 100);
    score = Math.max(0, Math.min(100, score));

    // Dynamic strengths and weaknesses
    const strengths: string[] = [];
    const weaknesses: string[] = [];

    if (habits.transportation === 'bicycle' || habits.transportation === 'public-transit') {
      strengths.push('Low-carbon mobility mode');
    } else {
      weaknesses.push('High reliance on gas combustion vehicle');
    }

    if (habits.food === 'vegetarian' || habits.food === 'vegan') {
      strengths.push('Plant-based environmental diet');
    } else {
      weaknesses.push('High-emissions beef & dairy diet');
    }

    if (habits.energy === 'solar-panels') {
      strengths.push('Renewable home energy producer');
    } else {
      weaknesses.push('Fossil-fuel heavy utility grid reliance');
    }

    if (habits.shopping === 'minimalist') {
      strengths.push('Minimalist circular shopper');
    } else {
      weaknesses.push('High fast-fashion/electronics shopping footprint');
    }

    if (habits.travel === 'train-only' || habits.travel === 'occasional-flights') {
      strengths.push('Mindful flight usage');
    } else {
      weaknesses.push('Frequent high-altitude aviation emissions');
    }

    setUserTwin({
      lifestyleScore: score,
      strengths,
      weaknesses,
      habits,
      emissions: { transportation, food, energy, shopping, travel, total },
    });
  };

  const updateHabits = (newHabits: Partial<Habits>) => {
    const updated = { ...userTwin.habits, ...newHabits };
    setUserTwin(prev => ({
      ...prev,
      habits: updated
    }));
    calculateFootprint(updated);
  };

  const updateSimulatorHabits = (newHabits: Partial<Habits>) => {
    setSimulatorHabits(prev => ({ ...prev, ...newHabits }));
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const startChallenge = (id: string) => {
    setChallenges(prev =>
      prev.map(c => (c.id === id ? { ...c, status: 'active', progress: 5 } : c))
    );
  };

  const claimChallengeReward = (id: string) => {
    const challenge = challenges.find(c => c.id === id);
    if (!challenge) return;

    setChallenges(prev =>
      prev.map(c => (c.id === id ? { ...c, status: 'claimed' } : c))
    );

    // Update XP and Level
    const newXp = xp + challenge.xpReward;
    if (newXp >= 1000) {
      setXp(newXp - 1000);
      setLevel(prev => prev + 1);
      
      // Award Level Up Badge
      const levelBadge = {
        id: `level-${level + 1}`,
        name: `Level ${level + 1} Champion`,
        icon: '🏆',
        date: new Date().toISOString().split('T')[0],
        desc: `Reached Level ${level + 1} with eco actions.`,
      };
      setBadges(b => [...b, levelBadge]);
    } else {
      setXp(newXp);
    }

    // Award specific badges
    if (id === 'veg-week') {
      const veggieBadge = {
        id: 'veg-badge',
        name: 'Herbivore Hero',
        icon: '🥗',
        date: new Date().toISOString().split('T')[0],
        desc: 'Completed a full week without eating meat.',
      };
      setBadges(b => {
        if (!b.some(x => x.id === 'veg-badge')) return [...b, veggieBadge];
        return b;
      });
    }

    // Fire Confetti!
    triggerMilestoneConfetti();
  };

  const buyMarketplaceItem = (id: string) => {
    setMarketplaceItems(prev =>
      prev.map(item => (item.id === id ? { ...item, purchased: true } : item))
    );
    
    // Add XP for green purchase
    setXp(prev => {
      const nextXp = prev + 150;
      if (nextXp >= 1000) {
        setLevel(l => l + 1);
        return nextXp - 1000;
      }
      return nextXp;
    });

    triggerMilestoneConfetti();
  };

  const triggerDetectiveScan = (activitiesText?: string) => {
    setDetectiveScanStatus('scanning');
    
    setTimeout(() => {
      if (activitiesText && activitiesText.toLowerCase().includes('flight')) {
        // inject flight activity
        setDetectiveActivities(prev => [
          {
            id: String(prev.length + 1),
            date: new Date().toISOString().split('T')[0],
            description: 'Unplanned Domestic Flight (One-way)',
            category: 'Travel',
            amount: '$210.00',
            estimatedCO2: 250.0,
            suspicious: true,
            notes: 'High-altitude flight detected. Recommend carbon-offset or train fallback.',
          },
          ...prev,
        ]);
      }
      
      setDetectiveScanStatus('success');
      triggerMilestoneConfetti();
    }, 2500);
  };

  const triggerMilestoneConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#10b981', '#3b82f6', '#8b5cf6'],
    });
  };

  return (
    <CarbonTwinContext.Provider
      value={{
        activePage,
        setActivePage,
        theme,
        toggleTheme,
        userTwin,
        updateHabits,
        simulatorHabits,
        updateSimulatorHabits,
        simulatorTimeline,
        setSimulatorTimeline,
        streak,
        xp,
        level,
        badges,
        challenges,
        startChallenge,
        claimChallengeReward,
        marketplaceItems,
        buyMarketplaceItem,
        detectiveActivities,
        detectiveScanStatus,
        triggerDetectiveScan,
        commandPaletteOpen,
        setCommandPaletteOpen,
        triggerMilestoneConfetti,
      }}
    >
      {children}
    </CarbonTwinContext.Provider>
  );
};

export const useCarbonTwin = () => {
  const context = useContext(CarbonTwinContext);
  if (context === undefined) {
    throw new Error('useCarbonTwin must be used within a CarbonTwinProvider');
  }
  return context;
};
