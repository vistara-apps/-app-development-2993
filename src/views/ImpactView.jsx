import React from 'react';
import ImpactStat from '../components/ImpactStat';

const ImpactView = ({ userStats, impactData }) => {
  const impactStats = [
    {
      icon: '🥤',
      label: 'Plastic Reduced',
      value: impactData.totalPlasticSaved,
      description: 'Straws and bottles saved'
    },
    {
      icon: '⚡',
      label: 'Energy Saved',
      value: impactData.totalEnergySaved,
      description: 'Kilowatt hours conserved'
    },
    {
      icon: '🌱',
      label: 'CO2 Reduced',
      value: impactData.totalCO2Reduced,
      description: 'Carbon footprint decreased'
    },
    {
      icon: '💧',
      label: 'Water Saved',
      value: impactData.totalWaterSaved,
      description: 'Liters conserved'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card p-6 rounded-xl text-center">
        <h2 className="text-2xl font-bold text-text mb-2">Your Environmental Impact</h2>
        <p className="text-muted">See how your small actions create big changes</p>
      </div>

      {/* Impact Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {impactStats.map((stat, index) => (
          <ImpactStat
            key={index}
            icon={stat.icon}
            label={stat.label}
            value={stat.value}
            description={stat.description}
          />
        ))}
      </div>

      {/* Fun Facts */}
      <div className="glass-card p-6 rounded-xl">
        <h3 className="text-lg font-semibold text-text mb-4">Impact Equivalents</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🏠</span>
            <div>
              <div className="font-medium text-text">Your energy savings could power a home for 2.5 hours</div>
              <div className="text-sm text-muted">Based on average household consumption</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl">🌳</span>
            <div>
              <div className="font-medium text-text">Your CO2 reduction equals planting 0.3 trees</div>
              <div className="text-sm text-muted">Trees absorb ~27kg CO2 per year</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl">🚗</span>
            <div>
              <div className="font-medium text-text">Your impact prevents 2km of car emissions</div>
              <div className="text-sm text-muted">Average car emits 4.1kg CO2 per 10km</div>
            </div>
          </div>
        </div>
      </div>

      {/* Streak Motivation */}
      <div className="glass-card p-6 rounded-xl text-center">
        <div className="text-4xl mb-3">🔥</div>
        <h3 className="text-xl font-semibold text-primary mb-2">{userStats.streakCount} Day Streak!</h3>
        <p className="text-muted text-sm">
          You're on a roll! Keep completing daily tasks to maintain your streak and increase your impact.
        </p>
      </div>
    </div>
  );
};

export default ImpactView;