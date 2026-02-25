import { useState, useEffect, useRef } from 'react';
import { UserCog, Plus, Search, Edit2, Trash2, Mail, Phone, MapPin, Calendar } from 'lucide-react';
import { Table, Button, Input, Modal, Form, message, DatePicker, Select } from 'antd';
import dayjs from 'dayjs';
import {
    requestCreateUser,
    requestDeleteUser,
    requestGetAllUserAdmin,
    requestUpdateStaff,
} from '../../config/UserRequest';
import { requestGetAllRoles } from '../../config/RoleRequest';

function StaffPage() {
    const [searchText, setSearchText] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingStaff, setEditingStaff] = useState(null);
    const [staffs, setStaffs] = useState([]);
    const [staffList, setStaffList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [roles, setRoles] = useState([]);
    const [form] = Form.useForm();
    const pageSize = 5;
    const [tablePage, setTablePage] = useState(1);
    const statusValue = Form.useWatch('status', form);
    const [leftEnabledMap, setLeftEnabledMap] = useState({});
    const scheduledLeftIdsRef = useRef(new Set());
    const leftTimersRef = useRef({});
    const leftBaseTimesRef = useRef({});
    const [tick, setTick] = useState(0);

    useEffect(() => {
        fetchStaff();
        fetchRoles();
    }, []);

    useEffect(() => {
        staffs.forEach((stu) => {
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
    }, [staffs]);

    useEffect(() => {
        const hasLeft = staffs.some((s) => s.status === 'left');
        if (!hasLeft) return;
        const i = setInterval(() => setTick((t) => t + 1), 60000);
        return () => clearInterval(i);
    }, [staffs]);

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

    const fetchStaff = async () => {
        setLoading(true);
        try {
            const res = await requestGetAllUserAdmin();
            // Filter only staff (role === 'staff')
            const staffData = (res.metadata || [])
                .filter((user) => user.roleName === 'staff')
                .sort((a, b) => a.id - b.id);
            setStaffList(staffData);
            const lastPage = Math.max(1, Math.ceil(staffData.length / pageSize));
            setTablePage((prev) => Math.min(prev, lastPage));
            setLoading(false);
        } catch (error) {
            message.error('Lỗi khi tải danh sách nhân viên');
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
            width: 180,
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
                if (diffMonths >= 1) return `${diffMonths} tháng`;
                const diffDays = dayjs().startOf('day').diff(base.startOf('day'), 'day');
                return `${Math.max(0, diffDays)} ngày`;
            },
        },
        {
            title: 'Thao tác',
            key: 'actions',
            width: 120,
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
        setEditingStaff(record);
        form.setFieldsValue({
            fullName: record.fullName,
            email: record.email,
            phone: record.phone,
            address: record.address,
            birthDay: record.birthDay ? dayjs(record.birthDay) : null,
            startDate: record.startDate ? dayjs(record.startDate) : null,
            endDate: record.endDate ? dayjs(record.endDate) : null,
            status: record.status || 'active',
        });
        setIsModalOpen(true);
    };

    const handleDelete = (record) => {
        Modal.confirm({
            title: 'Xác nhận xóa',
            content: `Bạn có chắc chắn muốn xóa nhân viên "${record.fullName}"?`,
            okText: 'Xóa',
            cancelText: 'Hủy',
            okButtonProps: {
                danger: true,
            },
            onOk: async () => {
                try {
                    await requestDeleteUser(record.id);
                    message.success('Xóa nhân viên thành công!');
                    fetchStaff();
                } catch (error) {
                    message.error('Lỗi khi xóa nhân viên');
                }
            },
        });
    };

    const handleAddNew = () => {
        setEditingStaff(null);
        form.resetFields();
        form.setFieldsValue({ status: 'active' });
        setIsModalOpen(true);
    };

    const handleModalOk = () => {
        form.validateFields()
            .then(async (values) => {
                try {
                    const staffRole = roles.find((role) => role.name === 'staff');
                    if (!staffRole) {
                        message.error('Không tìm thấy vai trò nhân viên');
                        return;
                    }

                    const formattedValues = {
                        ...values,
                        roleId: staffRole.id,
                        birthDay: values.birthDay ? values.birthDay.format('YYYY-MM-DD') : null,
                        startDate: values.startDate ? values.startDate.format('YYYY-MM-DD') : null,
                        endDate: values.endDate ? values.endDate.format('YYYY-MM-DD') : null,
                        status: values.status || 'active',
                    };

                    if (editingStaff) {
                        await requestUpdateStaff(editingStaff.id, formattedValues);
                        message.success('Cập nhật nhân viên thành công!');
                    } else {
                        await requestCreateUser(formattedValues);
                        message.success('Thêm nhân viên thành công!');
                    }

                    setIsModalOpen(false);
                    form.resetFields();
                    setEditingStaff(null);
                    const totalAfter = staffList.length + (editingStaff ? 0 : 1);
                    const lastPageAfter = Math.max(1, Math.ceil(totalAfter / pageSize));
                    setTablePage(lastPageAfter);
                    await fetchStaff();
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
        setEditingStaff(null);
    };

    const filteredStaff = staffList.filter(
        (staff) =>
            staff.fullName.toLowerCase().includes(searchText.toLowerCase()) ||
            staff.email.toLowerCase().includes(searchText.toLowerCase()) ||
            (staff.phone && staff.phone.includes(searchText)) ||
            (staff.address && staff.address.toLowerCase().includes(searchText.toLowerCase())),
    );

    const hasLeft = filteredStaff.some((t) => t.status === 'left');
    const columnsToRender = hasLeft ? columns : columns.filter((c) => c.key !== 'daysOff');

    useEffect(() => {
        const maxPage = Math.max(1, Math.ceil(filteredStaff.length / pageSize));
        if (tablePage > maxPage) setTablePage(maxPage);
    }, [pageSize, tablePage, filteredStaff.length]);

    return (
        <div className="p-8 min-h-screen" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
            {/* Header */}
            <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                    <UserCog size={32} style={{ color: '#a11c2d' }} />
                    <h1 className="text-3xl font-bold text-text">Quản lý nhân viên</h1>
                </div>
                <p className="text-gray-500">Quản lý thông tin nhân viên trong hệ thống</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' }}
                        >
                            <UserCog size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Tổng nhân viên</p>
                            <p className="text-3xl font-bold text-orange-600">{staffList.length}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)' }}
                        >
                            <UserCog size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Đang làm việc</p>
                            <p className="text-3xl font-bold text-green-600">{staffList.length}</p>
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
                                {filteredStaff.length}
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
                        Thêm nhân viên
                    </Button>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                <Table
                    columns={columnsToRender}
                    dataSource={filteredStaff}
                    loading={loading}
                    rowKey="id"
                    scroll={{ x: 1000 }}
                    pagination={{
                        current: tablePage,
                        pageSize: pageSize,
                        showSizeChanger: false,
                        total: filteredStaff.length,
                        showTotal: (total) => `Tổng ${total} nhân viên`,
                        onChange: (page) => setTablePage(page),
                    }}
                    className="custom-table"
                />
            </div>

            {/* Add/Edit Modal */}
            <Modal
                title={
                    <div className="flex items-center gap-2">
                        <UserCog size={20} style={{ color: '#a11c2d' }} />
                        <span>{editingStaff ? 'Chỉnh sửa nhân viên' : 'Thêm nhân viên mới'}</span>
                    </div>
                }
                open={isModalOpen}
                onOk={handleModalOk}
                onCancel={handleModalCancel}
                okText={editingStaff ? 'Cập nhật' : 'Thêm'}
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
                width={600}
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

                    {!editingStaff && (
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

export default StaffPage;
