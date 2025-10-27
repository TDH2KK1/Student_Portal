import { useEffect, useState } from 'react';
import { BookOpen, Plus, Search, CheckCircle, XCircle } from 'lucide-react';
import { Table, Button, Input, Modal, message, Tag } from 'antd';
import { requestCreateStudentCourse, requestGetStudentCourses } from '../../config/studentCourse';

function RegisterCoursesPage() {
    const [searchText, setSearchText] = useState('');
    const [selectedCourses, setSelectedCourses] = useState([]);
    const [studentOpenCourses, setStudentOpenCourses] = useState([]);

    useEffect(() => {
        fetchStudentOpenCourses();
    }, []);

    const fetchStudentOpenCourses = async () => {
        const res = await requestGetStudentCourses();
        setStudentOpenCourses(res.metadata);
    };

    const columns = [
        {
            title: 'Tên môn học',
            dataIndex: 'courseName',
            key: 'courseName',
            width: 250,
            render: (text) => <span className="font-medium">{text}</span>,
        },
        {
            title: 'Tín chỉ',
            dataIndex: 'semester',
            key: 'semester',
            width: 80,
            align: 'center',
            render: (credits) => (
                <Tag color="blue" className="font-semibold">
                    {credits} TC
                </Tag>
            ),
        },
        {
            title: 'Giảng viên',
            dataIndex: 'teacherName',
            key: 'teacherName',
            width: 180,
        },
        {
            title: 'Lịch học',
            dataIndex: 'schedule',
            key: 'schedule',
            width: 150,
        },
        {
            title: 'Số lượng',
            dataIndex: 'maxStudents',
            key: 'maxStudents',
            width: 100,
            align: 'center',
        },
        {
            title: 'Trạng thái',
            dataIndex: 'statusRegistered',
            key: 'statusRegistered',
            width: 120,
            render: (status) => (
                <Tag color={status === 'registered' ? 'green' : 'red'} className="font-semibold">
                    {status === 'registered' ? 'Đã đăng ký' : 'Chưa đăng ký'}
                </Tag>
            ),
        },
        {
            title: 'Thao tác',
            key: 'actions',
            width: 120,
            fixed: 'right',
            render: (_, record) => {
                const isSelected = selectedCourses.some((c) => c.id === record.id);
                return (
                    <Button
                        type={isSelected ? 'default' : 'primary'}
                        size="small"
                        danger={isSelected}
                        icon={isSelected ? <XCircle size={14} /> : <Plus size={14} />}
                        onClick={() => handleToggleCourse(record)}
                        disabled={record.statusRegistered === 'registered' && !isSelected}
                        style={
                            !isSelected && record.statusRegistered !== 'registered'
                                ? { backgroundColor: '#a11c2d', borderColor: '#a11c2d' }
                                : {}
                        }
                    >
                        {isSelected ? 'Hủy' : 'Đăng ký'}
                    </Button>
                );
            },
        },
    ];

    const handleToggleCourse = (course) => {
        const isSelected = selectedCourses.some((c) => c.id === course.id);
        if (isSelected) {
            setSelectedCourses(selectedCourses.filter((c) => c.id !== course.id));
            message.info(`Đã hủy đăng ký môn ${course.courseName}`);
        } else {
            setSelectedCourses([...selectedCourses, course]);
            message.success(`Đã thêm môn ${course.courseName} vào danh sách`);
        }
    };

    const handleConfirmRegistration = () => {
        if (selectedCourses.length === 0) {
            message.warning('Vui lòng chọn ít nhất một môn học!');
            return;
        }

        Modal.confirm({
            title: 'Xác nhận đăng ký môn học',
            content: (
                <div>
                    <p className="mb-2">Bạn đã chọn {selectedCourses.length} môn học:</p>
                    <ul className="list-disc pl-5">
                        {selectedCourses.map((course) => (
                            <li key={course.id}>
                                {course.courseCode} - {course.courseName} ({course.semester} Tín chỉ)
                            </li>
                        ))}
                    </ul>
                    <p className="mt-3 font-semibold">
                        Tổng tín chỉ: {selectedCourses.reduce((sum, c) => sum + c.semester, 0)} Tín chỉ
                    </p>
                </div>
            ),
            okText: 'Xác nhận',
            cancelText: 'Hủy',
            okButtonProps: {
                style: { backgroundColor: '#a11c2d', borderColor: '#a11c2d' },
            },
            onOk: async () => {
                await requestCreateStudentCourse(selectedCourses);
                message.success('Đăng ký môn học thành công!');
                fetchStudentOpenCourses();
                setSelectedCourses([]);
            },
        });
    };

    const filteredCourses = studentOpenCourses.filter(
        (course) =>
            course.courseId.toLowerCase().includes(searchText.toLowerCase()) ||
            course.courseName.toLowerCase().includes(searchText.toLowerCase()) ||
            course.teacherName.toLowerCase().includes(searchText.toLowerCase()),
    );

    const totalCredits = selectedCourses.reduce((sum, course) => sum + course.semester, 0);

    return (
        <div className="p-8 min-h-screen" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
            {/* Header */}
            <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                    <BookOpen size={32} style={{ color: '#a11c2d' }} />
                    <h1 className="text-3xl font-bold text-text">Đăng ký môn học</h1>
                </div>
                <p className="text-gray-500">Chọn môn học cho học kỳ tiếp theo</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <p className="text-gray-600 text-sm mb-1">Môn đã chọn</p>
                    <p className="text-3xl font-bold" style={{ color: '#a11c2d' }}>
                        {selectedCourses.length}
                    </p>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <p className="text-gray-600 text-sm mb-1">Tổng tín chỉ</p>
                    <p className="text-3xl font-bold text-blue-600">{totalCredits}</p>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <p className="text-gray-600 text-sm mb-1">Môn còn chỗ</p>
                    <p className="text-3xl font-bold text-green-600">
                        {studentOpenCourses.filter((c) => c.statusRegistered === 'active').length}
                    </p>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <p className="text-gray-600 text-sm mb-1">Tổng môn học</p>
                    <p className="text-3xl font-bold text-orange-600">{studentOpenCourses.length}</p>
                </div>
            </div>

            {/* Action Bar */}
            <div className="bg-white rounded-2xl shadow-md p-6 mb-6 border border-gray-100">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex-1 max-w-md">
                        <Input
                            prefix={<Search size={18} className="text-gray-400" />}
                            placeholder="Tìm kiếm theo mã môn, tên môn, giảng viên..."
                            size="large"
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            className="rounded-xl"
                        />
                    </div>
                    <Button
                        type="primary"
                        size="large"
                        icon={<CheckCircle size={18} />}
                        onClick={handleConfirmRegistration}
                        disabled={selectedCourses.length === 0}
                        style={{
                            backgroundColor: selectedCourses.length > 0 ? '#a11c2d' : undefined,
                            borderColor: selectedCourses.length > 0 ? '#a11c2d' : undefined,
                            height: '48px',
                            borderRadius: '12px',
                        }}
                        className="flex items-center gap-2 font-semibold"
                    >
                        Xác nhận đăng ký ({selectedCourses.length})
                    </Button>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                <Table
                    columns={columns}
                    dataSource={filteredCourses}
                    rowKey="id"
                    scroll={{ x: 1200 }}
                    pagination={{
                        pageSize: 10,
                        showSizeChanger: true,
                        showTotal: (total) => `Tổng ${total} môn học`,
                    }}
                    className="custom-table"
                    rowClassName={(record) => (selectedCourses.some((c) => c.id === record.id) ? 'bg-red-50' : '')}
                />
            </div>
        </div>
    );
}

export default RegisterCoursesPage;
