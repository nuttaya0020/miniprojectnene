# Bakery Shop Backend - Setup Guide

## 🚀 เริ่มต้นใช้งาน

### 1. ติดตั้ง Dependencies
```bash
cd e:\phureemini30\backend
npm install
```

### 2. ตรวจสอบ MongoDB
```bash
# Windows - ตรวจสอบว่า MongoDB Service กำลังทำงาน
net start MongoDB

# หรือสำหรับ MongoDB Community
"C:\Program Files\MongoDB\Server\5.0\bin\mongod.exe"
```

### 3. สร้าง .env File
```
MONGODB_URI=mongodb://localhost:27017/bakery_shop
JWT_SECRET=your_super_secret_key_here
PORT=5000
NODE_ENV=development
```

### 4. รัน Server
```bash
npm run dev
```

## ✅ ตรวจสอบว่าทำงานได้

### Test Health Endpoint
```bash
curl http://localhost:5000/api/health
```

### Test Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "fullName": "Test User",
    "phone": "0812345678"
  }'
```

### Test Create Product
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Chocolate Cake",
    "description": "Delicious chocolate cake",
    "price": 150,
    "stock": 10,
    "category": "Cake",
    "image": "https://example.com/cake.jpg"
  }'
```

### Test Create Order
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "John Doe",
    "customerPhone": "0812345678",
    "productName": "Chocolate Cake",
    "quantity": 2,
    "totalPrice": 300,
    "orderType": "purchase"
  }'
```

## 🔍 Troubleshooting

### ❌ MongoDB Connection Error
1. ตรวจสอบว่า MongoDB กำลังทำงาน
   ```bash
   mongosh
   ```
2. ตรวจสอบ connection string ใน .env
3. ลองเปลี่ยนจาก localhost เป็น 127.0.0.1

### ❌ Port 5000 Already in Use
```bash
# Windows - ค้นหา process ที่ใช้ port 5000
netstat -ano | findstr :5000

# Kill process
taskkill /PID <PID> /F

# หรือเปลี่ยน PORT ใน .env
PORT=5001
```

### ❌ Data Not Saving to MongoDB
- ตรวจสอบ Console logs สำหรับ error messages
- ตรวจสอบ MongoDB logs
- ตรวจสอบ data validation ใน models
- ลองรีสตาร์ท MongoDB

### ✅ ต่อไปใช้ MongoDB Compass
- ดาวน์โหลด: https://www.mongodb.com/try/download/compass
- เชื่อมต่อ: mongodb://localhost:27017
- ดูฐานข้อมูล: bakery_shop

## 📝 API Endpoints

### Auth
- `POST /api/auth/register` - สมัครสมาชิก
- `POST /api/auth/login` - เข้าสู่ระบบ

### Users
- `GET /api/users/:userId` - ดูข้อมูลผู้ใช้
- `PUT /api/users/:userId` - อัปเดตโปรไฟล์
- `DELETE /api/users/:userId` - ลบบัญชี

### Products
- `GET /api/products` - ดูสินค้าทั้งหมด
- `POST /api/products` - เพิ่มสินค้า
- `GET /api/products/:productId` - ดูสินค้า
- `PUT /api/products/:productId` - แก้ไขสินค้า
- `DELETE /api/products/:productId` - ลบสินค้า
- `GET /api/products/search/:query` - ค้นหาสินค้า

### Orders
- `GET /api/orders` - ดูออเดอร์ทั้งหมด
- `POST /api/orders` - สร้างออเดอร์
- `GET /api/orders/:orderId` - ดูออเดอร์
- `PUT /api/orders/:orderId` - แก้ไขออเดอร์
- `PUT /api/orders/:orderId/status` - เปลี่ยนสถานะ
- `DELETE /api/orders/:orderId` - ลบออเดอร์
- `GET /api/orders/status/:status` - ดูออเดอร์ตามสถานะ

## 📊 Logging
- ทุกการ create/update/delete จะแสดง log
- Monitor console เพื่อดูว่าข้อมูลถูกบันทึกแล้วหรือไม่