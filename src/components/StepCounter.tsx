import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface StepCounterProps {
  steps: number;
  isAvailable: boolean;
}

export default function StepCounter({ steps, isAvailable }: StepCounterProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bộ đếm bước</Text>
      
      {!isAvailable ? (
        <View style={styles.unavailableContainer}>
          <Text style={styles.unavailableText}>
            Bộ đếm bước không khả dụng trên thiết bị này
          </Text>
        </View>
      ) : (
        <View style={styles.stepContainer}>
          <Text style={styles.stepNumber}>{steps.toLocaleString()}</Text>
          <Text style={styles.stepLabel}>bước</Text>
          
          <View style={styles.stepGoals}>
            <View style={[styles.goalItem, steps >= 5000 && styles.goalAchieved]}>
              <Text style={styles.goalText}>5K</Text>
            </View>
            <View style={[styles.goalItem, steps >= 10000 && styles.goalAchieved]}>
              <Text style={styles.goalText}>10K</Text>
            </View>
            <View style={[styles.goalItem, steps >= 15000 && styles.goalAchieved]}>
              <Text style={styles.goalText}>15K</Text>
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    margin: 15,
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  unavailableContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  unavailableText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  stepContainer: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  stepNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  stepLabel: {
    fontSize: 18,
    color: '#666',
    marginBottom: 20,
  },
  stepGoals: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  goalItem: {
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 15,
    marginHorizontal: 5,
  },
  goalAchieved: {
    backgroundColor: '#4CAF50',
  },
  goalText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
});