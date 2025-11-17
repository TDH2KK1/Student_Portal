# 📚 Staff API Documentation

## 🔐 Authentication
Tất cả các API Staff đều yêu cầu `authAdmin` middleware. Staff và Admin đều có thể sử dụng các API này.

**Lưu ý:** Staff **CHỈ** có quyền **THÊM** và **CẬP NHẬT**, **KHÔNG** có quyền **XÓA**.

---

## 🎓 CLASS MANAGEMENT (Quản lý lớp)

### 1. Tạo lớp mới
**POST** `/api/staff/classes`

**Request Body:**
```json
{
  "classCode": "K17CNPM1",
  "className": "Công nghệ phần mềm K17 - Lớp 1",
  "facultyId": "uuid-department-id",
  "teacherId": "uuid-teacher-id"
}
```

**Response:**
```json
{
  "message": "Tạo lớp thành công",
  "statusCode": 201,
  "metadata": {
    "id": "uuid",
    "classCode": "K17CNPM1",
    "className": "Công nghệ phần mềm K17 - Lớp 1",
    "facultyId": "uuid-department-id",
    "teacherId": "uuid-teacher-id",
    "createdAt": "2025-11-17T10:00:00.000Z",
    "updatedAt": "2025-11-17T10:00:00.000Z"
  }
}
```

### 2. Cập nhật lớp
**PUT** `/api/staff/classes/:classId`

**Request Body:**
```json
{
  "classCode": "K17CNPM1_NEW",
  "className": "Công nghệ phần mềm K17 - Lớp 1 (Mới)",
  "facultyId": "uuid-department-id",
  "teacherId": "uuid-teacher-id"
}
```

**Response:**
```json
{
  "message": "Cập nhật lớp thành công",
  "statusCode": 200,
  "metadata": {
    "id": "uuid",
    "classCode": "K17CNPM1_NEW",
    "className": "Công nghệ phần mềm K17 - Lớp 1 (Mới)",
    "facultyId": "uuid-department-id",
    "teacherId": "uuid-teacher-id",
    "updatedAt": "2025-11-17T10:30:00.000Z"
  }
}
```

### 3. Lấy danh sách lớp
**GET** `/api/staff/classes`

**Response:**
```json
{
  "message": "Lấy danh sách lớp thành công",
  "statusCode": 200,
  "metadata": [
    {
      "id": "uuid",
      "classCode": "K17CNPM1",
      "className": "Công nghệ phần mềm K17 - Lớp 1",
      "facultyId": "uuid-department-id",
      "teacherId": "uuid-teacher-id",
      "teacherName": "Nguyễn Văn A",
      "departmentName": "Công nghệ thông tin",
      "studentCount": 45
    }
  ]
}
```

---

## 📅 SCHEDULE MANAGEMENT (Quản lý lịch học)

### 1. Tạo lịch học mới
**POST** `/api/staff/schedules`

**Request Body:**
```json
{
  "openCourseId": "uuid-open-course-id",
  "teacherId": "uuid-teacher-id",
  "dayOfWeek": "Thứ 2",
  "startTime": "07:00:00",
  "endTime": "09:00:00",
  "room": "A101",
  "startDate": "2025-01-01",
  "endDate": "2025-05-31",
  "status": "active"
}
```

**Response:**
```json
{
  "message": "Tạo lịch học thành công",
  "statusCode": 201,
  "metadata": {
    "id": "uuid",
    "openCourseId": "uuid-open-course-id",
    "teacherId": "uuid-teacher-id",
    "dayOfWeek": "Thứ 2",
    "startTime": "07:00:00",
    "endTime": "09:00:00",
    "room": "A101",
    "startDate": "2025-01-01",
    "endDate": "2025-05-31",
    "status": "active",
    "createdAt": "2025-11-17T10:00:00.000Z"
  }
}
```

**Validation:**
- Kiểm tra xung đột phòng học trong cùng thời gian
- Kiểm tra giáo viên có tồn tại
- Kiểm tra học phần có tồn tại

### 2. Cập nhật lịch học
**PUT** `/api/staff/schedules/:scheduleId`

**Request Body:**
```json
{
  "dayOfWeek": "Thứ 3",
  "startTime": "09:00:00",
  "endTime": "11:00:00",
  "room": "A102",
  "status": "active"
}
```

**Response:**
```json
{
  "message": "Cập nhật lịch học thành công",
  "statusCode": 200,
  "metadata": {
    "id": "uuid",
    "openCourseId": "uuid-open-course-id",
    "teacherId": "uuid-teacher-id",
    "dayOfWeek": "Thứ 3",
    "startTime": "09:00:00",
    "endTime": "11:00:00",
    "room": "A102",
    "status": "active",
    "updatedAt": "2025-11-17T11:00:00.000Z"
  }
}
```

### 3. Lấy danh sách lịch học
**GET** `/api/staff/schedules`

**Response:**
```json
{
  "message": "Lấy danh sách lịch học thành công",
  "statusCode": 200,
  "metadata": [
    {
      "id": "uuid",
      "openCourseId": "uuid-open-course-id",
      "teacherId": "uuid-teacher-id",
      "dayOfWeek": "Thứ 2",
      "startTime": "07:00:00",
      "endTime": "09:00:00",
      "room": "A101",
      "status": "active",
      "openCourse": {
        "id": "uuid",
        "courseId": "uuid",
        "course": {
          "id": "uuid",
          "courseCode": "IT101",
          "courseName": "Lập trình web"
        }
      },
      "teacher": {
        "id": "uuid",
        "fullName": "Nguyễn Văn A",
        "email": "teacher@example.com"
      }
    }
  ]
}
```

---

## 👨‍🎓 STUDENT MANAGEMENT (Quản lý sinh viên)

### 1. Tạo sinh viên mới
**POST** `/api/staff/students`

**Request Body:**
```json
{
  "fullName": "Trần Văn B",
  "email": "student@example.com",
  "password": "hashed-password",
  "phone": "0123456789",
  "address": "Hà Nội",
  "birthDay": "2000-01-01",
  "departmentId": "uuid-department-id",
  "majorId": "uuid-major-id",
  "classId": "uuid-class-id",
  "studentCode": "SV123456",
  "startDate": "2020-09-01",
  "endDate": "2024-06-30"
}
```

**Response:**
```json
{
  "message": "Tạo sinh viên thành công",
  "statusCode": 201,
  "metadata": {
    "id": "uuid",
    "fullName": "Trần Văn B",
    "email": "student@example.com",
    "phone": "0123456789",
    "studentCode": "SV123456",
    "roleId": "uuid-student-role-id",
    "departmentId": "uuid-department-id",
    "majorId": "uuid-major-id",
    "classId": "uuid-class-id",
    "createdAt": "2025-11-17T10:00:00.000Z"
  }
}
```

**Validation:**
- Email không được trùng
- Mã sinh viên không được trùng
- Tự động gán roleId là "student"

### 2. Cập nhật sinh viên
**PUT** `/api/staff/students/:studentId`

**Request Body:**
```json
{
  "fullName": "Trần Văn B (Updated)",
  "phone": "0987654321",
  "address": "Hà Nội, Việt Nam",
  "classId": "uuid-new-class-id"
}
```

**Response:**
```json
{
  "message": "Cập nhật sinh viên thành công",
  "statusCode": 200,
  "metadata": {
    "id": "uuid",
    "fullName": "Trần Văn B (Updated)",
    "email": "student@example.com",
    "phone": "0987654321",
    "address": "Hà Nội, Việt Nam",
    "studentCode": "SV123456",
    "classId": "uuid-new-class-id",
    "updatedAt": "2025-11-17T11:00:00.000Z"
  }
}
```

### 3. Lấy danh sách sinh viên
**GET** `/api/staff/students`

**Response:**
```json
{
  "message": "Lấy danh sách sinh viên thành công",
  "statusCode": 200,
  "metadata": [
    {
      "id": "uuid",
      "fullName": "Trần Văn B",
      "email": "student@example.com",
      "phone": "0123456789",
      "studentCode": "SV123456",
      "departmentId": "uuid-department-id",
      "majorId": "uuid-major-id",
      "classId": "uuid-class-id",
      "department": {
        "id": "uuid",
        "departmentName": "Công nghệ thông tin"
      },
      "class": {
        "id": "uuid",
        "className": "K17CNPM1",
        "classCode": "K17CNPM1"
      }
    }
  ]
}
```

---

## ⚠️ Error Codes

| Status Code | Message | Description |
|-------------|---------|-------------|
| 400 | Mã lớp đã tồn tại | Class code đã được sử dụng |
| 400 | Email đã tồn tại | Email đã được đăng ký |
| 400 | Mã sinh viên đã tồn tại | Student code đã được sử dụng |
| 400 | Phòng học đã được sử dụng trong khung giờ này | Xung đột lịch học |
| 401 | Bạn không có quyền truy cập | Chưa đăng nhập hoặc token hết hạn |
| 403 | Chỉ Admin mới có quyền thực hiện hành động này | Staff không có quyền xóa |
| 404 | Lớp không tồn tại | Class ID không hợp lệ |
| 404 | Giáo viên không tồn tại | Teacher ID không hợp lệ |
| 404 | Sinh viên không tồn tại | Student ID không hợp lệ |
| 404 | Lịch học không tồn tại | Schedule ID không hợp lệ |

---

## 🔒 Phân quyền

### Staff có thể:
✅ Thêm lớp học mới  
✅ Cập nhật thông tin lớp  
✅ Thêm lịch học mới  
✅ Cập nhật lịch học  
✅ Thêm sinh viên mới  
✅ Cập nhật thông tin sinh viên  
✅ Xem danh sách lớp, lịch học, sinh viên  

### Staff KHÔNG thể:
❌ Xóa lớp học  
❌ Xóa lịch học  
❌ Xóa sinh viên  

**Chỉ Admin mới có quyền xóa!**

---

## 📝 Notes

1. **Authentication:** Tất cả API đều yêu cầu token trong cookie
2. **Middleware:** Sử dụng `authAdmin` - cho phép cả Admin và Staff
3. **Validation:** Tất cả dữ liệu đều được validate trước khi lưu vào database
4. **Error Handling:** Sử dụng class `BadRequestError`, `NotFoundError`, `AuthFailureError`
5. **Password:** Nên hash password trước khi gửi lên server (sử dụng bcrypt)

---

## 🚀 Testing với Postman

1. **Login trước:**
   - POST `/api/users/login`
   - Nhận token trong cookie

2. **Gọi API Staff:**
   - Đảm bảo cookie chứa token
   - Gửi request đến `/api/staff/*`

3. **Kiểm tra quyền:**
   - Thử gọi API xóa (DELETE) từ staff account
   - Sẽ nhận lỗi 403 "Chỉ Admin mới có quyền thực hiện hành động này"

---

## 📞 Contact

Nếu có vấn đề hoặc câu hỏi, vui lòng liên hệ team phát triển! 🎉

