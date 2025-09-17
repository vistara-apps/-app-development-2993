import React from 'react';
import LeaderboardEntry from '../components/LeaderboardEntry';
import { Trophy, Users } from 'lucide-react';

const LeaderboardView = ({ leaderboard, currentUserId }) => {
  const currentUser = leaderboard.find(user => user.userId === currentUserId);
  const topUsers = leaderboard.slice(0, 10);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card p-6 rounded-xl text-center">
        <Trophy className="mx-auto mb-3 text-accent" size={32} />
        <h2 className="text-2xl font-bold text-text mb-2">Community Leaderboard</h2>
        <p className="text-muted">See how you rank among eco-warriors worldwide</p>
      </div>

      {/* Your Rank (if not in top 10) */}
      {currentUser && currentUser.rank > 10 && (
        <div>
          <h3 className="text-lg font-semibold text-text mb-3 flex items-center gap-2">
            <Users size={20} />
            Your Ranking
          </h3>
          <LeaderboardEntry 
            user={currentUser} 
            variant="user" 
            currentUserId={currentUserId}
          />
        </div>
      )}

      {/* Top 10 */}
      <div>
        <h3 className="text-lg font-semibold text-text mb-3 flex items-center gap-2">
          <Trophy size={20} />
          Top Eco-Warriors
        </h3>
        <div className="space-y-3">
          {topUsers.map((user) => (
            <LeaderboardEntry 
              key={user.userId}
              user={user} 
              variant={user.userId === currentUserId ? "user" : "opponent"}
              currentUserId={currentUserId}
            />
          ))}
        </div>
      </div>

      {/* Community Stats */}
      <div className="glass-card p-6 rounded-xl">
        <h3 className="text-lg font-semibold text-text mb-4">Community Impact</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{leaderboard.length}</div>
            <div className="text-sm text-muted">Active Users</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">
              {leaderboard.reduce((sum, user) => sum + user.points, 0).toLocaleString()}
            </div>
            <div className="text-sm text-muted">Total Points</div>
          </div>
        </div>
      </div>

      {/* Motivation */}
      <div className="glass-card p-6 rounded-xl text-center">
        <h3 className="text-lg font-semibold text-text mb-2">Join the Movement!</h3>
        <p className="text-muted text-sm">
          Every small action counts. Complete daily tasks to climb the leaderboard 
          and make a bigger impact on our planet.
        </p>
      </div>
    </div>
  );
};

export default LeaderboardView;