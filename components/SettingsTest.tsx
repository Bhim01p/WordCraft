import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useGameSettings } from '../hooks/useGameSettings';

export default function SettingsTest() {
  const { settings, isLoading, updateSetting } = useGameSettings();
  const [testResults, setTestResults] = useState<string[]>([]);

  const addTestResult = (result: string) => {
    setTestResults(prev => [...prev, result]);
  };

  const runTests = async () => {
    setTestResults([]);
    
    try {
      addTestResult('=== SETTINGS TEST START ===');
      
      // Test 1: Check if settings are loaded
      addTestResult(`1. isLoading: ${isLoading}`);
      addTestResult(`2. settings object: ${JSON.stringify(settings)}`);
      
      // Test 2: Check individual settings
      addTestResult(`3. showHints: ${settings.showHints}`);
      addTestResult(`4. autoNextWord: ${settings.autoNextWord}`);
      addTestResult(`5. soundEnabled: ${settings.soundEnabled}`);
      addTestResult(`6. hapticEnabled: ${settings.hapticEnabled}`);
      
      // Test 3: Test AsyncStorage directly
      const stored = await AsyncStorage.getItem('wordcraft_settings');
      addTestResult(`7. AsyncStorage stored: ${stored}`);
      
      // Test 4: Test setting update
      const originalValue = settings.showHints;
      await updateSetting('showHints', !originalValue);
      addTestResult(`8. Updated showHints from ${originalValue} to ${!originalValue}`);
      
      // Test 5: Verify update was saved
      const updatedStored = await AsyncStorage.getItem('wordcraft_settings');
      addTestResult(`9. Updated AsyncStorage: ${updatedStored}`);
      
      // Test 6: Restore original value
      await updateSetting('showHints', originalValue);
      addTestResult(`10. Restored showHints to ${originalValue}`);
      
      addTestResult('=== SETTINGS TEST COMPLETE ===');
      
    } catch (error) {
      addTestResult(`ERROR: ${error}`);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings Debug Test</Text>
      
      <TouchableOpacity style={styles.testButton} onPress={runTests}>
        <Text style={styles.testButtonText}>Run Settings Test</Text>
      </TouchableOpacity>
      
      <View style={styles.resultsContainer}>
        {testResults.map((result, index) => (
          <Text key={index} style={styles.resultText}>{result}</Text>
        ))}
      </View>
      
      <View style={styles.currentSettings}>
        <Text style={styles.subtitle}>Current Settings:</Text>
        <Text>Hints: {settings.showHints ? 'ON' : 'OFF'}</Text>
        <Text>Auto: {settings.autoNextWord ? 'ON' : 'OFF'}</Text>
        <Text>Sound: {settings.soundEnabled ? 'ON' : 'OFF'}</Text>
        <Text>Haptic: {settings.hapticEnabled ? 'ON' : 'OFF'}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  testButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  testButtonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  resultsContainer: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    maxHeight: 300,
  },
  resultText: {
    fontSize: 12,
    marginBottom: 5,
    fontFamily: 'monospace',
  },
  currentSettings: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});
