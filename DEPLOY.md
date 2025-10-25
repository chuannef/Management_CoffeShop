# Hướng Dẫn Triển Khai Dự Án

## Cấu Trúc Dự Án
```
Web_Pick/
├── backend/                    # Spring Boot API
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/cafemng/
│   │   │   │   ├── model/      # Entities: User, MenuItem, Table, Booking
│   │   │   │   ├── repository/ # MongoDB Repositories
│   │   │   │   ├── service/    # Business Logic
│   │   │   │   ├── controller/ # REST Controllers
│   │   │   │   ├── security/   # JWT & Security
│   │   │   │   ├── config/     # Configuration
│   │   │   │   └── dto/        # Data Transfer Objects
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── pom.xml
│   └── Dockerfile
│
├── frontend/                   # React Application
│   ├── src/
│   │   ├── components/        # React Components
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── MenuManagement.jsx
│   │   │   ├── TableManagement.jsx
│   │   │   ├── BookTable.jsx
│   │   │   ├── AdminBookings.jsx
│   │   │   └── Reports.jsx
│   │   ├── services/          # API Services
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── Dockerfile
│
├── docker-compose.yml
└── README.md
```

## Công Nghệ Sử Dụng

### Backend
- **Spring Boot 3.2.0** - Framework Java
- **Spring Data MongoDB** - Database integration
- **Spring Security + JWT** - Authentication & Authorization
- **Lombok** - Reduce boilerplate code
- **Maven** - Build tool

### Frontend
- **React 18** - UI Library
- **React Router DOM** - Routing
- **Axios** - HTTP Client
- **Vite** - Build tool

### Database
- **MongoDB** - NoSQL Database

### Deployment
- **Docker & Docker Compose**

## Hướng Dẫn Chạy Dự Án

### 1. Sử Dụng Docker (Khuyến nghị)

```bash
# Mở terminal tại thư mục Web_Pick
cd "d:\My Project\Web_Pick"

# Build và chạy tất cả services
docker-compose up --build

# Hoặc chạy ở chế độ background
docker-compose up -d

# Xem logs
docker-compose logs -f

# Dừng services
docker-compose down
```

### 2. Chạy Local (Development)

#### Yêu cầu:
- JDK 17+
- Node.js 18+
- MongoDB đang chạy

#### Backend:
```bash
cd backend

# Windows
mvnw.cmd spring-boot:run

# Linux/Mac
./mvnw spring-boot:run
```

#### Frontend:
```bash
cd frontend

# Cài đặt dependencies
npm install

# Chạy development server
npm run dev
```

## Truy Cập Ứng Dụng

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8080
- **MongoDB**: localhost:27017

## Tài Khoản Mặc Định

Hệ thống tự động tạo tài khoản admin khi khởi động:

- **Username**: `root`
- **Password**: `root123`
- **Role**: ADMIN

## API Endpoints

### Authentication
- `POST /api/auth/register` - Đăng ký
- `POST /api/auth/login` - Đăng nhập

### Menu Management (Admin)
- `GET /api/menu` - Lấy tất cả món
- `GET /api/menu/available` - Lấy món còn hàng
- `POST /api/menu` - Thêm món mới
- `PUT /api/menu/{id}` - Cập nhật món
- `DELETE /api/menu/{id}` - Xóa món

### Table Management
- `GET /api/tables` - Lấy tất cả bàn
- `GET /api/tables/available` - Lấy bàn trống
- `POST /api/tables` - Tạo bàn mới (Admin)
- `PUT /api/tables/{id}/status` - Cập nhật trạng thái (Admin)
- `DELETE /api/tables/{id}` - Xóa bàn (Admin)

### Booking
- `POST /api/bookings` - Đặt bàn
- `GET /api/bookings` - Lấy tất cả đơn (Admin)
- `GET /api/bookings/user/{userId}` - Lấy đơn của user
- `PUT /api/bookings/{id}/status` - Cập nhật trạng thái (Admin)

### Reports (Admin)
- `GET /api/bookings/reports/daily?date=2024-01-01` - Báo cáo theo ngày

## Chức Năng Hệ Thống

### Cho Admin:
1. **Quản lý Menu**: Thêm, sửa, xóa món ăn/đồ uống
2. **Quản lý Bàn**: Tạo bàn, cập nhật trạng thái bàn
3. **Quản lý Đơn đặt**: Xem, cập nhật trạng thái đơn
4. **Báo cáo**: Xem thống kê doanh thu, số khách

### Cho User (Khách hàng):
1. **Đăng ký/Đăng nhập**
2. **Xem Menu**
3. **Đặt bàn**: Chọn bàn trống, order món
4. **Xem lịch sử đặt bàn**

## Trạng Thái Bàn
- `AVAILABLE` - Chưa có khách (màu xanh)
- `OCCUPIED` - Đã có khách (màu vàng)
- `RESERVED` - Đã đặt trước (màu xanh dương)
- `PAID` - Đã thanh toán (màu đỏ)

## Trạng Thái Booking
- `PENDING` - Đang chờ
- `CONFIRMED` - Đã xác nhận
- `SERVING` - Đang phục vụ
- `COMPLETED` - Hoàn thành
- `CANCELLED` - Đã hủy

## Troubleshooting

### Backend không kết nối được MongoDB
```bash
# Kiểm tra MongoDB đang chạy
docker ps | grep mongo

# Restart MongoDB container
docker-compose restart mongodb
```

### Frontend không gọi được API
- Kiểm tra backend đang chạy ở port 8080
- Kiểm tra CORS configuration trong SecurityConfig.java
- Xem console browser để debug

### Port bị chiếm dụng
```bash
# Windows - Kill process trên port
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:8080 | xargs kill -9
```

## Mở Rộng Dự Án

### Thêm chức năng mới:
1. Thêm model trong `backend/model/`
2. Tạo repository trong `backend/repository/`
3. Implement service trong `backend/service/`
4. Tạo controller trong `backend/controller/`
5. Tạo component tương ứng trong `frontend/components/`

### Deploy lên Production:
1. Cấu hình MongoDB Atlas (cloud)
2. Build Docker images
3. Push lên Docker Hub
4. Deploy lên VPS/Cloud (AWS, Azure, DigitalOcean)

## License
MIT License
