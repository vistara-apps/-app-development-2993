import React from 'react';
import { Check, Star } from 'lucide-react';

const TaskCard = ({ task, isCompleted, onComplete, variant = 'pending' }) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'completed':
        return 'glass-card border-primary bg-primary/5';
      case 'disabled':
        return 'glass-card opacity-50';
      default:
        return 'glass-card hover:shadow-card transition-shadow duration-200';
    }
  };

  return (
    <div className={`p-6 rounded-xl ${getVariantStyles()}`}>
      <div className="flex items-start gap-4">
        <div className="text-2xl">{task.icon}</div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-text mb-2">{task.description}</h3>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted">
              <span>{task.impactMetric}:</span>
              <span className="font-medium text-primary">{task.impactValue}</span>
            </div>
            <div className="flex items-center gap-2">
              <Star size={16} className="text-accent fill-accent" />
              <span className="text-sm font-medium text-text">{task.pointsAwarded} points</span>
            </div>
          </div>
        </div>
        <div className="flex-shrink-0">
          {variant === 'completed' ? (
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
              <Check size={20} className="text-white" />
            </div>
          ) : variant !== 'disabled' ? (
            <button
              onClick={onComplete}
              className="w-12 h-12 rounded-full bg-primary hover:bg-primary/80 flex items-center justify-center transition-colors duration-200"
            >
              <Check size={20} className="text-white" />
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;