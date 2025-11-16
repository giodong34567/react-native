# Fitness Sensors Dashboard

Ứng dụng React Native với Expo để đọc và hiển thị dữ liệu từ các cảm biến thiết bị, theo dõi sức khỏe và thể dục.

## Tính năng chính

### ✅ Yêu cầu tối thiểu
- **Hiển thị thông tin thiết bị**: Model thiết bị, hệ điều hành, nhà sản xuất
- **Theo dõi mức pin**: Hiển thị mức pin hiện tại với thanh tiến trình màu sắc
- **Bộ đếm bước**: Đếm số bước đi (nếu thiết bị hỗ trợ) với các mốc mục tiêu 5K, 10K, 15K bước
- **Cảm biến gia tốc**: Đọc và hiển thị dữ liệu gia tốc theo 3 trục X, Y, Z
- **Lưu trữ dữ liệu**: Sử dụng AsyncStorage để lưu trữ dữ liệu bước đi

### ✅ Tính năng mở rộng
- **Biểu đồ tiến độ**: Hiển thị biểu đồ đường cho thấy tiến độ bước trong 7 ngày gần nhất
- **Cảnh báo pin thấp**: Thông báo toast khi pin dưới 20%

## Cài đặt và chạy

### 1. Cài đặt dependencies
```bash
npm install
```

### 2. Chạy ứng dụng

#### Trên Android:
```bash
npm run android
```

#### Trên iOS (cần macOS):
```bash
npm run ios
```

#### Trên web:
```bash
npm run web
```

### 3. Quét QR code với Expo Go app trên điện thoại để test

## Cấu trúc dự án

```
FitnessSensorsDashboard/
├── src/
│   ├── components/
│   │   ├── DeviceInfo.tsx          # Hiển thị thông tin thiết bị và pin
│   │   ├── StepCounter.tsx         # Bộ đếm bước với mục tiêu
│   │   ├── AccelerometerSensor.tsx # Cảm biến gia tốc
│   │   └── StepChart.tsx           # Biểu đồ tiến độ bước
│   └── utils/
│       └── toast.ts                # Utility cho toast notifications
├── App.tsx                         # Component chính
└── app.json                        # Cấu hình Expo và permissions
```

## Các package sử dụng

- **expo-sensors**: Đọc dữ liệu từ cảm biến (bộ đếm bước, gia tốc kế)
- **expo-device**: Lấy thông tin thiết bị
- **expo-battery**: Theo dõi mức pin
- **@react-native-async-storage/async-storage**: Lưu trữ dữ liệu cục bộ
- **react-native-chart-kit**: Vẽ biểu đồ tiến độ
- **react-native-svg**: Hỗ trợ vẽ đồ họa vector cho biểu đồ

## Quyền truy cập

Ứng dụng yêu cầu các quyền sau:
- `ACTIVITY_RECOGNITION`: Để đếm bước chân
- `BODY_SENSORS`: Để đọc dữ liệu cảm biến gia tốc

## Test chức năng

### Test thông tin thiết bị:
- Mở app và kiểm tra màn hình đầu tiên hiển thị đúng model, hệ điều hành, mức pin

### Test bộ đếm bước:
- Đi bộ với điện thoại và quan sát số bước thay đổi
- Kiểm tra các mốc mục tiêu 5K, 10K, 15K đổi màu khi đạt được

### Test cảm biến gia tốc:
- Nhấn "Bắt đầu đọc" và di chuyển điện thoại
- Quan sát các giá trị X, Y, Z thay đổi theo chuyển động

### Test biểu đồ:
- Sử dụng app vài ngày để có dữ liệu
- Kiểm tra biểu đồ hiển thị đúng dữ liệu 7 ngày gần nhất

### Test cảnh báo pin:
- Giả lập pin thấp (dưới 20%) hoặc đợi pin thực tế xuống thấp
- Kiểm tra toast notification hiển thị đúng

## Lưu ý

- Một số thiết bị Android cần kích hoạt "Nhận diện hoạt động thể chất" trong Settings
- Bộ đếm bước có thể không khả dụng trên một số thiết bị cũ hoặc máy tính bảng
- Dữ liệu được lưu cục bộ trên thiết bị và sẽ mất nếu xóa app