import React, { useState } from 'react';
import { Image, Platform, ScrollView, StatusBar, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { useGameSettings } from '../hooks/useGameSettings';
import type { GameSettings } from '../types';

export default function SettingsScreen() {
  const { settings, isLoading, updateSetting, resetSettings } = useGameSettings();
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showConfirmMessage, setShowConfirmMessage] = useState(false);
  const [confirmMessage, setConfirmMessage] = useState('');

  // Debug settings
  console.log('SettingsScreen - Current settings:', settings);
  console.log('SettingsScreen - isLoading:', isLoading);

  const showConfirmation = (message: string) => {
    setConfirmMessage(message);
    setShowConfirmMessage(true);
    setTimeout(() => setShowConfirmMessage(false), 2000);
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading settings...</Text>
      </View>
    );
  }

  const handleReset = () => {
    resetSettings();
    setShowResetConfirm(false);
  };

  const SettingToggle = ({ 
    label, 
    value, 
    onToggle 
  }: { 
    label: string; 
    value: boolean; 
    onToggle: (value: boolean) => void;
  }) => (
    <View style={styles.settingRow}>
      <Text style={styles.settingLabel}>{label}</Text>
      <Switch
        value={value}
        onValueChange={(newValue) => {
          console.log(`${label} toggled from ${value} to ${newValue}`);
          onToggle(newValue);
        }}
        trackColor={{ false: '#d8f1ff', true: '#4a90e2' }}
        thumbColor={value ? '#ffffff' : '#f4f3f4'}
      />
    </View>
  );

  const SettingOption = ({ 
    label, 
    value, 
    options, 
    onSelect 
  }: { 
    label: string; 
    value: string; 
    options: { label: string; value: string }[];
    onSelect: (value: string) => void;
  }) => (
    <View style={styles.settingRow}>
      <Text style={styles.settingLabel}>{label}</Text>
      <View style={styles.optionsContainer}>
        {options.map((option) => (
          <TouchableOpacity
            key={option.value}
            style={[
              styles.optionButton,
              value === option.value && styles.optionButtonSelected
            ]}
            onPress={() => {
              console.log(`${label} changed from ${value} to ${option.label}`);
              onSelect(option.value);
            }}
          >
            <Text style={[
              styles.optionText,
              value === option.value && styles.optionTextSelected
            ]}>
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
        <View style={styles.header}>
          <Image source={require('../assets/logo.png')} style={styles.logo} />
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>Customize your experience</Text>
        </View>

        <View style={styles.settingsSection}>
          <Text style={styles.sectionTitle}>Gameplay</Text>
          
          <SettingToggle
            label="Sound Effects"
            value={settings.soundEnabled}
            onToggle={(value) => updateSetting('soundEnabled', value)}
          />

          <SettingToggle
            label="Haptic Feedback"
            value={settings.hapticEnabled}
            onToggle={(value) => updateSetting('hapticEnabled', value)}
          />

          <SettingToggle
            label="Auto Next Word"
            value={settings.autoNextWord}
            onToggle={(value) => updateSetting('autoNextWord', value)}
          />

          <SettingToggle
            label="Show Hints"
            value={settings.showHints}
            onToggle={(value) => updateSetting('showHints', value)}
          />
        </View>

        <View style={styles.settingsSection}>
          <Text style={styles.sectionTitle}>Difficulty</Text>
          
          <SettingOption
            label="Game Difficulty"
            value={settings.difficulty}
            options={[
              { label: 'Easy', value: 'easy' },
              { label: 'Medium', value: 'medium' },
              { label: 'Hard', value: 'hard' }
            ]}
            onSelect={(value) => updateSetting('difficulty', value as GameSettings['difficulty'])}
          />
        </View>

        <View style={styles.settingsSection}>
          <Text style={styles.sectionTitle}>Appearance</Text>
          
          <SettingOption
            label="Theme"
            value={settings.theme}
            options={[
              { label: 'Light', value: 'light' },
              { label: 'Dark', value: 'dark' },
              { label: 'Auto', value: 'auto' }
            ]}
            onSelect={(value) => {
              updateSetting('theme', value as GameSettings['theme']);
              showConfirmation(`Theme changed to ${value.charAt(0).toUpperCase() + value.slice(1)}`);
            }}
          />
        </View>

        <View style={styles.dangerSection}>
          <Text style={styles.sectionTitle}>Data Management</Text>
          
          {!showResetConfirm ? (
            <TouchableOpacity 
              style={styles.resetButton} 
              onPress={() => setShowResetConfirm(true)}
            >
              <Text style={styles.resetButtonText}>Reset All Settings</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.confirmContainer}>
              <Text style={styles.confirmText}>Are you sure? This cannot be undone.</Text>
              <View style={styles.confirmButtons}>
                <TouchableOpacity 
                  style={[styles.confirmButton, styles.confirmButtonCancel]} 
                  onPress={() => setShowResetConfirm(false)}
                >
                  <Text style={styles.confirmButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.confirmButton, styles.confirmButtonConfirm]} 
                  onPress={handleReset}
                >
                  <Text style={styles.confirmButtonText}>Reset</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      {showConfirmMessage && (
        <View style={styles.confirmationMessage}>
          <Text style={styles.confirmationText}>{confirmMessage}</Text>
        </View>
      )}

      {Platform.OS === 'ios' && <StatusBar barStyle="light-content" />}
    </View>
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
  settingsSection: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#d8f1ff',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2a6f97',
    marginBottom: 15,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingLabel: {
    fontSize: 16,
    color: '#2a6f97',
    fontWeight: '600',
    flex: 1,
  },
  optionsContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  optionButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
  },
  optionButtonSelected: {
    backgroundColor: '#4a90e2',
  },
  optionText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  optionTextSelected: {
    color: '#ffffff',
  },
  dangerSection: {
    backgroundColor: '#fff5f5',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#fed7d7',
  },
  resetButton: {
    backgroundColor: '#e74c3c',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  resetButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  confirmContainer: {
    alignItems: 'center',
  },
  confirmText: {
    fontSize: 16,
    color: '#e74c3c',
    textAlign: 'center',
    marginBottom: 15,
    fontWeight: '600',
  },
  confirmButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  confirmButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  confirmButtonCancel: {
    backgroundColor: '#95a5a6',
  },
  confirmButtonConfirm: {
    backgroundColor: '#e74c3c',
  },
  confirmButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  confirmationMessage: {
    position: 'absolute',
    top: 50,
    left: 20,
    right: 20,
    backgroundColor: '#2ecc71',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  confirmationText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
