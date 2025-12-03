# Mối quan hệ giữa các bảng trong hệ thống Quản lý học phần

## Sơ đồ tổng quan

```
Department (Khoa)
    ├── Majors (Ngành học) [1-n]
    ├── Courses (Môn học) [1-n]
    ├── Users (Người dùng) [1-n]
    ├── Classes (Lớp hành chính) [1-n]
    └── OpenCourses (Lớp học phần) [1-n]

Major (Ngành học)
    ├── Courses (Môn học) [1-n]
    ├── Users (Sinh viên) [1-n]
    └── OpenCourses (Lớp học phần) [1-n]

Course (Môn học)
    └── OpenCourses (Lớp học phần) [1-n]

User (Người dùng)
    ├── Classes (Lớp chủ nhiệm) [1-n] - nếu là Giáo viên
    ├── OpenCourses (Lớp giảng dạy) [1-n] - nếu là Giáo viên
    ├── StudentOpenCourses (Môn đã đăng ký) [1-n] - nếu là Sinh viên
    └── ClassSchedules (Lịch giảng dạy) [1-n] - nếu là Giáo viên

OpenCourse (Lớp học phần)
    ├── StudentOpenCourses (Danh sách sinh viên) [1-n]
    └── ClassSchedules (Lịch học) [1-n]
```

## Chi tiết các mối quan hệ

### 1. Department (Khoa)

**Mối quan hệ:**
- `hasMany` Major (một khoa có nhiều ngành)
- `hasMany` Course (một khoa có nhiều môn học)
- `hasMany` User (một khoa có nhiều giáo viên/sinh viên)
- `hasMany` Class (một khoa có nhiều lớp hành chính)
- `hasMany` OpenCourse (một khoa mở nhiều lớp học phần)

**Foreign Keys:**
- `departmentId` trong bảng: majors, courses, users, openCourses
- `facultyId` trong bảng: classes

---

### 2. Major (Ngành học)

**Mối quan hệ:**
- `belongsTo` Department (một ngành thuộc một khoa)
- `hasMany` Course (một ngành có nhiều môn học)
- `hasMany` User (một ngành có nhiều sinh viên)
- `hasMany` OpenCourse (một ngành có nhiều lớp học phần)

**Foreign Keys:**
- Có: `departmentId` → departments
- Được tham chiếu bởi: `majorId` trong users, courses, openCourses

---

### 3. Course (Môn học)

**Mối quan hệ:**
- `belongsTo` Department (một môn học thuộc một khoa)
- `belongsTo` Major (một môn học thuộc một ngành)
- `hasMany` OpenCourse (một môn học có nhiều lần mở - nhiều kỳ/năm khác nhau)

**Foreign Keys:**
- Có: `departmentId` → departments, `majorId` → majors
- Được tham chiếu bởi: `courseId` trong openCourses

**Ví dụ:** Môn "Lập trình Web" (Course) có thể được mở nhiều lần (OpenCourse) ở các kỳ khác nhau.

---

### 4. User (Người dùng)

**Vai trò:** admin, teacher (giáo viên), user (sinh viên)

**Mối quan hệ:**
- `belongsTo` Department (một user thuộc một khoa)
- `belongsTo` Major (một sinh viên thuộc một ngành - teacher/admin có thể null)

**Với vai trò Teacher:**
- `hasMany` Class as `managedClasses` (giáo viên chủ nhiệm nhiều lớp hành chính)
- `hasMany` OpenCourse as `teachingCourses` (giáo viên giảng dạy nhiều lớp học phần)
- `hasMany` ClassSchedules as `schedules` (giáo viên có nhiều lịch dạy)

**Với vai trò Student:**
- `hasMany` StudentOpenCourses as `registeredCourses` (sinh viên đăng ký nhiều môn)

**Foreign Keys:**
- Có: `departmentId` → departments, `majorId` → majors
- Được tham chiếu bởi: `teacherId` trong classes, openCourses, classSchedules
- Được tham chiếu bởi: `studentId` trong studentOpenCourses

---

### 5. Class (Lớp hành chính)

**Mối quan hệ:**
- `belongsTo` Department as `faculty` (một lớp thuộc một khoa)
- `belongsTo` User as `teacher` (một lớp có một giáo viên chủ nhiệm)

**Foreign Keys:**
- Có: `facultyId` → departments, `teacherId` → users

**Ví dụ:** Lớp "CNTT K65" thuộc khoa CNTT và có giáo viên chủ nhiệm.

---

### 6. OpenCourse (Lớp học phần)

**Giải thích:** Là một lần mở của một môn học cụ thể (ví dụ: Lập trình Web - Kỳ 1 - Năm 2024)

**Mối quan hệ:**
- `belongsTo` Course (một lớp học phần của một môn học)
- `belongsTo` Department (thuộc một khoa)
- `belongsTo` Major (thuộc một ngành)
- `belongsTo` User as `teacher` (được giảng dạy bởi một giáo viên)
- `hasMany` StudentOpenCourses (có nhiều sinh viên đăng ký)
- `hasMany` ClassSchedules (có nhiều buổi học theo lịch)

**Foreign Keys:**
- Có: `courseId` → courses, `departmentId` → departments, `majorId` → majors, `teacherId` → users
- Được tham chiếu bởi: `openCourseId` trong studentOpenCourses, classSchedules

**Thuộc tính đặc biệt:**
- `semester`: Kỳ học
- `maxStudents`: Số lượng sinh viên tối đa
- `startDate`, `endDate`: Thời gian bắt đầu và kết thúc
- `schedule`: Lịch học
- `status`: Trạng thái (active/inactive)

---

### 7. StudentOpenCourses (Đăng ký môn học)

**Giải thích:** Bảng trung gian lưu thông tin đăng ký môn của sinh viên

**Mối quan hệ:**
- `belongsTo` User as `student` (một đăng ký của một sinh viên)
- `belongsTo` OpenCourse (đăng ký vào một lớp học phần)

**Foreign Keys:**
- Có: `studentId` → users, `openCourseId` → openCourses

**Thuộc tính đặc biệt:**
- `status`: Trạng thái (active/registered)
- `score`: Điểm số (có thể null nếu chưa có điểm)

**Ví dụ:** Sinh viên "Nguyễn Văn A" đăng ký môn "Lập trình Web - Kỳ 1/2024" và có điểm 8.5

---

### 8. ClassSchedules (Lịch học)

**Giải thích:** Lưu thông tin chi tiết lịch học của từng lớp học phần

**Mối quan hệ:**
- `belongsTo` OpenCourse (một lịch học thuộc một lớp học phần)
- `belongsTo` User as `teacher` (được giảng dạy bởi một giáo viên)

**Foreign Keys:**
- Có: `openCourseId` → openCourses, `teacherId` → users

**Thuộc tính đặc biệt:**
- `room`: Phòng học
- `dayOfWeek`: Thứ trong tuần (Thứ 2 - Chủ nhật)
- `startTime`, `endTime`: Giờ bắt đầu và kết thúc
- `startDate`, `endDate`: Ngày bắt đầu và kết thúc
- `status`: Trạng thái (active/inactive/cancelled)

**Ví dụ:** Lớp "Lập trình Web - Kỳ 1/2024" học vào Thứ 2, 7:00-9:00, phòng 301

---

## Quy tắc CASCADE

- **CASCADE**: Khi xóa bản ghi cha, tự động xóa các bản ghi con
  - Department → Majors, Courses, Classes, OpenCourses
  - Major → Courses, OpenCourses
  - Course → OpenCourses
  - User (Student) → StudentOpenCourses
  - OpenCourse → StudentOpenCourses, ClassSchedules

- **SET NULL**: Khi xóa bản ghi cha, set giá trị foreign key của con thành NULL
  - Department → Users
  - Major → Users

- **RESTRICT**: Không cho phép xóa nếu còn bản ghi con tham chiếu
  - User (Teacher) → Classes, OpenCourses, ClassSchedules

---

## Cách sử dụng trong code

### Ví dụ 1: Lấy thông tin lớp học phần kèm giáo viên và môn học

```javascript
const openCourse = await OpenCourse.findOne({
    where: { id: openCourseId },
    include: [
        {
            model: Course,
            as: 'course',
            attributes: ['courseName', 'courseCode', 'credit']
        },
        {
            model: User,
            as: 'teacher',
            attributes: ['fullName', 'email']
        },
        {
            model: Department,
            as: 'department',
            attributes: ['departmentName']
        },
        {
            model: Major,
            as: 'major',
            attributes: ['majorName']
        }
    ]
});
```

### Ví dụ 2: Lấy danh sách sinh viên trong một lớp học phần

```javascript
const students = await StudentOpenCourses.findAll({
    where: { openCourseId },
    include: [
        {
            model: User,
            as: 'student',
            attributes: ['fullName', 'email', 'phone']
        }
    ]
});
```

### Ví dụ 3: Lấy lịch học của một lớp học phần

```javascript
const schedules = await ClassSchedules.findAll({
    where: { openCourseId },
    include: [
        {
            model: User,
            as: 'teacher',
            attributes: ['fullName']
        }
    ],
    order: [['dayOfWeek', 'ASC'], ['startTime', 'ASC']]
});
```

### Ví dụ 4: Lấy tất cả môn học của một sinh viên

```javascript
const registeredCourses = await StudentOpenCourses.findAll({
    where: { studentId },
    include: [
        {
            model: OpenCourse,
            as: 'openCourse',
            include: [
                {
                    model: Course,
                    as: 'course',
                    attributes: ['courseName', 'courseCode', 'credit']
                },
                {
                    model: User,
                    as: 'teacher',
                    attributes: ['fullName']
                }
            ]
        }
    ]
});
```

### Ví dụ 5: Lấy tất cả lớp mà giáo viên đang dạy

```javascript
const teachingCourses = await OpenCourse.findAll({
    where: { teacherId },
    include: [
        {
            model: Course,
            as: 'course',
            attributes: ['courseName', 'courseCode']
        },
        {
            model: StudentOpenCourses,
            as: 'students',
            attributes: ['id'],
            separate: true
        }
    ]
});
```

---

## Lưu ý quan trọng

1. **Thứ tự sync:** Luôn sync bảng cha trước bảng con để tránh lỗi foreign key
2. **Xóa dữ liệu:** Cẩn thận với CASCADE, có thể xóa nhiều dữ liệu liên quan
3. **Performance:** Sử dụng `include` hợp lý, tránh N+1 query problem
4. **Aliases:** Sử dụng `as` để đặt tên rõ ràng cho các quan hệ (ví dụ: teacher, student, faculty)


















