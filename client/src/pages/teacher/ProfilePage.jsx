import { User, Edit2, Mail, Phone, MapPin, Calendar, GraduationCap } from 'lucide-react';
import { Button, Form, Input, message } from 'antd';

function ProfilePage() {
    const [form] = Form.useForm();

    const profileData = {
        fullName: 'Nguyễn Văn A',
        title: 'Tiến sĩ',
        email: 'nguyenvana@university.edu.vn',
        phone: '0901234567',
        address: '123 Đường ABC, Quận XYZ, TP. Hồ Chí Minh',
        birthday: '1980-05-15',
        department: 'Khoa Công nghệ thông tin',
        specialization: 'Trí tuệ nhân tạo và Học máy',
        office: 'P.301 - Tòa A',
        research: 'Trí tuệ nhân tạo, Học máy, Xử lý ngôn ngữ tự nhiên',
    };

    const handleSubmit = (values) => {
        console.log('Updated values:', values);
        message.success('Cập nhật thông tin thành công!');
    };

    return (
        <div className="p-8 min-h-screen" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
            {/* Header */}
            <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                    <User size={32} style={{ color: '#a11c2d' }} />
                    <h1 className="text-3xl font-bold text-text">Thông tin cá nhân</h1>
                </div>
                <p className="text-gray-500">Quản lý thông tin cá nhân và tài khoản</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Profile Info Card */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                        <div className="flex flex-col items-center">
                            <div
                                className="w-32 h-32 rounded-full flex items-center justify-center text-white text-4xl font-bold mb-4 shadow-lg"
                                style={{ background: 'linear-gradient(135deg, #a11c2d 0%, #f05a6b 100%)' }}
                            >
                                NV
                            </div>
                            <h2 className="text-2xl font-bold text-gray-800">{profileData.fullName}</h2>
                            <p className="text-gray-600 mb-2">{profileData.title}</p>
                            <p className="text-primary font-semibold">{profileData.department}</p>
                        </div>

                        <div className="mt-6 space-y-4">
                            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                                <Mail size={18} className="text-gray-500 mt-1" />
                                <div>
                                    <p className="text-xs text-gray-500">Email</p>
                                    <p className="text-sm font-medium">{profileData.email}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                                <Phone size={18} className="text-gray-500 mt-1" />
                                <div>
                                    <p className="text-xs text-gray-500">Số điện thoại</p>
                                    <p className="text-sm font-medium">{profileData.phone}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                                <MapPin size={18} className="text-gray-500 mt-1" />
                                <div>
                                    <p className="text-xs text-gray-500">Địa chỉ</p>
                                    <p className="text-sm font-medium">{profileData.address}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                                <Calendar size={18} className="text-gray-500 mt-1" />
                                <div>
                                    <p className="text-xs text-gray-500">Ngày sinh</p>
                                    <p className="text-sm font-medium">{profileData.birthday}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Edit Form */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 mb-6">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-gray-800">Chỉnh sửa thông tin</h2>
                            <Edit2 size={20} className="text-primary" />
                        </div>

                        <Form form={form} layout="vertical" onFinish={handleSubmit} initialValues={profileData}>
                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <Form.Item name="fullName" label="Họ và tên">
                                    <Input size="large" />
                                </Form.Item>
                                <Form.Item name="title" label="Học vị">
                                    <Input size="large" placeholder="VD: Tiến sĩ, Thạc sĩ" />
                                </Form.Item>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <Form.Item name="email" label="Email">
                                    <Input size="large" />
                                </Form.Item>
                                <Form.Item name="phone" label="Số điện thoại">
                                    <Input size="large" />
                                </Form.Item>
                            </div>

                            <Form.Item name="address" label="Địa chỉ">
                                <Input size="large" />
                            </Form.Item>

                            <Form.Item name="department" label="Khoa">
                                <Input size="large" />
                            </Form.Item>

                            <Form.Item name="specialization" label="Chuyên ngành">
                                <Input size="large" />
                            </Form.Item>

                            <Form.Item name="office" label="Phòng làm việc">
                                <Input size="large" placeholder="VD: P.301 - Tòa A" />
                            </Form.Item>

                            <Form.Item name="research" label="Lĩnh vực nghiên cứu">
                                <Input.TextArea rows={3} placeholder="Nhập các lĩnh vực nghiên cứu..." />
                            </Form.Item>

                            <div className="flex gap-3">
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    size="large"
                                    style={{
                                        backgroundColor: '#a11c2d',
                                        borderColor: '#a11c2d',
                                        height: '48px',
                                        borderRadius: '12px',
                                        fontWeight: 600,
                                    }}
                                    className="flex-1"
                                >
                                    Lưu thay đổi
                                </Button>
                                <Button
                                    size="large"
                                    onClick={() => form.resetFields()}
                                    style={{
                                        height: '48px',
                                        borderRadius: '12px',
                                        fontWeight: 600,
                                    }}
                                    className="flex-1"
                                >
                                    Hủy
                                </Button>
                            </div>
                        </Form>
                    </div>

                    {/* Statistics Card */}
                    <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                        <div className="flex items-center gap-2 mb-4">
                            <GraduationCap size={24} className="text-primary" />
                            <h2 className="text-xl font-bold text-gray-800">Thống kê giảng dạy</h2>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            <div className="text-center p-4 bg-gray-50 rounded-xl">
                                <p className="text-3xl font-bold text-primary">12</p>
                                <p className="text-sm text-gray-600 mt-1">Học phần phụ trách</p>
                            </div>
                            <div className="text-center p-4 bg-gray-50 rounded-xl">
                                <p className="text-3xl font-bold text-green-600">245</p>
                                <p className="text-sm text-gray-600 mt-1">Tổng sinh viên</p>
                            </div>
                            <div className="text-center p-4 bg-gray-50 rounded-xl">
                                <p className="text-3xl font-bold text-blue-600">8.2</p>
                                <p className="text-sm text-gray-600 mt-1">Điểm TB lớp</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProfilePage;



