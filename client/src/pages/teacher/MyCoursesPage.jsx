import { BookOpen, Users, Clock, Calendar, ChevronRight, Tag } from 'lucide-react';
import { useEffect, useState } from 'react';
import dayjs from 'dayjs';

import { requestGetCourseOfTeacher } from '../../config/TeacherRequest';

function MyCoursesPage() {
    const [courses, setCourses] = useState([]);
    const getCurrentSemester = () => {
        const m = dayjs().month() + 1;
        if (m >= 2 && m <= 6) return 2;
        if (m >= 7 && m <= 8) return 3;
        return 1;
    };

    const deriveStatus = (course) => {
        const now = dayjs();
        const start = dayjs(course.startDateSchedule || course.startDate);
        const end = dayjs(course.endDateSchedule || course.endDate);
        if (start.isValid() && now.isBefore(start, 'day')) return 'upcoming';
        if (end.isValid() && now.isAfter(end, 'day')) return 'ended';
        return 'active';
    };

    const fetchCourses = async () => {
        const res = await requestGetCourseOfTeacher();
        console.log(res);

        setCourses(res.metadata);
    };

    useEffect(() => {
        fetchCourses();
    }, []);

    console.log(courses);

    return (
        <div className="p-8 min-h-screen" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-3 mb-2">
                    <BookOpen size={32} style={{ color: '#a11c2d' }} />
                    <h1 className="text-3xl ">Học phần của tôi</h1>
                </div>
                <p className="text-gray-600 text-lg">Danh sách các học phần bạn đang giảng dạy</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-4">
                        <div
                            className="p-4 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #a11c2d 0%, #f05a6b 100%)' }}
                        >
                            <BookOpen size={28} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium">Tổng học phần</p>
                            <p className="text-3xl font-bold text-gray-800">{courses.length}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-4">
                        <div
                            className="p-4 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)' }}
                        >
                            <Users size={28} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium">Tổng sinh viên</p>
                            <p className="text-3xl font-bold text-gray-800">
                                {courses.reduce((sum, course) => sum + course.maxStudents, 0)}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-4">
                        <div
                            className="p-4 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #0EA5E9 0%, #06B6D4 100%)' }}
                        >
                            <Clock size={28} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium">Đang hoạt động</p>
                            <p className="text-3xl font-bold text-gray-800">
                                {courses.filter((c) => c.status === 'active').length}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-4">
                        <div
                            className="p-4 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' }}
                        >
                            <Calendar size={28} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium">Học kỳ hiện tại</p>
                            <p className="text-3xl font-bold text-gray-800">{getCurrentSemester()}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Courses List */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {courses.map((course) => (
                    <div
                        key={course.id}
                        className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300"
                    >
                        <div
                            className="h-2"
                            style={{ background: 'linear-gradient(90deg, #a11c2d 0%, #f05a6b 100%)' }}
                        ></div>
                        <div className="p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="px-3 py-1 bg-primary text-white rounded-lg text-sm font-semibold">
                                            {course.courseCode}
                                        </span>
                                        <span
                                            className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                                                deriveStatus(course) === 'active'
                                                    ? 'bg-green-100 text-green-700'
                                                    : 'bg-gray-100 text-gray-700'
                                            }`}
                                        >
                                            {deriveStatus(course) === 'active' ? 'Đang dạy' : 'Chưa dạy'}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-800 mb-1">{course.courseName}</h3>
                                </div>
                                <button className="p-2 hover:bg-gray-100 rounded-lg transition-all">
                                    <ChevronRight size={20} className="text-gray-500" />
                                </button>
                            </div>

                            <div className="space-y-3">
                                <div className="flex items-center gap-2 text-gray-600">
                                    <Users size={16} />
                                    <span className="text-sm">{course.maxStudents} sinh viên</span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-600">
                                    <Tag size={16} />
                                    <span className="text-sm">Học kỳ {course.semester}</span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-600">
                                    <Calendar size={16} />
                                    <span className="text-sm">
                                        {dayjs(course.startDate).format('DD/MM/YYYY')} -{' '}
                                        {dayjs(course.endDate).format('DD/MM/YYYY')}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-600">
                                    <Clock size={16} />
                                    <span
                                        className={`text-sm font-semibold ${
                                            deriveStatus(course) === 'active'
                                                ? 'text-green-600'
                                                : deriveStatus(course) === 'upcoming'
                                                ? 'text-blue-600'
                                                : 'text-gray-600'
                                        }`}
                                    >
                                        {deriveStatus(course) === 'active'
                                            ? 'Đang mở'
                                            : deriveStatus(course) === 'upcoming'
                                            ? 'Sắp mở'
                                            : 'Không mở'}
                                    </span>
                                </div>
                            </div>

                            <div className="mt-4 pt-4 border-t border-gray-100 flex gap-2">
                                <button className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90 transition-all text-sm font-semibold">
                                    Xem chi tiết
                                </button>
                                <button className="flex-1 px-4 py-2 border-2 border-primary text-primary rounded-lg hover:bg-red-50 transition-all text-sm font-semibold">
                                    Quản lý điểm
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default MyCoursesPage;
