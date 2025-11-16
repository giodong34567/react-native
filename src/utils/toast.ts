import { ToastAndroid, Platform, Alert } from 'react-native';

export const showLowBatteryToast = () => {
  const message = '⚠️ Pin yếu! Vui lòng sạc pin để tiếp tục sử dụng ứng dụng.';
  
  if (Platform.OS === 'android') {
    ToastAndroid.showWithGravityAndOffset(
      message,
      ToastAndroid.LONG,
      ToastAndroid.BOTTOM,
      0,
      50
    );
  } else {
    Alert.alert(
      'Cảnh báo pin yếu',
      message,
      [{ text: 'OK', style: 'default' }],
      { cancelable: true }
    );
  }
};

export const showToast = (message: string) => {
  if (Platform.OS === 'android') {
    ToastAndroid.show(message, ToastAndroid.SHORT);
  } else {
    Alert.alert('Thông báo', message, [{ text: 'OK' }]);
  }
};