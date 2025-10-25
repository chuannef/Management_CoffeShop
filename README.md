# Hệ Thống Quản Lý Quán Cafe

## Tổng Quan
Hệ thống quản lý quán cafe với các tính năng:
- Quản lý người dùng (Admin/User)
- Quản lý menu sản phẩm
- Quản lý bàn
- Đặt bàn và order món
- Thống kê báo cáo doanh thu

## Công Nghệ
- **Frontend**: React + Vite
- **Backend**: Spring Boot
- **Database**: MongoDB
- **Deployment**: Docker Compose

## Cấu Trúc Dự Án
```
Web_Pick/
├── backend/           # Spring Boot API
├── frontend/          # React Application
└── docker-compose.yml # Docker configuration
```

## Yêu Cầu Hệ Thống
- Docker & Docker Compose
- JDK 17+ (nếu chạy local)
- Node.js 18+ (nếu chạy local)

## Hướng Dẫn Cài Đặt

### Chạy với Docker (Khuyến nghị)
```bash
# Clone project
cd Web_Pick

# Build và chạy tất cả services
docker-compose up --build

# Chạy ở chế độ background
docker-compose up -d

# Dừng services
docker-compose down
```

### Chạy Local (Development)

#### Backend
```bash
cd backend
./mvnw spring-boot:run
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Truy Cập Ứng Dụng
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8080
- **MongoDB**: localhost:27017

## Tài Khoản Mặc Định
- **Username**: root
- **Password**: root123
- **Role**: ADMIN

## API Endpoints

### Authentication
- `POST /api/auth/register` - Đăng ký người dùng mới
- `POST /api/auth/login` - Đăng nhập

### Menu (Admin)
- `GET /api/menu` - Lấy danh sách menu
- `POST /api/menu` - Thêm sản phẩm mới
- `PUT /api/menu/{id}` - Cập nhật sản phẩm
- `DELETE /api/menu/{id}` - Xóa sản phẩm

### Bàn
- `GET /api/tables` - Lấy danh sách bàn
- `POST /api/tables` - Tạo bàn mới (Admin)
- `PUT /api/tables/{id}` - Cập nhật trạng thái bàn
- `GET /api/tables/available` - Lấy bàn còn trống

### Đặt Bàn
- `POST /api/bookings` - Đặt bàn và order
- `GET /api/bookings` - Lấy danh sách đặt bàn
- `GET /api/bookings/{id}` - Chi tiết đặt bàn
- `PUT /api/bookings/{id}/status` - Cập nhật trạng thái

### Thống Kê (Admin)
- `GET /api/reports/daily` - Báo cáo theo ngày
- `GET /api/reports/revenue` - Doanh thu

## Tính Năng Chi Tiết

### Cho Admin
- Quản lý menu sản phẩm
- Tạo và quản lý bàn
- Xem tất cả đơn đặt bàn
- Cập nhật trạng thái bàn
- Xem báo cáo thống kê

### Cho Khách Hàng
- Đăng ký/Đăng nhập
- Xem menu
- Đặt bàn trống
- Order món ăn
- Xem lịch sử đặt bàn

## Phát Triển
Để đóng góp vào dự án:
1. Fork repository
2. Tạo branch mới (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Tạo Pull Request

## License
MIT License
