import { User, Edit2, Mail, Phone, MapPin, Calendar, GraduationCap, Building2, X } from 'lucide-react';
import { Button, Form, Input, message, DatePicker, Modal } from 'antd';
import { requestChangePassword } from '../../config/UserRequest';
import { useStore } from '../../hooks/useStore';
import { requestUpdateProfile } from '../../config/UserRequest';
import dayjs from 'dayjs';
import { useState, useEffect } from 'react';

function ProfilePage() {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isChangePwOpen, setIsChangePwOpen] = useState(false);
    const [pwForm] = Form.useForm();

    const { dataUser, fetchAuth } = useStore();

    // Reset form khi dataUser thay đổi
    useEffect(() => {
        if (dataUser && isModalOpen) {
            form.setFieldsValue({
                fullName: dataUser.fullName || '',
                email: dataUser.email || '',
                phone: dataUser.phone || '',
                address: dataUser.address || '',
                birthDay: dataUser.birthDay ? dayjs(dataUser.birthDay) : null,
            });
        }
    }, [dataUser, isModalOpen, form]);

    const handleOpenModal = () => {
        form.setFieldsValue({
            fullName: dataUser?.fullName || '',
            email: dataUser?.email || '',
            phone: dataUser?.phone || '',
            address: dataUser?.address || '',
            birthDay: dataUser?.birthDay ? dayjs(dataUser.birthDay) : null,
        });
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        form.resetFields();
    };

    const handleSubmit = async (values) => {
        try {
            setLoading(true);
            const submitData = {
                fullName: values.fullName,
                phone: values.phone,
                address: values.address,
                birthDay: values.birthDay ? values.birthDay.format('YYYY-MM-DD') : null,
            };

            const response = await requestUpdateProfile(submitData);

            if (response.metadata) {
                // Refetch user data từ server
                await fetchAuth();
                message.success('Cập nhật thông tin thành công!');
                setIsModalOpen(false);
            }
        } catch (error) {
            console.error('Update error:', error);
            message.error(error.response?.data?.message || 'Cập nhật thông tin thất bại!');
        } finally {
            setLoading(false);
        }
    };

    // Format ngày sinh để hiển thị
    const formatDate = (date) => {
        if (!date) return 'Chưa cập nhật';
        return dayjs(date).format('DD/MM/YYYY');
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
                                {dataUser?.fullName?.charAt(0)?.toUpperCase() || 'U'}
                            </div>
                            <h2 className="text-2xl font-bold text-gray-800">
                                {dataUser?.fullName || 'Chưa cập nhật'}
                            </h2>
                            <p className="text-primary font-semibold mt-2">
                                {dataUser?.departmentName || 'Chưa phân khoa'}
                            </p>
                        </div>

                        <div className="mt-6 space-y-4">
                            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                                <Mail size={18} className="text-gray-500 mt-1" />
                                <div>
                                    <p className="text-xs text-gray-500">Email</p>
                                    <p className="text-sm font-medium">{dataUser?.email || 'Chưa cập nhật'}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                                <Phone size={18} className="text-gray-500 mt-1" />
                                <div>
                                    <p className="text-xs text-gray-500">Số điện thoại</p>
                                    <p className="text-sm font-medium">{dataUser?.phone || 'Chưa cập nhật'}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                                <MapPin size={18} className="text-gray-500 mt-1" />
                                <div>
                                    <p className="text-xs text-gray-500">Địa chỉ</p>
                                    <p className="text-sm font-medium">{dataUser?.address || 'Chưa cập nhật'}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                                <Calendar size={18} className="text-gray-500 mt-1" />
                                <div>
                                    <p className="text-xs text-gray-500">Ngày sinh</p>
                                    <p className="text-sm font-medium">{formatDate(dataUser?.birthDay)}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                                <Building2 size={18} className="text-gray-500 mt-1" />
                                <div>
                                    <p className="text-xs text-gray-500">Chuyên ngành</p>
                                    <p className="text-sm font-medium">
                                        {dataUser?.majorName || 'Chưa phân chuyên ngành'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Edit Button */}
                        <Button
                            type="primary"
                            size="large"
                            icon={<Edit2 size={18} />}
                            onClick={handleOpenModal}
                            style={{
                                backgroundColor: '#a11c2d',
                                borderColor: '#a11c2d',
                                height: '48px',
                                borderRadius: '12px',
                                fontWeight: 600,
                                marginTop: '24px',
                                width: '100%',
                            }}
                            className="flex items-center justify-center gap-2"
                        >
                            Chỉnh sửa thông tin
                        </Button>
                        <Button
                            size="large"
                            onClick={() => setIsChangePwOpen(true)}
                            style={{ height: '48px', borderRadius: '12px', fontWeight: 600 }}
                            className="flex-1"
                        >
                            Đổi mật khẩu
                        </Button>
                    </div>
                </div>

                {/* Statistics Cards */}
                <div className="lg:col-span-2">
                    {/* Thông tin chi tiết */}
                    <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 ">
                        <h2 className="text-xl font-bold text-gray-800 mb-4">Thông tin chi tiết</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-gray-50 rounded-xl">
                                <p className="text-xs text-gray-500 mb-1">Họ và tên</p>
                                <p className="font-semibold text-gray-800">{dataUser?.fullName || 'Chưa cập nhật'}</p>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-xl">
                                <p className="text-xs text-gray-500 mb-1">Email</p>
                                <p className="font-semibold text-gray-800">{dataUser?.email || 'Chưa cập nhật'}</p>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-xl">
                                <p className="text-xs text-gray-500 mb-1">Số điện thoại</p>
                                <p className="font-semibold text-gray-800">{dataUser?.phone || 'Chưa cập nhật'}</p>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-xl">
                                <p className="text-xs text-gray-500 mb-1">Ngày sinh</p>
                                <p className="font-semibold text-gray-800">{formatDate(dataUser?.birthDay)}</p>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-xl col-span-2">
                                <p className="text-xs text-gray-500 mb-1">Địa chỉ</p>
                                <p className="font-semibold text-gray-800">{dataUser?.address || 'Chưa cập nhật'}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Edit Modal */}
            <Modal
                title={
                    <div className="flex items-center gap-2">
                        <Edit2 size={20} style={{ color: '#a11c2d' }} />
                        <span>Chỉnh sửa thông tin cá nhân</span>
                    </div>
                }
                open={isModalOpen}
                onCancel={handleCloseModal}
                footer={null}
                width={600}
            >
                <Form form={form} layout="vertical" onFinish={handleSubmit} className="mt-4">
                    <Form.Item
                        name="fullName"
                        label="Họ và tên"
                        rules={[{ required: true, message: 'Vui lòng nhập họ và tên' }]}
                    >
                        <Input size="large" placeholder="Nhập họ và tên" />
                    </Form.Item>

                    <Form.Item name="email" label="Email">
                        <Input size="large" disabled />
                    </Form.Item>

                    <div className="grid grid-cols-2 gap-4">
                        <Form.Item name="phone" label="Số điện thoại">
                            <Input size="large" placeholder="Nhập số điện thoại" />
                        </Form.Item>
                        <Form.Item name="birthDay" label="Ngày sinh">
                            <DatePicker
                                size="large"
                                format="DD/MM/YYYY"
                                placeholder="Chọn ngày sinh"
                                style={{ width: '100%' }}
                            />
                        </Form.Item>
                    </div>

                    <Form.Item name="address" label="Địa chỉ">
                        <Input size="large" placeholder="Nhập địa chỉ" />
                    </Form.Item>

                    <div className="flex gap-3 mt-6">
                        <Button
                            type="primary"
                            htmlType="submit"
                            size="large"
                            loading={loading}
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
                            onClick={handleCloseModal}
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
            </Modal>
            <Modal
                title={<span>Đổi mật khẩu</span>}
                open={isChangePwOpen}
                onOk={() => {
                    pwForm.validateFields().then(async (values) => {
                        try {
                            await requestChangePassword({
                                currentPassword: values.currentPassword,
                                newPassword: values.newPassword,
                            });
                            message.success('Đổi mật khẩu thành công');
                            setIsChangePwOpen(false);
                            pwForm.resetFields();
                        } catch (error) {
                            message.error(error.response?.data?.message || 'Có lỗi xảy ra');
                        }
                    });
                }}
                onCancel={() => {
                    setIsChangePwOpen(false);
                    pwForm.resetFields();
                }}
                okText="Cập nhật"
                cancelText="Hủy"
            >
                <Form form={pwForm} layout="vertical">
                    <Form.Item
                        name="currentPassword"
                        label="Mật khẩu hiện tại"
                        rules={[{ required: true, message: 'Nhập mật khẩu hiện tại' }]}
                    >
                        <Input.Password size="large" />
                    </Form.Item>
                    <Form.Item
                        name="newPassword"
                        label="Mật khẩu mới"
                        rules={[
                            { required: true, message: 'Nhập mật khẩu mới' },
                            { min: 6, message: 'Tối thiểu 6 ký tự' },
                        ]}
                    >
                        <Input.Password size="large" />
                    </Form.Item>
                    <Form.Item
                        name="confirmPassword"
                        label="Xác nhận mật khẩu"
                        dependencies={['newPassword']}
                        rules={[
                            { required: true, message: 'Xác nhận mật khẩu' },
                            ({ getFieldValue }) => ({
                                validator(_, value) {
                                    return !value || getFieldValue('newPassword') === value
                                        ? Promise.resolve()
                                        : Promise.reject(new Error('Mật khẩu không khớp'));
                                },
                            }),
                        ]}
                    >
                        <Input.Password size="large" />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}

export default ProfilePage;
