import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, Dimensions } from 'react-native';
import * as Device from 'expo-device';
import * as Battery from 'expo-battery';
import { Pedometer } from 'expo-sensors';
import AsyncStorage from '@react-native-async-storage/async-storage';

import DeviceInfo from './src/components/DeviceInfo';
import StepCounter from './src/components/StepCounter';
import AccelerometerSensor from './src/components/AccelerometerSensor';
import StepChart from './src/components/StepChart';
import { showLowBatteryToast } from './src/utils/toast';

const { width } = Dimensions.get('window');

export default function App() {
  const [deviceInfo, setDeviceInfo] = useState<any>(null);
  const [batteryLevel, setBatteryLevel] = useState<number>(0);
  const [steps, setSteps] = useState<number>(0);
  const [isPedometerAvailable, setIsPedometerAvailable] = useState<boolean>(false);
  const [dailySteps, setDailySteps] = useState<number[]>([]);

  useEffect(() => {
    loadDeviceInfo();
    loadBatteryInfo();
    loadStepData();
    subscribeToBatteryUpdates();
    subscribeToPedometer();

    return () => {
      // Cleanup will be handled automatically by Expo
    };
  }, []);

  const loadDeviceInfo = async () => {
    try {
      const info = {
        brand: Device.brand,
        model: Device.modelName,
        deviceName: Device.deviceName,
        osName: Device.osName,
        osVersion: Device.osVersion,
        manufacturer: Device.manufacturer,
      };
      setDeviceInfo(info);
    } catch (error) {
      console.error('Error loading device info:', error);
    }
  };

  const loadBatteryInfo = async () => {
    try {
      const level = await Battery.getBatteryLevelAsync();
      setBatteryLevel(Math.round(level * 100));
      
      if (level < 0.2) {
        showLowBatteryToast();
      }
    } catch (error) {
      console.error('Error loading battery info:', error);
    }
  };

  const subscribeToBatteryUpdates = () => {
    Battery.addBatteryLevelListener(({ batteryLevel }) => {
      const level = Math.round(batteryLevel * 100);
      setBatteryLevel(level);
      
      if (level < 20 && level > 0) {
        showLowBatteryToast();
      }
    });
  };

  const subscribeToPedometer = () => {
    Pedometer.isAvailableAsync().then(
      (result) => {
        setIsPedometerAvailable(result);
        if (result) {
          Pedometer.watchStepCount((result) => {
            setSteps(result.steps);
            saveStepData(result.steps);
          });
        }
      },
      (error) => {
        console.error('Pedometer not available:', error);
        setIsPedometerAvailable(false);
      }
    );
  };

  const loadStepData = async () => {
    try {
      const savedSteps = await AsyncStorage.getItem('dailySteps');
      if (savedSteps) {
        setDailySteps(JSON.parse(savedSteps));
      }
    } catch (error) {
      console.error('Error loading step data:', error);
    }
  };

  const saveStepData = async (stepCount: number) => {
    try {
      const today = new Date().toDateString();
      const newDailySteps = [...dailySteps, stepCount];
      
      if (newDailySteps.length > 7) {
        newDailySteps.shift();
      }
      
      setDailySteps(newDailySteps);
      await AsyncStorage.setItem('dailySteps', JSON.stringify(newDailySteps));
      await AsyncStorage.setItem('lastStepDate', today);
    } catch (error) {
      console.error('Error saving step data:', error);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Fitness Sensors Dashboard</Text>
      </View>
      
      {deviceInfo && (
        <DeviceInfo 
          deviceInfo={deviceInfo} 
          batteryLevel={batteryLevel} 
        />
      )}
      
      <StepCounter 
        steps={steps} 
        isAvailable={isPedometerAvailable}
      />
      
      <AccelerometerSensor />
      
      {dailySteps.length > 0 && (
        <StepChart dailySteps={dailySteps} />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#4CAF50',
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 40,
  },
});