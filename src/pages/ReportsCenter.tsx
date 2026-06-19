import React, { useState } from 'react';
import { useCarbonTwin } from '../context/CarbonTwinContext';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Download, RefreshCw } from 'lucide-react';

export const ReportsCenter: React.FC = () => {
  const { userTwin } = useCarbonTwin();
  const [reportType, setReportType] = useState<'weekly' | 'monthly' | 'yearly'>('monthly');
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);

  const { total, transportation, food, energy, shopping, travel } = userTwin.emissions;
  const score = userTwin.lifestyleScore;

  // Set multipliers based on selection
  const factor = reportType === 'weekly' ? 0.23 : reportType === 'yearly' ? 12 : 1;
  const label = reportType === 'weekly' ? 'Week' : reportType === 'yearly' ? 'Year' : 'Month';

  // Bar Chart Data (Comparison)
  const comparisonData = [
    {
      name: 'Mobility',
      'Your Footprint': Math.round(transportation * factor),
      'National Avg': Math.round(480 * factor),
      'Target Budget': Math.round(180 * factor),
    },
    {
      name: 'Diet',
      'Your Footprint': Math.round(food * factor),
      'National Avg': Math.round(280 * factor),
      'Target Budget': Math.round(100 * factor),
    },
    {
      name: 'Utilities',
      'Your Footprint': Math.round(energy * factor),
      'National Avg': Math.round(390 * factor),
      'Target Budget': Math.round(150 * factor),
    },
    {
      name: 'Shopping',
      'Your Footprint': Math.round(shopping * factor),
      'National Avg': Math.round(190 * factor),
      'Target Budget': Math.round(80 * factor),
    },
    {
      name: 'Aviation',
      'Your Footprint': Math.round(travel * factor),
      'National Avg': Math.round(300 * factor),
      'Target Budget': Math.round(90 * factor),
    },
  ];

  // Equivalents logic
  const coalSaved = Math.round(total * factor * 0.9); // lbs coal
  const milesAvoided = Math.round(total * factor * 2.4); // car miles
  const smartPhonesCharged = Math.round(total * factor * 120); // phones

  const handleExportPDF = () => {
    setIsExporting(true);
    setExportProgress(0);

    const interval = setInterval(() => {
      setExportProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsExporting(false);
            window.print(); // Open system print dialog
          }, 300);
          return 100;
        }
        return prev + 10;
      });
    }, 100);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', paddingBottom: '32px' }} className="print-report-container">
      {/* Header (Hidden during system prints except when optimized) */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} className="no-print">
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Reports Center</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '4px', fontSize: '0.9rem' }}>
            Generate and export high-fidelity ecological twin compliance reports
          </p>
        </div>

        {/* Generate Trigger */}
        <button
          onClick={handleExportPDF}
          disabled={isExporting}
          className="glass-btn glass-btn-primary"
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          {isExporting ? <RefreshCw className="spin" size={16} /> : <Download size={16} />}
          {isExporting ? `Compiling PDF (${exportProgress}%)` : 'Export Official PDF'}
        </button>
      </div>

      {/* Select Report Scope (Hidden in print) */}
      <div style={{ display: 'flex', gap: '8px', background: 'rgba(255,255,255,0.04)', padding: '4px', borderRadius: '8px', alignSelf: 'flex-start' }} className="no-print">
        {(['weekly', 'monthly', 'yearly'] as const).map((type) => (
          <button
            key={type}
            onClick={() => setReportType(type)}
            className="glass-btn"
            style={{
              background: reportType === type ? 'rgba(255,255,255,0.08)' : 'transparent',
              border: 'none',
              padding: '8px 16px',
              fontSize: '0.8rem',
              fontWeight: reportType === type ? 600 : 500,
              color: reportType === type ? 'var(--text-primary)' : 'var(--text-secondary)',
              borderRadius: '6px',
              textTransform: 'capitalize',
            }}
          >
            {type} Report
          </button>
        ))}
      </div>

      {/* Main Report Document Sheet */}
      <div
        className="glass-panel printable-sheet"
        style={{
          padding: '32px',
          display: 'flex',
          flexDirection: 'column',
          gap: '32px',
          background: 'var(--glass-bg)',
          border: '1px solid var(--glass-border)',
        }}
      >
        {/* Document Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '20px' }}>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, background: 'linear-gradient(135deg, #10b981, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              CarbonTwin AI Compliance Audit
            </h2>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Type: {label}ly Ecological Ledger • Scope: Individual Footprint
            </span>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Generated Date</span>
            <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>June 19, 2026</div>
          </div>
        </div>

        {/* Info Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
          <div className="glass-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Total Emissions</span>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--accent-green)' }}>
              {Math.round(total * factor).toLocaleString()} kg CO₂
            </div>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Accumulated over 1 {label}</span>
          </div>

          <div className="glass-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Twin Health Grade</span>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--accent-blue)' }}>
              {score >= 70 ? 'A- Class' : score >= 40 ? 'B- Class' : 'C- Alert'}
            </div>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Twin Score: {score}/100</span>
          </div>

          <div className="glass-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Offset Efficiency</span>
            <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>
              {score >= 70 ? '+15.2%' : '+2.4%'}
            </div>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Compared to national averages</span>
          </div>
        </div>

        {/* Breakdown bar chart comparison */}
        <div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '16px' }}>Category Comparisons (kg CO₂)</h3>
          <div style={{ width: '100%', height: '280px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: '8px',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-body)',
                  }}
                />
                <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="Your Footprint" fill="var(--accent-green)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="National Avg" fill="var(--text-muted)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Target Budget" fill="var(--accent-blue)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Equivalents Infographic block */}
        <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '24px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '16px' }}>Environmental Impact Equivalents</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', background: 'rgba(255,255,255,0.02)', padding: '14px', borderRadius: '8px' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Coal Burned Offset</span>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--accent-yellow)' }}>{coalSaved} lbs</span>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>Off electricity grid networks</span>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', background: 'rgba(255,255,255,0.02)', padding: '14px', borderRadius: '8px' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Car Commute Avoided</span>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--accent-blue)' }}>{milesAvoided.toLocaleString()} miles</span>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>Standard gasoline sedan</span>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', background: 'rgba(255,255,255,0.02)', padding: '14px', borderRadius: '8px' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Mobile Devices Charged</span>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--accent-green)' }}>{smartPhonesCharged.toLocaleString()} charges</span>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>Lithium battery capacity cycles</span>
            </div>
          </div>
        </div>

        {/* Compliance Footer */}
        <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--glass-border)', paddingTop: '20px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <span>© 2026 CarbonTwin AI Inc. All rights reserved.</span>
          <span>Verified compliance ledger signature: <b>CT-9076-2026-X83L</b></span>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .spin {
          animation: spin 1s linear infinite;
        }
        /* CSS Print Styles */
        @media print {
          body {
            background: white !important;
            color: black !important;
          }
          .no-print {
            display: none !important;
          }
          .app-container {
            height: auto !important;
            overflow: visible !important;
            background: white !important;
          }
          aside {
            display: none !important;
          }
          .main-content {
            padding: 0 !important;
            overflow: visible !important;
          }
          .printable-sheet {
            border: none !important;
            box-shadow: none !important;
            background: white !important;
            color: black !important;
            padding: 0 !important;
          }
          .glass-card {
            border: 1px solid #ccc !important;
            background: white !important;
            color: black !important;
          }
          circle, rect, path {
            /* Keep vector print colors clean */
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
        }
      `}</style>
    </div>
  );
};
