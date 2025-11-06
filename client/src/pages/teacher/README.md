# Teacher Portal - Cổng thông tin Giảng viên

## 📚 Tổng quan

Hệ thống quản lý dành cho giảng viên với giao diện hiện đại, dễ sử dụng. Bao gồm đầy đủ các chức năng cần thiết cho việc giảng dạy và quản lý sinh viên.

## 🎨 Thiết kế Layout

### 1. **TeacherLayout.jsx** - Layout chính
- Sidebar menu điều hướng
- Header với thanh tìm kiếm, thông báo và profile
- Outlet để render các trang con
- Responsive design với Tailwind CSS
- Theme màu chủ đạo: #a11c2d (đỏ trường học)

### 2. **Sidebar.jsx** - Menu điều hướng
- 8 menu items chính
- Có thể thu gọn/mở rộng
- Hiển thị icon và text
- Active state với màu nổi bật
- Nút đăng xuất ở cuối sidebar

## 📄 Các trang chức năng

### 1. **HomePage.jsx** - Dashboard
**Mục đích:** Trang chủ hiển thị tổng quan

**Tính năng:**
- 4 thẻ thống kê chính:
  - Tổng học phần phụ trách
  - Tổng sinh viên
  - Điểm trung bình lớp
  - Giờ dạy trong tháng
- Lịch dạy hôm nay
- Hoạt động gần đây

**Route:** `/teacher`

---

### 2. **MyCoursesPage.jsx** - Học phần của tôi
**Mục đích:** Quản lý các học phần đang giảng dạy

**Tính năng:**
- Hiển thị danh sách học phần dạng card
- Thông tin: Mã học phần, tên, lớp, số sinh viên, lịch học, phòng
- 3 thẻ thống kê tổng hợp
- Button xem chi tiết và quản lý điểm
- Thiết kế card đẹp mắt với gradient

**Route:** `/teacher/my-courses`

---

### 3. **SchedulePage.jsx** - Lịch giảng dạy
**Mục đích:** Xem lịch dạy trong tuần

**Tính năng:**
- Hiển thị lịch theo từng ngày trong tuần
- Điều hướng tuần trước/sau
- Thông tin chi tiết: thời gian, học phần, phòng học, lớp, số sinh viên
- Hiển thị "Không có lịch dạy" cho ngày trống

**Route:** `/teacher/schedule`

---

### 4. **StudentsPage.jsx** - Danh sách sinh viên
**Mục đích:** Quản lý thông tin sinh viên

**Tính năng:**
- Tìm kiếm theo tên hoặc mã sinh viên
- Lọc theo học phần
- Bảng hiển thị với các cột:
  - Avatar và tên sinh viên
  - Mã sinh viên
  - Lớp
  - Học phần
  - GPA
  - Liên hệ (email, phone)
- Hiển thị dạng table với styling đẹp mắt

**Route:** `/teacher/students`

---

### 5. **GradesPage.jsx** - Quản lý điểm
**Mục đích:** Nhập và quản lý điểm sinh viên

**Tính năng:**
- Chọn học phần để nhập điểm
- Bảng nhập điểm với các cột:
  - Chuyên cần (10%)
  - Giữa kỳ (30%)
  - Cuối kỳ (60%)
  - Tổng kết (tự động tính)
- Button Import/Export Excel
- Button Lưu điểm
- 4 thẻ thống kê:
  - Điểm trung bình
  - Số sinh viên
  - Số sinh viên đạt
  - Số sinh viên không đạt

**Route:** `/teacher/grades`

---

### 6. **AssignmentsPage.jsx** - Bài tập & Đề thi
**Mục đích:** Quản lý bài tập và đề thi

**Tính năng:**
- Hiển thị danh sách bài tập/đề thi
- Phân loại: Bài tập / Đề thi
- Trạng thái: Đang diễn ra / Đã hoàn thành / Sắp diễn ra
- Thông tin: Hạn nộp, số sinh viên đã nộp
- Progress bar hiển thị tiến độ nộp bài
- Button Tạo mới, Xem, Tải về
- 4 thẻ thống kê tổng hợp

**Route:** `/teacher/assignments`

---

### 7. **AttendancePage.jsx** - Điểm danh
**Mục đích:** Điểm danh sinh viên

**Tính năng:**
- Chọn học phần và ngày điểm danh
- Bảng điểm danh với 3 trạng thái:
  - Có mặt (màu xanh lá)
  - Vắng mặt (màu đỏ)
  - Đi muộn (màu vàng)
- Cột ghi chú cho từng sinh viên
- 4 thẻ thống kê:
  - Tổng số sinh viên
  - Số sinh viên có mặt
  - Số sinh viên vắng mặt
  - Số sinh viên đi muộn
- Button Lưu điểm danh

**Route:** `/teacher/attendance`

---

### 8. **ProfilePage.jsx** - Thông tin cá nhân
**Mục đích:** Quản lý thông tin cá nhân giảng viên

**Tính năng:**
- Hiển thị thông tin cá nhân (avatar, tên, chức danh)
- Form chỉnh sửa thông tin:
  - Họ tên, học vị
  - Email, số điện thoại
  - Địa chỉ
  - Khoa, chuyên ngành
  - Phòng làm việc
  - Lĩnh vực nghiên cứu
- Button Lưu thay đổi và Hủy
- Thẻ thống kê giảng dạy

**Route:** `/teacher/profile`

---

## 🎨 Design System

### Màu sắc chủ đạo
- **Primary:** `#a11c2d` (Đỏ trường học)
- **Secondary:** `#f05a6b` (Đỏ nhạt)
- **Background:** `linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)`
- **Success:** `#059669` (Xanh lá)
- **Warning:** `#F59E0B` (Vàng)
- **Info:** `#0EA5E9` (Xanh dương)

### Typography
- **Headings:** Font-weight: 700-800, Gradient text
- **Body:** Font-weight: 500-600
- **Small text:** Font-weight: 400-500

### Components
- **Cards:** Border-radius: 16px-24px, Shadow: md-xl
- **Buttons:** Border-radius: 12px, Padding: 12px-16px
- **Inputs:** Border-radius: 12px, Border: 2px solid gray-200
- **Tables:** Striped rows, Hover effects

## 📦 Dependencies

### UI Libraries
- **React:** Framework chính
- **React Router:** Điều hướng
- **Ant Design:** UI components (Button, Form, Input, message)
- **Lucide React:** Icon library
- **Tailwind CSS:** Styling framework

## 🚀 Cách sử dụng

### 1. Chạy ứng dụng
```bash
cd client
npm install
npm run dev
```

### 2. Truy cập
```
http://localhost:5173/teacher
```

### 3. Điều hướng
Sử dụng Sidebar để di chuyển giữa các trang

## 📝 Ghi chú

### Dữ liệu mẫu
- Tất cả các trang đều sử dụng dữ liệu mẫu (mock data)
- Cần kết nối với API backend để lấy dữ liệu thực

### Chức năng cần phát triển thêm
1. **Authentication:** Xác thực và phân quyền
2. **API Integration:** Kết nối với backend
3. **Real-time updates:** WebSocket cho thông báo
4. **File upload:** Upload bài tập, đề thi
5. **Export Excel:** Xuất điểm, danh sách sinh viên
6. **Email notification:** Gửi thông báo cho sinh viên

### Responsive Design
- Layout đã được thiết kế responsive
- Hoạt động tốt trên desktop, tablet, mobile
- Grid system: 1 col mobile, 2-4 cols desktop

## 🔧 Customization

### Thay đổi màu sắc
Tìm và thay thế giá trị hex color trong các file:
- `#a11c2d` → Màu primary mới
- `#f05a6b` → Màu secondary mới

### Thêm menu item
Chỉnh sửa file `Sidebar.jsx`:
```javascript
const menuItems = [
    // ... existing items
    {
        title: 'Tên menu mới',
        icon: IconComponent,
        path: '/teacher/new-path',
    },
];
```

### Thêm trang mới
1. Tạo file component mới trong `/pages/teacher/`
2. Export trong `index.jsx`
3. Thêm route trong `/routes/index.jsx`

## 🎯 Các trang cần phát triển tiếp

1. **Trang chi tiết học phần:** Xem thông tin chi tiết, tài liệu, bài giảng
2. **Trang tin nhắn:** Giao tiếp với sinh viên
3. **Trang thống kê chi tiết:** Biểu đồ, báo cáo
4. **Trang quản lý tài liệu:** Upload, quản lý slide bài giảng
5. **Trang lịch sử hoạt động:** Xem lại các hoạt động đã thực hiện

## 📞 Hỗ trợ

Nếu có vấn đề hoặc câu hỏi, vui lòng liên hệ team phát triển.

---

**Version:** 1.0.0  
**Last Updated:** November 4, 2025  
**Author:** AI Assistant


