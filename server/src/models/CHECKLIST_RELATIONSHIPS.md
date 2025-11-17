# ✅ CHECKLIST QUAN HỆ DATABASE - KIỂM TRA ĐẦY ĐỦ

## 📊 BẢNG 1: **roles**
### Foreign Keys trong bảng:
- ❌ Không có (bảng độc lập)

### Quan hệ với bảng khác:
- ✅ roles (1) → users (n) qua `users.roleId`

---

## 📊 BẢNG 2: **departments**
### Foreign Keys trong bảng:
- ❌ Không có (bảng độc lập)

### Quan hệ với bảng khác:
- ✅ departments (1) → majors (n) qua `majors.departmentId`
- ✅ departments (1) → courses (n) qua `courses.departmentId`
- ✅ departments (1) → users (n) qua `users.departmentId`
- ✅ departments (1) → classes (n) qua `classes.facultyId`
- ✅ departments (1) → openCourses (n) qua `openCourses.departmentId`

---

## 📊 BẢNG 3: **majors**
### Foreign Keys trong bảng:
- ✅ `departmentId` → departments.id

### Quan hệ với bảng khác:
- ✅ majors (1) → courses (n) qua `courses.majorId`
- ✅ majors (1) → users (n) qua `users.majorId`
- ✅ majors (1) → openCourses (n) qua `openCourses.majorId`

---

## 📊 BẢNG 4: **courses**
### Foreign Keys trong bảng:
- ✅ `departmentId` → departments.id
- ✅ `majorId` → majors.id

### Quan hệ với bảng khác:
- ✅ courses (1) → openCourses (n) qua `openCourses.courseId`

---

## 📊 BẢNG 5: **users**
### Foreign Keys trong bảng:
- ✅ `roleId` → roles.id
- ✅ `departmentId` → departments.id (nullable)
- ✅ `majorId` → majors.id (nullable)
- ✅ `classId` → classes.id (nullable, constraints: false)

### Quan hệ với bảng khác:
- ✅ users (Teacher) (1) → classes (n) qua `classes.teacherId` (constraints: false)
- ✅ users (Teacher) (1) → openCourses (n) qua `openCourses.teacherId`
- ✅ users (Student) (1) → studentOpenCourses (n) qua `studentOpenCourses.studentId`
- ✅ users (Teacher) (1) → classSchedules (n) qua `classSchedules.teacherId`
- ✅ users (Teacher) (1) → schedule (n) qua `schedule.teacherId`
- ✅ users (1) → apiKeys (n) qua `apiKeys.userId`

---

## 📊 BẢNG 6: **classes**
### Foreign Keys trong bảng:
- ✅ `facultyId` → departments.id
- ✅ `teacherId` → users.id (constraints: false)

### Quan hệ với bảng khác:
- ✅ classes (1) → users (n) qua `users.classId` (constraints: false)

---

## 📊 BẢNG 7: **openCourses**
### Foreign Keys trong bảng:
- ✅ `courseId` → courses.id
- ✅ `departmentId` → departments.id
- ✅ `majorId` → majors.id
- ✅ `teacherId` → users.id

### Quan hệ với bảng khác:
- ✅ openCourses (1) → studentOpenCourses (n) qua `studentOpenCourses.openCourseId`
- ✅ openCourses (1) → classSchedules (n) qua `classSchedules.openCourseId`
- ✅ openCourses (1) → schedule (n) qua `schedule.openCourseId`

---

## 📊 BẢNG 8: **studentOpenCourses**
### Foreign Keys trong bảng:
- ✅ `studentId` → users.id
- ✅ `openCourseId` → openCourses.id

### Quan hệ với bảng khác:
- ❌ Không có (bảng junction/trung gian)

---

## 📊 BẢNG 9: **classSchedules** (bảng cũ)
### Foreign Keys trong bảng:
- ✅ `openCourseId` → openCourses.id
- ✅ `teacherId` → users.id

### Quan hệ với bảng khác:
- ❌ Không có

---

## 📊 BẢNG 10: **schedule** (bảng mới)
### Foreign Keys trong bảng:
- ✅ `openCourseId` → openCourses.id
- ✅ `teacherId` → users.id

### Quan hệ với bảng khác:
- ❌ Không có

---

## 📊 BẢNG 11: **apiKeys**
### Foreign Keys trong bảng:
- ✅ `userId` → users.id

### Quan hệ với bảng khác:
- ❌ Không có

---

## 📋 TỔNG HỢP TẤT CẢ FOREIGN KEYS

| STT | Bảng                | FK Column      | Tham chiếu đến        | Constraints | onDelete  | Status |
|-----|---------------------|----------------|-----------------------|-------------|-----------|--------|
| 1   | users               | roleId         | roles.id              | ✅ true     | RESTRICT  | ✅     |
| 2   | users               | departmentId   | departments.id        | ✅ true     | SET NULL  | ✅     |
| 3   | users               | majorId        | majors.id             | ✅ true     | SET NULL  | ✅     |
| 4   | users               | classId        | classes.id            | ⚠️ false    | SET NULL  | ✅     |
| 5   | majors              | departmentId   | departments.id        | ✅ true     | CASCADE   | ✅     |
| 6   | courses             | departmentId   | departments.id        | ✅ true     | CASCADE   | ✅     |
| 7   | courses             | majorId        | majors.id             | ✅ true     | CASCADE   | ✅     |
| 8   | classes             | facultyId      | departments.id        | ✅ true     | CASCADE   | ✅     |
| 9   | classes             | teacherId      | users.id              | ⚠️ false    | RESTRICT  | ✅     |
| 10  | openCourses         | courseId       | courses.id            | ✅ true     | CASCADE   | ✅     |
| 11  | openCourses         | departmentId   | departments.id        | ✅ true     | CASCADE   | ✅     |
| 12  | openCourses         | majorId        | majors.id             | ✅ true     | CASCADE   | ✅     |
| 13  | openCourses         | teacherId      | users.id              | ✅ true     | RESTRICT  | ✅     |
| 14  | studentOpenCourses  | studentId      | users.id              | ✅ true     | CASCADE   | ✅     |
| 15  | studentOpenCourses  | openCourseId   | openCourses.id        | ✅ true     | CASCADE   | ✅     |
| 16  | classSchedules      | openCourseId   | openCourses.id        | ✅ true     | CASCADE   | ✅     |
| 17  | classSchedules      | teacherId      | users.id              | ✅ true     | RESTRICT  | ✅     |
| 18  | schedule            | openCourseId   | openCourses.id        | ✅ true     | CASCADE   | ✅     |
| 19  | schedule            | teacherId      | users.id              | ✅ true     | RESTRICT  | ✅     |
| 20  | apiKeys             | userId         | users.id              | ✅ true     | CASCADE   | ✅     |

**TỔNG CỘNG: 20 Foreign Keys - TẤT CẢ ĐÃ ĐƯỢC ĐỊNH NGHĨA! ✅**

---

## 🔍 KIỂM TRA ASSOCIATIONS.JS

### Đã định nghĩa đủ CẢ HAI PHÍA của mỗi quan hệ:

| Quan hệ                           | hasMany/hasOne | belongsTo | Status |
|-----------------------------------|----------------|-----------|--------|
| Role ↔ Users                      | ✅             | ✅        | ✅     |
| Department ↔ Majors               | ✅             | ✅        | ✅     |
| Department ↔ Courses              | ✅             | ✅        | ✅     |
| Department ↔ Users                | ✅             | ✅        | ✅     |
| Department ↔ Classes              | ✅             | ✅        | ✅     |
| Department ↔ OpenCourses          | ✅             | ✅        | ✅     |
| Major ↔ Courses                   | ✅             | ✅        | ✅     |
| Major ↔ Users                     | ✅             | ✅        | ✅     |
| Major ↔ OpenCourses               | ✅             | ✅        | ✅     |
| Course ↔ OpenCourses              | ✅             | ✅        | ✅     |
| User ↔ Classes (teacher)          | ✅             | ✅        | ✅     |
| User ↔ Classes (student)          | ✅             | ✅        | ✅     |
| User ↔ OpenCourses                | ✅             | ✅        | ✅     |
| User ↔ StudentOpenCourses         | ✅             | ✅        | ✅     |
| User ↔ ClassSchedules             | ✅             | ✅        | ✅     |
| User ↔ Schedule                   | ✅             | ✅        | ✅     |
| User ↔ ApiKeys                    | ✅             | ✅        | ✅     |
| OpenCourse ↔ StudentOpenCourses   | ✅             | ✅        | ✅     |
| OpenCourse ↔ ClassSchedules       | ✅             | ✅        | ✅     |
| OpenCourse ↔ Schedule             | ✅             | ✅        | ✅     |

**TỔNG CỘNG: 20 quan hệ - TẤT CẢ ĐÃ ĐỊNH NGHĨA ĐỦ 2 PHÍA! ✅**

---

## ✅ KẾT LUẬN

### ✅ **TẤT CẢ QUAN HỆ ĐÃ ĐƯỢC ĐỊNH NGHĨA ĐẦY ĐỦ!**

#### Đã hoàn thành:
- ✅ 11 bảng (models)
- ✅ 20 foreign keys
- ✅ 20 quan hệ (40 định nghĩa - mỗi quan hệ có 2 phía)
- ✅ Xử lý circular dependency (User ↔ Class)
- ✅ Export đầy đủ trong associations.js

#### Thứ tự sync trong sync.js:
```
1. Role, Department (độc lập)
2. Major, Course (phụ thuộc Department)
3. User, Class (circular dependency - constraints: false)
4. OpenCourse (phụ thuộc Course, User, Department, Major)
5. StudentOpenCourses, ClassSchedules, Schedule (phụ thuộc OpenCourse, User)
6. ApiKeys (phụ thuộc User)
7. Load associations
```

---

## 🔧 CÁCH KIỂM TRA TRONG DATABASE

```sql
-- 1. Kiểm tra tất cả foreign keys
SELECT 
    TABLE_NAME,
    COLUMN_NAME,
    CONSTRAINT_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM
    INFORMATION_SCHEMA.KEY_COLUMN_USAGE
WHERE
    REFERENCED_TABLE_SCHEMA = DATABASE()
    AND REFERENCED_TABLE_NAME IS NOT NULL
ORDER BY TABLE_NAME, COLUMN_NAME;

-- 2. Đếm số foreign keys
SELECT COUNT(*) as total_foreign_keys
FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE
WHERE REFERENCED_TABLE_SCHEMA = DATABASE()
    AND REFERENCED_TABLE_NAME IS NOT NULL;
-- Kết quả mong đợi: 20 (hoặc 18 nếu không tính 2 circular constraints)

-- 3. Kiểm tra từng bảng
SELECT 
    c.TABLE_NAME,
    c.COLUMN_NAME,
    c.DATA_TYPE,
    k.REFERENCED_TABLE_NAME,
    k.REFERENCED_COLUMN_NAME
FROM INFORMATION_SCHEMA.COLUMNS c
LEFT JOIN INFORMATION_SCHEMA.KEY_COLUMN_USAGE k
    ON c.TABLE_SCHEMA = k.TABLE_SCHEMA
    AND c.TABLE_NAME = k.TABLE_NAME
    AND c.COLUMN_NAME = k.COLUMN_NAME
    AND k.REFERENCED_TABLE_NAME IS NOT NULL
WHERE c.TABLE_SCHEMA = DATABASE()
ORDER BY c.TABLE_NAME, c.ORDINAL_POSITION;
```

---

**Cập nhật:** 2025-01-14  
**Trạng thái:** ✅ HOÀN THÀNH - TẤT CẢ QUAN HỆ ĐÃ ĐƯỢC ĐỊNH NGHĨA ĐẦY ĐỦ



