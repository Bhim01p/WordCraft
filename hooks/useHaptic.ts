import * as Haptics from 'expo-haptics';
import { useGameSettings } from './useGameSettings';

export const useHaptic = () => {
  const { settings } = useGameSettings();
  
  const triggerHaptic = async (hapticType: 'light' | 'medium' | 'heavy' | 'success' | 'warning' | 'error') => {
    if (!settings.hapticEnabled) return;

    try {
      switch (hapticType) {
        case 'light':
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          break;
        case 'medium':
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          break;
        case 'heavy':
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
          break;
        case 'success':
          await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          break;
        case 'warning':
          await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          break;
        case 'error':
          await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
          break;
        default:
          return;
      }
    } catch (error) {
      console.warn('Error triggering haptic:', error);
    }
  };

  return { triggerHaptic };
};
