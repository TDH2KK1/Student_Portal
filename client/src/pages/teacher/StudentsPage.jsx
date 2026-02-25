import { Users, Search, Filter, Mail, Phone, Award } from 'lucide-react';
import { useState, useEffect, useMemo } from 'react';
import { requestGetCourseOfTeacher, requestGetAllStudentsOfTeacher } from '../../config/TeacherRequest';
import { message } from 'antd';

function StudentsPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCourse, setSelectedCourse] = useState('all');
    const [students, setStudents] = useState([]);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(false);

    // Fetch courses
    const fetchCourses = async () => {
        try {
            const res = await requestGetCourseOfTeacher();
            const coursesData = [
                { id: 'all', name: 'Tất cả học phần' },
                ...res.metadata.map((course) => ({
                    id: course.id,
                    name: course.courseName,
                })),
            ];
            setCourses(coursesData);
        } catch (error) {
            message.error('Lỗi khi tải danh sách học phần');
            console.error(error);
        }
    };

    // Fetch students
    const fetchStudents = async () => {
        setLoading(true);
        try {
            const res = await requestGetAllStudentsOfTeacher();
            setStudents(res.metadata);
        } catch (error) {
            message.error('Lỗi khi tải danh sách sinh viên');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCourses();
        fetchStudents();
    }, []);

    // Get avatar initials
    const getInitials = (name) => {
        if (!name) return 'N/A';
        const words = name.split(' ');
        if (words.length >= 2) {
            return (words[0][0] + words[words.length - 1][0]).toUpperCase();
        }
        return name.substring(0, 2).toUpperCase();
    };

    const filteredStudents = useMemo(() => {
        const search = (searchTerm || '').toLowerCase();
        return students.filter((student) => {
            const courseIdCandidates = [student.openCourseId, student.courseId].filter(Boolean).map((v) => String(v));
            const matchesCourse = selectedCourse === 'all' || courseIdCandidates.includes(String(selectedCourse));

            const name = (student.fullName || '').toLowerCase();
            const code = student.studentCode || '';
            const matchesSearch = name.includes(search) || code.includes(searchTerm);

            return matchesCourse && matchesSearch;
        });
    }, [students, selectedCourse, searchTerm]);

    return (
        <div className="p-8 min-h-screen" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <Users size={32} style={{ color: '#a11c2d' }} />
                            <h1 className="text-4xl font-bold ">Danh sách sinh viên</h1>
                        </div>
                        <p className="text-gray-600 text-lg">Quản lý thông tin sinh viên</p>
                    </div>
                    {!loading && (
                        <div className="text-right bg-white px-6 py-4 rounded-2xl shadow-md border border-gray-100">
                            <p className="text-gray-500 text-sm font-medium">Tổng sinh viên</p>
                            <p className="text-4xl font-bold text-primary">{students.length}</p>
                            <p className="text-xs text-gray-400 mt-1">sinh viên</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-2xl shadow-md p-6 mb-6 border border-gray-100">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Search */}
                    <div className="relative">
                        <Search
                            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                            size={20}
                        />
                        <input
                            type="text"
                            placeholder="Tìm kiếm theo tên hoặc mã sinh viên..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary transition-all"
                        />
                    </div>

                    {/* Course Filter */}
                    <div className="relative">
                        <Filter
                            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                            size={20}
                        />
                        <select
                            value={selectedCourse}
                            onChange={(e) => setSelectedCourse(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary transition-all appearance-none"
                        >
                            {courses.map((course) => (
                                <option key={course.id} value={course.id}>
                                    {course.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
                <div className="mt-4 text-sm text-gray-600">
                    Hiển thị {filteredStudents.length} / {students.length} sinh viên
                </div>
            </div>

            {/* Students List */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                {loading ? (
                    <div className="text-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                        <p className="text-gray-500 mt-4">Đang tải danh sách sinh viên...</p>
                    </div>
                ) : (
                    <>
                        <div className="overflow-x-auto">
                            <table className="w-full table-fixed min-w-[900px]">
                                <thead
                                    className="text-white uppercase"
                                    style={{ background: 'linear-gradient(135deg, #a11c2d 0%, #d4374a 100%)' }}
                                >
                                    <tr>
                                        <th className="px-6 py-3 text-left text-sm font-semibold tracking-wide">
                                            Sinh viên
                                        </th>
                                        <th className="px-6 py-3 text-left text-sm font-semibold tracking-wide">
                                            Mã SV
                                        </th>
                                        <th className="px-6 py-3 text-left text-sm font-semibold tracking-wide">Lớp</th>
                                        <th className="px-6 py-3 text-left text-sm font-semibold tracking-wide">
                                            Học phần
                                        </th>
                                        <th className="px-6 py-3 text-left text-sm font-semibold tracking-wide">
                                            Điểm TB
                                        </th>
                                        <th className="px-6 py-3 text-left text-sm font-semibold tracking-wide">
                                            Liên hệ
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {filteredStudents.map((student, index) => (
                                        <tr
                                            key={student.id}
                                            className={`border-b border-gray-100 hover:bg-gray-50 transition-all ${
                                                index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                                            }`}
                                        >
                                            <td className="px-6 py-4">
                                                <span className="font-medium text-gray-900 whitespace-nowrap">
                                                    {student.fullName}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="font-mono text-gray-700 whitespace-nowrap">
                                                    {student.studentCode}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-gray-800 whitespace-nowrap">
                                                    {student.className}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col gap-1">
                                                    <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-md text-sm font-medium inline-block whitespace-nowrap">
                                                        {student.courseName}
                                                    </span>
                                                    <span className="text-xs text-gray-500">{student.courseCode}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <Award size={16} className="text-yellow-500" />
                                                    <span className="font-semibold text-gray-900">
                                                        {student.totalScore ? student.totalScore.toFixed(1) : '0.0'}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex gap-2">
                                                    <a
                                                        href={`mailto:${student.email}`}
                                                        className="p-2 hover:bg-gray-100 rounded-md transition-colors"
                                                        title={student.email}
                                                    >
                                                        <Mail size={18} className="text-primary" />
                                                    </a>
                                                    <a
                                                        href={`tel:${student.phone}`}
                                                        className="p-2 hover:bg-gray-100 rounded-md transition-colors"
                                                        title={student.phone}
                                                    >
                                                        <Phone size={18} className="text-primary" />
                                                    </a>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {filteredStudents.length === 0 && !loading && (
                            <div className="text-center py-12 text-gray-400">
                                <Users size={48} className="mx-auto mb-2 opacity-50" />
                                <p>Không tìm thấy sinh viên</p>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}

export default StudentsPage;
