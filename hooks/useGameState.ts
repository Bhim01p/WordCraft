import { Audio } from 'expo-av';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';
import { generateWordBatch, MAX_LEVEL } from '../constants/Words';
import type { GameActions, GameState, WordItem } from '../types';

const BATCH_SIZE = 20;
const REFILL_THRESHOLD = 5;
const WORDS_TO_LEVEL_UP = 5;
const LEVEL_UP_CARRYOVER_BLOCK = 16;

const getPointsByLevel = (level: number) => {
  return 8 + level * 2;
};

const getHintPenaltyByLevel = (level: number) => {
  if (level <= 2) return 0;
  if (level <= 10) return 2;
  if (level <= 20) return 3;
  return 4;
};


export const useGameState = (): [GameState, GameActions] => {
  const [state, setState] = useState<GameState>({
    currentLevel: 1,
    wordQueue: [],
    currentWordIndex: 0,
    guess: '',
    score: 0,
    highScore: 0,
    solvedInLevel: 0,
    hintUsedForWord: false,
    showLearningCard: false,
    pendingLevelUp: false,
    showLevelUpTag: false,
    isPartyMode: false,
    isLoadingWords: true,
    loadError: null,
  });

  const wordQueueRef = useRef<WordItem[]>([]);
  const levelUpTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    wordQueueRef.current = state.wordQueue;
  }, [state.wordQueue]);

  useEffect(() => {
    return () => {
      if (levelUpTimerRef.current) clearTimeout(levelUpTimerRef.current);
    };
  }, []);

  const playLevelUpSound = useCallback(async () => {
    try {
      const { sound } = await Audio.Sound.createAsync(
        require('../assets/levelup.mp3')
      );
      await sound.playAsync();
      sound.setOnPlaybackStatusUpdate((status) => {
        if (!status.isLoaded) return;
        if (status.didJustFinish) {
          sound.unloadAsync().catch(() => undefined);
        }
      });
    } catch {
      // Silently ignore audio errors
    }
  }, []);

  const triggerPartyMode = useCallback(() => {
    setState(prev => ({ ...prev, isPartyMode: true }));
    void playLevelUpSound();
    setTimeout(() => {
      setState(prev => ({ ...prev, isPartyMode: false }));
    }, 1800);
  }, [playLevelUpSound]);

  const loadBatch = useCallback(async (level: number, append = false, extraExcludedWords: string[] = []) => {
    if (!append) {
      setState(prev => ({ ...prev, isLoadingWords: true, loadError: null }));
    }
    try {
      const queueWordsForLevel = wordQueueRef.current.map((item) => item.word);
      const batch = await generateWordBatch(BATCH_SIZE, level, {
        excludeWords: [...queueWordsForLevel, ...extraExcludedWords],
      });
      if (batch.length === 0) {
        throw new Error("No words available right now.");
      }
      setState(prev => ({
        ...prev,
        wordQueue: append ? [...prev.wordQueue, ...batch] : batch,
      }));
    } catch (error) {
      const message = error instanceof Error ? error.message : "Could not load words.";
      if (!append) {
        setState(prev => ({ ...prev, loadError: message }));
      }
    } finally {
      if (!append) {
        setState(prev => ({ ...prev, isLoadingWords: false }));
      }
    }
  }, []);

  useEffect(() => {
    void loadBatch(1, false);
  }, [loadBatch]);

  const setGuess = useCallback((guess: string) => {
    setState(prev => ({ ...prev, guess }));
  }, []);

  const handleVerify = useCallback(() => {
    const { guess, wordQueue, currentWordIndex, score, solvedInLevel, currentLevel } = state;
    const currentData = wordQueue[currentWordIndex];
    
    if (!guess.trim() || !currentData) return;

    if (guess.trim().toUpperCase() === currentData.word) {
      const points = getPointsByLevel(currentLevel);
      const newScore = score + points;
      const nextSolvedInLevel = solvedInLevel + 1;
      
      setState(prev => ({
        ...prev,
        score: newScore,
        highScore: Math.max(prev.highScore, newScore),
        solvedInLevel: nextSolvedInLevel,
        pendingLevelUp: nextSolvedInLevel >= WORDS_TO_LEVEL_UP && currentLevel < MAX_LEVEL,
        showLearningCard: true,
      }));
    } else {
      Alert.alert("Not yet!", "Try again. You can do it!");
    }
  }, [state]);

  const goToNextWord = useCallback((latestScore: number) => {
    const { pendingLevelUp, currentLevel, currentWordIndex, wordQueue } = state;
    
    setState(prev => ({
      ...prev,
      highScore: Math.max(prev.highScore, latestScore),
      guess: '',
      hintUsedForWord: false,
      showLearningCard: false,
    }));

    if (pendingLevelUp) {
      const nextLevel = Math.min(currentLevel + 1, MAX_LEVEL);
      const carryOverWords = wordQueue
        .slice(Math.max(0, currentWordIndex - LEVEL_UP_CARRYOVER_BLOCK), currentWordIndex + 1)
        .map((item) => item.word);
      
      setState(prev => ({
        ...prev,
        currentLevel: nextLevel,
        solvedInLevel: 0,
        pendingLevelUp: false,
        currentWordIndex: 0,
        showLevelUpTag: true,
      }));
      
      if (levelUpTimerRef.current) clearTimeout(levelUpTimerRef.current);
      levelUpTimerRef.current = setTimeout(() => {
        setState(prev => ({ ...prev, showLevelUpTag: false }));
      }, 2000);
      
      void loadBatch(nextLevel, false, carryOverWords);
      triggerPartyMode();
      return;
    }

    const nextIndex = currentWordIndex + 1;
    setState(prev => ({ ...prev, currentWordIndex: nextIndex }));

    if (nextIndex >= wordQueue.length - REFILL_THRESHOLD) {
      void loadBatch(currentLevel, true);
    }
  }, [state, loadBatch, triggerPartyMode]);

  const handleHint = useCallback(() => {
    const { currentWordIndex, wordQueue, score, hintUsedForWord, currentLevel } = state;
    const currentData = wordQueue[currentWordIndex];
    
    if (!currentData) return;

    if (hintUsedForWord) {
      Alert.alert("Hint already used", "You can use one hint per word.");
      return;
    }

    const hintPenalty = getHintPenaltyByLevel(currentLevel);
    const penalizedScore = Math.max(0, score - hintPenalty);
    
    setState(prev => ({
      ...prev,
      score: penalizedScore,
      hintUsedForWord: true,
    }));
    
    Alert.alert(
      "Hint", 
      hintPenalty === 0 
        ? `Starts with: ${currentData.word[0]} (Free hint in Level 1)` 
        : `Starts with: ${currentData.word[0]}`
    );
  }, [state]);

  const resetGame = useCallback(() => {
    if (levelUpTimerRef.current) clearTimeout(levelUpTimerRef.current);
    setState({
      currentLevel: 1,
      wordQueue: [],
      currentWordIndex: 0,
      guess: '',
      score: 0,
      highScore: state.highScore,
      solvedInLevel: 0,
      hintUsedForWord: false,
      showLearningCard: false,
      pendingLevelUp: false,
      showLevelUpTag: false,
      isPartyMode: false,
      isLoadingWords: false,
      loadError: null,
    });
    void loadBatch(1, false);
  }, [state.highScore, loadBatch]);

  const actions: GameActions = {
    setGuess,
    handleVerify,
    handleHint,
    goToNextWord,
    resetGame,
    loadBatch,
  };

  return [state, actions];
};
