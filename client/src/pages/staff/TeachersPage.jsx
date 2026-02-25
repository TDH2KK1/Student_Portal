import { useState, useEffect } from 'react';
import { UserCheck, Plus, Search, Edit2, Trash2, Mail, Phone, MapPin, Calendar } from 'lucide-react';
import { Table, Button, Input, Modal, Form, message, DatePicker } from 'antd';
import dayjs from 'dayjs';
import { requestCreateUser, requestGetAllUserAdmin } from '../../config/UserRequest';
import { requestGetAllRoles } from '../../config/RoleRequest';

function TeachersPage() {
    const [searchText, setSearchText] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTeacher, setEditingTeacher] = useState(null);
    const [teachers, setTeachers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [roles, setRoles] = useState([]);
    const [form] = Form.useForm();
    const pageSize = 5;
    const [tablePage, setTablePage] = useState(1);

    useEffect(() => {
        fetchTeachers();
        fetchRoles();
    }, []);

    const fetchRoles = async () => {
        try {
            const res = await requestGetAllRoles();
            setRoles(res.metadata);
        } catch (error) {
            message.error('Lỗi khi tải danh sách vai trò');
        }
    };

    const fetchTeachers = async () => {
        setLoading(true);
        try {
            const res = await requestGetAllUserAdmin();
            // Filter only teachers (role === 'teacher')
            const teacherData = (res.metadata || [])
                .filter((user) => user.roleName === 'teacher')
                .sort((a, b) => a.id - b.id);
            setTeachers(teacherData);
            const lastPage = Math.max(1, Math.ceil(teacherData.length / pageSize));
            setTablePage((prev) => Math.min(prev, lastPage));
            setLoading(false);
        } catch (error) {
            message.error('Lỗi khi tải danh sách giảng viên');
            setLoading(false);
        }
    };

    const columns = [
        {
            title: 'Họ và tên',
            dataIndex: 'fullName',
            key: 'fullName',
            width: 200,
            render: (text) => <span className="font-semibold text-gray-800">{text}</span>,
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
            width: 250,
            render: (text) => (
                <div className="flex items-center gap-2">
                    <Mail size={14} className="text-gray-400" />
                    <span className="text-gray-600">{text}</span>
                </div>
            ),
        },
        {
            title: 'Số điện thoại',
            dataIndex: 'phone',
            key: 'phone',
            width: 140,
            render: (text) => (
                <div className="flex items-center gap-2">
                    <Phone size={14} className="text-gray-400" />
                    <span className="text-gray-600">{text || 'Chưa có'}</span>
                </div>
            ),
        },
        {
            title: 'Địa chỉ',
            dataIndex: 'address',
            key: 'address',
            width: 150,
            render: (text) => (
                <div className="flex items-center gap-2">
                    <MapPin size={14} className="text-gray-400" />
                    <span className="text-gray-600">{text || 'Chưa có'}</span>
                </div>
            ),
        },
        {
            title: 'Ngày sinh',
            dataIndex: 'birthDay',
            key: 'birthDay',
            width: 130,
            render: (date) => (
                <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-gray-400" />
                    <span className="text-gray-600">{date ? dayjs(date).format('DD/MM/YYYY') : 'Chưa có'}</span>
                </div>
            ),
        },
        {
            title: 'Thao tác',
            key: 'actions',
            width: 120,
            fixed: 'right',
            render: (_, record) => (
                <div className="flex gap-2">
                    <button
                        className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                        onClick={() => handleEdit(record)}
                    >
                        <Edit2 size={16} className="text-blue-500" />
                    </button>
                    <button
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                        onClick={() => handleDelete(record)}
                    >
                        <Trash2 size={16} className="text-red-500" />
                    </button>
                </div>
            ),
        },
    ];

    const handleEdit = (record) => {
        setEditingTeacher(record);
        form.setFieldsValue({
            fullName: record.fullName,
            email: record.email,
            phone: record.phone,
            address: record.address,
            birthDay: record.birthDay ? dayjs(record.birthDay) : null,
        });
        setIsModalOpen(true);
    };

    const handleDelete = (record) => {
        Modal.confirm({
            title: 'Xác nhận xóa',
            content: `Bạn có chắc chắn muốn xóa giảng viên "${record.fullName}"?`,
            okText: 'Xóa',
            cancelText: 'Hủy',
            okButtonProps: {
                danger: true,
            },
            onOk: async () => {
                try {
                    // TODO: Call delete API
                    // await deleteUser(record.id);

                    message.success('Xóa giảng viên thành công!');
                    fetchTeachers();
                } catch (error) {
                    message.error('Lỗi khi xóa giảng viên');
                }
            },
        });
    };

    const handleAddNew = () => {
        setEditingTeacher(null);
        form.resetFields();
        setIsModalOpen(true);
    };

    const handleModalOk = () => {
        form.validateFields()
            .then(async (values) => {
                try {
                    // Format birthDay to ISO string if exists
                    const formattedValues = {
                        ...values,
                        roleId: roles.find((role) => role.name === 'teacher').id, // Always set role as 'teacher' for teachers
                        birthDay: values.birthDay ? values.birthDay.format('YYYY-MM-DD') : null,
                    };

                    if (editingTeacher) {
                        // TODO: Call update API
                        // await updateUser(editingTeacher.id, formattedValues);
                        message.success('Cập nhật giảng viên thành công!');
                    } else {
                        await requestCreateUser(formattedValues);
                        message.success('Thêm giảng viên thành công!');
                    }

                    setIsModalOpen(false);
                    form.resetFields();
                    setEditingTeacher(null);
                    const totalAfter = teachers.length + (editingTeacher ? 0 : 1);
                    const lastPageAfter = Math.max(1, Math.ceil(totalAfter / pageSize));
                    setTablePage(lastPageAfter);
                    await fetchTeachers();
                } catch (error) {
                    message.error(error.response?.data?.message || 'Có lỗi xảy ra');
                }
            })
            .catch((error) => {
                console.log('Validation error:', error);
            });
    };

    const handleModalCancel = () => {
        setIsModalOpen(false);
        form.resetFields();
        setEditingTeacher(null);
    };

    const filteredTeachers = teachers.filter(
        (teacher) =>
            teacher.fullName.toLowerCase().includes(searchText.toLowerCase()) ||
            teacher.email.toLowerCase().includes(searchText.toLowerCase()) ||
            (teacher.phone && teacher.phone.includes(searchText)) ||
            (teacher.address && teacher.address.toLowerCase().includes(searchText.toLowerCase())),
    );

    useEffect(() => {
        const maxPage = Math.max(1, Math.ceil(filteredTeachers.length / pageSize));
        if (tablePage > maxPage) setTablePage(maxPage);
    }, [pageSize, tablePage, filteredTeachers.length]);

    useEffect(() => {
        setTablePage(1);
    }, [searchText]);

    return (
        <div className="p-8 min-h-screen" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
            {/* Header */}
            <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                    <UserCheck size={32} style={{ color: '#a11c2d' }} />
                    <h1 className="text-3xl font-bold text-text">Quản lý giảng viên</h1>
                </div>
                <p className="text-gray-500">Quản lý thông tin giảng viên trong hệ thống</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #0EA5E9 0%, #06B6D4 100%)' }}
                        >
                            <UserCheck size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Tổng giảng viên</p>
                            <p className="text-3xl font-bold text-blue-600">{teachers.length}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)' }}
                        >
                            <UserCheck size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Đang giảng dạy</p>
                            <p className="text-3xl font-bold text-green-600">{teachers.length}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' }}
                        >
                            <Search size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Kết quả tìm</p>
                            <p className="text-3xl font-bold text-orange-600">{filteredTeachers.length}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #a11c2d 0%, #f05a6b 100%)' }}
                        >
                            <UserCheck size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Giảng viên mới</p>
                            <p className="text-3xl font-bold" style={{ color: '#a11c2d' }}>
                                0
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Action Bar */}
            <div className="bg-white rounded-2xl shadow-md p-6 mb-6 border border-gray-100">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex-1 max-w-md">
                        <Input
                            prefix={<Search size={18} className="text-gray-400" />}
                            placeholder="Tìm kiếm theo tên, email, SĐT, địa chỉ..."
                            size="large"
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            className="rounded-xl"
                        />
                    </div>
                    <Button
                        type="primary"
                        size="large"
                        icon={<Plus size={18} />}
                        onClick={handleAddNew}
                        style={{
                            backgroundColor: '#a11c2d',
                            borderColor: '#a11c2d',
                            height: '48px',
                            borderRadius: '12px',
                        }}
                        className="flex items-center gap-2 font-semibold"
                    >
                        Thêm giảng viên
                    </Button>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                <Table
                    columns={columns}
                    dataSource={filteredTeachers}
                    loading={loading}
                    rowKey="id"
                    scroll={{ x: 1000 }}
                    pagination={{
                        current: tablePage,
                        pageSize: pageSize,
                        showSizeChanger: false,
                        total: filteredTeachers.length,
                        showTotal: (total) => `Tổng ${total} giảng viên`,
                        onChange: (page) => setTablePage(page),
                    }}
                    className="custom-table"
                />
            </div>

            {/* Add/Edit Modal */}
            <Modal
                title={
                    <div className="flex items-center gap-2">
                        <UserCheck size={20} style={{ color: '#a11c2d' }} />
                        <span>{editingTeacher ? 'Chỉnh sửa giảng viên' : 'Thêm giảng viên mới'}</span>
                    </div>
                }
                open={isModalOpen}
                onOk={handleModalOk}
                onCancel={handleModalCancel}
                okText={editingTeacher ? 'Cập nhật' : 'Thêm'}
                cancelText="Hủy"
                okButtonProps={{
                    style: {
                        backgroundColor: '#a11c2d',
                        borderRadius: '8px',
                        height: '40px',
                        fontWeight: 600,
                    },
                }}
                cancelButtonProps={{
                    style: {
                        borderRadius: '8px',
                        height: '40px',
                        fontWeight: 600,
                    },
                }}
                width={700}
            >
                <Form form={form} layout="vertical" className="mt-4">
                    <div className="grid grid-cols-2 gap-4">
                        <Form.Item
                            name="fullName"
                            label="Họ và tên"
                            rules={[
                                { required: true, message: 'Vui lòng nhập họ và tên!' },
                                { max: 255, message: 'Họ và tên không quá 255 ký tự!' },
                            ]}
                        >
                            <Input placeholder="VD: TS. Nguyễn Văn A" size="large" />
                        </Form.Item>

                        <Form.Item
                            name="email"
                            label="Email"
                            rules={[
                                { required: true, message: 'Vui lòng nhập email!' },
                                { type: 'email', message: 'Email không hợp lệ!' },
                            ]}
                        >
                            <Input placeholder="VD: nguyenvana@university.edu.vn" size="large" />
                        </Form.Item>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Form.Item
                            name="phone"
                            label="Số điện thoại"
                            rules={[{ pattern: /^[0-9]{10,11}$/, message: 'Số điện thoại không hợp lệ!' }]}
                        >
                            <Input placeholder="VD: 0901234567" size="large" />
                        </Form.Item>

                        <Form.Item name="birthDay" label="Ngày sinh">
                            <DatePicker
                                placeholder="Chọn ngày sinh"
                                size="large"
                                style={{ width: '100%' }}
                                format="DD/MM/YYYY"
                            />
                        </Form.Item>
                    </div>

                    <Form.Item name="address" label="Địa chỉ">
                        <Input placeholder="VD: Hà Nội" size="large" />
                    </Form.Item>

                    {!editingTeacher && (
                        <Form.Item
                            name="password"
                            label="Mật khẩu"
                            rules={[
                                { required: true, message: 'Vui lòng nhập mật khẩu!' },
                                { min: 6, message: 'Mật khẩu tối thiểu 6 ký tự!' },
                            ]}
                        >
                            <Input.Password placeholder="Nhập mật khẩu" size="large" />
                        </Form.Item>
                    )}
                </Form>
            </Modal>
        </div>
    );
}

export default TeachersPage;
