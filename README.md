# WardReport - Hệ Thống Quản Lý Báo Cáo Cấp Phường

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-green)
![License](https://img.shields.io/badge/license-ISC-orange)

**Hệ thống web quản lý báo cáo cấp phường - Gửi báo cáo, theo dõi, phê duyệt và thống kê**

</div>

---

## Mục lục

- [Giới thiệu](#giới-thiệu)
- [Tính năng](#tính-năng)
- [Kiến trúc hệ thống](#kiến-trúc-hệ-thống)
- [Công nghệ sử dụng](#công-nghệ-sử-dụng)
- [Yêu cầu hệ thống](#yêu-cầu-hệ-thống)
- [Cài đặt](#cài-đặt)
- [Hướng dẫn sử dụng](#hướng-dẫn-sử-dụng)
- [Cấu trúc dự án](#cấu-trúc-dự-án)
- [API Documentation](#api-documentation)
- [Đóng góp](#đóng-góp)
- [License](#license)

---

## Giới thiệu

**WardReport** là ứng dụng web được phát triển nhằm phục vụ công tác quản lý và theo dõi báo cáo tại cấp phường/xã. Hệ thống hỗ trợ:

- Nhân viên/phường gửi báo cáo công việc
- Lãnh đạo xem xét và phê duyệt báo cáo
- Theo dõi tiến độ xử lý báo cáo
- Thống kê và xuất báo cáo tổng hợp

---

## Tính năng

### Core Features

- **Quản lý báo cáo**: Tạo, chỉnh sửa, xóa và theo dõi báo cáo
- **Phê duyệt báo cáo**: Quy trình phê duyệt nhiều cấp
- **Theo dõi trạng thái**: Trạng thái báo cáo (đang xử lý, đã phê duyệt, từ chối)
- **Thống kê**: Dashboard thống kê báo cáo theo thời gian, loại báo cáo, đơn vị
- **Xác thực người dùng**: Hệ thống đăng nhập với JWT

### Security Features

- Xác thực JWT (JSON Web Token)
- Rate limiting chống brute-force
- CORS configuration
- Security headers với Helmet
- Input validation với express-validator

---

## Kiến trúc hệ thống

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend                              │
│                    (React + Vite)                           │
│                   Port: 80 (nginx)                          │
└─────────────────────────┬───────────────────────────────────┘
                          │ HTTP/REST API
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                        Backend                               │
│                   (Express.js)                               │
│                   Port: 5001                                │
└─────────────────────────┬───────────────────────────────────┘
                          │ Mongoose ODM
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                      MongoDB                                 │
│                   Port: 27017                                │
└─────────────────────────────────────────────────────────────┘
```

### Docker Architecture

```
docker-compose.yml
├── mongodb          (MongoDB 7)
├── backend          (Node.js + Express)
└── frontend         (Nginx + React Build)
```

---

## Công nghệ sử dụng

### Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.x | UI Framework |
| Vite | 8.x | Build Tool |
| React Router | 7.x | Routing |
| Zustand | 5.x | State Management |
| Axios | 1.x | HTTP Client |
| Lucide React | 0.460 | Icons |

### Backend

| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | 18+ | Runtime |
| Express | 4.x | Web Framework |
| Mongoose | 8.x | MongoDB ODM |
| JWT | - | Authentication |
| Helmet | 8.x | Security |
| Express Validator | 7.x | Validation |
| CORS | 2.x | CORS Handling |
| Morgan | 1.x | HTTP Logger |

### Infrastructure

| Technology | Purpose |
|------------|---------|
| Docker | Containerization |
| Docker Compose | Multi-container orchestration |
| Nginx | Reverse proxy (Frontend) |
| MongoDB | Database |

---

## Yêu cầu hệ thống

### Development

- **Node.js**: >= 18.0.0
- **npm**: >= 9.x
- **MongoDB**: 7.x (local hoặc Atlas)
- **Docker**: >= 20.x (optional)
- **Docker Compose**: >= 2.x (optional)

### Production

- Docker & Docker Compose
- 2GB RAM minimum
- 10GB Disk space

---

## Cài đặt

### Cách 1: Sử dụng Docker (Khuyến nghị)

```bash
# Clone repository
git clone <repository-url>
cd WardReport

# Copy environment file và cấu hình
cp backend/.env.example backend/.env

# Build và chạy với Docker Compose
docker-compose up -d

# Kiểm tra trạng thái
docker-compose ps
```

Hệ thống sẽ chạy tại:
- **Frontend**: http://localhost
- **Backend API**: http://localhost:5001

### Cách 2: Development Mode

#### Backend Setup

```bash
# Di chuyển vào thư mục backend
cd backend

# Cài đặt dependencies
npm install

# Copy và cấu hình environment
cp .env.example .env

# Chạy development server
npm run dev
```

#### Frontend Setup

```bash
# Mở terminal mới, di chuyển vào thư mục frontend
cd frontend

# Cài đặt dependencies
npm install

# Chạy development server
npm run dev
```

Frontend sẽ chạy tại: http://localhost:5173

---

## Hướng dẫn sử dụng

### Cấu hình Environment Variables

#### Backend (.env)

```env
NODE_ENV=development
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/ward-report
JWT_SECRET=your-secret-key-here
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:3000
```

### Docker Commands

```bash
# Build images
docker-compose build

# Chạy containers
docker-compose up -d

# Xem logs
docker-compose logs -f

# Stop containers
docker-compose down

# Stop và xóa volumes
docker-compose down -v
```

---

## Cấu trúc dự án

```
WardReport/
├── docker-compose.yml          # Docker Compose configuration
├── .dockerignore              # Docker ignore file
│
├── backend/                   # Backend application
│   ├── Dockerfile             # Backend Docker image
│   ├── package.json
│   ├── .env.example           # Environment template
│   └── src/
│       ├── server.js          # Entry point
│       ├── app.js             # Express app setup
│       ├── config/
│       │   ├── database.js    # MongoDB connection
│       │   └── index.js       # Config exports
│       └── middlewares/
│           ├── logger.js      # Request logging
│           ├── security.js    # Security middleware
│           └── errorHandler.js# Error handling
│
└── frontend/                  # Frontend application
    ├── Dockerfile             # Frontend Docker image
    ├── nginx.conf             # Nginx configuration
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx           # React entry point
        ├── App.jsx            # Root component
        ├── api/               # API client
        ├── components/        # Reusable components
        ├── hooks/             # Custom React hooks
        ├── layouts/           # Page layouts
        ├── lib/               # Libraries & stores
        ├── pages/             # Page components
        ├── stores/            # Zustand stores
        └── utils/             # Utility functions
```

---

## API Documentation

### Base URL

```
Development: http://localhost:5001
Production:  http://your-domain.com/api
```

### Authentication

Tất cả các API endpoints yêu cầu xác thực đều cần include JWT token:

```
Authorization: Bearer <token>
```

### Endpoints Overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/login | Đăng nhập |
| POST | /api/auth/register | Đăng ký |
| GET | /api/auth/me | Thông tin user hiện tại |
| GET | /api/reports | Danh sách báo cáo |
| POST | /api/reports | Tạo báo cáo mới |
| GET | /api/reports/:id | Chi tiết báo cáo |
| PUT | /api/reports/:id | Cập nhật báo cáo |
| DELETE | /api/reports/:id | Xóa báo cáo |
| PUT | /api/reports/:id/approve | Phê duyệt báo cáo |
| PUT | /api/reports/:id/reject | Từ chối báo cáo |
| GET | /api/stats | Thống kê |

---

## Development

### Code Quality Tools

#### Frontend

```bash
# Run linter
npm run lint

# Fix linting errors
npm run lint:fix

# Format code
npm run format
```

#### Backend

```bash
# Run linter
npm run lint

# Fix linting errors
npm run lint:fix
```

### Pre-commit Hooks

Dự án sử dụng Husky và lint-staged để tự động kiểm tra code trước khi commit.

---

## Scripts Reference

### Backend

| Command | Description |
|---------|-------------|
| `npm run dev` | Chạy development server với hot-reload |
| `npm start` | Chạy production server |
| `npm run lint` | Kiểm tra linting |
| `npm run lint:fix` | Tự động sửa linting errors |

### Frontend

| Command | Description |
|---------|-------------|
| `npm run dev` | Chạy development server |
| `npm run build` | Build production bundle |
| `npm run preview` | Preview production build |
| `npm run lint` | Kiểm tra linting |
| `npm run lint:fix` | Tự động sửa linting errors |
| `npm run format` | Format code với Prettier |

---

## Đóng góp

1. Fork repository
2. Tạo feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push branch (`git push origin feature/amazing-feature`)
5. Tạo Pull Request

---

## License

Dự án này được phân phối dưới license ISC. Xem file `LICENSE` để biết thêm chi tiết.

---

## Liên hệ

- **Email**: [your-email@example.com](mailto:your-email@example.com)
- **Issues**: https://github.com/your-username/WardReport/issues

---

<div align="center">

**Made with ❤️ for Ward Report Management**

</div>
