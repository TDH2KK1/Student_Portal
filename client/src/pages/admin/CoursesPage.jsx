import { useState, useEffect } from 'react';
import { BookOpen, Plus, Search, Edit2, Trash2, Award, AlertTriangle } from 'lucide-react';
import { Table, Button, Input, Modal, Form, Select, InputNumber, message, Tag, Tooltip } from 'antd';

import { requestGetDepartments } from '../../config/DepartmentRequest';
import { requestGetMajors } from '../../config/MajorsRequest';
import {
    requestGetCourses,
    requestCreateCourse,
    requestUpdateCourse,
    requestDeleteCourse,
} from '../../config/CoursesRequest';

function CoursesPage() {
    const [searchText, setSearchText] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCourse, setEditingCourse] = useState(null);
    const [courses, setCourses] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [majors, setMajors] = useState([]);
    const [filteredMajors, setFilteredMajors] = useState([]);
    const [loading, setLoading] = useState(false);
    const [form] = Form.useForm();
    const [tablePage, setTablePage] = useState(1);
    const pageSize = 5;
    const [serverTotal, setServerTotal] = useState(0);

    useEffect(() => {
        fetchCourses(tablePage, pageSize, searchText);
        fetchDepartments();
        fetchMajors();
    }, []);

    const fetchCourses = async (page = 1, limit = pageSize, search = '') => {
        setLoading(true);
        try {
            const res = await requestGetCourses({ page, limit, search });
            const sorted = (res.metadata || []).slice();
            setCourses(sorted);
            const total = res.pagination?.total || sorted.length;
            setServerTotal(total);
            const lastPage = Math.max(1, Math.ceil(total / limit));
            setTablePage((prev) => Math.min(prev, lastPage));
            setLoading(false);
        } catch (error) {
            message.error('Lỗi khi tải danh sách môn học');
            setLoading(false);
        }
    };

    const fetchDepartments = async () => {
        try {
            const res = await requestGetDepartments();
            setDepartments(res.metadata);
            setLoading(false);
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    };

    const fetchMajors = async () => {
        try {
            const res = await requestGetMajors();
            setMajors(res.metadata);
            setLoading(false);
        } catch (error) {
            message.error('Lỗi khi tải danh sách ngành');
            setLoading(false);
        }
    };

    const handleDepartmentChange = (departmentId) => {
        // Filter majors based on selected department
        const filtered = majors.filter((major) => major.departmentId === departmentId);
        setFilteredMajors(filtered);
        // Reset major field when department changes
        form.setFieldsValue({ majorId: undefined });
    };

    const columns = [
        {
            title: 'Mã môn học',
            dataIndex: 'courseCode',
            key: 'courseCode',
            width: 120,
            render: (text) => <span className="font-semibold text-primary">{text}</span>,
        },
        {
            title: 'Tên môn học',
            dataIndex: 'courseName',
            key: 'courseName',
            width: 250,
            render: (text) => <span className="font-medium">{text}</span>,
        },
        {
            title: 'Khoa',
            dataIndex: 'departmentName',
            key: 'departmentName',
            width: 150,
            render: (text) => <span className="text-gray-600 text-sm">{text}</span>,
        },
        {
            title: 'Ngành',
            dataIndex: 'majorName',
            key: 'majorName',
            width: 180,
            render: (text) => <span className="text-gray-600 text-sm">{text}</span>,
        },
        {
            title: 'Tín chỉ',
            dataIndex: 'credit',
            key: 'credit',
            width: 100,
            align: 'center',
            render: (credit) => (
                <Tag color="blue" className="font-semibold">
                    {credit} TC
                </Tag>
            ),
        },
        {
            title: 'Học kỳ',
            dataIndex: 'semester',
            key: 'semester',
            width: 100,
            align: 'center',
            render: (semester) => (
                <Tag color="green" className="font-semibold">
                    HK {semester}
                </Tag>
            ),
        },
        {
            title: 'Học phần mở',
            key: 'relations',
            width: 120,
            align: 'center',
            render: (_, record) => {
                const openCourses = record.relations?.openCourses || 0;

                if (openCourses === 0) {
                    return <Tag color="green">0</Tag>;
                }

                return (
                    <Tooltip title={`Có ${openCourses} học phần mở từ môn này`}>
                        <Tag color="orange" className="cursor-pointer">
                            <AlertTriangle size={12} className="inline mr-1" />
                            {openCourses}
                        </Tag>
                    </Tooltip>
                );
            },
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
                    <Tooltip title={!record.canDelete ? 'Không thể xóa vì có học phần mở liên quan' : 'Xóa môn học'}>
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
        setEditingCourse(record);
        // Filter majors for the selected department
        const filtered = majors.filter((major) => major.departmentId === record.departmentId);
        setFilteredMajors(filtered);
        form.setFieldsValue({
            courseCode: record.courseCode,
            courseName: record.courseName,
            description: record.description,
            departmentId: record.departmentId,
            majorId: record.majorId,
            credit: record.credit,
            semester: record.semester,
        });
        setIsModalOpen(true);
    };

    const handleDelete = (record) => {
        if (!record.canDelete) {
            message.warning('Không thể xóa môn học này vì có học phần mở liên quan!');
            return;
        }

        Modal.confirm({
            title: 'Xác nhận xóa',
            content: `Bạn có chắc chắn muốn xóa môn học "${record.courseName}"?`,
            okText: 'Xóa',
            cancelText: 'Hủy',
            okButtonProps: {
                danger: true,
            },
            onOk: async () => {
                try {
                    await requestDeleteCourse(record.id);

                    message.success('Xóa môn học thành công!');
                    fetchCourses();
                } catch (error) {
                    message.error(error.response?.data?.message || 'Lỗi khi xóa môn học');
                }
            },
        });
    };

    const handleAddNew = () => {
        setEditingCourse(null);
        setFilteredMajors([]);
        form.resetFields();
        setIsModalOpen(true);
    };

    const handleModalOk = () => {
        form.validateFields()
            .then(async (values) => {
                try {
                    if (editingCourse) {
                        await requestUpdateCourse(editingCourse.id, values);
                        message.success('Cập nhật môn học thành công!');
                    } else {
                        await requestCreateCourse(values);
                        message.success('Thêm môn học thành công!');
                    }

                    setIsModalOpen(false);
                    form.resetFields();
                    setEditingCourse(null);
                    setFilteredMajors([]);
                    const totalAfter = serverTotal + (editingCourse ? 0 : 1);
                    const lastPageAfter = Math.max(1, Math.ceil(totalAfter / pageSize));
                    setTablePage(lastPageAfter);
                    await fetchCourses(lastPageAfter, pageSize, searchText);
                } catch (error) {
                    // message.error(editingCourse ? 'Lỗi khi cập nhật môn học' : 'Lỗi khi thêm môn học');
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
        setEditingCourse(null);
        setFilteredMajors([]);
    };

    const filteredCourses = courses.filter(
        (course) =>
            course.courseCode.toLowerCase().includes(searchText.toLowerCase()) ||
            course.courseName.toLowerCase().includes(searchText.toLowerCase()) ||
            course.departmentName.toLowerCase().includes(searchText.toLowerCase()) ||
            course.majorName.toLowerCase().includes(searchText.toLowerCase()),
    );

    // Calculate stats
    const totalCredits = courses.reduce((sum, course) => sum + course.credit, 0);
    const uniqueSemesters = [...new Set(courses.map((c) => c.semester))].length;

    return (
        <div className="p-8 min-h-screen" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
            {/* Header */}
            <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                    <BookOpen size={32} style={{ color: '#a11c2d' }} />
                    <h1 className="text-3xl font-bold text-text">Quản lý môn học</h1>
                </div>
                <p className="text-gray-500">Quản lý thông tin các môn học trong trường</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #a11c2d 0%, #f05a6b 100%)' }}
                        >
                            <BookOpen size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Tổng môn học</p>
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
                            <Award size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Tổng tín chỉ</p>
                            <p className="text-3xl font-bold text-blue-600">{totalCredits}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)' }}
                        >
                            <BookOpen size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Số học kỳ</p>
                            <p className="text-3xl font-bold text-green-600">{uniqueSemesters}</p>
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
                            <p className="text-3xl font-bold text-orange-600">{filteredCourses.length}</p>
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
                            placeholder="Tìm kiếm theo mã môn học, tên, khoa, ngành..."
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
                        Thêm môn học mới
                    </Button>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                <Table
                    columns={columns}
                    dataSource={filteredCourses}
                    loading={loading}
                    rowKey="id"
                    scroll={{ x: 1200 }}
                    pagination={{
                        current: tablePage,
                        pageSize: pageSize,
                        showSizeChanger: false,
                        total: serverTotal,
                        showTotal: (total) => `Tổng ${total} môn học`,
                        onChange: (page) => {
                            setTablePage(page);
                            fetchCourses(page, pageSize, searchText);
                        },
                    }}
                    className="custom-table"
                />
            </div>

            {/* Add/Edit Modal */}
            <Modal
                title={
                    <div className="flex items-center gap-2">
                        <BookOpen size={20} style={{ color: '#a11c2d' }} />
                        <span>{editingCourse ? 'Chỉnh sửa môn học' : 'Thêm môn học mới'}</span>
                    </div>
                }
                open={isModalOpen}
                onOk={handleModalOk}
                onCancel={handleModalCancel}
                okText={editingCourse ? 'Cập nhật' : 'Thêm'}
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
                            name="courseCode"
                            label="Mã môn học"
                            rules={[
                                { required: true, message: 'Vui lòng nhập mã môn học!' },
                                { max: 20, message: 'Mã môn học không quá 20 ký tự!' },
                            ]}
                        >
                            <Input placeholder="VD: IT101" size="large" disabled={!!editingCourse} />
                        </Form.Item>

                        <Form.Item
                            name="courseName"
                            label="Tên môn học"
                            rules={[
                                { required: true, message: 'Vui lòng nhập tên môn học!' },
                                { max: 255, message: 'Tên môn học không quá 255 ký tự!' },
                            ]}
                        >
                            <Input placeholder="VD: Lập trình căn bản" size="large" />
                        </Form.Item>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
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
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Form.Item
                            name="credit"
                            label="Số tín chỉ"
                            rules={[
                                { required: true, message: 'Vui lòng nhập số tín chỉ!' },
                                { type: 'number', min: 0, max: 10, message: 'Tín chỉ từ 0-10!' },
                            ]}
                        >
                            <InputNumber placeholder="VD: 3" size="large" style={{ width: '100%' }} />
                        </Form.Item>

                        <Form.Item
                            name="semester"
                            label="Học kỳ"
                            rules={[
                                { required: true, message: 'Vui lòng nhập học kỳ!' },
                                { type: 'number', min: 1, max: 3, message: 'Học kỳ từ 1-3!' },
                            ]}
                        >
                            <InputNumber placeholder="VD: 1" size="large" style={{ width: '100%' }} />
                        </Form.Item>
                    </div>

                    <Form.Item
                        name="description"
                        label="Mô tả"
                        rules={[{ max: 1000, message: 'Mô tả không quá 1000 ký tự!' }]}
                    >
                        <Input.TextArea placeholder="Nhập mô tả về môn học..." rows={4} size="large" />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}

export default CoursesPage;
