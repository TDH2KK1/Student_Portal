# 📋 Tổng kết phân tách Admin và Staff

## 🎯 Mục tiêu đã hoàn thành

Tách riêng hoàn toàn **Admin** và **Staff** về:
- ✅ UI/UX (giao diện người dùng)
- ✅ Routes (đường dẫn)
- ✅ API endpoints
- ✅ Permissions (phân quyền)

---

## 📁 Cấu trúc thư mục

### Frontend (`client/src/`)

```
pages/
├── admin/                      # Trang dành cho ADMIN
│   ├── AdminLayout.jsx         # Layout chính
│   ├── HomePage.jsx            # Dashboard admin
│   ├── ClassesPage.jsx         # Quản lý lớp (CRUD)
│   ├── SchedulePage.jsx        # Quản lý lịch (CRUD)
│   ├── StudentsPage.jsx        # Quản lý SV (CRUD)
│   ├── TeachersPage.jsx        # Quản lý GV (CRUD)
│   ├── UsersPage.jsx           # Quản lý users (CRUD)
│   ├── DepartmentsPage.jsx     # Quản lý khoa (CRUD)
│   ├── MajorsPage.jsx          # Quản lý ngành (CRUD)
│   ├── CoursesPage.jsx         # Quản lý môn (CRUD)
│   ├── OpenCoursesPage.jsx     # Quản lý HP mở (CRUD)
│   └── Sidebar.jsx             # Menu admin
│
├── staff/                      # Trang dành cho STAFF
│   ├── StaffLayout.jsx         # Layout chính
│   ├── HomePage.jsx            # Dashboard staff
│   ├── ClassesPage.jsx         # Quản lý lớp (CR_U)
│   ├── SchedulePage.jsx        # Quản lý lịch (CR_U)
│   ├── StudentsPage.jsx        # Quản lý SV (CR_U)
│   └── Sidebar.jsx             # Menu staff
│
├── teacher/                    # Trang dành cho TEACHER
│   └── ...
│
└── user/                       # Trang dành cho STUDENT
    └── ...

config/
├── AdminRequest.jsx            # API cho Admin
├── StaffRequest.jsx            # API cho Staff
└── ...
```

### Backend (`server/src/`)

```
routes/
├── class.routes.js             # Routes admin (CRUD đầy đủ)
├── schedule.routes.js          # Routes admin (CRUD đầy đủ)
├── users.routes.js             # Routes admin (CRUD đầy đủ)
├── staff.routes.js             # Routes staff (chỉ CR_U)
└── ...

auth/
└── checkAuth.js                # Middleware phân quyền
    ├── authAdmin               # Chỉ admin
    ├── authStaff               # Chỉ staff
    └── authAdminOnly           # Chỉ admin (cho DELETE)

services/
├── class.service.js            # Service admin
├── schedule.service.js         # Service admin
├── users.service.js            # Service admin
├── staff.service.js            # Service staff (CR_U logic)
└── ...

controller/
├── class.controller.js         # Controller admin
├── schedule.controller.js      # Controller admin
├── users.controller.js         # Controller admin
├── staff.controller.js         # Controller staff
└── ...
```

---

## 🔐 Phân quyền chi tiết

### Middleware Authentication

| Middleware | Cho phép | Mục đích |
|------------|----------|----------|
| `authUser` | Admin, Staff, Teacher, Student | Xác thực user đã login |
| `authAdmin` | **Admin only** | Chỉ admin mới truy cập |
| `authStaff` | **Staff only** | Chỉ staff mới truy cập |
| `authAdminOnly` | **Admin only** | Dùng cho các route DELETE |

### Quyền theo chức năng

| Chức năng | Admin | Staff | Teacher | Student |
|-----------|-------|-------|---------|---------|
| **Classes** | ✅ CRUD | ✅ CR_U | ❌ | ❌ |
| **Schedules** | ✅ CRUD | ✅ CR_U | ❌ | ❌ |
| **Students** | ✅ CRUD | ✅ CR_U | ❌ | ❌ |
| **Teachers** | ✅ CRUD | ❌ | ❌ | ❌ |
| **Users** | ✅ CRUD | ❌ | ❌ | ❌ |
| **Departments** | ✅ CRUD | ❌ | ❌ | ❌ |
| **Majors** | ✅ CRUD | ❌ | ❌ | ❌ |
| **Courses** | ✅ CRUD | ❌ | ❌ | ❌ |
| **OpenCourses** | ✅ CRUD | ❌ | ❌ | ❌ |

**Legend:**
- ✅ **CRUD**: Create, Read, Update, **Delete**
- ✅ **CR_U**: Create, Read, Update (❌ **NO DELETE**)
- ❌: Không có quyền

---

## 🌐 Routes mapping

### Admin Routes

```
/admin                          → Admin Dashboard
/admin/classes                  → Quản lý lớp (CRUD)
/admin/schedules                → Quản lý lịch học (CRUD)
/admin/students                 → Quản lý sinh viên (CRUD)
/admin/teachers                 → Quản lý giảng viên (CRUD)
/admin/users                    → Quản lý users (CRUD)
/admin/faculties                → Quản lý khoa (CRUD)
/admin/majors                   → Quản lý ngành (CRUD)
/admin/courses                  → Quản lý môn học (CRUD)
/admin/open-courses             → Quản lý học phần mở (CRUD)
```

### Staff Routes

```
/staff                          → Staff Dashboard
/staff/classes                  → Quản lý lớp (CR_U)
/staff/schedules                → Quản lý lịch học (CR_U)
/staff/students                 → Quản lý sinh viên (CR_U)
```

---

## 🔌 API Endpoints

### Admin API (`AdminRequest.jsx` → `/api/*`)

#### Classes
```javascript
GET    /api/classes/list              // Lấy danh sách
POST   /api/classes/create            // Tạo mới
PUT    /api/classes/:id               // Cập nhật
DELETE /api/classes/:id               // Xóa ✅
```

#### Schedules
```javascript
GET    /api/schedules                 // Lấy danh sách
POST   /api/schedules                 // Tạo mới
PUT    /api/schedules/:id             // Cập nhật
DELETE /api/schedules/:id             // Xóa ✅ (authAdminOnly)
```

#### Students/Users
```javascript
GET    /api/users/admin/users         // Lấy danh sách
POST   /api/users/register            // Tạo mới
PUT    /api/users/admin/students/:id  // Cập nhật
DELETE /api/users/:id                 // Xóa ✅
```

---

### Staff API (`StaffRequest.jsx` → `/api/staff/*`)

#### Classes
```javascript
GET    /api/staff/classes             // Lấy danh sách (authStaff)
POST   /api/staff/classes             // Tạo mới (authStaff)
PUT    /api/staff/classes/:id         // Cập nhật (authStaff)
❌ DELETE                              // KHÔNG CÓ
```

#### Schedules
```javascript
GET    /api/staff/schedules           // Lấy danh sách (authStaff)
POST   /api/staff/schedules           // Tạo mới (authStaff)
PUT    /api/staff/schedules/:id       // Cập nhật (authStaff)
❌ DELETE                              // KHÔNG CÓ
```

#### Students
```javascript
GET    /api/staff/students            // Lấy danh sách (authStaff)
POST   /api/staff/students            // Tạo mới (authStaff)
PUT    /api/staff/students/:id        // Cập nhật (authStaff)
❌ DELETE                              // KHÔNG CÓ
```

---

## 🛡️ Bảo mật 3 lớp

### 1. Routes Level
- Admin và Staff có routes hoàn toàn riêng biệt
- React Router bảo vệ navigation

### 2. UI Level
- Nút **Delete** chỉ hiển thị trên trang Admin
- Đã ẩn hoàn toàn trên trang Staff
- Check `userRole` từ localStorage

### 3. API Level
- **Admin routes**: Sử dụng `authAdmin` hoặc `authAdminOnly`
- **Staff routes**: Sử dụng `authStaff` (chỉ staff)
- Middleware kiểm tra role từ JWT token

---

## 🚀 Cách sử dụng

### Login và Navigation

**Admin:**
1. Login với role `admin`
2. Redirect to `/admin`
3. Full access tất cả chức năng
4. Có thể **CREATE, READ, UPDATE, DELETE**

**Staff:**
1. Login với role `staff`
2. Redirect to `/staff`
3. Chỉ truy cập 3 chức năng: Classes, Schedules, Students
4. Chỉ có thể **CREATE, READ, UPDATE** (❌ NO DELETE)

---

## 📝 Lưu ý quan trọng

### 1. Database - Roles Table
Cần có 4 roles trong database:
```sql
INSERT INTO roles (id, name, description) VALUES
(UUID(), 'admin', 'Administrator with full access'),
(UUID(), 'staff', 'Staff with limited access'),
(UUID(), 'teacher', 'Teacher role'),
(UUID(), 'student', 'Student role');
```

### 2. User Assignment
Khi tạo user mới, cần gán đúng `roleId`:
- Admin user → roleId của 'admin'
- Staff user → roleId của 'staff'

### 3. Frontend Check
```javascript
// Lấy role từ localStorage
const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
const userRole = userInfo.roleName; // 'admin' | 'staff' | 'teacher' | 'student'

// Điều hướng dựa trên role
if (userRole === 'admin') navigate('/admin');
if (userRole === 'staff') navigate('/staff');
```

### 4. Backend Middleware
```javascript
// checkAuth.js
const authStaff = async (req, res, next) => {
    // Chỉ cho phép staff (không cho admin)
    if (role.dataValues.name !== 'staff') {
        throw new AuthFailureError('Chỉ nhân viên mới có quyền truy cập');
    }
    next();
};
```

---

## ✅ Checklist kiểm tra

- [x] Frontend có 2 folder riêng: `admin/` và `staff/`
- [x] Routes riêng biệt: `/admin/*` và `/staff/*`
- [x] API Request files riêng: `AdminRequest.jsx` và `StaffRequest.jsx`
- [x] Backend routes riêng: `staff.routes.js`
- [x] Backend service riêng: `staff.service.js`
- [x] Backend controller riêng: `staff.controller.js`
- [x] Middleware `authStaff` chỉ cho phép staff
- [x] Middleware `authAdminOnly` cho DELETE routes
- [x] UI ẩn nút Delete cho staff
- [x] Database có đủ 4 roles

---

## 🎉 Kết luận

Hệ thống đã được **phân tách hoàn toàn** giữa Admin và Staff:
- **Admin**: Full quyền CRUD trên tất cả chức năng
- **Staff**: Chỉ CR_U (không xóa) trên 3 chức năng: Classes, Schedules, Students
- **Bảo mật 3 lớp**: Routes, UI, và API
- **Dễ bảo trì**: Code rõ ràng, tách biệt hoàn toàn

---

**Created by:** AI Assistant  
**Date:** 2025-11-17  
**Version:** 1.0

