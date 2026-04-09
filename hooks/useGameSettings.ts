import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import type { GameSettings } from '../types';

const SETTINGS_KEY = 'wordcraft_settings';

const defaultSettings: GameSettings = {
  soundEnabled: true,
  hapticEnabled: true,
  autoNextWord: false,
  showHints: true,
  difficulty: 'medium',
  theme: 'auto',
};

export const useGameSettings = () => {
  const [settings, setSettings] = useState<GameSettings>(defaultSettings);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadSettingsAsync = async () => {
      try {
        console.log('Loading settings from AsyncStorage...');
        const stored = await AsyncStorage.getItem(SETTINGS_KEY);
        console.log('Stored settings:', stored);
        if (stored) {
          const parsedSettings = JSON.parse(stored);
          console.log('Parsed settings:', parsedSettings);
          setSettings({ ...defaultSettings, ...parsedSettings });
        } else {
          console.log('No stored settings found, using defaults');
          setSettings(defaultSettings);
        }
      } catch (error) {
        console.error('Failed to load settings:', error);
        setSettings(defaultSettings);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadSettingsAsync();
  }, []);

  
  const saveSettings = async (newSettings: GameSettings) => {
    try {
      console.log('Saving settings:', newSettings);
      await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(newSettings));
      console.log('Settings saved successfully');
      setSettings({ ...newSettings });
    } catch (error) {
      console.error('Failed to save settings:', error);
    }
  };

  const updateSetting = <K extends keyof GameSettings>(key: K, value: GameSettings[K]) => {
    console.log(`Updating ${key} from ${settings[key]} to ${value}`);
    const newSettings = { ...settings, [key]: value };
    saveSettings(newSettings);
  };

  const resetSettings = () => {
    console.log('Resetting settings to defaults');
    saveSettings(defaultSettings);
  };

  return {
    settings,
    isLoading,
    updateSetting,
    resetSettings,
  };
};
