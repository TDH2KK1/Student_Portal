import { ClipboardList, Calendar, Check, X, Users, BookOpen } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button, message, Select, Spin, Empty } from 'antd';
import { requestGetCourseOfTeacher } from '../../config/TeacherRequest';
import { requestGetAttendance, requestSaveAttendance, requestGetNextSession } from '../../config/AttendanceRequest';

function AttendancePage() {
    const [courses, setCourses] = useState([]);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [attendanceData, setAttendanceData] = useState(null);
    const [currentSession, setCurrentSession] = useState(1);
    const [attendance, setAttendance] = useState([]);

    // Lấy danh sách học phần của giảng viên
    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const res = await requestGetCourseOfTeacher();
                if (res.metadata) {
                    setCourses(res.metadata);
                    if (res.metadata.length > 0) {
                        setSelectedCourse(res.metadata[0].id);
                    }
                }
            } catch (error) {
                message.error('Không thể tải danh sách học phần');
            }
        };
        fetchCourses();
    }, []);

    // Lấy điểm danh khi chọn học phần
    useEffect(() => {
        if (selectedCourse) {
            fetchAttendance();
        }
    }, [selectedCourse]);

    const fetchAttendance = async () => {
        if (!selectedCourse) return;

        setLoading(true);
        try {
            const [attendanceRes, nextSessionRes] = await Promise.all([
                requestGetAttendance(selectedCourse),
                requestGetNextSession(selectedCourse),
            ]);

            if (attendanceRes.metadata) {
                setAttendanceData(attendanceRes.metadata);

                // Chuẩn bị dữ liệu điểm danh cho buổi hiện tại
                const students = attendanceRes.metadata.students || [];
                const newAttendance = students.map((student) => ({
                    studentOpenCourseId: student.studentOpenCourseId,
                    studentCode: student.studentCode,
                    studentName: student.studentName,
                    absentDays: student.absentDays || 0,
                    isPresent: true, // Mặc định là có mặt
                }));
                setAttendance(newAttendance);
            }

            if (nextSessionRes.metadata) {
                setCurrentSession(nextSessionRes.metadata.nextSession);
            }
        } catch (error) {
            message.error('Không thể tải dữ liệu điểm danh');
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = (studentOpenCourseId, isPresent) => {
        setAttendance((prev) =>
            prev.map((item) => {
                if (item.studentOpenCourseId === studentOpenCourseId) {
                    // Tính số ngày vắng dựa trên trạng thái mới
                    const baseAbsentDays =
                        attendanceData?.students?.find((s) => s.studentOpenCourseId === studentOpenCourseId)
                            ?.absentDays || 0;

                    return {
                        ...item,
                        isPresent,
                        // Preview số ngày vắng (chưa lưu)
                        previewAbsentDays: isPresent ? baseAbsentDays : baseAbsentDays + 1,
                    };
                }
                return item;
            }),
        );
    };

    const handleSave = async () => {
        if (!selectedCourse || attendance.length === 0) {
            message.warning('Vui lòng chọn học phần và có sinh viên để điểm danh');
            return;
        }

        setSaving(true);
        try {
            const records = attendance.map((item) => ({
                studentOpenCourseId: item.studentOpenCourseId,
                isPresent: item.isPresent,
            }));

            await requestSaveAttendance(selectedCourse, {
                sessionNumber: currentSession,
                attendanceDate: selectedDate,
                records,
            });

            message.success(`Đã lưu điểm danh buổi ${currentSession} thành công!`);

            // Refresh data
            fetchAttendance();
        } catch (error) {
            message.error('Không thể lưu điểm danh');
        } finally {
            setSaving(false);
        }
    };

    const getStatusButton = (isActive, icon, label, colorClass) => {
        return (
            <button
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all font-semibold ${
                    isActive ? colorClass : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
            >
                {icon}
                <span className="text-sm">{label}</span>
            </button>
        );
    };

    const stats = {
        present: attendance.filter((a) => a.isPresent).length,
        absent: attendance.filter((a) => !a.isPresent).length,
        total: attendance.length,
    };

    const selectedCourseInfo = courses.find((c) => c.id === selectedCourse);

    return (
        <div className="p-8 min-h-screen" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <ClipboardList size={32} style={{ color: '#a11c2d' }} />
                            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                                Điểm danh
                            </h1>
                        </div>
                        <p className="text-gray-600 text-lg">Điểm danh sinh viên theo học phần</p>
                    </div>
                    <Button
                        type="primary"
                        onClick={handleSave}
                        size="large"
                        loading={saving}
                        disabled={loading || attendance.length === 0}
                        style={{
                            backgroundColor: '#a11c2d',
                            borderColor: '#a11c2d',
                            borderRadius: '12px',
                            fontWeight: 600,
                            height: '48px',
                        }}
                    >
                        Lưu điểm danh
                    </Button>
                </div>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-4">
                        <div
                            className="p-4 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #0EA5E9 0%, #38bdf8 100%)' }}
                        >
                            <Users size={28} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium">Tổng số SV</p>
                            <p className="text-3xl font-bold text-gray-800">{stats.total}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-4">
                        <div
                            className="p-4 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)' }}
                        >
                            <Check size={28} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium">Có mặt</p>
                            <p className="text-3xl font-bold text-gray-800">{stats.present}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-4">
                        <div
                            className="p-4 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #a11c2d 0%, #f05a6b 100%)' }}
                        >
                            <X size={28} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium">Vắng mặt</p>
                            <p className="text-3xl font-bold text-gray-800">{stats.absent}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-4">
                        <div
                            className="p-4 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)' }}
                        >
                            <BookOpen size={28} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium">Buổi học</p>
                            <p className="text-3xl font-bold text-gray-800">{currentSession}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-2xl shadow-md p-6 mb-6 border border-gray-100">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Chọn học phần</label>
                        <Select
                            value={selectedCourse}
                            onChange={(value) => setSelectedCourse(value)}
                            className="w-full"
                            size="large"
                            placeholder="Chọn học phần"
                            loading={courses.length === 0}
                        >
                            {courses.map((course) => (
                                <Select.Option key={course.id} value={course.id}>
                                    {course.course?.courseName || course.courseName} - {course.course?.code || ''}
                                </Select.Option>
                            ))}
                        </Select>
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Ngày điểm danh</label>
                        <div className="relative">
                            <Calendar
                                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                                size={20}
                            />
                            <input
                                type="date"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary transition-all"
                            />
                        </div>
                    </div>
                </div>
                {selectedCourseInfo && attendanceData && (
                    <div className="mt-4 p-4 bg-gray-50 rounded-xl">
                        <p className="text-gray-600">
                            <strong>Giảng viên:</strong> {attendanceData.openCourse?.teacherName || 'N/A'}
                        </p>
                    </div>
                )}
            </div>

            {/* Attendance List */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <Spin size="large" />
                    </div>
                ) : attendance.length === 0 ? (
                    <div className="py-20">
                        <Empty description="Không có sinh viên trong học phần này" />
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead
                                className="bg-gradient-to-r from-primary to-secondary text-white"
                                style={{ background: 'linear-gradient(135deg, #a11c2d 0%, #d4374a 100%)' }}
                            >
                                <tr>
                                    <th className="px-6 py-4 text-left font-semibold">Họ và tên</th>
                                    <th className="px-6 py-4 text-center font-semibold">Giảng viên</th>
                                    <th className="px-6 py-4 text-center font-semibold">Buổi</th>
                                    <th className="px-6 py-4 text-center font-semibold">Điểm danh</th>
                                    <th className="px-6 py-4 text-center font-semibold">Số Ngày Vắng</th>
                                    <th className="px-6 py-4 text-center font-semibold">Ngày học</th>
                                </tr>
                            </thead>
                            <tbody>
                                {attendance.map((student, index) => (
                                    <tr
                                        key={student.studentOpenCourseId}
                                        className={`border-b border-gray-100 hover:bg-gray-50 transition-all ${
                                            index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                                        }`}
                                    >
                                        <td className="px-6 py-4">
                                            <span className="font-semibold text-gray-800">{student.studentName}</span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className="text-gray-600">
                                                {attendanceData?.openCourse?.teacherName || 'N/A'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full font-semibold">
                                                {currentSession}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex gap-2 justify-center">
                                                <div
                                                    onClick={() =>
                                                        handleStatusChange(student.studentOpenCourseId, true)
                                                    }
                                                >
                                                    {getStatusButton(
                                                        student.isPresent,
                                                        <Check size={16} />,
                                                        'Có',
                                                        'bg-green-100 text-green-700',
                                                    )}
                                                </div>
                                                <div
                                                    onClick={() =>
                                                        handleStatusChange(student.studentOpenCourseId, false)
                                                    }
                                                >
                                                    {getStatusButton(
                                                        !student.isPresent,
                                                        <X size={16} />,
                                                        'Không',
                                                        'bg-red-100 text-red-700',
                                                    )}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span
                                                className={`px-3 py-1 rounded-full font-semibold ${
                                                    (student.previewAbsentDays !== undefined
                                                        ? student.previewAbsentDays
                                                        : student.absentDays) > 0
                                                        ? 'bg-red-100 text-red-700'
                                                        : 'bg-green-100 text-green-700'
                                                }`}
                                            >
                                                {student.previewAbsentDays !== undefined
                                                    ? student.previewAbsentDays
                                                    : student.absentDays}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className="text-gray-600">{selectedDate}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

export default AttendancePage;
