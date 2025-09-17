import React from 'react';

const ImpactStat = ({ icon, label, value, description, variant = 'default' }) => {
  return (
    <div className="glass-card p-6 rounded-xl text-center">
      <div className="text-3xl mb-3">{icon}</div>
      <div className="text-2xl font-bold text-primary mb-1">{value}</div>
      <div className="text-base font-semibold text-text mb-1">{label}</div>
      {description && (
        <div className="text-sm text-muted">{description}</div>
      )}
    </div>
  );
};

export default ImpactStat;