import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface DeviceInfoProps {
  deviceInfo: {
    brand: string | null;
    model: string | null;
    deviceName: string | null;
    osName: string | null;
    osVersion: string | null;
    manufacturer: string | null;
  };
  batteryLevel: number;
}

export default function DeviceInfo({ deviceInfo, batteryLevel }: DeviceInfoProps) {
  const getBatteryColor = (level: number) => {
    if (level > 50) return '#4CAF50';
    if (level > 20) return '#FFC107';
    return '#F44336';
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Thông tin thiết bị</Text>
      
      <View style={styles.infoRow}>
        <Text style={styles.label}>Thương hiệu:</Text>
        <Text style={styles.value}>{deviceInfo.brand || 'Không xác định'}</Text>
      </View>
      
      <View style={styles.infoRow}>
        <Text style={styles.label}>Model:</Text>
        <Text style={styles.value}>{deviceInfo.model || 'Không xác định'}</Text>
      </View>
      
      <View style={styles.infoRow}>
        <Text style={styles.label}>Tên thiết bị:</Text>
        <Text style={styles.value}>{deviceInfo.deviceName || 'Không xác định'}</Text>
      </View>
      
      <View style={styles.infoRow}>
        <Text style={styles.label}>Hệ điều hành:</Text>
        <Text style={styles.value}>
          {deviceInfo.osName} {deviceInfo.osVersion || ''}
        </Text>
      </View>
      
      <View style={styles.infoRow}>
        <Text style={styles.label}>Mức pin:</Text>
        <View style={styles.batteryContainer}>
          <View style={[styles.batteryBar, { width: `${batteryLevel}%`, backgroundColor: getBatteryColor(batteryLevel) }]} />
          <Text style={styles.batteryText}>{batteryLevel}%</Text>
        </View>
      </View>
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
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    paddingVertical: 5,
  },
  label: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  value: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },
  batteryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    padding: 5,
    paddingHorizontal: 10,
  },
  batteryBar: {
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  batteryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    minWidth: 35,
    textAlign: 'right',
  },
});