import { useState, useEffect } from 'react';
import { BookOpen, Plus, Search, Edit2, Trash2, Users, Calendar } from 'lucide-react';
import { Table, Button, Input, Modal, Form, Select, InputNumber, DatePicker, message, Tag } from 'antd';
import dayjs from 'dayjs';
import { requestGetTeacher } from '../../config/UserRequest';
import {
    requestCreateOpenCourse,
    requestDeleteOpenCourse,
    requestGetOpenCourses,
    requestUpdateOpenCourse,
} from '../../config/OpenCourse';
import { requestGetCourses } from '../../config/CoursesRequest';
import { requestGetDepartments } from '../../config/DepartmentRequest';
import { requestGetMajors } from '../../config/MajorsRequest';

function OpenCoursesPage() {
    const [searchText, setSearchText] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCourse, setEditingCourse] = useState(null);
    const [openCourses, setOpenCourses] = useState([]);
    const [courses, setCourses] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [majors, setMajors] = useState([]);
    const [filteredMajors, setFilteredMajors] = useState([]);
    const [teachers, setTeachers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedSemester, setSelectedSemester] = useState('all');
    const [form] = Form.useForm();
    const pageSize = 5;
    const [tablePage, setTablePage] = useState(1);

    useEffect(() => {
        fetchOpenCourses();
        fetchCourses();
        fetchDepartments();
        fetchMajors();
        fetchTeachers();
    }, []);

    const fetchOpenCourses = async () => {
        setLoading(true);
        try {
            const res = await requestGetOpenCourses();
            const sorted = (res.metadata || []).slice().sort((a, b) => a.id - b.id);
            setOpenCourses(sorted);
            const lastPage = Math.max(1, Math.ceil(sorted.length / pageSize));
            setTablePage((prev) => Math.min(prev, lastPage));
            setLoading(false);
        } catch (error) {
            message.error('Lỗi khi tải danh sách học phần mở');
            setLoading(false);
        }
    };

    const fetchCourses = async () => {
        try {
            const res = await requestGetCourses();
            setCourses(res.metadata);
            setLoading(false);
        } catch (error) {
            message.error('Lỗi khi tải danh sách học phần');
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
        try {
            const res = await requestGetTeacher();
            setTeachers(res.metadata);
            setLoading(false);
        } catch (error) {
            message.error(error.response.data.message);
        }
    };

    const handleDepartmentChange = (departmentId) => {
        // Filter majors based on selected department
        const filtered = majors.filter((major) => major.departmentId === departmentId);
        setFilteredMajors(filtered);
        // Reset major field when department changes
        form.setFieldsValue({ majorId: undefined });
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'active':
                return 'green';
            case 'full':
                return 'red';
            case 'upcoming':
                return 'blue';
            case 'ended':
                return 'gray';
            default:
                return 'default';
        }
    };

    const getStatusText = (status) => {
        switch (status) {
            case 'active':
                return 'Đang mở';
            case 'full':
                return 'Đã đầy';
            case 'upcoming':
                return 'Sắp mở';
            case 'ended':
                return 'Không mở';
            default:
                return status;
        }
    };

    const getCurrentSemester = () => {
        const m = dayjs().month() + 1; // 1-12
        if (m >= 2 && m <= 6) return 2;
        if (m >= 7 && m <= 8) return 3;
        return 1; // 9-1
    };

    const deriveStatus = (record) => {
        const currentStudents = Number(record.currentStudents || 0);
        const isFull = record.maxStudents !== undefined && currentStudents >= Number(record.maxStudents);
        if (isFull) return 'full';
        const cur = getCurrentSemester();
        const next = cur === 1 ? 2 : cur === 2 ? 3 : 1;
        const sem = Number(record.semester);
        if (sem === cur) return 'active';
        if (sem === next) return 'upcoming';
        return 'ended';
    };

    const columns = [
        {
            title: 'Tên học phần',
            dataIndex: 'courseName',
            key: 'courseName',
            width: 200,
            render: (text) => <span className="font-medium">{text}</span>,
        },
        {
            title: 'Khoa',
            dataIndex: 'departmentName',
            key: 'departmentName',
            width: 150,
            render: (text) => <span className="text-gray-600">{text}</span>,
        },
        {
            title: 'Ngành',
            dataIndex: 'majorName',
            key: 'majorName',
            width: 150,
            render: (text) => <span className="text-gray-600">{text}</span>,
        },
        {
            title: 'Giảng viên',
            dataIndex: 'teacherName',
            key: 'teacherName',
            width: 150,
        },
        {
            title: 'Học kỳ',
            dataIndex: 'semester',
            key: 'semester',
            width: 80,
            align: 'center',
            render: (semester) => (
                <Tag color="purple" className="font-semibold">
                    HK {semester}
                </Tag>
            ),
        },
        {
            title: 'Sinh viên',
            key: 'students',
            width: 130,
            align: 'center',
            render: (_, record) => (
                <div className="flex items-center justify-center gap-2">
                    <Users size={16} className="text-gray-500" />
                    <span className="font-semibold">{record.maxStudents}</span>
                </div>
            ),
        },
        {
            title: 'Thời gian',
            key: 'duration',
            width: 180,
            render: (_, record) => (
                <div className="text-xs text-gray-600">
                    <div className="flex items-center gap-1 mb-1">
                        <Calendar size={12} />
                        <span>{dayjs(record.startDate).format('DD/MM/YYYY')}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Calendar size={12} />
                        <span>{dayjs(record.endDate).format('DD/MM/YYYY')}</span>
                    </div>
                </div>
            ),
        },
        {
            title: 'Trạng thái',
            dataIndex: 'status',
            key: 'status',
            width: 120,
            align: 'center',
            render: (_, record) => {
                const status = deriveStatus(record);
                return (
                    <Tag color={getStatusColor(status)} className="font-semibold">
                        {getStatusText(status)}
                    </Tag>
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
        setEditingCourse(record);
        // Filter majors for the selected department
        if (record.departmentId) {
            const filtered = majors.filter((major) => major.departmentId === record.departmentId);
            setFilteredMajors(filtered);
        }
        form.setFieldsValue({
            courseId: record.courseId,
            departmentId: record.departmentId,
            majorId: record.majorId,
            teacherId: record.teacherId,
            semester: record.semester,
            maxStudents: record.maxStudents,
            startDate: dayjs(record.startDate),
            endDate: dayjs(record.endDate),
            schedule: record.schedule,
        });
        setIsModalOpen(true);
    };

    const handleDelete = (record) => {
        Modal.confirm({
            title: 'Xác nhận xóa',
            content: `Bạn có chắc chắn muốn xóa học phần "${record.courseName}"?`,
            okText: 'Xóa',
            cancelText: 'Hủy',
            okButtonProps: {
                danger: true,
            },
            onOk: async () => {
                try {
                    // TODO: Call delete API
                    await requestDeleteOpenCourse(record.id);

                    message.success('Xóa học phần thành công!');
                    fetchOpenCourses();
                } catch (error) {
                    message.error('Lỗi khi xóa học phần');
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
                    const formattedValues = {
                        ...values,
                        startDate: values.startDate.format('YYYY-MM-DD'),
                        endDate: values.endDate.format('YYYY-MM-DD'),
                    };

                    if (editingCourse) {
                        // TODO: Call update API
                        await requestUpdateOpenCourse(editingCourse.id, formattedValues);
                        message.success('Cập nhật học phần thành công!');
                    } else {
                        await requestCreateOpenCourse(formattedValues);
                        message.success('Thêm học phần thành công!');
                    }

                    setIsModalOpen(false);
                    form.resetFields();
                    setEditingCourse(null);
                    const totalAfter = openCourses.length + (editingCourse ? 0 : 1);
                    const lastPageAfter = Math.max(1, Math.ceil(totalAfter / pageSize));
                    setTablePage(lastPageAfter);
                    await fetchOpenCourses();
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
        setEditingCourse(null);
        setFilteredMajors([]);
    };

    const filteredCourses = openCourses.filter((course) => {
        const matchesSearch =
            course.courseId.toLowerCase().includes(searchText.toLowerCase()) ||
            course.courseName.toLowerCase().includes(searchText.toLowerCase()) ||
            course.teacherName.toLowerCase().includes(searchText.toLowerCase());
        const matchesSemester = selectedSemester === 'all' || course.semester === parseInt(selectedSemester);
        return matchesSearch && matchesSemester;
    });

    useEffect(() => {
        const maxPage = Math.max(1, Math.ceil(filteredCourses.length / pageSize));
        if (tablePage > maxPage) setTablePage(maxPage);
    }, [pageSize, tablePage, filteredCourses.length]);

    useEffect(() => {
        setTablePage(1);
    }, [searchText, selectedSemester]);

    // Calculate stats
    const activeCount = openCourses.filter((c) => deriveStatus(c) === 'active').length;
    const fullCount = openCourses.filter((c) => deriveStatus(c) === 'full').length;
    const totalStudents = openCourses.reduce((sum, c) => sum + (Number(c?.currentStudents) || 0), 0);

    return (
        <div className="p-8 min-h-screen" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
            {/* Header */}
            <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                    <BookOpen size={32} style={{ color: '#a11c2d' }} />
                    <h1 className="text-3xl font-bold text-text">Quản lý học phần mở</h1>
                </div>
                <p className="text-gray-500">Quản lý các học phần đang mở đăng ký</p>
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
                            <p className="text-gray-600 text-sm">Tổng học phần</p>
                            <p className="text-3xl font-bold" style={{ color: '#a11c2d' }}>
                                {openCourses.length}
                            </p>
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
                            <p className="text-gray-600 text-sm">Đang mở</p>
                            <p className="text-3xl font-bold text-green-600">{activeCount}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #DC2626 0%, #B91C1C 100%)' }}
                        >
                            <BookOpen size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Đã đầy</p>
                            <p className="text-3xl font-bold text-red-600">{fullCount}</p>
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
                            <p className="text-gray-600 text-sm">Tổng SV đăng ký</p>
                            <p className="text-3xl font-bold text-blue-600">{totalStudents}</p>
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
                                placeholder="Tìm kiếm theo mã HP, tên HP, giảng viên..."
                                size="large"
                                value={searchText}
                                onChange={(e) => setSearchText(e.target.value)}
                                className="rounded-xl"
                            />
                        </div>
                        <Select
                            value={selectedSemester}
                            onChange={setSelectedSemester}
                            size="large"
                            style={{ width: 180 }}
                            className="rounded-xl"
                        >
                            <Select.Option value="all">Tất cả học kỳ</Select.Option>
                            <Select.Option value="1">Học kỳ 1</Select.Option>
                            <Select.Option value="2">Học kỳ 2</Select.Option>
                            <Select.Option value="3">Học kỳ 3</Select.Option>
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
                        Thêm học phần mới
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
                    scroll={{ x: 1400 }}
                    pagination={{
                        current: tablePage,
                        pageSize: pageSize,
                        showSizeChanger: false,
                        total: filteredCourses.length,
                        showTotal: (total) => `Tổng ${total} học phần`,
                        onChange: (page) => setTablePage(page),
                    }}
                    className="custom-table"
                />
            </div>

            {/* Add/Edit Modal */}
            <Modal
                title={
                    <div className="flex items-center gap-2">
                        <BookOpen size={20} style={{ color: '#a11c2d' }} />
                        <span>{editingCourse ? 'Chỉnh sửa học phần mở' : 'Thêm học phần mở'}</span>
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
                    <Form.Item
                        name="courseId"
                        label="Học phần"
                        rules={[{ required: true, message: 'Vui lòng chọn học phần!' }]}
                    >
                        <Select
                            placeholder="Chọn học phần"
                            size="large"
                            showSearch
                            optionFilterProp="children"
                            disabled={!!editingCourse}
                        >
                            {courses.map((course) => (
                                <Select.Option key={course.id} value={course.id}>
                                    {course.courseName}
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item>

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
                            name="teacherId"
                            label="Giảng viên"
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

                        <Form.Item
                            name="semester"
                            label="Học kỳ"
                            rules={[{ required: true, message: 'Vui lòng chọn học kỳ!' }]}
                        >
                            <Select placeholder="Chọn học kỳ" size="large">
                                <Select.Option value={1}>Học kỳ 1</Select.Option>
                                <Select.Option value={2}>Học kỳ 2</Select.Option>
                                <Select.Option value={3}>Học kỳ 3</Select.Option>
                            </Select>
                        </Form.Item>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Form.Item
                            name="maxStudents"
                            label="Số SV tối đa"
                            rules={[
                                { required: true, message: 'Vui lòng nhập số sinh viên!' },
                                { type: 'number', min: 1, max: 200, message: 'Số SV từ 1-200!' },
                            ]}
                        >
                            <InputNumber placeholder="VD: 200" size="large" style={{ width: '100%' }} />
                        </Form.Item>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Form.Item
                            name="startDate"
                            label="Ngày bắt đầu"
                            rules={[{ required: true, message: 'Vui lòng chọn ngày bắt đầu!' }]}
                        >
                            <DatePicker
                                placeholder="Chọn ngày"
                                size="large"
                                style={{ width: '100%' }}
                                format="DD/MM/YYYY"
                            />
                        </Form.Item>

                        <Form.Item
                            name="endDate"
                            label="Ngày kết thúc"
                            rules={[{ required: true, message: 'Vui lòng chọn ngày kết thúc!' }]}
                        >
                            <DatePicker
                                placeholder="Chọn ngày"
                                size="large"
                                style={{ width: '100%' }}
                                format="DD/MM/YYYY"
                            />
                        </Form.Item>
                    </div>
                </Form>
            </Modal>
        </div>
    );
}

export default OpenCoursesPage;
