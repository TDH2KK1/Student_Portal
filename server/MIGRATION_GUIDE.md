# Hướng dẫn xử lý lỗi Foreign Key và Migration Database

## Lỗi hiện tại

Bạn đang gặp lỗi:

```
Cannot add or update a child row: a foreign key constraint fails
```

Lỗi này xảy ra vì có dữ liệu cũ trong database không hợp lệ hoặc không khớp với cấu trúc mới.

---

## Giải pháp

### Cách 1: Dọn dẹp dữ liệu không hợp lệ (KHUYÊN DÙNG)

Cách này sẽ xóa các bản ghi không hợp lệ nhưng **GIỮ LẠI** dữ liệu hợp lệ.

```bash
cd server
npm run db:cleanup
```

Sau đó khởi động lại server:

```bash
npm run dev
```

### Cách 2: Tạo lại toàn bộ database (XÓA HẾT DỮ LIỆU)

⚠️ **CẢNH BÁO:** Cách này sẽ XÓA TOÀN BỘ dữ liệu trong database!

```bash
cd server
npm run db:sync-force
```

Sau đó khởi động lại server:

```bash
npm run dev
```

### Cách 3: Thủ công với MySQL

Nếu hai cách trên không hoạt động, bạn có thể dùng MySQL command line:

1. Đăng nhập vào MySQL:

```bash
mysql -u root -p
```

2. Chọn database:

```sql
USE study;
```

3. Tắt foreign key check:

```sql
SET FOREIGN_KEY_CHECKS = 0;
```

4. Drop các bảng có vấn đề:

```sql
DROP TABLE IF EXISTS classSchedules;
DROP TABLE IF EXISTS studentOpenCourses;
DROP TABLE IF EXISTS openCourses;
DROP TABLE IF EXISTS classes;
DROP TABLE IF EXISTS courses;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS majors;
DROP TABLE IF EXISTS departments;
```

5. Bật lại foreign key check:

```sql
SET FOREIGN_KEY_CHECKS = 1;
```

6. Thoát MySQL:

```sql
EXIT;
```

7. Khởi động lại server để tự động tạo lại các bảng:

```bash
npm run dev
```

---

## Kiểm tra sau khi sửa lỗi

Sau khi xử lý xong, bạn nên thấy:

```
✅ Tất cả các bảng đã được đồng bộ thành công!
```

---

## Cấu trúc mối quan hệ hiện tại

File `src/models/associations.js` đã được tạo với các mối quan hệ:

-   **Department (Khoa)** → Majors, Courses, Users, Classes, OpenCourses
-   **Major (Ngành)** → Courses, Users, OpenCourses
-   **Course (Môn học)** → OpenCourses
-   **User (Teacher/Student)** → Classes, OpenCourses, StudentOpenCourses, ClassSchedules
-   **OpenCourse (Lớp học phần)** → StudentOpenCourses, ClassSchedules

Xem chi tiết tại: `src/models/README_RELATIONSHIPS.md`

---

## Lưu ý quan trọng

1. **Backup dữ liệu:** Trước khi chạy bất kỳ lệnh nào, hãy backup database:

    ```bash
    mysqldump -u root -p study > backup.sql
    ```

2. **Khôi phục từ backup:**

    ```bash
    mysql -u root -p study < backup.sql
    ```

3. **Thứ tự sync:** Các bảng được sync theo thứ tự phụ thuộc để tránh lỗi foreign key.

---

## Các file liên quan

-   `src/models/associations.js` - Định nghĩa mối quan hệ giữa các bảng
-   `src/models/sync.js` - Sync database với alter: true
-   `src/models/syncForce.js` - Sync với force: true (xóa hết dữ liệu)
-   `src/models/cleanupDatabase.js` - Dọn dẹp dữ liệu không hợp lệ
-   `src/models/README_RELATIONSHIPS.md` - Tài liệu chi tiết về mối quan hệ

---

## Liên hệ

Nếu vẫn gặp lỗi, hãy kiểm tra:

1. Kết nối database trong `src/config/connectDB.js`
2. Quyền truy cập MySQL của user
3. Log chi tiết trong terminal








