# 📅 Trang Quản Lý Lịch Học - Hướng Dẫn Sử Dụng

## 📋 Tổng quan

Trang **Quản lý lịch học** cho phép admin quản lý toàn bộ lịch học của các học phần trong trường. Hệ thống hỗ trợ 2 chế độ xem:

-   **Bảng chi tiết** (Table View): Hiển thị tất cả lịch học dạng bảng
-   **Xem theo tuần** (Calendar View): Hiển thị lịch học theo từng thứ trong tuần

## 🎯 Tính năng chính

### 1. **Thống kê tổng quan**

-   ✅ Tổng số lịch học
-   ✅ Số lịch đang hoạt động
-   ✅ Số phòng học đã sử dụng
-   ✅ Số giảng viên đang giảng dạy

### 2. **Quản lý lịch học**

-   ✅ Thêm lịch học mới
-   ✅ Chỉnh sửa lịch học
-   ✅ Xóa lịch học
-   ✅ Tìm kiếm lịch học
-   ✅ Lọc theo thứ trong tuần
-   ✅ Lọc theo trạng thái

### 3. **Hai chế độ hiển thị**

#### **Bảng chi tiết** (Table View)

-   Hiển thị tất cả thông tin chi tiết
-   Phân trang
-   Sắp xếp theo cột
-   Thao tác nhanh (Sửa/Xóa)

#### **Xem theo tuần** (Calendar View)

-   Hiển thị lịch theo 7 ngày trong tuần
-   Mỗi thứ có màu riêng
-   Click vào lịch để chỉnh sửa
-   Dễ dàng nhìn tổng quan

## 🗂️ Cấu trúc dữ liệu

### Model Schedule

```javascript
{
    id: UUID,
    openCourseId: UUID,          // ID học phần mở
    teacherId: UUID,              // ID giảng viên
    room: STRING,                 // Phòng học (VD: P.301)
    dayOfWeek: ENUM,              // Thứ 2 -> Chủ nhật
    startTime: TIME,              // Giờ bắt đầu (HH:mm:ss)
    endTime: TIME,                // Giờ kết thúc (HH:mm:ss)
    startDate: DATE,              // Ngày bắt đầu học
    endDate: DATE,                // Ngày kết thúc học
    status: ENUM                  // active | inactive | cancelled
}
```

### Trạng thái (Status)

-   **active** (Đang hoạt động): Lịch học đang diễn ra bình thường
-   **inactive** (Tạm dừng): Lịch học tạm dừng
-   **cancelled** (Đã hủy): Lịch học đã bị hủy

### Thứ trong tuần (Day of Week)

-   Thứ 2 (Màu xanh dương - #3B82F6)
-   Thứ 3 (Màu tím - #8B5CF6)
-   Thứ 4 (Màu xanh lá - #10B981)
-   Thứ 5 (Màu cam - #F59E0B)
-   Thứ 6 (Màu đỏ - #EF4444)
-   Thứ 7 (Màu hồng - #EC4899)
-   Chủ nhật (Màu indigo - #6366F1)

## 🔧 API Endpoints

### GET /schedules

Lấy tất cả lịch học

```javascript
const schedules = await requestGetSchedules();
```

### GET /schedules/:id

Lấy lịch học theo ID

```javascript
const schedule = await requestGetScheduleById(scheduleId);
```

### GET /schedules/teacher/:teacherId

Lấy lịch học của một giảng viên

```javascript
const schedules = await requestGetSchedulesByTeacher(teacherId);
```

### GET /schedules/open-course/:openCourseId

Lấy lịch học của một học phần mở

```javascript
const schedules = await requestGetSchedulesByOpenCourse(openCourseId);
```

### POST /schedules

Tạo lịch học mới

```javascript
const newSchedule = await requestCreateSchedule({
    openCourseId: 'uuid',
    teacherId: 'uuid',
    room: 'P.301',
    dayOfWeek: 'Thứ 2',
    startTime: '07:30:00',
    endTime: '10:00:00',
    startDate: '2024-01-15',
    endDate: '2024-05-15',
    status: 'active',
});
```

### PUT /schedules/:id

Cập nhật lịch học

```javascript
const updated = await requestUpdateSchedule(scheduleId, {
    room: 'P.302',
    status: 'inactive',
});
```

### DELETE /schedules/:id

Xóa lịch học

```javascript
await requestDeleteSchedule(scheduleId);
```

### POST /schedules/bulk

Tạo nhiều lịch học cùng lúc

```javascript
const schedules = await requestBulkCreateSchedules([
    { openCourseId: "...", teacherId: "...", ... },
    { openCourseId: "...", teacherId: "...", ... }
]);
```

## 📝 Hướng dẫn sử dụng

### Thêm lịch học mới

1. Click nút **"Thêm lịch học"** (màu đỏ)
2. Chọn **Học phần** từ dropdown
3. Chọn **Giảng viên**
4. Chọn **Thứ** trong tuần
5. Nhập **Phòng học** (VD: P.301)
6. Chọn **Giờ học** (từ - đến)
7. Chọn **Thời gian học** (ngày bắt đầu - ngày kết thúc)
8. Chọn **Trạng thái** (mặc định: Đang hoạt động)
9. Click **"Thêm"**

### Chỉnh sửa lịch học

#### Từ Table View:

-   Click icon **bút chì (✏️)** ở cột Thao tác

#### Từ Calendar View:

-   Click vào **card lịch học** muốn chỉnh sửa

### Xóa lịch học

1. Click icon **thùng rác (🗑️)** ở cột Thao tác
2. Xác nhận xóa trong popup

### Tìm kiếm và lọc

#### Tìm kiếm:

-   Nhập tên học phần, giảng viên, hoặc phòng vào ô tìm kiếm

#### Lọc theo thứ:

-   Chọn thứ từ dropdown "Tất cả thứ"

#### Lọc theo trạng thái:

-   Chọn trạng thái từ dropdown "Tất cả trạng thái"

### Chuyển đổi chế độ xem

-   Click tab **"Bảng chi tiết"** để xem dạng bảng
-   Click tab **"Xem theo tuần"** để xem dạng lịch tuần

## 🎨 Màu sắc và UI

### Màu chủ đạo

-   Primary: `#a11c2d` (Đỏ trường học)
-   Gradient: `linear-gradient(135deg, #a11c2d 0%, #f05a6b 100%)`

### Màu trạng thái

-   **active**: Xanh lá (#10B981)
-   **inactive**: Cam (#F59E0B)
-   **cancelled**: Đỏ (#EF4444)

### Màu thứ trong tuần

Mỗi thứ có màu riêng để dễ phân biệt trong Calendar View

## 💡 Lưu ý quan trọng

1. **Dữ liệu hiện tại**: Trang đang sử dụng dữ liệu mock. Cần kết nối với API backend thực tế.

2. **Validation**:

    - Tất cả trường đều bắt buộc khi thêm/sửa
    - Giờ kết thúc phải sau giờ bắt đầu
    - Ngày kết thúc phải sau ngày bắt đầu

3. **Conflict Detection**: Nên thêm logic kiểm tra xung đột lịch học:

    - Cùng giảng viên
    - Cùng phòng học
    - Cùng thời gian

4. **Responsive**: UI được thiết kế responsive, hoạt động tốt trên mọi thiết bị

5. **Performance**: Với số lượng lịch học lớn, nên implement:
    - Server-side pagination
    - Lazy loading
    - Caching

## 🔗 File liên quan

### Request API

-   `client/src/config/ScheduleRequest.jsx` - API requests cho lịch học

### Components

-   `client/src/pages/admin/SchedulePage.jsx` - Component chính
-   `client/src/pages/admin/Sidebar.jsx` - Menu điều hướng

### Routes

-   Path: `/admin/schedules`
-   Đã được cấu hình trong `client/src/routes/index.jsx`

### Backend

-   Model: `server/src/models/schedule.model.js`
-   Cần tạo:
    -   Controller: `server/src/controller/schedule.controller.js`
    -   Service: `server/src/services/schedule.service.js`
    -   Routes: `server/src/routes/schedule.routes.js`

## 🚀 Tính năng mở rộng

### Có thể thêm trong tương lai:

1. **Import/Export Excel** - Nhập/xuất lịch học hàng loạt
2. **Drag & Drop** - Kéo thả lịch học trong Calendar View
3. **Conflict Warning** - Cảnh báo xung đột lịch học
4. **Recurring Schedule** - Tạo lịch học lặp lại tự động
5. **Email Notification** - Gửi email thông báo khi có thay đổi
6. **Mobile App Integration** - Đồng bộ với app mobile
7. **QR Code** - Tạo QR code cho phòng học/lịch học
8. **Statistics Dashboard** - Thống kê chi tiết về lịch học

## 📞 Hỗ trợ

Nếu gặp vấn đề, vui lòng liên hệ:

-   Email: support@university.edu.vn
-   Issue Tracker: GitHub Issues

---

**Phiên bản**: 1.0.0  
**Cập nhật lần cuối**: November 2024  
**Tác giả**: Development Team
