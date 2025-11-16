import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Accelerometer } from 'expo-sensors';

interface AccelerometerData {
  x: number;
  y: number;
  z: number;
}

export default function AccelerometerSensor() {
  const [data, setData] = useState<AccelerometerData>({ x: 0, y: 0, z: 0 });
  const [subscription, setSubscription] = useState<any>(null);
  const [isListening, setIsListening] = useState<boolean>(false);

  useEffect(() => {
    return () => {
      if (subscription) {
        subscription.remove();
      }
    };
  }, [subscription]);

  const _subscribe = () => {
    setSubscription(
      Accelerometer.addListener((accelerometerData) => {
        setData(accelerometerData);
      })
    );
    Accelerometer.setUpdateInterval(1000);
    setIsListening(true);
  };

  const _unsubscribe = () => {
    if (subscription) {
      subscription.remove();
      setSubscription(null);
      setIsListening(false);
    }
  };

  const toggleListening = () => {
    if (isListening) {
      _unsubscribe();
    } else {
      _subscribe();
    }
  };

  const round = (value: number) => {
    return Math.round(value * 100) / 100;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cảm biến gia tốc</Text>
      
      <View style={styles.dataContainer}>
        <View style={styles.axisRow}>
          <Text style={styles.axisLabel}>X:</Text>
          <Text style={styles.axisValue}>{round(data.x)}</Text>
        </View>
        <View style={styles.axisRow}>
          <Text style={styles.axisLabel}>Y:</Text>
          <Text style={styles.axisValue}>{round(data.y)}</Text>
        </View>
        <View style={styles.axisRow}>
          <Text style={styles.axisLabel}>Z:</Text>
          <Text style={styles.axisValue}>{round(data.z)}</Text>
        </View>
      </View>
      
      <TouchableOpacity 
        style={[styles.button, isListening ? styles.stopButton : styles.startButton]} 
        onPress={toggleListening}
      >
        <Text style={styles.buttonText}>
          {isListening ? 'Dừng đọc' : 'Bắt đầu đọc'}
        </Text>
      </TouchableOpacity>
      
      {isListening && (
        <Text style={styles.statusText}>
          Đang đọc dữ liệu gia tốc...
        </Text>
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
  dataContainer: {
    marginBottom: 20,
  },
  axisRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    paddingVertical: 5,
    backgroundColor: '#f8f8f8',
    borderRadius: 8,
    paddingHorizontal: 15,
  },
  axisLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    width: 30,
  },
  axisValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    minWidth: 60,
    textAlign: 'right',
  },
  button: {
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 25,
    alignItems: 'center',
    marginBottom: 10,
  },
  startButton: {
    backgroundColor: '#4CAF50',
  },
  stopButton: {
    backgroundColor: '#F44336',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  statusText: {
    textAlign: 'center',
    color: '#4CAF50',
    fontSize: 14,
    fontStyle: 'italic',
  },
});