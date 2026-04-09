import { useCallback } from 'react';
import { useGameSettings } from './useGameSettings';

export const useSound = () => {
  const { settings } = useGameSettings();
  
  const playSound = useCallback(async (soundType: 'correct' | 'wrong' | 'hint' | 'levelup' | 'button') => {
    console.log('playSound called with:', soundType, 'soundEnabled:', settings.soundEnabled);
    
    if (!settings.soundEnabled) {
      console.log('Sound disabled, skipping:', soundType);
      return;
    }

    try {
      console.log('Playing sound:', soundType);
      
      // For now, we'll just log that sound would play
      // In a real implementation, you would load and play actual sound files
      console.log('SOUND WOULD PLAY:', soundType);
      
      // Simulate sound playing with a timeout
      setTimeout(() => {
        console.log('Sound finished:', soundType);
      }, 500);
      
    } catch (error) {
      console.warn('Error playing sound:', error);
    }
  }, [settings.soundEnabled]);

  return { playSound };
};
