import { useState, useEffect, useRef } from 'react';
import {
    UserCheck,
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
} from 'lucide-react';
import { Table, Button, Input, Modal, Form, message, DatePicker, Select } from 'antd';
import dayjs from 'dayjs';
import {
    requestCreateUser,
    requestDeleteUser,
    requestGetAllUserAdmin,
    requestUpdateTeacher,
} from '../../config/UserRequest';
import { requestGetAllRoles } from '../../config/RoleRequest';
import { requestGetDepartments } from '../../config/DepartmentRequest';
import { requestGetMajors } from '../../config/MajorsRequest';

function TeachersPage() {
    const [searchText, setSearchText] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTeacher, setEditingTeacher] = useState(null);
    const [teachers, setTeachers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [roles, setRoles] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [majors, setMajors] = useState([]);
    const [form] = Form.useForm();
    const pageSize = 5;
    const [tablePage, setTablePage] = useState(1);
    const [leftEnabledMap, setLeftEnabledMap] = useState({});
    const scheduledLeftIdsRef = useRef(new Set());
    const leftTimersRef = useRef({});
    const leftBaseTimesRef = useRef({});
    const [tick, setTick] = useState(0);

    useEffect(() => {
        fetchTeachers();
        fetchRoles();
        fetchDepartments();
        fetchMajors();
    }, []);

    useEffect(() => {
        teachers.forEach((stu) => {
            if (stu.status === 'left') {
                const base = stu.updatedAt ? dayjs(stu.updatedAt) : stu.endDate ? dayjs(stu.endDate) : null;
                if (!leftBaseTimesRef.current[stu.id]) {
                    leftBaseTimesRef.current[stu.id] = base && base.isValid() ? base : dayjs();
                } else if (base && base.isValid()) {
                    leftBaseTimesRef.current[stu.id] = base;
                }
                const useBase = leftBaseTimesRef.current[stu.id];
                if (!useBase || !useBase.isValid()) {
                    setLeftEnabledMap((prev) => ({ ...prev, [stu.id]: false }));
                    return;
                }
                const diffMonths = dayjs().diff(useBase, 'month');
                setLeftEnabledMap((prev) => ({ ...prev, [stu.id]: diffMonths >= 6 }));
            } else {
                if (leftTimersRef.current[stu.id]) {
                    clearTimeout(leftTimersRef.current[stu.id]);
                    delete leftTimersRef.current[stu.id];
                }
                delete leftBaseTimesRef.current[stu.id];
                setLeftEnabledMap((prev) => {
                    const next = { ...prev };
                    delete next[stu.id];
                    return next;
                });
            }
        });
    }, [teachers]);

    useEffect(() => {
        const hasLeft = teachers.some((s) => s.status === 'left');
        if (!hasLeft) return;
        const i = setInterval(() => setTick((t) => t + 1), 60000);
        return () => clearInterval(i);
    }, [teachers]);

    useEffect(() => {
        return () => {
            Object.values(leftTimersRef.current).forEach((t) => clearTimeout(t));
            leftTimersRef.current = {};
        };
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

    const fetchTeachers = async () => {
        setLoading(true);
        try {
            const res = await requestGetAllUserAdmin();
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
            dataIndex: 'departmentName',
            key: 'departmentName',
            width: 160,
            render: (text) => (
                <div className="flex items-center gap-2">
                    <Building2 size={14} className="text-gray-400" />
                    <span className="text-gray-600">{text || 'Chưa phân khoa'}</span>
                </div>
            ),
        },
        // {
        //     title: 'Ngành',
        //     dataIndex: 'majorName',
        //     key: 'majorName',
        //     width: 160,
        //     render: (text) => (
        //         <div className="flex items-center gap-2">
        //             <BookOpen size={14} className="text-gray-400" />
        //             <span className="text-gray-600">{text || 'Chưa phân ngành'}</span>
        //         </div>
        //     ),
        // },
        {
            title: 'Trạng thái',
            dataIndex: 'status',
            key: 'status',
            width: 140,
            render: (text) => {
                const map = {
                    active: 'Đang làm',
                    left: 'Nghỉ việc',
                };
                return <span className="text-gray-700">{map[text] || 'Chưa có'}</span>;
            },
        },
        {
            title: 'Ngày sinh',
            dataIndex: 'birthDay',
            key: 'birthDay',
            width: 120,
            render: (date) => (
                <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-gray-400" />
                    <span className="text-gray-600">{date ? dayjs(date).format('DD/MM/YYYY') : 'Chưa có'}</span>
                </div>
            ),
        },
        {
            title: 'Số ngày nghỉ',
            key: 'daysOff',
            width: 120,
            render: (_, record) => {
                if (record.status !== 'left') return 'Không có';
                const baseRef = leftBaseTimesRef.current[record.id];
                let base = baseRef;
                if (!base) {
                    const end = record.endDate ? dayjs(record.endDate) : null;
                    const statusUpdated = record.updatedAt ? dayjs(record.updatedAt) : null;
                    if (end && end.isValid() && statusUpdated && statusUpdated.isValid()) {
                        base = statusUpdated.isAfter(end) ? statusUpdated : end;
                    } else if (end && end.isValid()) {
                        base = end;
                    } else if (statusUpdated && statusUpdated.isValid()) {
                        base = statusUpdated;
                    }
                }
                if (!base || !base.isValid()) return 0;
                void tick;

                const diffMonths = dayjs().diff(base, 'month');
                if (diffMonths >= 1) {
                    const afterMonths = base.add(diffMonths, 'month').startOf('day');
                    const today = dayjs().startOf('day'); 
                    const diffDays = today.diff(afterMonths, 'day'); 
                    if (diffDays >= 1) { 
                        return `${diffMonths} tháng ${diffDays} ngày`; 
                    }
                    return `${diffMonths} tháng 1 ngày`;
                };
                
                const diffDays = dayjs().startOf('day').diff(base.startOf('day'), 'day');
                return `${Math.max(0, diffDays)} ngày`;
            },
        },
        {
            title: 'Thao tác',
            key: 'actions',
            width: 100,
            fixed: 'right',
            render: (_, record) => {
                const persistentDisabled = ['active'].includes(record.status);
                const base =
                    leftBaseTimesRef.current[record.id] ||
                    (record.updatedAt ? dayjs(record.updatedAt) : record.endDate ? dayjs(record.endDate) : null);
                const months = base && base.isValid() ? dayjs().diff(base, 'month') : 0;
                const leftDisabled = record.status === 'left' && months < 6;
                const deleteDisabled = persistentDisabled || leftDisabled;
                return (
                    <div className="flex gap-2">
                        <button
                            className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                            onClick={() => handleEdit(record)}
                        >
                            <Edit2 size={16} className="text-blue-500" />
                        </button>
                        <button
                            className={
                                deleteDisabled
                                    ? 'p-2 rounded-lg transition-colors opacity-50 cursor-not-allowed'
                                    : 'p-2 hover:bg-red-50 rounded-lg transition-colors'
                            }
                            onClick={() => handleDelete(record)}
                            disabled={deleteDisabled}
                        >
                            <Trash2 size={16} className="text-red-500" />
                        </button>
                    </div>
                );
            },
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
            departmentId: record.departmentId,
            // majorId: record.majorId,
            startDate: record.startDate ? dayjs(record.startDate) : null,
            endDate: record.endDate ? dayjs(record.endDate) : null,
            status: record.status || 'active',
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
                    await requestDeleteUser(record.id);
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
        form.setFieldsValue({ status: 'active' });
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
                        startDate: values.startDate ? values.startDate.format('YYYY-MM-DD') : null,
                        endDate: values.endDate ? values.endDate.format('YYYY-MM-DD') : null,
                        status: values.status || 'active',
                    };

                    if (editingTeacher) {
                        await requestUpdateTeacher(editingTeacher.id, formattedValues);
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
            (teacher.address && teacher.address.toLowerCase().includes(searchText.toLowerCase())) ||
            (teacher.departmentName && teacher.departmentName.toLowerCase().includes(searchText.toLowerCase())),
        // (teacher.majorName && teacher.majorName.toLowerCase().includes(searchText.toLowerCase())),
    );

    const hasLeft = filteredTeachers.some((t) => t.status === 'left');
    const columnsToRender = hasLeft ? columns : columns.filter((c) => c.key !== 'daysOff');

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
                            <Building2 size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Số khoa</p>
                            <p className="text-3xl font-bold text-green-600">{departments.length}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' }}
                        >
                            <BookOpen size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Số ngành</p>
                            <p className="text-3xl font-bold text-orange-600">{majors.length}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #a11c2d 0%, #f05a6b 100%)' }}
                        >
                            <Search size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Kết quả tìm</p>
                            <p className="text-3xl font-bold" style={{ color: '#a11c2d' }}>
                                {filteredTeachers.length}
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
                            placeholder="Tìm kiếm theo tên, email, khoa, ngành..."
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
                    columns={columnsToRender}
                    dataSource={filteredTeachers}
                    loading={loading}
                    rowKey="id"
                    scroll={{ x: 1200 }}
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

                    <div className="grid grid-cols-2 gap-4">
                        <Form.Item name="departmentId" label="Khoa" className="col-span-2">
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

                        {/* <Form.Item name="majorId" label="Ngành">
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
                        </Form.Item> */}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Form.Item name="startDate" label="Ngày bắt đầu làm việc">
                            <DatePicker
                                placeholder="Chọn ngày bắt đầu"
                                size="large"
                                style={{ width: '100%' }}
                                format="DD/MM/YYYY"
                            />
                        </Form.Item>

                        <Form.Item
                            name="endDate"
                            label="Ngày kết thúc làm việc"
                            dependencies={['status']}
                            rules={[
                                ({ getFieldValue }) => ({
                                    validator(_, value) {
                                        if (getFieldValue('status') === 'left') {
                                            if (!value)
                                                return Promise.reject(
                                                    new Error('Vui lòng chọn ngày kết thúc khi nghỉ việc'),
                                                );
                                            if (dayjs(value).isAfter(dayjs(), 'day'))
                                                return Promise.reject(
                                                    new Error('Ngày kết thúc không sau ngày hiện tại'),
                                                );
                                        }
                                        return Promise.resolve();
                                    },
                                }),
                            ]}
                        >
                            <DatePicker
                                placeholder="Chọn ngày kết thúc"
                                size="large"
                                style={{ width: '100%' }}
                                format="DD/MM/YYYY"
                            />
                        </Form.Item>
                    </div>

                    <Form.Item name="address" label="Địa chỉ">
                        <Input placeholder="VD: Hà Nội" size="large" />
                    </Form.Item>

                    <Form.Item name="status" label="Trạng thái">
                        <Select placeholder="Chọn trạng thái" size="large">
                            <Select.Option value="active">Đang làm</Select.Option>
                            <Select.Option value="left">Nghỉ việc</Select.Option>
                        </Select>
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
