import React from 'react';
import { render } from '@testing-library/react-native';
import DeviceInfo from '../src/components/DeviceInfo';
import StepCounter from '../src/components/StepCounter';

describe('Fitness Sensors Dashboard Components', () => {
  describe('DeviceInfo', () => {
    const mockDeviceInfo = {
      brand: 'Samsung',
      model: 'Galaxy S21',
      deviceName: 'My Phone',
      osName: 'Android',
      osVersion: '12',
      manufacturer: 'Samsung',
    };

    it('renders device information correctly', () => {
      const { getByText } = render(
        <DeviceInfo deviceInfo={mockDeviceInfo} batteryLevel={75} />
      );

      expect(getByText('Thông tin thiết bị')).toBeTruthy();
      expect(getByText('Samsung')).toBeTruthy();
      expect(getByText('Galaxy S21')).toBeTruthy();
      expect(getByText('Android 12')).toBeTruthy();
      expect(getByText('75%')).toBeTruthy();
    });
  });

  describe('StepCounter', () => {
    it('renders step count when available', () => {
      const { getByText } = render(
        <StepCounter steps={5420} isAvailable={true} />
      );

      expect(getByText('Bộ đếm bước')).toBeTruthy();
      expect(getByText('5,420')).toBeTruthy();
      expect(getByText('bước')).toBeTruthy();
    });

    it('shows unavailable message when pedometer not available', () => {
      const { getByText } = render(
        <StepCounter steps={0} isAvailable={false} />
      );

      expect(getByText('Bộ đếm bước không khả dụng trên thiết bị này')).toBeTruthy();
    });
  });
});