# 📅 Hệ Thống Quản Lý Lịch Học - Tài Liệu Tổng Hợp

## 📖 Mục lục

1. [Tổng quan](#tổng-quan)
2. [Cấu trúc hệ thống](#cấu-trúc-hệ-thống)
3. [Frontend](#frontend)
4. [Backend](#backend)
5. [Database](#database)
6. [API Documentation](#api-documentation)
7. [Hướng dẫn triển khai](#hướng-dẫn-triển-khai)
8. [Testing](#testing)
9. [Troubleshooting](#troubleshooting)

---

## 🎯 Tổng quan

Hệ thống quản lý lịch học được thiết kế để quản lý toàn bộ lịch giảng dạy của trường đại học, bao gồm:

-   ✅ Quản lý lịch học theo từng học phần
-   ✅ Quản lý lịch giảng viên
-   ✅ Quản lý phòng học
-   ✅ Kiểm tra xung đột lịch học
-   ✅ 2 chế độ hiển thị (Table & Calendar)
-   ✅ Tìm kiếm và lọc thông minh

---

## 🏗️ Cấu trúc hệ thống

```
project-root/
├── client/                              # Frontend (React)
│   └── src/
│       ├── config/
│       │   └── ScheduleRequest.jsx      # API requests
│       └── pages/
│           └── admin/
│               ├── SchedulePage.jsx     # Main schedule page
│               ├── Sidebar.jsx          # Updated with schedule menu
│               └── SCHEDULE_README.md   # Frontend documentation
│
└── server/                              # Backend (Node.js)
    └── src/
        ├── models/
        │   ├── schedule.model.js        # Schedule model
        │   ├── associations.js          # Updated relationships
        │   └── sync.js                  # Updated sync
        ├── controller/
        │   └── schedule.controller.js   # Schedule controller
        ├── services/
        │   └── schedule.service.js      # Schedule service
        └── routes/
            ├── schedule.routes.js       # Schedule routes
            └── index.routes.js          # Updated main routes
```

---

## 🎨 Frontend

### 📁 File cấu trúc

#### 1. **SchedulePage.jsx**

-   **Location**: `client/src/pages/admin/SchedulePage.jsx`
-   **Mô tả**: Trang chính quản lý lịch học
-   **Tính năng**:
    -   Hiển thị danh sách lịch học
    -   Thêm/Sửa/Xóa lịch học
    -   2 chế độ xem: Table & Calendar
    -   Tìm kiếm và lọc
    -   Thống kê tổng quan

#### 2. **ScheduleRequest.jsx**

-   **Location**: `client/src/config/ScheduleRequest.jsx`
-   **Mô tả**: API request functions
-   **Functions**:
    ```javascript
    requestGetSchedules();
    requestGetScheduleById(id);
    requestGetSchedulesByTeacher(teacherId);
    requestGetSchedulesByOpenCourse(openCourseId);
    requestCreateSchedule(data);
    requestUpdateSchedule(id, data);
    requestDeleteSchedule(id);
    requestBulkCreateSchedules(data);
    ```

### 🎯 Routes

```javascript
// Path: /admin/schedules
{
    path: 'schedules',
    element: <SchedulePage />,
}
```

### 🎨 UI Components

#### Stats Cards (4 cards)

1. **Tổng lịch học** - Primary color (#a11c2d)
2. **Đang hoạt động** - Green (#10B981)
3. **Tổng phòng học** - Blue (#0EA5E9)
4. **Giảng viên giảng dạy** - Orange (#F59E0B)

#### Action Bar

-   Search input
-   Filter by day of week
-   Filter by status
-   Add schedule button

#### View Modes

1. **Table View**: Chi tiết dạng bảng với pagination
2. **Calendar View**: Lịch theo tuần với 7 cột (Thứ 2 - Chủ nhật)

---

## ⚙️ Backend

### 📁 File cấu trúc

#### 1. **schedule.model.js**

-   **Location**: `server/src/models/schedule.model.js`
-   **Mô tả**: Sequelize model cho bảng schedule

```javascript
{
    id: UUID (PK),
    openCourseId: UUID (FK -> openCourse),
    teacherId: UUID (FK -> users),
    room: STRING,
    dayOfWeek: ENUM,
    startTime: TIME,
    endTime: TIME,
    startDate: DATEONLY,
    endDate: DATEONLY,
    status: ENUM
}
```

#### 2. **schedule.controller.js**

-   **Location**: `server/src/controller/schedule.controller.js`
-   **Methods**:
    -   `getAllSchedules()`
    -   `getScheduleById()`
    -   `getSchedulesByTeacher()`
    -   `getSchedulesByOpenCourse()`
    -   `createSchedule()`
    -   `updateSchedule()`
    -   `deleteSchedule()`
    -   `bulkCreateSchedules()`
    -   `checkConflicts()`

#### 3. **schedule.service.js**

-   **Location**: `server/src/services/schedule.service.js`
-   **Tính năng chính**:
    -   CRUD operations
    -   Conflict detection (teacher & room)
    -   Bulk operations
    -   Data formatting with relations

#### 4. **schedule.routes.js**

-   **Location**: `server/src/routes/schedule.routes.js`
-   **Routes**: Xem [API Documentation](#api-documentation)

### 🔗 Relationships

```javascript
// User (Teacher) -> Schedule (1-n)
User.hasMany(Schedule, { foreignKey: 'teacherId', as: 'teachingSchedules' });
Schedule.belongsTo(User, { foreignKey: 'teacherId', as: 'teacher' });

// OpenCourse -> Schedule (1-n)
OpenCourse.hasMany(Schedule, { foreignKey: 'openCourseId', as: 'courseSchedules' });
Schedule.belongsTo(OpenCourse, { foreignKey: 'openCourseId', as: 'openCourse' });
```

---

## 💾 Database

### Table: `schedule`

| Column       | Type         | Constraints           | Description       |
| ------------ | ------------ | --------------------- | ----------------- |
| id           | UUID         | PRIMARY KEY           | ID lịch học       |
| openCourseId | UUID         | FOREIGN KEY, NOT NULL | ID học phần mở    |
| teacherId    | UUID         | FOREIGN KEY, NOT NULL | ID giảng viên     |
| room         | VARCHAR(255) | NOT NULL              | Phòng học         |
| dayOfWeek    | ENUM         | NOT NULL              | Thứ trong tuần    |
| startTime    | TIME         | NOT NULL              | Giờ bắt đầu       |
| endTime      | TIME         | NOT NULL              | Giờ kết thúc      |
| startDate    | DATE         | NOT NULL              | Ngày bắt đầu học  |
| endDate      | DATE         | NOT NULL              | Ngày kết thúc học |
| status       | ENUM         | DEFAULT 'active'      | Trạng thái        |
| createdAt    | TIMESTAMP    | AUTO                  | Ngày tạo          |
| updatedAt    | TIMESTAMP    | AUTO                  | Ngày cập nhật     |

### Enums

#### dayOfWeek

-   `Thứ 2`
-   `Thứ 3`
-   `Thứ 4`
-   `Thứ 5`
-   `Thứ 6`
-   `Thứ 7`
-   `Chủ nhật`

#### status

-   `active` - Đang hoạt động
-   `inactive` - Tạm dừng
-   `cancelled` - Đã hủy

### Indexes (Recommended)

```sql
CREATE INDEX idx_schedule_teacher ON schedule(teacherId);
CREATE INDEX idx_schedule_opencourse ON schedule(openCourseId);
CREATE INDEX idx_schedule_day ON schedule(dayOfWeek);
CREATE INDEX idx_schedule_room ON schedule(room);
CREATE INDEX idx_schedule_status ON schedule(status);
CREATE INDEX idx_schedule_dates ON schedule(startDate, endDate);
```

---

## 📡 API Documentation

### Base URL

```
http://localhost:5000/api/schedules
```

### Endpoints

#### 1. GET /schedules

Lấy tất cả lịch học

**Response:**

```json
{
    "message": "Lấy danh sách lịch học thành công",
    "metadata": [
        {
            "id": "uuid",
            "openCourseId": "uuid",
            "teacherId": "uuid",
            "courseName": "Lập trình Web",
            "courseCode": "CS301",
            "teacherName": "Nguyễn Văn A",
            "room": "P.301",
            "dayOfWeek": "Thứ 2",
            "startTime": "07:30:00",
            "endTime": "10:00:00",
            "startDate": "2024-01-15",
            "endDate": "2024-05-15",
            "status": "active"
        }
    ]
}
```

#### 2. GET /schedules/:id

Lấy lịch học theo ID

**Response:**

```json
{
    "message": "Lấy thông tin lịch học thành công",
    "metadata": {
        /* schedule object */
    }
}
```

#### 3. GET /schedules/teacher/:teacherId

Lấy lịch học của giảng viên

**Response:**

```json
{
    "message": "Lấy lịch học của giảng viên thành công",
    "metadata": [
        /* array of schedules */
    ]
}
```

#### 4. GET /schedules/open-course/:openCourseId

Lấy lịch học của học phần

**Response:**

```json
{
    "message": "Lấy lịch học của học phần thành công",
    "metadata": [
        /* array of schedules */
    ]
}
```

#### 5. POST /schedules

Tạo lịch học mới

**Request Body:**

```json
{
    "openCourseId": "uuid",
    "teacherId": "uuid",
    "room": "P.301",
    "dayOfWeek": "Thứ 2",
    "startTime": "07:30:00",
    "endTime": "10:00:00",
    "startDate": "2024-01-15",
    "endDate": "2024-05-15",
    "status": "active"
}
```

**Response:**

```json
{
    "message": "Tạo lịch học thành công",
    "metadata": {
        /* created schedule */
    }
}
```

**Error Cases:**

-   404: Không tìm thấy học phần mở / giảng viên
-   400: Xung đột lịch học

#### 6. PUT /schedules/:id

Cập nhật lịch học

**Request Body:**

```json
{
    "room": "P.302",
    "status": "inactive"
}
```

**Response:**

```json
{
    "message": "Cập nhật lịch học thành công",
    "metadata": {
        /* updated schedule */
    }
}
```

#### 7. DELETE /schedules/:id

Xóa lịch học

**Response:**

```json
{
    "message": "Xóa lịch học thành công",
    "metadata": { "message": "Xóa lịch học thành công" }
}
```

#### 8. POST /schedules/bulk

Tạo nhiều lịch học cùng lúc

**Request Body:**

```json
[
    {
        /* schedule 1 */
    },
    {
        /* schedule 2 */
    },
    {
        /* schedule 3 */
    }
]
```

**Response:**

```json
{
    "message": "Tạo nhiều lịch học thành công",
    "metadata": {
        "success": 2,
        "failed": 1,
        "createdSchedules": [
            /* array */
        ],
        "errors": [
            {
                "index": 2,
                "data": {
                    /* schedule data */
                },
                "error": "Error message"
            }
        ]
    }
}
```

#### 9. POST /schedules/check-conflicts

Kiểm tra xung đột lịch học

**Request Body:**

```json
{
    "teacherId": "uuid",
    "room": "P.301",
    "dayOfWeek": "Thứ 2",
    "startTime": "07:30:00",
    "endTime": "10:00:00",
    "startDate": "2024-01-15",
    "endDate": "2024-05-15",
    "excludeId": "uuid" // optional, exclude current schedule when editing
}
```

**Response:**

```json
{
    "message": "Kiểm tra xung đột lịch học",
    "metadata": {
        "hasConflict": true,
        "conflicts": [
            {
                "type": "teacher",
                "message": "Giảng viên đã có lịch vào Thứ 2 07:30:00-10:00:00",
                "schedule": {
                    /* conflicting schedule */
                }
            }
        ]
    }
}
```

---

## 🚀 Hướng dẫn triển khai

### Bước 1: Cài đặt Dependencies

#### Frontend

```bash
cd client
npm install
```

#### Backend

```bash
cd server
npm install
```

### Bước 2: Setup Database

1. Chạy migration để tạo bảng schedule:

```bash
cd server
npm run sync
```

2. Database sẽ tự động tạo bảng `schedule` với đầy đủ relationships

### Bước 3: Start Development Server

#### Terminal 1 - Backend

```bash
cd server
npm run dev
```

Backend chạy tại: `http://localhost:5000`

#### Terminal 2 - Frontend

```bash
cd client
npm run dev
```

Frontend chạy tại: `http://localhost:5173`

### Bước 4: Truy cập trang Schedule

1. Đăng nhập với tài khoản admin
2. Truy cập: `http://localhost:5173/admin/schedules`
3. Bắt đầu quản lý lịch học!

---

## 🧪 Testing

### Manual Testing Checklist

#### ✅ CRUD Operations

-   [ ] Tạo lịch học mới
-   [ ] Chỉnh sửa lịch học
-   [ ] Xóa lịch học
-   [ ] Xem chi tiết lịch học

#### ✅ Conflict Detection

-   [ ] Kiểm tra xung đột giảng viên
-   [ ] Kiểm tra xung đột phòng học
-   [ ] Kiểm tra overlap thời gian

#### ✅ UI/UX

-   [ ] Table view hoạt động đúng
-   [ ] Calendar view hiển thị đúng
-   [ ] Tìm kiếm hoạt động
-   [ ] Lọc theo thứ hoạt động
-   [ ] Lọc theo trạng thái hoạt động
-   [ ] Responsive trên mobile

#### ✅ Performance

-   [ ] Load danh sách lịch học < 1s
-   [ ] Search/Filter response time < 500ms
-   [ ] Pagination hoạt động mượt mà

### Unit Testing (Recommended)

#### Backend Tests

```javascript
// schedule.service.test.js
describe('Schedule Service', () => {
    it('should create schedule successfully', async () => {
        // Test logic
    });

    it('should detect teacher conflicts', async () => {
        // Test logic
    });

    it('should detect room conflicts', async () => {
        // Test logic
    });
});
```

#### Frontend Tests

```javascript
// SchedulePage.test.jsx
describe('Schedule Page', () => {
    it('should render schedules list', () => {
        // Test logic
    });

    it('should switch between view modes', () => {
        // Test logic
    });
});
```

---

## 🔧 Troubleshooting

### Vấn đề thường gặp

#### 1. Lỗi: "Cannot find module 'schedule.model.js'"

**Giải pháp:**

-   Kiểm tra file đã được tạo chưa
-   Kiểm tra path trong associations.js
-   Restart server

#### 2. Lỗi: "Table 'schedule' doesn't exist"

**Giải pháp:**

```bash
cd server
npm run sync
```

#### 3. Lỗi: "Foreign key constraint fails"

**Giải pháp:**

-   Đảm bảo openCourseId tồn tại trong bảng openCourse
-   Đảm bảo teacherId tồn tại trong bảng users với role='teacher'

#### 4. Calendar view không hiển thị đúng

**Giải pháp:**

-   Clear browser cache
-   Check console for errors
-   Verify data format from API

#### 5. Conflict detection không hoạt động

**Giải pháp:**

-   Kiểm tra time format (HH:mm:ss)
-   Kiểm tra date range overlap logic
-   Check database indexes

---

## 📊 Performance Optimization

### Frontend

1. **Implement Virtual Scrolling**

```javascript
// For large schedule lists
import { VirtualList } from 'react-virtual';
```

2. **Memoization**

```javascript
const memoizedSchedules = useMemo(() => filterSchedules(schedules), [schedules, filters]);
```

3. **Lazy Loading**

```javascript
const SchedulePage = lazy(() => import('./pages/admin/SchedulePage'));
```

### Backend

1. **Add Database Indexes**

```sql
CREATE INDEX idx_composite ON schedule(teacherId, dayOfWeek, startDate, endDate);
```

2. **Implement Caching**

```javascript
const redis = require('redis');
// Cache frequently accessed schedules
```

3. **Pagination**

```javascript
// Add limit & offset to queries
const schedules = await Schedule.findAll({
    limit: 20,
    offset: page * 20,
});
```

---

## 🔐 Security Considerations

1. **Authentication**: Đảm bảo routes được protect bởi auth middleware
2. **Authorization**: Chỉ admin và teacher có quyền access
3. **Input Validation**: Validate tất cả input từ frontend
4. **SQL Injection**: Sử dụng Sequelize để tránh SQL injection
5. **Rate Limiting**: Implement rate limiting cho API

---

## 📈 Future Enhancements

### Phase 2

-   [ ] Import/Export Excel
-   [ ] Email notifications
-   [ ] SMS reminders
-   [ ] Mobile app

### Phase 3

-   [ ] Drag & drop scheduling
-   [ ] AI-powered conflict resolution
-   [ ] Room utilization analytics
-   [ ] QR code check-in

### Phase 4

-   [ ] Video conference integration
-   [ ] Attendance tracking
-   [ ] Grade integration
-   [ ] Student feedback

---

## 👥 Support

### Documentation

-   Frontend: `client/src/pages/admin/SCHEDULE_README.md`
-   This file: `SCHEDULE_SYSTEM_DOCUMENTATION.md`

### Contact

-   **Email**: support@university.edu.vn
-   **GitHub Issues**: Create an issue for bugs/features
-   **Slack**: #schedule-system channel

---

## 📝 Changelog

### Version 1.0.0 (November 2024)

-   ✅ Initial release
-   ✅ Basic CRUD operations
-   ✅ Conflict detection
-   ✅ Table & Calendar views
-   ✅ Search & Filter
-   ✅ Full backend API
-   ✅ Database relationships
-   ✅ Documentation

---

## 📜 License

Copyright © 2024 University Management System
All rights reserved.

---

**Last Updated**: November 6, 2024  
**Version**: 1.0.0  
**Maintainer**: Development Team
