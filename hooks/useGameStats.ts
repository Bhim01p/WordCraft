import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import type { GameStats } from '../types';

const STATS_KEY = 'wordcraft_stats';

const defaultStats: GameStats = {
  totalGamesPlayed: 0,
  totalWordsSolved: 0,
  totalScore: 0,
  highestLevel: 1,
  currentStreak: 0,
  longestStreak: 0,
  hintsUsed: 0,
  averageWordsPerGame: 0,
  lastPlayedDate: null,
};

export const useGameStats = () => {
  const [stats, setStats] = useState<GameStats>(defaultStats);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const stored = await AsyncStorage.getItem(STATS_KEY);
      if (stored) {
        setStats(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load stats:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveStats = async (newStats: GameStats) => {
    try {
      await AsyncStorage.setItem(STATS_KEY, JSON.stringify(newStats));
      setStats(newStats);
    } catch (error) {
      console.error('Failed to save stats:', error);
    }
  };

  const updateStats = (updates: Partial<GameStats>) => {
    const newStats = { ...stats, ...updates };
    saveStats(newStats);
  };

  const recordGamePlayed = (finalScore: number, wordsSolved: number, level: number, hintsUsedCount: number) => {
    const newStats: GameStats = {
      ...stats,
      totalGamesPlayed: stats.totalGamesPlayed + 1,
      totalWordsSolved: stats.totalWordsSolved + wordsSolved,
      totalScore: stats.totalScore + finalScore,
      highestLevel: Math.max(stats.highestLevel, level),
      hintsUsed: stats.hintsUsed + hintsUsedCount,
      averageWordsPerGame: Math.round((stats.totalWordsSolved + wordsSolved) / (stats.totalGamesPlayed + 1)),
      lastPlayedDate: new Date().toISOString(),
      currentStreak: wordsSolved > 0 ? stats.currentStreak + 1 : 0,
      longestStreak: wordsSolved > 0 ? Math.max(stats.longestStreak, stats.currentStreak + 1) : stats.longestStreak,
    };
    saveStats(newStats);
  };

  const resetStats = () => {
    saveStats(defaultStats);
  };

  const getStreakEmoji = () => {
    if (stats.currentStreak === 0) return '0';
    if (stats.currentStreak < 3) return '1';
    if (stats.currentStreak < 7) return '2';
    if (stats.currentStreak < 14) return '3';
    return '4';
  };

  return {
    stats,
    isLoading,
    updateStats,
    recordGamePlayed,
    resetStats,
    getStreakEmoji,
  };
};
