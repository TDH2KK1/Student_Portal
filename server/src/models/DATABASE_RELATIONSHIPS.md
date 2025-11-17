# 📊 SƠ ĐỒ QUAN HỆ DATABASE - HỆ THỐNG QUẢN LÝ HỌC PHẦN

## 🗂️ DANH SÁCH CÁC BẢNG

1. **roles** - Vai trò (admin, user, teacher)
2. **departments** - Khoa
3. **majors** - Ngành học
4. **courses** - Môn học
5. **users** - Người dùng (sinh viên, giảng viên, admin)
6. **classes** - Lớp học
7. **openCourses** - Học phần mở (lớp môn học cụ thể)
8. **studentOpenCourses** - Đăng ký học phần của sinh viên
9. **classSchedules** - Lịch học (bảng cũ)
10. **schedule** - Lịch học (bảng mới)
11. **apiKeys** - API Keys của người dùng

---

## 🔗 CHI TIẾT CÁC QUAN HỆ

### 1️⃣ **ROLE (Vai trò)**

#### Quan hệ:
- **Role (1) → Users (n)** 
  - Foreign Key: `users.roleId` → `roles.id`
  - onDelete: `RESTRICT` (Không cho xóa role nếu còn user)

---

### 2️⃣ **DEPARTMENT (Khoa)**

#### Quan hệ:
1. **Department (1) → Majors (n)**
   - Foreign Key: `majors.departmentId` → `departments.id`
   - onDelete: `CASCADE`

2. **Department (1) → Courses (n)**
   - Foreign Key: `courses.departmentId` → `departments.id`
   - onDelete: `CASCADE`

3. **Department (1) → Users (n)**
   - Foreign Key: `users.departmentId` → `departments.id`
   - onDelete: `SET NULL`

4. **Department (1) → Classes (n)** (qua `facultyId`)
   - Foreign Key: `classes.facultyId` → `departments.id`
   - onDelete: `CASCADE`

5. **Department (1) → OpenCourses (n)**
   - Foreign Key: `openCourses.departmentId` → `departments.id`
   - onDelete: `CASCADE`

---

### 3️⃣ **MAJOR (Ngành học)**

#### Quan hệ:
1. **Major (1) → Courses (n)**
   - Foreign Key: `courses.majorId` → `majors.id`
   - onDelete: `CASCADE`

2. **Major (1) → Users (n)**
   - Foreign Key: `users.majorId` → `majors.id`
   - onDelete: `SET NULL`

3. **Major (1) → OpenCourses (n)**
   - Foreign Key: `openCourses.majorId` → `majors.id`
   - onDelete: `CASCADE`

---

### 4️⃣ **COURSE (Môn học)**

#### Quan hệ:
1. **Course (1) → OpenCourses (n)**
   - Foreign Key: `openCourses.courseId` → `courses.id`
   - onDelete: `CASCADE`

---

### 5️⃣ **USER (Người dùng)**

#### ⚠️ Quan hệ đặc biệt (Circular Dependency):

**A. User ↔ Class (Circular)**
- **User (Teacher) (1) → Classes (n)** - Giáo viên chủ nhiệm
  - Foreign Key: `classes.teacherId` → `users.id`
  - onDelete: `RESTRICT`
  - ⚠️ `constraints: false` (để tránh circular dependency)

- **Class (1) → Users (n)** - Sinh viên thuộc lớp
  - Foreign Key: `users.classId` → `classes.id`
  - onDelete: `SET NULL`
  - ⚠️ `constraints: false` (để tránh circular dependency)

#### Quan hệ khác:

1. **User (Teacher) (1) → OpenCourses (n)** - Giáo viên giảng dạy
   - Foreign Key: `openCourses.teacherId` → `users.id`
   - onDelete: `RESTRICT`

2. **User (Student) (1) → StudentOpenCourses (n)** - Sinh viên đăng ký học phần
   - Foreign Key: `studentOpenCourses.studentId` → `users.id`
   - onDelete: `CASCADE`

3. **User (Teacher) (1) → ClassSchedules (n)** - Giảng viên dạy theo lịch
   - Foreign Key: `classSchedules.teacherId` → `users.id`
   - onDelete: `RESTRICT`

4. **User (Teacher) (1) → Schedule (n)** - Giảng viên dạy theo lịch (bảng mới)
   - Foreign Key: `schedule.teacherId` → `users.id`
   - onDelete: `RESTRICT`

5. **User (1) → ApiKeys (n)**
   - Foreign Key: `apiKeys.userId` → `users.id`
   - onDelete: `CASCADE`

---

### 6️⃣ **OPENCOURSE (Học phần mở)**

#### Quan hệ:
1. **OpenCourse (1) → StudentOpenCourses (n)**
   - Foreign Key: `studentOpenCourses.openCourseId` → `openCourses.id`
   - onDelete: `CASCADE`

2. **OpenCourse (1) → ClassSchedules (n)**
   - Foreign Key: `classSchedules.openCourseId` → `openCourses.id`
   - onDelete: `CASCADE`

3. **OpenCourse (1) → Schedule (n)** (bảng mới)
   - Foreign Key: `schedule.openCourseId` → `openCourses.id`
   - onDelete: `CASCADE`

---

## 📋 BẢNG TỔNG HỢP CÁC FOREIGN KEYS

| Bảng                 | Foreign Key Field | Tham chiếu đến    | onDelete   | Constraints |
|----------------------|-------------------|-------------------|------------|-------------|
| users                | roleId            | roles.id          | RESTRICT   | true        |
| users                | departmentId      | departments.id    | SET NULL   | true        |
| users                | majorId           | majors.id         | SET NULL   | true        |
| users                | classId           | classes.id        | SET NULL   | **false**   |
| majors               | departmentId      | departments.id    | CASCADE    | true        |
| courses              | departmentId      | departments.id    | CASCADE    | true        |
| courses              | majorId           | majors.id         | CASCADE    | true        |
| classes              | facultyId         | departments.id    | CASCADE    | true        |
| classes              | teacherId         | users.id          | RESTRICT   | **false**   |
| openCourses          | courseId          | courses.id        | CASCADE    | true        |
| openCourses          | departmentId      | departments.id    | CASCADE    | true        |
| openCourses          | majorId           | majors.id         | CASCADE    | true        |
| openCourses          | teacherId         | users.id          | RESTRICT   | true        |
| studentOpenCourses   | studentId         | users.id          | CASCADE    | true        |
| studentOpenCourses   | openCourseId      | openCourses.id    | CASCADE    | true        |
| classSchedules       | openCourseId      | openCourses.id    | CASCADE    | true        |
| classSchedules       | teacherId         | users.id          | RESTRICT   | true        |
| schedule             | openCourseId      | openCourses.id    | CASCADE    | true        |
| schedule             | teacherId         | users.id          | RESTRICT   | true        |
| apiKeys              | userId            | users.id          | CASCADE    | true        |

> **⚠️ Lưu ý:** `constraints: false` chỉ áp dụng cho quan hệ giữa `users` và `classes` để tránh circular dependency trong Sequelize. Tuy nhiên, ràng buộc vẫn tồn tại ở cấp logic ứng dụng.

---

## 🔄 LƯU ĐỒ QUAN HỆ CHÍNH

```
roles (1) ──────→ (n) users
                      ↓
                      ├──→ (n) apiKeys
                      ├──→ (n) studentOpenCourses
                      ├──→ (n) classSchedules
                      ├──→ (n) schedule
                      │
departments (1) ──────┼──→ (n) majors
    ↓                 ├──→ (n) courses
    ├──→ (n) users    ├──→ (n) openCourses
    ├──→ (n) classes  │
    ├──→ (n) courses  │
    └──→ (n) openCourses
                      │
majors (1) ───────────┼──→ (n) courses
    ↓                 ├──→ (n) users
    └──→ (n) openCourses
                      │
courses (1) ───────────→ (n) openCourses
                           ↓
                           ├──→ (n) studentOpenCourses
                           ├──→ (n) classSchedules
                           └──→ (n) schedule

⚠️ CIRCULAR DEPENDENCY:
users.teacherId ←──→ classes.id
classes.teacherId ←──→ users.classId
```

---

## 💾 HƯỚNG DẪN EXPORT/IMPORT CHO MYSQL WORKBENCH

### Export Schema:
1. Mở MySQL Workbench
2. Chọn **Server** → **Data Export**
3. Chọn database của bạn
4. Chọn option **Export to Self-Contained File**
5. Check **Include Create Schema**
6. Bỏ check **Dump Stored Procedures** (nếu không cần)
7. Click **Start Export**

### Tạo lại Database từ Sequelize:
```bash
# Uncomment dòng sau trong sync.js (CHỈ CHẠY 1 LẦN)
await dropAllTables();

# Khởi động lại server
npm run dev
```

### Sequelize sẽ tự động tạo:
✅ Tất cả các bảng theo đúng thứ tự  
✅ Các foreign keys (trừ circular constraints)  
✅ Indexes tự động  
✅ Timestamps (createdAt, updatedAt)  

---

## 📝 GHI CHÚ QUAN TRỌNG

1. **Circular Dependency**: Quan hệ giữa `users` và `classes` được xử lý bằng `constraints: false` trong Sequelize, nhưng vẫn cần đảm bảo logic đúng khi insert/update.

2. **OnDelete Behaviors**:
   - `CASCADE`: Xóa cha → xóa con
   - `SET NULL`: Xóa cha → set null cho con
   - `RESTRICT`: Không cho xóa cha nếu còn con

3. **Thứ tự Sync** (trong `sync.js`):
   - Bước 1: `roles`, `departments` (độc lập)
   - Bước 2: `majors`, `courses` (phụ thuộc departments)
   - Bước 3: `users`, `classes` (circular dependency)
   - Bước 4: `openCourses`, `studentOpenCourses`, `classSchedules`, `schedule`
   - Bước 5: `apiKeys`
   - Bước 6: Load associations

4. **Export Models**: Tất cả models đã được export trong `associations.js` để sử dụng trong toàn bộ dự án.

---

## 🔍 KIỂM TRA QUAN HỆ TRONG MYSQL

```sql
-- Xem tất cả foreign keys
SELECT 
    TABLE_NAME,
    COLUMN_NAME,
    CONSTRAINT_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM
    INFORMATION_SCHEMA.KEY_COLUMN_USAGE
WHERE
    REFERENCED_TABLE_SCHEMA = 'your_database_name'
    AND REFERENCED_TABLE_NAME IS NOT NULL;

-- Xem cấu trúc bảng
DESCRIBE table_name;

-- Xem indexes
SHOW INDEX FROM table_name;
```

---

**Cập nhật lần cuối:** 2025-01-14  
**Phiên bản:** 2.0 - Đã thêm bảng `roles` và cập nhật theo sơ đồ database



