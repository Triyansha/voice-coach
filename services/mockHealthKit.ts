import { HeartRateZone, WorkoutStats } from "../types";

export const calculateZone = (hr: number): HeartRateZone => {
  if (hr < 100) return HeartRateZone.RESTING;
  if (hr < 130) return HeartRateZone.FAT_BURN;
  if (hr < 160) return HeartRateZone.CARDIO;
  return HeartRateZone.PEAK;
};

export const simulateStatsUpdate = (current: WorkoutStats, isIntense: boolean): WorkoutStats => {
  // Simulate heart rate fluctuation
  const change = isIntense ? Math.random() * 5 : -Math.random() * 3;
  let newHr = Math.max(60, Math.min(195, current.heartRate + change));
  
  // Add noise
  newHr += (Math.random() - 0.5) * 2;
  
  // Calculate calories (simple estimation based on HR)
  const calsPerSecond = (newHr * 0.2) / 60; 

  return {
    heartRate: Math.round(newHr),
    calories: Math.round(current.calories + calsPerSecond),
    duration: current.duration + 1,
    zone: calculateZone(newHr),
    steps: current.steps + (newHr > 90 ? 2 : 0), // Mock steps if active
  };
};