import { useState, useEffect } from 'react';
import {
    Users as UsersIcon,
    Plus,
    Search,
    Edit2,
    Trash2,
    Mail,
    Phone,
    MapPin,
    Calendar,
    Building2,
    BookOpen,
    GraduationCap,
} from 'lucide-react';
import { Table, Button, Input, Modal, Form, Select, message, Tag, DatePicker } from 'antd';
import dayjs from 'dayjs';
import {
    requestCreateUser,
    requestDeleteUser,
    requestGetAllUserAdmin,
    requestUpdateStudent,
} from '../../config/UserRequest';
import { requestGetAllRoles } from '../../config/RoleRequest';
import { requestGetDepartments } from '../../config/DepartmentRequest';
import { requestGetMajors } from '../../config/MajorsRequest';
import { requestGetClasses } from '../../config/ClassRequest';

function UsersPage() {
    const [searchText, setSearchText] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedRole, setSelectedRole] = useState('all');
    const [roles, setRoles] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [majors, setMajors] = useState([]);
    const [classes, setClasses] = useState([]);
    const [form] = Form.useForm();
    const pageSize = 5;
    const [tablePage, setTablePage] = useState(1);

    useEffect(() => {
        fetchUsers();
        fetchRoles();
        fetchDepartments();
        fetchMajors();
        fetchClasses();
    }, []);

    const fetchRoles = async () => {
        try {
            const res = await requestGetAllRoles();
            setRoles(res.metadata);
        } catch (error) {
            message.error('Lỗi khi tải danh sách vai trò');
        }
    };

    const fetchDepartments = async () => {
        try {
            const res = await requestGetDepartments();
            setDepartments(res.metadata);
        } catch (error) {
            console.log(error);
        }
    };

    const fetchMajors = async () => {
        try {
            const res = await requestGetMajors();
            setMajors(res.metadata);
        } catch (error) {
            message.error('Lỗi khi tải danh sách ngành');
        }
    };

    const fetchClasses = async () => {
        try {
            const res = await requestGetClasses();
            setClasses(res.metadata);
        } catch (error) {
            message.error('Lỗi khi tải danh sách lớp');
        }
    };

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const res = await requestGetAllUserAdmin();
            const sorted = (res.metadata || []).slice().sort((a, b) => a.id - b.id);
            setUsers(sorted);
            const lastPage = Math.max(1, Math.ceil(sorted.length / pageSize));
            setTablePage((prev) => Math.min(prev, lastPage));
            setLoading(false);
        } catch (error) {
            message.error('Lỗi khi tải danh sách người dùng');
            setLoading(false);
        }
    };

    useEffect(() => {
        const maxPage = Math.max(1, Math.ceil(filteredUsers.length / pageSize));
        if (tablePage > maxPage) setTablePage(maxPage);
    }, [pageSize, tablePage, filteredUsers.length]);

    useEffect(() => {
        setTablePage(1);
    }, [searchText, selectedRole]);

    const getRoleColor = (role) => {
        switch (role) {
            case 'admin':
                return 'red';
            case 'teacher':
                return 'blue';
            case 'user':
                return 'green';
            case 'staff':
                return 'orange';
            default:
                return 'default';
        }
    };

    const getRoleText = (role) => {
        switch (role) {
            case 'admin':
                return 'Quản trị viên';
            case 'teacher':
                return 'Giảng viên';
            case 'user':
                return 'Sinh viên';
            case 'staff':
                return 'Nhân viên';
            default:
                return role;
        }
    };

    const columns = [
        {
            title: 'Họ và tên',
            dataIndex: 'fullName',
            key: 'fullName',
            width: 180,
            render: (text) => <span className="font-semibold text-gray-800">{text}</span>,
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
            width: 220,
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
            width: 130,
            render: (text) => (
                <div className="flex items-center gap-2">
                    <Phone size={14} className="text-gray-400" />
                    <span className="text-gray-600">{text || 'Chưa có'}</span>
                </div>
            ),
        },
        {
            title: 'Khoa',
            dataIndex: 'departmentId',
            key: 'departmentId',
            width: 150,
            render: (text) => {
                const department = departments.find((dept) => dept.id === text);
                return (
                    <div className="flex items-center gap-2">
                        <Building2 size={14} className="text-gray-400" />
                        <span className="text-gray-600">{department?.departmentName || 'Chưa có'}</span>
                    </div>
                );
            },
        },
        {
            title: 'Ngành',
            dataIndex: 'majorId',
            key: 'majorId',
            width: 150,
            render: (text) => {
                const major = majors.find((m) => m.id === text);
                return (
                    <div className="flex items-center gap-2">
                        <BookOpen size={14} className="text-gray-400" />
                        <span className="text-gray-600">{major?.majorName || 'Chưa có'}</span>
                    </div>
                );
            },
        },
        {
            title: 'Lớp',
            dataIndex: 'classId',
            key: 'classId',
            width: 120,
            render: (text) => {
                const classItem = classes.find((c) => c.id === text);
                return (
                    <div className="flex items-center gap-2">
                        <GraduationCap size={14} className="text-gray-400" />
                        <span className="text-gray-600">{classItem?.className || 'Chưa có'}</span>
                    </div>
                );
            },
        },
        {
            title: 'Vai trò',
            dataIndex: 'roleName',
            key: 'roleName',
            width: 120,
            align: 'center',
            render: (role) => (
                <Tag color={getRoleColor(role)} className="font-semibold">
                    {getRoleText(role)}
                </Tag>
            ),
        },
        {
            title: 'Thao tác',
            key: 'actions',
            width: 100,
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
        setEditingUser(record);
        form.setFieldsValue({
            fullName: record.fullName,
            email: record.email,
            phone: record.phone,
            address: record.address,
            birthDay: record.birthDay ? dayjs(record.birthDay) : null,
            roleId: record.roleId,
            departmentId: record.departmentId,
            majorId: record.majorId,
            classId: record.classId,
        });
        setIsModalOpen(true);
    };

    const handleDelete = (record) => {
        Modal.confirm({
            title: 'Xác nhận xóa',
            content: `Bạn có chắc chắn muốn xóa người dùng "${record.fullName}"?`,
            okText: 'Xóa',
            cancelText: 'Hủy',
            okButtonProps: {
                danger: true,
            },
            onOk: async () => {
                try {
                    await requestDeleteUser(record.id);
                    message.success('Xóa người dùng thành công!');
                    fetchUsers();
                } catch (error) {
                    message.error('Lỗi khi xóa người dùng');
                }
            },
        });
    };

    const handleAddNew = () => {
        setEditingUser(null);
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
                        birthDay: values.birthDay ? values.birthDay.format('YYYY-MM-DD') : null,
                    };

                    if (editingUser) {
                        await requestUpdateStudent(editingUser.id, formattedValues);
                        message.success('Cập nhật người dùng thành công!');
                    } else {
                        await requestCreateUser(formattedValues);
                        message.success('Thêm người dùng thành công!');
                    }

                    setIsModalOpen(false);
                    form.resetFields();
                    setEditingUser(null);
                    const totalAfter = users.length + (editingUser ? 0 : 1);
                    const lastPageAfter = Math.max(1, Math.ceil(totalAfter / pageSize));
                    setTablePage(lastPageAfter);
                    await fetchUsers();
                } catch (error) {
                    message.error(error.response?.data?.message || 'Có lỗi xảy ra');
                }
            })
            .catch((error) => {
                message.error('Vui lòng nhập đúng điều kiện');
            });
    };

    const handleModalCancel = () => {
        setIsModalOpen(false);
        form.resetFields();
        setEditingUser(null);
    };

    // Filter by search text and role
    const filteredUsers = users.filter((user) => {
        const matchesSearch =
            user.fullName.toLowerCase().includes(searchText.toLowerCase()) ||
            user.email.toLowerCase().includes(searchText.toLowerCase()) ||
            (user.phone && user.phone.includes(searchText)) ||
            (user.address && user.address.toLowerCase().includes(searchText.toLowerCase()));

        const matchesRole = selectedRole === 'all' || user.roleName === selectedRole;

        return matchesSearch && matchesRole;
    });

    // Calculate stats
    const adminCount = users.filter((u) => u.roleName === 'admin').length;
    const teacherCount = users.filter((u) => u.roleName === 'teacher').length;
    const studentCount = users.filter((u) => u.roleName === 'user').length;

    return (
        <div className="p-8 min-h-screen" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
            {/* Header */}
            <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                    <UsersIcon size={32} style={{ color: '#a11c2d' }} />
                    <h1 className="text-3xl font-bold text-text">Quản lý người dùng</h1>
                </div>
                <p className="text-gray-500">Quản lý thông tin người dùng trong hệ thống</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #a11c2d 0%, #f05a6b 100%)' }}
                        >
                            <UsersIcon size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Tổng người dùng</p>
                            <p className="text-3xl font-bold" style={{ color: '#a11c2d' }}>
                                {users.length}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #DC2626 0%, #B91C1C 100%)' }}
                        >
                            <UsersIcon size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Quản trị viên</p>
                            <p className="text-3xl font-bold text-red-600">{adminCount}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #0EA5E9 0%, #06B6D4 100%)' }}
                        >
                            <UsersIcon size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Giảng viên</p>
                            <p className="text-3xl font-bold text-blue-600">{teacherCount}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)' }}
                        >
                            <UsersIcon size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Sinh viên</p>
                            <p className="text-3xl font-bold text-green-600">{studentCount}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Action Bar */}
            <div className="bg-white rounded-2xl shadow-md p-6 mb-6 border border-gray-100">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-4 flex-1">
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
                        <Select
                            value={selectedRole}
                            onChange={setSelectedRole}
                            size="large"
                            style={{ width: 180 }}
                            className="rounded-xl"
                        >
                            <Select.Option value="all">Tất cả vai trò</Select.Option>
                            <Select.Option value="admin">Quản trị viên</Select.Option>
                            <Select.Option value="teacher">Giảng viên</Select.Option>
                            <Select.Option value="user">Sinh viên</Select.Option>
                            <Select.Option value="staff">Nhân viên</Select.Option>
                        </Select>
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
                        Thêm người dùng
                    </Button>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                <Table
                    columns={columns}
                    dataSource={filteredUsers}
                    loading={loading}
                    rowKey="id"
                    scroll={{ x: 1400 }}
                    pagination={{
                        current: tablePage,
                        pageSize: pageSize,
                        showSizeChanger: false,
                        total: filteredUsers.length,
                        showTotal: (total) => `Tổng ${total} người dùng`,
                        onChange: (page) => setTablePage(page),
                    }}
                    className="custom-table"
                />
            </div>

            {/* Add/Edit Modal */}
            <Modal
                title={
                    <div className="flex items-center gap-2">
                        <UsersIcon size={20} style={{ color: '#a11c2d' }} />
                        <span>{editingUser ? 'Chỉnh sửa người dùng' : 'Thêm người dùng mới'}</span>
                    </div>
                }
                open={isModalOpen}
                onOk={handleModalOk}
                onCancel={handleModalCancel}
                okText={editingUser ? 'Cập nhật' : 'Thêm'}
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
                            <Input placeholder="VD: Nguyễn Văn A" size="large" />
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

                    <div className="grid grid-cols-2 gap-4">
                        <Form.Item name="departmentId" label="Khoa">
                            <Select
                                placeholder="Chọn khoa"
                                size="large"
                                allowClear
                                showSearch
                                optionFilterProp="children"
                            >
                                {departments.map((dept) => (
                                    <Select.Option key={dept.id} value={dept.id}>
                                        {dept.departmentName}
                                    </Select.Option>
                                ))}
                            </Select>
                        </Form.Item>

                        <Form.Item name="majorId" label="Ngành">
                            <Select
                                placeholder="Chọn ngành"
                                size="large"
                                allowClear
                                showSearch
                                optionFilterProp="children"
                            >
                                {majors.map((major) => (
                                    <Select.Option key={major.id} value={major.id}>
                                        {major.majorName}
                                    </Select.Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Form.Item name="classId" label="Lớp">
                            <Select
                                placeholder="Chọn lớp"
                                size="large"
                                allowClear
                                showSearch
                                optionFilterProp="children"
                            >
                                {classes.map((classItem) => (
                                    <Select.Option key={classItem.id} value={classItem.id}>
                                        {classItem.className}
                                    </Select.Option>
                                ))}
                            </Select>
                        </Form.Item>

                        <Form.Item
                            name="roleId"
                            label="Vai trò"
                            rules={[{ required: true, message: 'Vui lòng chọn vai trò!' }]}
                        >
                            <Select placeholder="Chọn vai trò" size="large">
                                {roles.map((role) => (
                                    <Select.Option key={role.id} value={role.id}>
                                        {getRoleText(role.name)}
                                    </Select.Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </div>

                    {!editingUser && (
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

export default UsersPage;
