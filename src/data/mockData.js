// Mock data for development
export const mockTasks = [
  {
    taskId: 1,
    description: "Skip using plastic straws",
    impactMetric: "Plastic waste reduced",
    impactValue: "5g",
    pointsAwarded: 10,
    category: "waste",
    icon: "🥤"
  },
  {
    taskId: 2,
    description: "Unplug chargers when not in use",
    impactMetric: "Energy saved",
    impactValue: "0.5 kWh",
    pointsAwarded: 15,
    category: "energy",
    icon: "🔌"
  },
  {
    taskId: 3,
    description: "Take stairs instead of elevator",
    impactMetric: "CO2 reduced",
    impactValue: "0.2 kg",
    pointsAwarded: 12,
    category: "transport",
    icon: "🚶"
  },
  {
    taskId: 4,
    description: "Use reusable water bottle",
    impactMetric: "Plastic bottles saved",
    impactValue: "1 bottle",
    pointsAwarded: 8,
    category: "waste",
    icon: "💧"
  },
  {
    taskId: 5,
    description: "Turn off lights when leaving room",
    impactMetric: "Energy saved",
    impactValue: "0.3 kWh",
    pointsAwarded: 10,
    category: "energy",
    icon: "💡"
  }
];

export const mockLeaderboard = [
  { userId: 1, username: "EcoWarrior", points: 1250, streakCount: 25, rank: 1 },
  { userId: 2, username: "GreenThumb", points: 1180, streakCount: 18, rank: 2 },
  { userId: 3, username: "NatureLover", points: 1050, streakCount: 15, rank: 3 },
  { userId: 4, username: "ClimateHero", points: 980, streakCount: 12, rank: 4 },
  { userId: 5, username: "EarthGuardian", points: 920, streakCount: 22, rank: 5 },
  { userId: 6, username: "SustainableSam", points: 850, streakCount: 8, rank: 6 },
  { userId: 7, username: "GreenMachine", points: 780, streakCount: 14, rank: 7 },
  { userId: 8, username: "EcoFriendly", points: 720, streakCount: 9, rank: 8 }
];

export const impactMetrics = {
  totalPlasticSaved: "125.70g",
  totalEnergySaved: "12.5 kWh",
  totalCO2Reduced: "8.2 kg",
  totalWaterSaved: "45 liters"
};