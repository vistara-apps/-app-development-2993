import React from 'react';

const ProgressBar = ({ progress, total, label, variant = 'default' }) => {
  const percentage = Math.min((progress / total) * 100, 100);

  return (
    <div className="space-y-2">
      {label && (
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-text">{label}</span>
          <span className="text-sm text-muted">{progress}/{total}</span>
        </div>
      )}
      <div className="w-full bg-gray-200 rounded-full h-3">
        <div 
          className="progress-bar h-3 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;