import { useState, useEffect, useRef } from 'react';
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
import { Table, Button, Input, Modal, Form, Select, message, DatePicker } from 'antd';
import dayjs from 'dayjs';
import {
    requestCreateUser,
    requestDeleteUser,
    requestGetAllUserAdmin,
    requestUpdateStudent,
} from '../../config/UserRequest';
import { requestGetDepartments } from '../../config/DepartmentRequest';
import { requestGetMajors } from '../../config/MajorsRequest';
import { requestGetClasses } from '../../config/ClassRequest';
import { requestGetAllRoles } from '../../config/RoleRequest';

function StudentsPage() {
    const [searchText, setSearchText] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingStudent, setEditingStudent] = useState(null);
    const [students, setStudents] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [majors, setMajors] = useState([]);
    const [classes, setClasses] = useState([]);
    const [filteredMajors, setFilteredMajors] = useState([]);
    const [filteredClasses, setFilteredClasses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [roles, setRoles] = useState([]);
    const [form] = Form.useForm();
    const pageSize = 5;
    const [tablePage, setTablePage] = useState(1);
    const [leftEnabledMap, setLeftEnabledMap] = useState({});
    const scheduledLeftIdsRef = useRef(new Set());
    const leftTimersRef = useRef({});
    const leftBaseTimesRef = useRef({});
    const [tick, setTick] = useState(0);

    useEffect(() => {
        fetchStudents();
        fetchDepartments();
        fetchMajors();
        fetchClasses();
        fetchRoles();
    }, []);

    useEffect(() => {
        students.forEach((stu) => {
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
    }, [students]);

    useEffect(() => {
        const hasLeft = students.some((s) => s.status === 'left');
        if (!hasLeft) return;
        // Định nghĩa 60 giây
        const i = setInterval(() => setTick((t) => t + 1), 60000);

        /* // Định nghĩa 1 giây
        const i = setInterval(() => setTick((t) => t + 1), 1000); */
        
        return () => clearInterval(i);
    }, [students]);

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

    const fetchStudents = async () => {
        setLoading(true);
        try {
            const res = await requestGetAllUserAdmin();
            // Filter only students (role === 'student')
            const studentData = (res.metadata || [])
                .filter((user) => user.roleName === 'student')
                .sort((a, b) => a.id - b.id);
            setStudents(studentData);
            const lastPage = Math.max(1, Math.ceil(studentData.length / pageSize));
            setTablePage((prev) => Math.min(prev, lastPage));
            setLoading(false);
        } catch (error) {
            message.error('Lỗi khi tải danh sách sinh viên');
            setLoading(false);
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

    const handleDepartmentChange = (departmentId) => {
        // Filter majors based on selected department
        const filteredM = majors.filter((major) => major.departmentId === departmentId);
        setFilteredMajors(filteredM);
        // Filter classes based on selected department (facultyId)
        const filteredC = classes.filter((classItem) => classItem.facultyId === departmentId);
        setFilteredClasses(filteredC);
        // Reset major and class fields when department changes
        form.setFieldsValue({ majorId: undefined, classId: undefined });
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
            title: 'Mã SV',
            dataIndex: 'studentCode',
            key: 'studentCode',
            width: 140,
            render: (text) => <span className="font-mono text-gray-700">{text || 'Chưa có'}</span>,
        },
        {
            title: 'Trạng thái',
            dataIndex: 'status',
            key: 'status',
            width: 140,
            render: (text) => {
                const map = {
                    active: 'Đang học',
                    suspended: 'Tạm dừng',
                    left: 'Nghỉ học',
                    graduated: 'Tốt nghiệp',
                };
                return <span className="text-gray-700">{map[text] || 'Chưa có'}</span>;
            },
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
                if (!base || !base.isValid()) return '0 giây';
                void tick;
                /* const diffSeconds = dayjs().diff(base, 'second'); 
                return `${diffSeconds} giây`; */

                const diffMonths = dayjs().diff(base, 'month');
                if (diffMonths >= 1) {
                    const afterMonths = base.add(diffMonths, 'month').startOf('day');
                    const today = dayjs().startOf('day'); 
                    const diffDays = today.diff(afterMonths, 'day'); 
                    if (diffDays >= 1) { 
                        return `${diffMonths} tháng ${diffDays} ngày`; 
                    }
                    return `${diffMonths} tháng 1 ngày`;
                }
                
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
                const persistentDisabled = ['active', 'suspended', 'graduated'].includes(record.status);
                const base =
                    leftBaseTimesRef.current[record.id] ||
                    (record.updatedAt ? dayjs(record.updatedAt) : record.endDate ? dayjs(record.endDate) : null);

                // Tính số tháng trôi qua
                const months = base && base.isValid() ? dayjs().diff(base, 'month') : 0;

                /* // Tính số giây trôi qua
                const seconds = base && base.isValid() ? dayjs().diff(base, 'second') : 0; */
                
                // Disable nút Xóa nếu status = "left" và hiển thị lại sau khi nghỉ được 6 tháng
                const leftDisabled = record.status === 'left' && months < 6;

                /* // Disable nút Xóa nếu status = "left" và hiện lại sau khi nghỉ được 5 giây
                const leftDisabled = record.status === 'left' && seconds < 5; */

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
        setEditingStudent(record);
        // Filter majors for the selected department
        if (record.departmentId) {
            const filteredM = majors.filter((major) => major.departmentId === record.departmentId);
            setFilteredMajors(filteredM);
            // Filter classes for the selected department (facultyId)
            const filteredC = classes.filter((classItem) => classItem.facultyId === record.departmentId);
            setFilteredClasses(filteredC);
        }
        form.setFieldsValue({
            fullName: record.fullName,
            email: record.email,
            phone: record.phone,
            address: record.address,
            birthDay: record.birthDay ? dayjs(record.birthDay) : null,
            departmentId: record.departmentId,
            roleId: roles.find((role) => role.name === 'student')?.id,
            majorId: record.majorId,
            classId: record.classId,
            startDate: record.startDate ? dayjs(record.startDate) : null,
            endDate: record.endDate ? dayjs(record.endDate) : null,
            studentCode: record.studentCode,
            status: record.status || 'active',
        });
        setIsModalOpen(true);
    };

    const handleDelete = (record) => {
        Modal.confirm({
            title: 'Xác nhận xóa',
            content: `Bạn có chắc chắn muốn xóa sinh viên "${record.fullName}"?`,
            okText: 'Xóa',
            cancelText: 'Hủy',
            okButtonProps: {
                danger: true,
            },
            onOk: async () => {
                try {
                    await requestDeleteUser(record.id);
                    message.success('Xóa sinh viên thành công!');
                    fetchStudents();
                } catch (error) {
                    message.error('Lỗi khi xóa sinh viên');
                }
            },
        });
    };

    const handleAddNew = () => {
        setEditingStudent(null);
        setFilteredMajors([]);
        setFilteredClasses([]);
        form.resetFields();
        form.setFieldsValue({ status: 'active' });
        setIsModalOpen(true);
    };

    const handleModalOk = () => {
        form.validateFields()
            .then(async (values) => {
                try {
                    // Format dates to ISO string if exists
                    const formattedValues = {
                        ...values,
                        roleId: roles.find((role) => role.name === 'student')?.id,
                        birthDay: values.birthDay ? values.birthDay.format('YYYY-MM-DD') : null,
                        startDate: values.startDate ? values.startDate.format('YYYY-MM-DD') : null,
                        endDate: values.endDate ? values.endDate.format('YYYY-MM-DD') : null,
                        departmentId: values.departmentId,
                        majorId: values.majorId,
                        classId: values.classId,
                        status: values.status || 'active',
                    };

                    if (editingStudent) {
                        await requestUpdateStudent(editingStudent.id, formattedValues);
                        message.success('Cập nhật sinh viên thành công!');
                    } else {
                        await requestCreateUser(formattedValues);
                        message.success('Thêm sinh viên thành công!');
                    }

                    setIsModalOpen(false);
                    form.resetFields();
                    setEditingStudent(null);
                    setFilteredMajors([]);
                    setFilteredClasses([]);
                    const totalAfter = students.length + (editingStudent ? 0 : 1);
                    const lastPageAfter = Math.max(1, Math.ceil(totalAfter / pageSize));
                    setTablePage(lastPageAfter);
                    await fetchStudents();
                } catch (error) {
                    console.log(error);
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
        setEditingStudent(null);
        setFilteredMajors([]);
        setFilteredClasses([]);
    };

    const filteredStudents = students.filter(
        (student) =>
            student.fullName.toLowerCase().includes(searchText.toLowerCase()) ||
            student.email.toLowerCase().includes(searchText.toLowerCase()) ||
            (student.phone && student.phone.includes(searchText)) ||
            (student.address && student.address.toLowerCase().includes(searchText.toLowerCase())) ||
            (student.studentCode && student.studentCode.toLowerCase().includes(searchText.toLowerCase())),
    );

    const hasLeft = filteredStudents.some((s) => s.status === 'left');
    const columnsToRender = hasLeft ? columns : columns.filter((c) => c.key !== 'daysOff');

    useEffect(() => {
        const maxPage = Math.max(1, Math.ceil(filteredStudents.length / pageSize));
        if (tablePage > maxPage) setTablePage(maxPage);
    }, [pageSize, tablePage, filteredStudents.length]);

    useEffect(() => {
        setTablePage(1);
    }, [searchText]);

    return (
        <div className="p-8 min-h-screen" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
            {/* Header */}
            <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                    <UsersIcon size={32} style={{ color: '#a11c2d' }} />
                    <h1 className="text-3xl font-bold text-text">Quản lý sinh viên</h1>
                </div>
                <p className="text-gray-500">Quản lý thông tin sinh viên trong hệ thống</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)' }}
                        >
                            <UsersIcon size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Tổng sinh viên</p>
                            <p className="text-3xl font-bold text-green-600">{students.length}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #0EA5E9 0%, #06B6D4 100%)' }}
                        >
                            <GraduationCap size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Số lớp</p>
                            <p className="text-3xl font-bold text-blue-600">{classes.length}</p>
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
                            <p className="text-3xl font-bold text-orange-600">{filteredStudents.length}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #a11c2d 0%, #f05a6b 100%)' }}
                        >
                            <UsersIcon size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Mới nhập học</p>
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
                            placeholder="Tìm kiếm theo tên, email, SĐT..."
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
                        Thêm sinh viên
                    </Button>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                <Table
                    columns={columnsToRender}
                    dataSource={filteredStudents}
                    loading={loading}
                    rowKey="id"
                    scroll={{ x: 'max-content' }}
                    sticky
                    pagination={{
                        current: tablePage,
                        pageSize: pageSize,
                        showSizeChanger: false,
                        total: filteredStudents.length,
                        showTotal: (total) => `Tổng ${total} sinh viên`,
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
                        <span>{editingStudent ? 'Chỉnh sửa sinh viên' : 'Thêm sinh viên mới'}</span>
                    </div>
                }
                open={isModalOpen}
                onOk={handleModalOk}
                onCancel={handleModalCancel}
                okText={editingStudent ? 'Cập nhật' : 'Thêm'}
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
                            name="studentCode"
                            label="Mã sinh viên"
                            rules={[
                                { required: true, message: 'Vui lòng nhập mã sinh viên!' },
                                { max: 255, message: 'Mã sinh viên không quá 255 ký tự!' },
                            ]}
                        >
                            <Input placeholder="VD: SV2021001" size="large" disabled={!!editingStudent} />
                        </Form.Item>

                        <Form.Item
                            name="phone"
                            label="Số điện thoại"
                            rules={[{ pattern: /^[0-9]{10,11}$/, message: 'Số điện thoại không hợp lệ!' }]}
                        >
                            <Input placeholder="VD: 0901234567" size="large" />
                        </Form.Item>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <Form.Item name="birthDay" label="Ngày sinh">
                            <DatePicker
                                placeholder="Chọn ngày sinh"
                                size="large"
                                style={{ width: '100%' }}
                                format="DD/MM/YYYY"
                            />
                        </Form.Item>
                        <Form.Item name="address" label="Địa chỉ">
                            <Input placeholder="VD: Hà Nội" size="large" />
                        </Form.Item>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        <Form.Item
                            name="departmentId"
                            label="Khoa"
                            rules={[{ required: true, message: 'Vui lòng chọn khoa!' }]}
                        >
                            <Select
                                placeholder="Chọn khoa"
                                size="large"
                                onChange={handleDepartmentChange}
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

                        <Form.Item
                            name="majorId"
                            label="Ngành"
                            rules={[{ required: true, message: 'Vui lòng chọn ngành!' }]}
                        >
                            <Select
                                placeholder="Chọn ngành"
                                size="large"
                                disabled={filteredMajors.length === 0}
                                showSearch
                                optionFilterProp="children"
                            >
                                {filteredMajors.map((major) => (
                                    <Select.Option key={major.id} value={major.id}>
                                        {major.majorName}
                                    </Select.Option>
                                ))}
                            </Select>
                        </Form.Item>

                        <Form.Item name="classId" label="Lớp">
                            <Select
                                placeholder="Chọn lớp"
                                size="large"
                                disabled={filteredClasses.length === 0}
                                showSearch
                                optionFilterProp="children"
                                allowClear
                            >
                                {filteredClasses.map((classItem) => (
                                    <Select.Option key={classItem.id} value={classItem.id}>
                                        {classItem.className}
                                    </Select.Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Form.Item name="startDate" label="Ngày bắt đầu học">
                            <DatePicker
                                placeholder="Chọn ngày bắt đầu"
                                size="large"
                                style={{ width: '100%' }}
                                format="DD/MM/YYYY"
                            />
                        </Form.Item>

                        <Form.Item name="endDate" label="Ngày kết thúc (dự kiến)">
                            <DatePicker
                                placeholder="Chọn ngày kết thúc"
                                size="large"
                                style={{ width: '100%' }}
                                format="DD/MM/YYYY"
                            />
                        </Form.Item>
                    </div>

                    <Form.Item name="status" label="Trạng thái">
                        <Select placeholder="Chọn trạng thái" size="large">
                            <Select.Option value="active">Đang học</Select.Option>
                            <Select.Option value="suspended">Tạm dừng</Select.Option>
                            <Select.Option value="left">Nghỉ học</Select.Option>
                            <Select.Option value="graduated">Tốt nghiệp</Select.Option>
                        </Select>
                    </Form.Item>

                    {!editingStudent && (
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

export default StudentsPage;
