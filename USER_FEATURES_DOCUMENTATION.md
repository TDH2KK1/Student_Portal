# Tài liệu Tính năng Sinh viên (User Features)

## Tổng quan
Tài liệu này mô tả các tính năng được thêm cho tài khoản sinh viên trong hệ thống quản lý học phần.

## Các tính năng đã hoàn thành

### 1. Xem Điểm (Grades Page) ✅

**Mô tả:** Sinh viên có thể xem bảng điểm của tất cả các môn học đã đăng ký.

**Đường dẫn:** `/user/grades`

**API Endpoint:** `GET /api/studentOpenCourses/score-student/:studentId`

**Tính năng:**
- Hiển thị danh sách tất cả môn học đã đăng ký
- Thông tin chi tiết: Mã môn, Tên môn, Học kỳ, Tín chỉ, Điểm, Xếp loại
- Tính toán GPA hệ 10 và hệ 4 tự động
- Tổng tín chỉ đã hoàn thành
- Xếp loại tổng quát (Xuất sắc, Giỏi, Khá, Trung bình, Yếu)
- Tìm kiếm theo mã môn hoặc tên môn
- Hiển thị trạng thái môn học (Đang học, Đã hoàn thành, Chưa đạt)

**Giao diện:**
- Dashboard cards với thống kê tổng quan
- Bảng chi tiết với phân trang
- Màu sắc trực quan theo mức điểm
- Responsive design

### 2. Xem Lịch Học (Schedule Page) ✅

**Mô tả:** Sinh viên có thể xem thời khóa biểu của tất cả các môn học đã đăng ký.

**Đường dẫn:** `/user/schedule`

**API Endpoint:** `GET /api/schedules/student/:studentId`

**Tính năng:**
- Hiển thị lịch học theo tuần
- Thông tin chi tiết mỗi buổi học:
  - Mã môn và tên môn
  - Tín chỉ
  - Thứ trong tuần
  - Giờ học (bắt đầu - kết thúc)
  - Phòng học
  - Giảng viên
- Tổng quan:
  - Tổng số môn học
  - Tổng số buổi học
  - Tổng tín chỉ
- View theo tuần với card cho mỗi ngày
- Bảng chi tiết đầy đủ với phân trang

**Giao diện:**
- 3 cards thống kê ở đầu trang
- Grid view lịch theo từng ngày trong tuần
- Bảng chi tiết với icon trực quan
- Màu sắc phân biệt theo ngày trong tuần
- Responsive design

## Cấu trúc Files

### Backend

#### Services
- **`server/src/services/schedule.service.js`**
  - `getSchedulesByStudent(studentId)`: Lấy lịch học của sinh viên dựa trên các môn đã đăng ký

#### Controllers
- **`server/src/controller/schedule.controller.js`**
  - `getSchedulesByStudent`: Controller xử lý request lấy lịch học sinh viên

#### Routes
- **`server/src/routes/schedule.routes.js`**
  - `GET /student/:studentId`: Route lấy lịch học của sinh viên

### Frontend

#### Pages
- **`client/src/pages/user/GradesPage.jsx`**: Trang xem điểm
- **`client/src/pages/user/SchedulePage.jsx`**: Trang xem lịch học

#### API Requests
- **`client/src/config/ScheduleRequest.jsx`**
  - `requestGetSchedulesByStudent(studentId)`: Gọi API lấy lịch học

#### Routes & Navigation
- **`client/src/routes/index.jsx`**: Định nghĩa route `/user/schedule`
- **`client/src/pages/user/Sidebar.jsx`**: Thêm menu item "Lịch học"
- **`client/src/pages/user/index.jsx`**: Export SchedulePage

## Bug Fixes

### 1. Foreign Key Constraint Error ✅

**Lỗi:** `Cannot add or update a child row: a foreign key constraint fails (schedule.teacherId)`

**Nguyên nhân:** 
- Trong `schedule.service.js`, hàm `createSchedule()` đang tìm `roleTeacher` (role table) và sử dụng `roleTeacher.id` làm `teacherId`
- Điều này sai vì `teacherId` phải là ID của user, không phải ID của role

**Giải pháp:**
```javascript
// ❌ SAI - Code cũ
const roleTeacher = await modelRole.findOne({ where: { name: 'teacher' } });
if (!roleTeacher) {
    throw new NotFoundError('Không tìm thấy giảng viên');
}
const schedule = await scheduleModel.create({
    teacherId: roleTeacher.id,  // ❌ Đang dùng role ID
    ...
});

// ✅ ĐÚNG - Code mới
const teacher = await usersModel.findByPk(teacherId);
if (!teacher) {
    throw new NotFoundError('Không tìm thấy giảng viên');
}
const schedule = await scheduleModel.create({
    teacherId,  // ✅ Dùng user ID
    ...
});
```

## Testing

### Kiểm tra tính năng Xem Điểm:
1. Đăng nhập với tài khoản sinh viên
2. Chuyển đến trang "Bảng điểm"
3. Kiểm tra:
   - GPA hiển thị đúng
   - Danh sách môn học hiển thị đầy đủ
   - Điểm và xếp loại chính xác
   - Tìm kiếm hoạt động

### Kiểm tra tính năng Xem Lịch học:
1. Đăng nhập với tài khoản sinh viên đã đăng ký môn học
2. Chuyển đến trang "Lịch học"
3. Kiểm tra:
   - Lịch theo tuần hiển thị đúng
   - Thông tin buổi học đầy đủ (phòng, giờ, giảng viên)
   - Thống kê đúng (số môn, số buổi, tín chỉ)
   - Bảng chi tiết hiển thị chính xác

## API Endpoints Summary

| Method | Endpoint | Description | Request | Response |
|--------|----------|-------------|---------|----------|
| GET | `/api/studentOpenCourses/score-student/:studentId` | Lấy điểm của sinh viên | `studentId` | Array of grades |
| GET | `/api/schedules/student/:studentId` | Lấy lịch học của sinh viên | `studentId` | Array of schedules |

## Database Relationships

### Schedule - StudentOpenCourses
- Lịch học được lấy dựa trên `openCourseId` từ bảng `studentOpenCourses`
- Một sinh viên có nhiều `studentOpenCourses`
- Mỗi `openCourse` có nhiều `schedule`

### Schedule - OpenCourse - Course
- `Schedule` belongsTo `OpenCourse`
- `OpenCourse` belongsTo `Course`
- Include chain để lấy thông tin course

### Schedule - User (Teacher)
- `Schedule` belongsTo `User` (as teacher)
- Để hiển thị tên giảng viên

## UI/UX Design

### Color Scheme
- Primary: `#a11c2d` (màu chủ đạo của trường)
- Success: `#10B981` (green)
- Warning: `#F59E0B` (orange)
- Info: `#0EA5E9` (blue)
- Danger: `#EF4444` (red)

### Icons (Lucide React)
- `Award`: Điểm, thành tích
- `Calendar`: Lịch học, thời gian
- `Clock`: Giờ học
- `MapPin`: Phòng học
- `User`: Giảng viên
- `BookOpen`: Môn học

### Components (Ant Design)
- `Table`: Hiển thị danh sách
- `Tag`: Label, status
- `Input`: Tìm kiếm
- `Select`: Lọc dữ liệu
- `Spin`: Loading indicator

## Deployment Notes

### Backend
- Đảm bảo database relationships đã được sync đúng
- Kiểm tra foreign keys: `teacherId`, `studentId`, `openCourseId`
- Test API endpoints trước khi deploy frontend

### Frontend
- Build với `npm run build`
- Kiểm tra environment variables (API URL)
- Test responsive trên mobile/tablet

## Future Enhancements

### Xem Điểm
- [ ] Export bảng điểm ra PDF
- [ ] Biểu đồ phân tích điểm theo học kỳ
- [ ] So sánh với điểm trung bình khóa
- [ ] Thông báo khi có điểm mới

### Xem Lịch học
- [ ] Export lịch học ra PDF/iCal
- [ ] Thông báo nhắc nhở trước giờ học
- [ ] Hiển thị lịch dạng calendar view
- [ ] Filter theo ngày/tuần/tháng
- [ ] Đồng bộ với Google Calendar

## Changelog

### Version 1.0.0 (Current)
- ✅ Thêm tính năng xem điểm cho sinh viên
- ✅ Thêm tính năng xem lịch học cho sinh viên
- ✅ Fix bug foreign key constraint trong schedule creation
- ✅ Tạo API endpoint mới cho student schedules
- ✅ Tối ưu UI/UX với gradient, icons, và responsive design

---

*Cập nhật lần cuối: 2025-11-17*

