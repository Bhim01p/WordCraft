import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useGameStats } from '../../hooks/useGameStats';

export default function StatsScreen() {
  const { stats, isLoading, resetStats } = useGameStats();

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading statistics...</Text>
      </View>
    );
  }

  const getStreakEmoji = () => {
    if (stats.currentStreak === 0) return '0';
    if (stats.currentStreak < 3) return '1';
    if (stats.currentStreak < 7) return '2';
    if (stats.currentStreak < 14) return '3';
    return '4';
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Never';
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Image source={require('../../assets/logo.png')} style={styles.logo} />
        <Text style={styles.title}>Statistics</Text>
        <Text style={styles.subtitle}>Track your progress</Text>
      </View>

      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.totalGamesPlayed}</Text>
          <Text style={styles.statLabel}>Games Played</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.totalWordsSolved}</Text>
          <Text style={styles.statLabel}>Words Solved</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.totalScore.toLocaleString()}</Text>
          <Text style={styles.statLabel}>Total Score</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.highestLevel}</Text>
          <Text style={styles.statLabel}>Highest Level</Text>
        </View>
      </View>

      <View style={styles.streakSection}>
        <View style={styles.streakCard}>
          <Text style={styles.streakTitle}>Current Streak</Text>
          <Text style={styles.streakNumber}>{stats.currentStreak}</Text>
          <Text style={styles.streakEmoji}>{getStreakEmoji()}</Text>
        </View>

        <View style={styles.streakCard}>
          <Text style={styles.streakTitle}>Longest Streak</Text>
          <Text style={styles.streakNumber}>{stats.longestStreak}</Text>
          <Text style={styles.streakEmoji}>4</Text>
        </View>
      </View>

      <View style={styles.additionalStats}>
        <View style={styles.statRow}>
          <Text style={styles.statRowLabel}>Average Words/Game</Text>
          <Text style={styles.statRowValue}>{stats.averageWordsPerGame}</Text>
        </View>

        <View style={styles.statRow}>
          <Text style={styles.statRowLabel}>Hints Used</Text>
          <Text style={styles.statRowValue}>{stats.hintsUsed}</Text>
        </View>

        <View style={styles.statRow}>
          <Text style={styles.statRowLabel}>Last Played</Text>
          <Text style={styles.statRowValue}>{formatDate(stats.lastPlayedDate)}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.resetButton} onPress={resetStats}>
        <Text style={styles.resetButtonText}>Reset Statistics</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eaf7ff',
  },
  contentContainer: {
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  logo: {
    width: 60,
    height: 60,
    marginBottom: 15,
    borderRadius: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#2a6f97',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#5a7f95',
    marginBottom: 20,
  },
  loadingText: {
    fontSize: 18,
    color: '#2a6f97',
    textAlign: 'center',
    marginTop: 50,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  statCard: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#d8f1ff',
  },
  statNumber: {
    fontSize: 32,
    fontWeight: '800',
    color: '#2a6f97',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: '#5a7f95',
    textAlign: 'center',
    fontWeight: '600',
  },
  streakSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  streakCard: {
    width: '48%',
    backgroundColor: '#fff6d8',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ffe59d',
  },
  streakTitle: {
    fontSize: 14,
    color: '#875a00',
    fontWeight: '600',
    marginBottom: 8,
  },
  streakNumber: {
    fontSize: 36,
    fontWeight: '800',
    color: '#875a00',
    marginBottom: 5,
  },
  streakEmoji: {
    fontSize: 24,
  },
  additionalStats: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 25,
    borderWidth: 2,
    borderColor: '#d8f1ff',
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  statRowLabel: {
    fontSize: 16,
    color: '#5a7f95',
    fontWeight: '600',
  },
  statRowValue: {
    fontSize: 16,
    color: '#2a6f97',
    fontWeight: '700',
  },
  resetButton: {
    backgroundColor: '#e74c3c',
    padding: 15,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 10,
  },
  resetButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
