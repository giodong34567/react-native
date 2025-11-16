import AsyncStorage from '@react-native-async-storage/async-storage';

// Utility để tạo dữ liệu demo cho testing
export const generateDemoStepData = () => {
  const demoData = [];
  for (let i = 0; i < 7; i++) {
    // Tạo số bước ngẫu nhiên từ 3000 đến 12000
    demoData.push(Math.floor(Math.random() * 9000) + 3000);
  }
  return demoData;
};

export const generateDemoAccelerometerData = () => {
  return {
    x: (Math.random() - 0.5) * 2,
    y: (Math.random() - 0.5) * 2,
    z: (Math.random() - 0.5) * 2 + 9.8, // Trọng lực khoảng 9.8 m/s²
  };
};

export const demoDeviceInfo = {
  brand: 'Samsung',
  model: 'Galaxy S21',
  deviceName: 'My Phone',
  osName: 'Android',
  osVersion: '12',
  manufacturer: 'Samsung',
};

// Hàm để lưu dữ liệu demo vào AsyncStorage
export const saveDemoData = async () => {
  try {
    const demoData = generateDemoStepData();
    await AsyncStorage.setItem('dailySteps', JSON.stringify(demoData));
    console.log('Demo data saved:', demoData);
  } catch (error) {
    console.error('Error saving demo data:', error);
  }
};

// Hàm để xóa dữ liệu demo
export const clearDemoData = async () => {
  try {
    await AsyncStorage.removeItem('dailySteps');
    await AsyncStorage.removeItem('lastStepDate');
    console.log('Demo data cleared');
  } catch (error) {
    console.error('Error clearing demo data:', error);
  }
};