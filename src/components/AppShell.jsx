import React from 'react';
import { Trophy, Target, BarChart3 } from 'lucide-react';

const AppShell = ({ children, activeTab, onTabChange }) => {
  const tabs = [
    { id: 'tasks', label: 'Tasks', icon: Target },
    { id: 'impact', label: 'Impact', icon: BarChart3 },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy }
  ];

  return (
    <div className="min-h-screen gradient-bg">
      <div className="max-w-screen-sm mx-auto">
        {/* Header */}
        <header className="px-4 py-6 md:px-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white mb-2">EcoQuest</h1>
            <p className="text-white/90 text-base">Gamify your good deeds</p>
          </div>
        </header>

        {/* Main Content */}
        <main className="px-4 md:px-6 pb-20">
          {children}
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 bg-white shadow-modal">
          <div className="max-w-screen-sm mx-auto px-4">
            <div className="flex justify-around py-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => onTabChange(tab.id)}
                    className={`flex flex-col items-center py-2 px-4 rounded-lg transition-all duration-200 ${
                      isActive 
                        ? 'text-primary bg-primary/10' 
                        : 'text-muted hover:text-text'
                    }`}
                  >
                    <Icon size={20} className="mb-1" />
                    <span className="text-sm font-medium">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default AppShell;