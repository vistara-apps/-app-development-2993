import React from 'react';
import TaskCard from '../components/TaskCard';
import ProgressBar from '../components/ProgressBar';
import { Flame, Star } from 'lucide-react';

const TasksView = ({ 
  currentTask, 
  completedTasks, 
  userStats, 
  onCompleteTask 
}) => {
  const todayProgress = completedTasks.filter(
    completion => new Date(completion.timestamp).toDateString() === new Date().toDateString()
  ).length;

  return (
    <div className="space-y-6">
      {/* User Stats Card */}
      <div className="glass-card p-6 rounded-xl">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Star className="text-accent fill-accent" size={16} />
              <span className="text-2xl font-bold text-primary">{userStats.points}</span>
            </div>
            <div className="text-sm text-muted">Points</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Flame className="text-orange-500" size={16} />
              <span className="text-2xl font-bold text-primary">{userStats.streakCount}</span>
            </div>
            <div className="text-sm text-muted">Day Streak</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{completedTasks.length}</div>
            <div className="text-sm text-muted">Total Tasks</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{todayProgress}</div>
            <div className="text-sm text-muted">Today</div>
          </div>
        </div>
      </div>

      {/* Daily Progress */}
      <div className="glass-card p-6 rounded-xl">
        <h2 className="text-xl font-semibold text-text mb-4">Daily Progress</h2>
        <ProgressBar 
          progress={todayProgress} 
          total={3} 
          label="Tasks completed today"
        />
      </div>

      {/* Current Task */}
      {currentTask && (
        <div>
          <h2 className="text-xl font-semibold text-text mb-4">Today's Challenge</h2>
          <TaskCard 
            task={currentTask}
            onComplete={() => onCompleteTask(currentTask)}
            variant="pending"
          />
        </div>
      )}

      {/* Motivation Message */}
      <div className="glass-card p-6 rounded-xl text-center">
        <h3 className="text-lg font-semibold text-text mb-2">
          {todayProgress >= 3 
            ? "🎉 Great job! You've completed today's challenges!" 
            : "Keep going! Every small action makes a big difference."}
        </h3>
        <p className="text-muted text-sm">
          {todayProgress >= 3 
            ? "Check back tomorrow for new sustainability challenges."
            : "Complete your daily tasks to maintain your streak and earn points."}
        </p>
      </div>
    </div>
  );
};

export default TasksView;