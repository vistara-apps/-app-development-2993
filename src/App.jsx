import React, { useState, useEffect } from 'react';
import AppShell from './components/AppShell';
import TasksView from './views/TasksView';
import ImpactView from './views/ImpactView';
import LeaderboardView from './views/LeaderboardView';
import { useLocalStorage } from './hooks/useLocalStorage';
import { mockTasks, mockLeaderboard, impactMetrics } from './data/mockData';

function App() {
  const [activeTab, setActiveTab] = useState('tasks');
  const [userStats, setUserStats] = useLocalStorage('ecoquest-user', {
    userId: 999,
    username: 'You',
    points: 0,
    streakCount: 0,
    cosmeticUpgrades: [],
    createdAt: new Date().toISOString()
  });
  const [completedTasks, setCompletedTasks] = useLocalStorage('ecoquest-completed', []);
  const [dailyTaskIndex, setDailyTaskIndex] = useLocalStorage('ecoquest-daily-index', 0);

  // Get current task based on daily rotation
  const getCurrentTask = () => {
    const today = new Date().toDateString();
    const lastCompletedToday = completedTasks.find(
      completion => new Date(completion.timestamp).toDateString() === today
    );
    
    if (lastCompletedToday) {
      // Find next available task
      const nextIndex = (dailyTaskIndex + 1) % mockTasks.length;
      return mockTasks[nextIndex];
    }
    
    return mockTasks[dailyTaskIndex % mockTasks.length];
  };

  const currentTask = getCurrentTask();

  // Calculate streak
  useEffect(() => {
    if (completedTasks.length > 0) {
      let streak = 0;
      let currentDate = new Date();
      
      // Count consecutive days with completed tasks
      while (true) {
        const dateStr = currentDate.toDateString();
        const hasTaskForDate = completedTasks.some(
          completion => new Date(completion.timestamp).toDateString() === dateStr
        );
        
        if (hasTaskForDate) {
          streak++;
          currentDate.setDate(currentDate.getDate() - 1);
        } else if (streak === 0 && currentDate.toDateString() === new Date().toDateString()) {
          // Today hasn't been completed yet, check yesterday
          currentDate.setDate(currentDate.getDate() - 1);
        } else {
          break;
        }
      }
      
      if (streak !== userStats.streakCount) {
        setUserStats(prev => ({ ...prev, streakCount: streak }));
      }
    }
  }, [completedTasks, userStats.streakCount, setUserStats]);

  const handleCompleteTask = (task) => {
    const completion = {
      completionId: Date.now(),
      userId: userStats.userId,
      taskId: task.taskId,
      timestamp: new Date().toISOString(),
      pointsEarned: task.pointsAwarded
    };

    setCompletedTasks(prev => [...prev, completion]);
    setUserStats(prev => ({
      ...prev,
      points: prev.points + task.pointsAwarded
    }));

    // Move to next task
    setDailyTaskIndex(prev => (prev + 1) % mockTasks.length);
  };

  // Create enhanced leaderboard with current user
  const enhancedLeaderboard = React.useMemo(() => {
    const leaderboard = [...mockLeaderboard];
    const userIndex = leaderboard.findIndex(user => user.userId === userStats.userId);
    
    if (userIndex === -1) {
      // Add current user to leaderboard
      const userEntry = {
        ...userStats,
        rank: leaderboard.filter(user => user.points > userStats.points).length + 1
      };
      leaderboard.push(userEntry);
    } else {
      // Update existing user
      leaderboard[userIndex] = { ...leaderboard[userIndex], ...userStats };
    }
    
    // Sort and update ranks
    return leaderboard
      .sort((a, b) => b.points - a.points)
      .map((user, index) => ({ ...user, rank: index + 1 }));
  }, [userStats, mockLeaderboard]);

  const renderActiveView = () => {
    switch (activeTab) {
      case 'impact':
        return (
          <ImpactView 
            userStats={userStats}
            impactData={impactMetrics}
          />
        );
      case 'leaderboard':
        return (
          <LeaderboardView 
            leaderboard={enhancedLeaderboard}
            currentUserId={userStats.userId}
          />
        );
      default:
        return (
          <TasksView 
            currentTask={currentTask}
            completedTasks={completedTasks}
            userStats={userStats}
            onCompleteTask={handleCompleteTask}
          />
        );
    }
  };

  return (
    <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
      {renderActiveView()}
    </AppShell>
  );
}

export default App;