import React, { useEffect, useMemo, useRef } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import ConfettiCannon from 'react-native-confetti-cannon';
import { MAX_LEVEL } from '../../constants/Words';
import { useGameState } from '../../hooks/useGameState';
import { useGameStats } from '../../hooks/useGameStats';

const WORDS_TO_LEVEL_UP = 5;

const getPointsByLevel = (level: number) => {
  return 8 + level * 2;
};

const getHintPenaltyByLevel = (level: number) => {
  if (level <= 2) return 0;
  if (level <= 10) return 2;
  if (level <= 20) return 3;
  return 4;
};

export default function GameScreen() {
  const [gameState, gameActions] = useGameState();
  const { recordGamePlayed } = useGameStats();
  const confettiRef = useRef<ConfettiCannon | null>(null);

  
  const currentData = gameState.wordQueue[gameState.currentWordIndex];
  const points = getPointsByLevel(gameState.currentLevel);
  const hintPenalty = getHintPenaltyByLevel(gameState.currentLevel);
  const levelStars = "⭐".repeat(Math.min(gameState.currentLevel, 5));

  const scrambledWord = useMemo(() => {
    if (!currentData) return "";
    return currentData.word.split('').sort(() => Math.random() - 0.5).join(' ');
  }, [currentData]);

  const handleGameEnd = (finalScore: number) => {
    const wordsSolved = gameState.solvedInLevel + (gameState.currentWordIndex);
    const hintsUsed = gameState.hintUsedForWord ? 1 : 0;
    recordGamePlayed(finalScore, wordsSolved, gameState.currentLevel, hintsUsed);
  };

  
  const handleNextWord = (score: number) => {
    gameActions.goToNextWord(score);
    if (gameState.pendingLevelUp) {
      handleGameEnd(score);
    }
  };

  const handleAutoNext = (score: number) => {
    setTimeout(() => {
      handleNextWord(score);
    }, 1500);
  };

  useEffect(() => {
    if (gameState.showLearningCard) {
      handleAutoNext(gameState.score);
    }
  }, [gameState.showLearningCard, gameState.score]);

  if (gameState.isLoadingWords && !currentData) {
    return (
      <View style={styles.container}>
        <View style={styles.gameBox}>
          <Text style={styles.title}>Loading words...</Text>
          <Text style={styles.progress}>Getting new words from the web.</Text>
        </View>
      </View>
    );
  }

  if (gameState.loadError && !currentData) {
    return (
      <View style={styles.container}>
        <View style={styles.gameBox}>
          <Text style={styles.title}>Word load failed</Text>
          <Text style={styles.progress}>{gameState.loadError}</Text>
          <TouchableOpacity style={styles.button} onPress={() => gameActions.loadBatch(gameState.currentLevel, false)}>
            <Text style={styles.buttonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {gameState.isPartyMode && (
        <ConfettiCannon
          ref={confettiRef}
          count={80}
          origin={{ x: 0, y: 0 }}
          fadeOut
          fallSpeed={2500}
          explosionSpeed={400}
        />
      )}

      <View style={styles.topBar}>
        <View style={styles.brand}>
          <Image source={require('../../assets/logo.png')} style={styles.logo} />
          <View>
            <Text style={styles.brandTitle}>SpellBee</Text>
            <Text style={styles.subtitle}>Spell it right. Shine bright.</Text>
          </View>
        </View>
      </View>

      <View style={styles.topRow}>
        <Text style={styles.score}>Score: {gameState.score}</Text>
        <Text style={styles.score}>High: {gameState.highScore}</Text>
      </View>
      <View style={styles.levelRow}>
        <View style={styles.levelLeft}>
          <Text style={styles.levelBadge}>Level {gameState.currentLevel} {levelStars}</Text>
          {gameState.showLevelUpTag && <Text style={styles.levelUpTag}>LEVEL UP!</Text>}
        </View>
        {gameState.currentLevel < MAX_LEVEL ? (
          <Text style={styles.progress}>
            {Math.min(gameState.solvedInLevel, WORDS_TO_LEVEL_UP)}/{WORDS_TO_LEVEL_UP} to Level {gameState.currentLevel + 1}
          </Text>
        ) : (
          <Text style={styles.progress}>Endless Mode</Text>
        )}
      </View>
      <Text style={styles.progress}>Word {gameState.currentWordIndex + 1} - Endless Mode</Text>

      <View style={styles.gameBox}>
        <Text style={styles.label}>
          {currentData?.emoji ?? "??"} {currentData?.category?.toUpperCase() ?? "READY"}
        </Text>
        <Text style={styles.wordDisplay}>{scrambledWord}</Text>

        <TextInput
          style={styles.input}
          placeholder="Type the word..."
          value={gameState.guess}
          onChangeText={gameActions.setGuess}
          autoCapitalize="characters"
          editable={!gameState.showLearningCard}
        />

        {!gameState.showLearningCard ? (
          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={[styles.button, styles.hintButton, gameState.hintUsedForWord && styles.disabledButton]}
              onPress={gameActions.handleHint}
              disabled={gameState.hintUsedForWord}
            >
              <Text style={styles.buttonText}>Hint ({hintPenalty === 0 ? "Free" : `-${hintPenalty}`})</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, !gameState.guess.trim() && styles.disabledButton]}
              onPress={gameActions.handleVerify}
              disabled={!gameState.guess.trim()}
            >
              <Text style={styles.buttonText}>Check</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.learnCard}>
            <Text style={styles.learnTitle}>Great job! {currentData?.emoji}</Text>
            <Text style={styles.learnWord}>{currentData?.word}</Text>
            <Text style={styles.learnMeaning}>Meaning: {currentData?.meaning}</Text>
            <Text style={styles.learnExample}>Example: {currentData?.example}</Text>
            <Text style={styles.learnPoints}>+{points} points</Text>
            {gameState.pendingLevelUp && gameState.currentLevel < MAX_LEVEL && (
              <Text style={styles.levelUpHint}>You unlocked Level {gameState.currentLevel + 1}! </Text>
            )}
            <TouchableOpacity style={[styles.button, styles.nextButton]} onPress={() => handleNextWord(gameState.score)}>
              <Text style={styles.buttonText}>Next Word</Text>
            </TouchableOpacity>
          </View>
        )}

        {gameState.hintUsedForWord && !gameState.showLearningCard && (
          <Text style={styles.hintUsedText}>Hint used for this word</Text>
        )}
        <TouchableOpacity style={[styles.button, styles.restartButton]} onPress={gameActions.resetGame}>
          <Text style={styles.buttonText}>RESTART RUN</Text>
        </TouchableOpacity>
      </View>

      {gameState.pendingLevelUp && !gameState.showLearningCard && (
        <TouchableOpacity style={[styles.button, styles.restartButton]} onPress={() => handleNextWord(gameState.score)}>
          <Text style={styles.buttonText}>Continue to Level {gameState.currentLevel + 1}</Text>
        </TouchableOpacity>
      )}

      {/* Level Selection Section */}
      <View style={styles.levelSelection}>
        <Text style={styles.levelSelectionTitle}>Select Level</Text>
        <View style={styles.levelGrid}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((level) => {
            const isUnlocked = level === 1 || gameState.currentLevel >= level;
            const isCompleted = gameState.currentLevel > level;
            return (
              <TouchableOpacity
                key={level}
                style={[
                  styles.levelCard,
                  isUnlocked ? styles.levelCardUnlocked : styles.levelCardLocked
                ]}
                onPress={() => {
                  if (isUnlocked) {
                    gameActions.resetGame();
                    // Navigate to selected level
                    console.log(`Navigate to level ${level}`);
                  }
                }}
                disabled={!isUnlocked}
              >
                <Text style={[
                  styles.levelCardText,
                  isUnlocked ? styles.levelCardTextUnlocked : styles.levelCardTextLocked
                ]}>
                  {isCompleted ? 'Complete' : isUnlocked ? `Level ${level}` : 'Locked'}
                </Text>
                {isCompleted && <Text style={styles.levelCardStars}>{'\u2b50'.repeat(3)}</Text>}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 20,
    paddingTop: 60,
    backgroundColor: '#eaf7ff',
  },
  topBar: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 20,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#bde3ff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  logo: { width: 60, height: 60, marginRight: 12, borderRadius: 12 },
  title: { fontSize: 36, fontWeight: '800', marginBottom: 4, color: '#2a6f97', textAlign: 'center' },
  brandTitle: { fontSize: 28, fontWeight: '900', color: '#2a6f97' },
  subtitle: { fontSize: 15, color: '#5a7f95' },
  topRow: { width: '100%', flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  score: { fontSize: 18, color: '#2ecc71', marginBottom: 15, fontWeight: '700' },
  levelRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  levelLeft: { flexDirection: 'row', alignItems: 'center' },
  levelBadge: {
    backgroundColor: '#fff6d8',
    color: '#875a00',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    fontWeight: '800',
    fontSize: 13,
  },
  levelUpTag: {
    marginLeft: 8,
    backgroundColor: '#ffe08a',
  },
  progress: {
    fontSize: 14,
    color: '#5a7f95',
    marginBottom: 20,
    textAlign: 'center',
  },
  gameBox: {
    width: '100%',
    padding: 20,
    borderRadius: 22,
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#bde3ff',
    width: '100%',
    maxWidth: 350,
    alignItems: 'center',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 14,
    color: '#5a7f95',
    marginBottom: 8,
    textAlign: 'center',
    fontWeight: '600',
  },
  wordDisplay: {
    fontSize: 24,
    fontWeight: '800',
    color: '#2a6f97',
    textAlign: 'center',
    marginBottom: 20,
    letterSpacing: 2,
  },
  input: {
    fontSize: 18,
    borderWidth: 2,
    borderColor: '#bde3ff',
    borderRadius: 8,
    padding: 12,
    color: '#2a6f97',
    backgroundColor: '#ffffff',
    width: '100%',
    maxWidth: 300,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    backgroundColor: '#4a90e2',
    padding: 15,
    borderRadius: 14,
    flex: 1,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  hintButton: {
    backgroundColor: '#ffb703',
    marginRight: 10,
  },
  nextButton: {
    flex: 0,
    marginTop: 8,
    backgroundColor: '#2ecc71',
  },
  restartButton: {
    marginTop: 12,
    flex: 0,
    backgroundColor: '#2a6f97',
  },
  disabledButton: {
    backgroundColor: '#bdc3c7',
  },
  hintUsedText: {
    marginTop: 10,
    color: '#7f8c8d',
    textAlign: 'center',
    fontSize: 12,
  },
  learnCard: {
    marginTop: 8,
    borderRadius: 14,
    backgroundColor: '#ffffff',
    padding: 12,
    borderWidth: 2,
    borderColor: '#bde3ff',
    width: '100%',
    maxWidth: 350,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  learnTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2a6f97',
    marginBottom: 10,
    textAlign: 'center',
  },
  learnWord: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2a6f97',
    marginBottom: 8,
  },
  learnMeaning: {
    fontSize: 16,
    color: '#5a7f95',
    marginBottom: 8,
    textAlign: 'center',
  },
  learnExample: {
    fontSize: 14,
    color: '#5a7f95',
    marginBottom: 8,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  learnPoints: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2ecc71',
    marginBottom: 15,
    textAlign: 'center',
  },
  levelUpHint: {
    fontSize: 14,
    color: '#5a7f95',
    marginBottom: 10,
    textAlign: 'center',
  },
  settingsButton: {
    backgroundColor: '#4a90e2',
    padding: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#bde3ff',
  },
  settingsButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  levelSelection: {
    marginTop: 30,
    width: '100%',
    maxWidth: 350,
    alignItems: 'center',
  },
  levelSelectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2a6f97',
    marginBottom: 15,
    textAlign: 'center',
  },
  levelGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
  },
  levelCard: {
    width: 70,
    height: 70,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 5,
    borderWidth: 2,
  },
  levelCardUnlocked: {
    backgroundColor: '#ffffff',
    borderColor: '#4a90e2',
  },
  levelCardLocked: {
    backgroundColor: '#f0f0f0',
    borderColor: '#cccccc',
  },
  levelCardText: {
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  levelCardTextUnlocked: {
    color: '#2a6f97',
  },
  levelCardTextLocked: {
    color: '#999999',
  },
  levelCardStars: {
    fontSize: 10,
    marginTop: 2,
  },
});