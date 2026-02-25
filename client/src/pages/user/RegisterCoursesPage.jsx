import { useEffect, useState } from 'react';
import { BookOpen, Plus, Search, CheckCircle, XCircle, Calendar, Clock, MapPin } from 'lucide-react';
import { Table, Button, Input, Modal, message, Tag, Tooltip } from 'antd';
import dayjs from 'dayjs';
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
            title: 'Mã môn',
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
            title: 'Tín chỉ',
            dataIndex: 'credit',
            key: 'credit',
            width: 80,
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
                <Tag color="purple" className="font-semibold">
                    HK {semester}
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
            key: 'schedule',
            width: 200,
            render: (_, record) => {
                if (!record.schedules || record.schedules.length === 0) {
                    return <span className="text-gray-400 italic text-sm">Chưa có lịch</span>;
                }

                const firstSchedule = record.schedules[0];
                const hasMore = record.schedules.length > 1;

                return (
                    <Tooltip
                        title={
                            <div className="space-y-1">
                                {record.schedules.map((schedule, index) => (
                                    <div key={index} className="text-xs">
                                        <Calendar size={12} className="inline mr-1" />
                                        {schedule.dayOfWeek} • {schedule.startTime}-{schedule.endTime}
                                        <br />
                                        <MapPin size={12} className="inline mr-1" />
                                        Phòng {schedule.room}
                                    </div>
                                ))}
                            </div>
                        }
                    >
                        <div className="text-sm">
                            <div className="flex items-center gap-1">
                                <Calendar size={14} className="text-gray-500" />
                                <span className="font-medium">{firstSchedule.dayOfWeek}</span>
                            </div>
                            <div className="flex items-center gap-1 text-gray-600">
                                <Clock size={12} />
                                <span className="text-xs">
                                    {firstSchedule.startTime}-{firstSchedule.endTime}
                                </span>
                            </div>
                            {hasMore && (
                                <span className="text-xs text-blue-600">+{record.schedules.length - 1} buổi</span>
                            )}
                        </div>
                    </Tooltip>
                );
            },
        },
        {
            title: 'Số lượng',
            key: 'slots',
            width: 120,
            align: 'center',
            render: (_, record) => (
                <span
                    className="font-semibold"
                    style={{
                        color:
                            record.availableSlots > 10 ? '#10B981' : record.availableSlots > 0 ? '#F59E0B' : '#EF4444',
                    }}
                >
                    {record.registeredCount}/{record.maxStudents}
                </span>
            ),
        },
        {
            title: 'Trạng thái',
            dataIndex: 'statusRegistered',
            key: 'statusRegistered',
            width: 120,
            render: (status, record) => {
                if (status === 'registered') {
                    return (
                        <Tag color="green" className="font-semibold">
                            Đã đăng ký
                        </Tag>
                    );
                }
                if (record.availableSlots === 0) {
                    return (
                        <Tag
                            className="font-semibold"
                            style={{ backgroundColor: '#e5e7eb', borderColor: '#e5e7eb', color: '#374151' }}
                        >
                            Chưa đăng ký
                        </Tag>
                    );
                }
                return (
                    <Tag color="blue" className="font-semibold">
                        Còn chỗ
                    </Tag>
                );
            },
        },
        {
            title: 'Thao tác',
            key: 'actions',
            width: 120,
            fixed: 'right',
            render: (_, record) => {
                const isSelected = selectedCourses.some((c) => c.id === record.id);
                const isRegistered = record.statusRegistered === 'registered';
                const isFull = record.availableSlots === 0;

                return (
                    <Button
                        type={isSelected ? 'default' : 'primary'}
                        size="small"
                        danger={isSelected}
                        icon={isSelected ? <XCircle size={14} /> : <Plus size={14} />}
                        onClick={() => handleToggleCourse(record)}
                        disabled={isRegistered || (isFull && !isSelected)}
                        style={
                            !isSelected && !isRegistered && !isFull
                                ? { backgroundColor: '#a11c2d', borderColor: '#a11c2d' }
                                : {}
                        }
                    >
                        {isSelected ? 'Hủy' : isRegistered ? 'Đã ĐK' : 'Đăng ký'}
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
                                {course.courseCode} - {course.courseName} ({course.credit} Tín chỉ)
                            </li>
                        ))}
                    </ul>
                    <p className="mt-3 font-semibold">
                        Tổng tín chỉ: {selectedCourses.reduce((sum, c) => sum + c.credit, 0)} Tín chỉ
                    </p>
                </div>
            ),
            okText: 'Xác nhận',
            cancelText: 'Hủy',
            okButtonProps: {
                style: { backgroundColor: '#a11c2d', borderColor: '#a11c2d' },
            },
            onOk: async () => {
                try {
                    const res = await requestCreateStudentCourse(selectedCourses);

                    // Kiểm tra có lỗi không
                    if (res.metadata.errorCount > 0) {
                        message.warning(
                            `Đăng ký thành công ${res.metadata.successCount}/${res.metadata.total} môn. ${res.metadata.errorCount} môn có lỗi.`,
                        );
                        // Hiển thị chi tiết lỗi
                        res.metadata.errors.forEach((err) => {
                            message.error(`${err.courseName}: ${err.error}`);
                        });
                    } else {
                        message.success(`Đăng ký thành công ${res.metadata.successCount} môn học!`);
                    }

                    fetchStudentOpenCourses();
                    setSelectedCourses([]);
                } catch (error) {
                    message.error('Đăng ký môn học thất bại: ' + error.message);
                }
            },
        });
    };

    const now = dayjs();
    const month = now.month() + 1; // 1-12
    const currentSemester = month >= 2 && month <= 6 ? 2 : month >= 7 && month <= 8 ? 3 : 1;

    const filteredCourses = studentOpenCourses
        .filter((c) => Number(c.semester) === currentSemester)
        .filter(
            (course) =>
                course.courseCode?.toLowerCase().includes(searchText.toLowerCase()) ||
                course.courseName?.toLowerCase().includes(searchText.toLowerCase()) ||
                course.teacherName?.toLowerCase().includes(searchText.toLowerCase()),
        );

    const totalCredits = selectedCourses.reduce((sum, course) => sum + course.credit, 0);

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
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-6">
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
                        {filteredCourses.filter((c) => c.availableSlots > 0).length}
                    </p>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <p className="text-gray-600 text-sm mb-1">Số môn đã đăng ký</p>
                    <p className="text-3xl font-bold text-green-600">
                        {filteredCourses.filter((c) => c.statusRegistered === 'registered').length}
                    </p>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <p className="text-gray-600 text-sm mb-1">Tổng môn học</p>
                    <p className="text-3xl font-bold text-orange-600">{filteredCourses.length}</p>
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
                        pageSize: 5,
                        showSizeChanger: false,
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
