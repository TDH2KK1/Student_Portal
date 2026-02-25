import { useState, useEffect } from 'react';
import { GraduationCap, Plus, Search, Edit2, Trash2, Users, AlertTriangle } from 'lucide-react';
import { Table, Button, Input, Modal, Form, Select, message, Tooltip, Tag } from 'antd';
import { requestGetTeacher } from '../../config/UserRequest';
import { requestGetDepartments } from '../../config/DepartmentRequest';
import {
    requestCreateClass,
    requestDeleteClass,
    requestGetClasses,
    requestUpdateClass,
} from '../../config/ClassRequest';

function ClassesPage() {
    const [searchText, setSearchText] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingClass, setEditingClass] = useState(null);
    const [classes, setClasses] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [teachers, setTeachers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [form] = Form.useForm();
    const pageSize = 5;
    const [tablePage, setTablePage] = useState(1);
    const [serverTotal, setServerTotal] = useState(0);

    useEffect(() => {
        fetchClasses(tablePage, pageSize, searchText);
        fetchDepartments();
        fetchTeachers();
    }, []);

    const fetchClasses = async (page = 1, limit = pageSize, search = '') => {
        setLoading(true);
        try {
            const res = await requestGetClasses({ page, limit, search });
            setClasses(res.metadata || []);
            const total = res.pagination?.total || (res.metadata || []).length;
            setServerTotal(total);
            const lastPage = Math.max(1, Math.ceil(total / limit));
            setTablePage((prev) => Math.min(prev, lastPage));
            setLoading(false);
        } catch (error) {
            message.error('Lỗi khi tải danh sách lớp học');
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

    const fetchTeachers = async () => {
        try {
            const res = await requestGetTeacher();
            setTeachers(res.metadata);
        } catch (error) {
            message.error('Lỗi khi tải danh sách giảng viên');
        }
    };

    const columns = [
        {
            title: 'Mã lớp',
            dataIndex: 'classCode',
            key: 'classCode',
            width: 150,
            render: (text) => <span className="font-semibold text-primary">{text}</span>,
        },
        {
            title: 'Tên lớp',
            dataIndex: 'className',
            key: 'className',
            width: 250,
            render: (text) => <span className="font-medium">{text}</span>,
        },
        {
            title: 'Khoa',
            dataIndex: 'departmentName',
            key: 'departmentName',
            width: 200,
            render: (text) => <span className="text-gray-600">{text}</span>,
        },
        {
            title: 'Giảng viên chủ nhiệm',
            dataIndex: 'teacherName',
            key: 'teacherName',
            width: 200,
            render: (text) => <span className="text-gray-700 font-medium">{text}</span>,
        },
        {
            title: 'Số sinh viên',
            dataIndex: 'studentCount',
            key: 'studentCount',
            width: 130,
            align: 'center',
            render: (count, record) => (
                <div className="flex items-center justify-center gap-2">
                    <Users size={16} className="text-gray-500" />
                    <span className="font-semibold">{count || 0}</span>
                    {!record.canDelete && count > 0 && (
                        <Tooltip title="Có sinh viên trong lớp, không thể xóa">
                            <AlertTriangle size={14} className="text-orange-500" />
                        </Tooltip>
                    )}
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
                    <Tooltip title={!record.canDelete ? 'Không thể xóa vì có sinh viên trong lớp' : 'Xóa lớp'}>
                        <button
                            className={`p-2 rounded-lg transition-colors ${
                                record.canDelete
                                    ? 'hover:bg-red-50 cursor-pointer'
                                    : 'opacity-50 cursor-not-allowed bg-gray-100'
                            }`}
                            onClick={() => record.canDelete && handleDelete(record)}
                            disabled={!record.canDelete}
                        >
                            <Trash2 size={16} className={record.canDelete ? 'text-red-500' : 'text-gray-400'} />
                        </button>
                    </Tooltip>
                </div>
            ),
        },
    ];

    const handleEdit = (record) => {
        setEditingClass(record);
        form.setFieldsValue({
            classCode: record.classCode,
            className: record.className,
            facultyId: record.facultyId,
            teacherId: record.teacherId,
        });
        setIsModalOpen(true);
    };

    const handleDelete = (record) => {
        if (!record.canDelete) {
            message.warning('Không thể xóa lớp này vì có sinh viên trong lớp!');
            return;
        }

        Modal.confirm({
            title: 'Xác nhận xóa',
            content: `Bạn có chắc chắn muốn xóa lớp "${record.className}"?`,
            okText: 'Xóa',
            cancelText: 'Hủy',
            okButtonProps: {
                danger: true,
            },
            onOk: async () => {
                try {
                    await requestDeleteClass(record.id);

                    message.success('Xóa lớp thành công!');
                    fetchClasses();
                } catch (error) {
                    message.error(error.response?.data?.message || 'Lỗi khi xóa lớp');
                }
            },
        });
    };

    const handleAddNew = () => {
        setEditingClass(null);
        form.resetFields();
        setIsModalOpen(true);
    };

    const handleModalOk = () => {
        form.validateFields()
            .then(async (values) => {
                try {
                    if (editingClass) {
                        // TODO: Call update API
                        await requestUpdateClass(editingClass.id, values);
                        message.success('Cập nhật lớp thành công!');
                    } else {
                        await requestCreateClass(values);
                        message.success('Thêm lớp thành công!');
                    }

                    setIsModalOpen(false);
                    form.resetFields();
                    setEditingClass(null);
                    const totalAfter = serverTotal + (editingClass ? 0 : 1);
                    const lastPageAfter = Math.max(1, Math.ceil(totalAfter / pageSize));
                    setTablePage(lastPageAfter);
                    await fetchClasses(lastPageAfter, pageSize, searchText);
                } catch (error) {
                    message.error(error.response?.data?.message || 'Có lỗi xảy ra');
                }
            })
            .catch((err) => {
                message.error('Vui lòng nhập đúng điều kiện');
            });
    };

    const handleModalCancel = () => {
        setIsModalOpen(false);
        form.resetFields();
        setEditingClass(null);
    };

    const filteredClasses = classes.filter(
        (cls) =>
            cls.classCode.toLowerCase().includes(searchText.toLowerCase()) ||
            cls.className.toLowerCase().includes(searchText.toLowerCase()) ||
            cls.facultyName.toLowerCase().includes(searchText.toLowerCase()) ||
            cls.teacherName.toLowerCase().includes(searchText.toLowerCase()),
    );

    // Calculate stats
    const totalStudents = classes.reduce((sum, cls) => sum + (cls.studentCount || 0), 0);
    const avgStudents = classes.length > 0 ? Math.round(totalStudents / classes.length) : 0;

    return (
        <div className="p-8 min-h-screen" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
            {/* Header */}
            <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                    <GraduationCap size={32} style={{ color: '#a11c2d' }} />
                    <h1 className="text-3xl font-bold text-text">Quản lý lớp học</h1>
                </div>
                <p className="text-gray-500">Quản lý thông tin các lớp học trong trường</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #a11c2d 0%, #f05a6b 100%)' }}
                        >
                            <GraduationCap size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Tổng số lớp</p>
                            <p className="text-3xl font-bold" style={{ color: '#a11c2d' }}>
                                {serverTotal}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #0EA5E9 0%, #06B6D4 100%)' }}
                        >
                            <Users size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Tổng sinh viên</p>
                            <p className="text-3xl font-bold text-blue-600">{totalStudents}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)' }}
                        >
                            <Users size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Sinh viên TB/Lớp</p>
                            <p className="text-3xl font-bold text-green-600">{avgStudents}</p>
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
                            <p className="text-3xl font-bold text-orange-600">{filteredClasses.length}</p>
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
                            placeholder="Tìm kiếm theo mã lớp, tên lớp, khoa, giảng viên..."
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
                        Thêm lớp mới
                    </Button>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                <Table
                    columns={columns}
                    dataSource={filteredClasses}
                    loading={loading}
                    rowKey="id"
                    scroll={{ x: 1000 }}
                    pagination={{
                        current: tablePage,
                        pageSize: pageSize,
                        showSizeChanger: false,
                        total: serverTotal,
                        showTotal: (total) => `Tổng ${total} lớp`,
                        onChange: (page) => {
                            setTablePage(page);
                            fetchClasses(page, pageSize, searchText);
                        },
                    }}
                    className="custom-table"
                />
            </div>

            {/* Add/Edit Modal */}
            <Modal
                title={
                    <div className="flex items-center gap-2">
                        <GraduationCap size={20} style={{ color: '#a11c2d' }} />
                        <span>{editingClass ? 'Chỉnh sửa lớp học' : 'Thêm lớp học mới'}</span>
                    </div>
                }
                open={isModalOpen}
                onOk={handleModalOk}
                onCancel={handleModalCancel}
                okText={editingClass ? 'Cập nhật' : 'Thêm'}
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
                    <Form.Item
                        name="classCode"
                        label="Mã lớp"
                        rules={[
                            { required: true, message: 'Vui lòng nhập mã lớp!' },
                            { max: 20, message: 'Mã lớp không quá 20 ký tự!' },
                        ]}
                    >
                        <Input placeholder="VD: CNTT-K65" size="large" disabled={!!editingClass} />
                    </Form.Item>

                    <Form.Item
                        name="className"
                        label="Tên lớp"
                        rules={[
                            { required: true, message: 'Vui lòng nhập tên lớp!' },
                            { max: 255, message: 'Tên lớp không quá 255 ký tự!' },
                        ]}
                    >
                        <Input placeholder="VD: Công nghệ thông tin K65" size="large" />
                    </Form.Item>

                    <Form.Item
                        name="facultyId"
                        label="Khoa"
                        rules={[{ required: true, message: 'Vui lòng chọn khoa!' }]}
                    >
                        <Select placeholder="Chọn khoa" size="large" showSearch optionFilterProp="children">
                            {departments.map((dept) => (
                                <Select.Option key={dept.id} value={dept.id}>
                                    {dept.departmentCode} - {dept.departmentName}
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item>

                    <Form.Item
                        name="teacherId"
                        label="Giảng viên chủ nhiệm"
                        rules={[{ required: true, message: 'Vui lòng chọn giảng viên!' }]}
                    >
                        <Select placeholder="Chọn giảng viên" size="large" showSearch optionFilterProp="children">
                            {teachers.map((teacher) => (
                                <Select.Option key={teacher.id} value={teacher.id}>
                                    {teacher.fullName}
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}

export default ClassesPage;
