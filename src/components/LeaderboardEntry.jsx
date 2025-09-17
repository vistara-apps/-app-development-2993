import React from 'react';
import { Trophy, Flame } from 'lucide-react';

const LeaderboardEntry = ({ user, variant = 'opponent', currentUserId }) => {
  const isCurrentUser = user.userId === currentUserId;
  const isTopThree = user.rank <= 3;

  const getTrophyColor = () => {
    switch (user.rank) {
      case 1: return 'text-yellow-500';
      case 2: return 'text-gray-400';
      case 3: return 'text-amber-600';
      default: return 'text-muted';
    }
  };

  return (
    <div className={`p-4 rounded-lg transition-all duration-200 ${
      isCurrentUser 
        ? 'glass-card border-2 border-primary bg-primary/5' 
        : 'glass-card hover:shadow-card'
    }`}>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          {isTopThree ? (
            <Trophy size={20} className={getTrophyColor()} />
          ) : (
            <span className="w-5 text-center text-sm font-bold text-muted">
              {user.rank}
            </span>
          )}
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h4 className={`font-semibold ${isCurrentUser ? 'text-primary' : 'text-text'}`}>
              {user.username}
              {isCurrentUser && <span className="text-xs text-primary ml-1">(You)</span>}
            </h4>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted">
            <span>{user.points} points</span>
            <div className="flex items-center gap-1">
              <Flame size={14} className="text-orange-500" />
              <span>{user.streakCount} streak</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeaderboardEntry;