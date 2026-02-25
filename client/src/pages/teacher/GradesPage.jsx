import { Award, Search, Download, Upload, Save } from 'lucide-react';
import { useState, useEffect, useMemo } from 'react';
import dayjs from 'dayjs';
import { Button, message } from 'antd';
import {
    requestGetCourseOfTeacher,
    requestGetGradesByCourse,
    requestBulkUpdateGrades,
    requestExportGrades,
    requestUpdateStudentGrade,
} from '../../config/TeacherRequest';

function GradesPage() {
    const [selectedCourse, setSelectedCourse] = useState('');
    const [grades, setGrades] = useState([]);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);

    // Fetch courses
    const getCurrentSemester = () => {
        const m = dayjs().month() + 1; // 1-12
        if (m >= 2 && m <= 6) return 2;
        if (m >= 7 && m <= 8) return 3;
        return 1; // 9-1
    };

    const fetchCourses = async () => {
        try {
            const res = await requestGetCourseOfTeacher();
            const curSem = getCurrentSemester();
            const allCourses = res.metadata || [];
            const filtered = allCourses.filter((c) => Number(c.semester) === curSem);
            const base = filtered.length > 0 ? filtered : allCourses;
            const coursesData = base.map((course) => ({
                id: course.id,
                name: `${course.courseName} - ${course.courseCode || ''}`,
            }));
            setCourses(coursesData);
            if (coursesData.length > 0 && !selectedCourse) {
                setSelectedCourse(coursesData[0].id);
            }
        } catch (error) {
            message.error('Lỗi khi tải danh sách học phần');
            console.error(error);
        }
    };

    // Fetch grades
    const fetchGrades = async (openCourseId) => {
        if (!openCourseId) return;

        setLoading(true);
        try {
            const res = await requestGetGradesByCourse(openCourseId);
            const formattedGrades = res.metadata.map((grade) => ({
                id: grade.id,
                studentId: grade.studentId,
                code: grade.studentCode,
                name: grade.fullName,
                attendance: grade.attendanceScore || 0,
                midterm: grade.midtermScore || 0,
                final: grade.finalScore || 0,
                total: grade.totalScore || 0,
            }));
            setGrades(formattedGrades);
        } catch (error) {
            message.error('Lỗi khi tải danh sách điểm');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCourses();
    }, []);

    useEffect(() => {
        if (selectedCourse) {
            fetchGrades(selectedCourse);
        }
    }, [selectedCourse]);

    const handleGradeChange = (id, field, value) => {
        const numValue = parseFloat(value) || 0;
        if (numValue >= 0 && numValue <= 10) {
            setGrades(
                grades.map((grade) => {
                    if (grade.id === id) {
                        const updated = { ...grade, [field]: numValue };
                        // Recalculate total (10% chuyên cần, 30% giữa kỳ, 60% cuối kỳ)
                        updated.total = updated.attendance * 0.1 + updated.midterm * 0.3 + updated.final * 0.6;
                        updated.total = Math.round(updated.total * 100) / 100; // Làm tròn 2 chữ số
                        return updated;
                    }
                    return grade;
                }),
            );
        }
    };

    const handleSave = async () => {
        if (!selectedCourse) {
            message.warning('Vui lòng chọn học phần');
            return;
        }

        setSaving(true);
        try {
            const results = await Promise.allSettled(
                grades.map((g) =>
                    requestUpdateStudentGrade(g.id, {
                        attendanceScore: g.attendance || 0,
                        midtermScore: g.midterm || 0,
                        finalScore: g.final || 0,
                    }),
                ),
            );

            const successCount = results.filter((r) => r.status === 'fulfilled').length;
            const errorCount = results.filter((r) => r.status === 'rejected').length;
            const total = results.length;

            message.success(`Đã lưu điểm thành công! (${successCount}/${total} sinh viên)`);

            // Đồng bộ lại dữ liệu từ server để phản ánh trạng thái thực tế
            await fetchGrades(selectedCourse);
        } catch (error) {
            message.error(error.response?.data?.message || 'Lỗi khi lưu điểm');
            console.error(error);
        } finally {
            setSaving(false);
        }
    };

    const handleExport = async () => {
        if (!selectedCourse) {
            message.warning('Vui lòng chọn học phần');
            return;
        }

        try {
            message.loading('Đang xuất file Excel...');
            const response = await requestExportGrades(selectedCourse);

            // Tạo blob từ response
            const blob = new Blob([response], {
                type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            });

            // Tạo link download
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `Bang_diem_${Date.now()}.xlsx`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);

            message.success('Xuất file Excel thành công!');
        } catch (error) {
            message.error('Lỗi khi xuất file Excel');
            console.error(error);
        }
    };

    const handleImport = () => {
        message.info('Chức năng import đang được phát triển...');
    };

    // Calculate statistics
    const statistics = useMemo(() => {
        // Chỉ tính thống kê cho những sinh viên đã có điểm thực sự (> 0)
        const graded = grades.filter((g) => (g.attendance || g.midterm || g.final) > 0);
        if (graded.length === 0) {
            return { average: 0, total: 0, passed: 0, failed: 0 };
        }
        const totalSum = graded.reduce((sum, g) => sum + g.total, 0);
        const average = totalSum / graded.length;
        const passed = graded.filter((g) => g.total >= 5).length;
        const failed = graded.filter((g) => g.total < 5).length;
        return { average, total: graded.length, passed, failed };
    }, [grades]);

    return (
        <div className="p-8 min-h-screen" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <Award size={32} style={{ color: '#a11c2d' }} />
                            <h1 className="text-4xl font-bold ">Quản lý điểm</h1>
                        </div>
                        <p className="text-gray-600 text-lg">Nhập và quản lý điểm sinh viên</p>
                    </div>
                    <div className="flex gap-3">
                        <Button
                            icon={<Upload size={18} />}
                            onClick={handleImport}
                            size="large"
                            style={{ borderRadius: '12px', fontWeight: 600 }}
                        >
                            Import
                        </Button>
                        <Button
                            icon={<Download size={18} />}
                            onClick={handleExport}
                            size="large"
                            style={{ borderRadius: '12px', fontWeight: 600 }}
                        >
                            Export
                        </Button>
                        <Button
                            type="primary"
                            icon={<Save size={18} />}
                            onClick={handleSave}
                            loading={saving}
                            size="large"
                            style={{
                                backgroundColor: '#a11c2d',
                                borderColor: '#a11c2d',
                                borderRadius: '12px',
                                fontWeight: 600,
                            }}
                        >
                            Lưu điểm
                        </Button>
                    </div>
                </div>
            </div>

            {/* Course Selection */}
            <div className="bg-white rounded-2xl shadow-md p-6 mb-6 border border-gray-100">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Chọn học phần</label>
                <select
                    value={selectedCourse}
                    onChange={(e) => setSelectedCourse(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary transition-all appearance-none text-lg font-semibold"
                >
                    <option value="">-- Chọn học phần --</option>
                    {courses.map((course) => (
                        <option key={course.id} value={course.id}>
                            {course.name}
                        </option>
                    ))}
                </select>
            </div>

            {/* Grades Table */}
            {loading ? (
                <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-12 text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                    <p className="text-gray-500 mt-4">Đang tải danh sách điểm...</p>
                </div>
            ) : grades.length === 0 && selectedCourse ? (
                <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-12 text-center">
                    <Award size={48} className="mx-auto mb-2 opacity-50 text-gray-400" />
                    <p className="text-gray-500">Chưa có sinh viên đăng ký học phần này</p>
                </div>
            ) : (
                <>
                    <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gradient-to-r from-primary to-secondary ">
                                    <tr>
                                        <th className="px-6 py-4 text-left font-semibold">STT</th>
                                        <th className="px-6 py-4 text-left font-semibold">Mã SV</th>
                                        <th className="px-6 py-4 text-left font-semibold">Họ và tên</th>
                                        <th className="px-6 py-4 text-center font-semibold">
                                            Chuyên cần
                                            <br />
                                            <span className="text-xs font-normal">(10%)</span>
                                        </th>
                                        <th className="px-6 py-4 text-center font-semibold">
                                            Giữa kỳ
                                            <br />
                                            <span className="text-xs font-normal">(30%)</span>
                                        </th>
                                        <th className="px-6 py-4 text-center font-semibold">
                                            Cuối kỳ
                                            <br />
                                            <span className="text-xs font-normal">(60%)</span>
                                        </th>
                                        <th className="px-6 py-4 text-center font-semibold">
                                            Tổng kết
                                            <br />
                                            <span className="text-xs font-normal">(10)</span>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {grades.map((grade, index) => (
                                        <tr
                                            key={grade.id}
                                            className={`border-b border-gray-100 hover:bg-gray-50 transition-all ${
                                                index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                                            }`}
                                        >
                                            <td className="px-6 py-4 text-center font-semibold text-gray-700">
                                                {index + 1}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="font-mono text-gray-600">{grade.code}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="font-semibold text-gray-800">{grade.name}</span>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <input
                                                    type="number"
                                                    min="0"
                                                    max="10"
                                                    step="0.5"
                                                    value={grade.attendance}
                                                    onChange={(e) =>
                                                        handleGradeChange(grade.id, 'attendance', e.target.value)
                                                    }
                                                    className="w-20 px-3 py-2 border-2 border-gray-200 rounded-lg text-center focus:outline-none focus:border-primary"
                                                />
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <input
                                                    type="number"
                                                    min="0"
                                                    max="10"
                                                    step="0.5"
                                                    value={grade.midterm}
                                                    onChange={(e) =>
                                                        handleGradeChange(grade.id, 'midterm', e.target.value)
                                                    }
                                                    className="w-20 px-3 py-2 border-2 border-gray-200 rounded-lg text-center focus:outline-none focus:border-primary"
                                                />
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <input
                                                    type="number"
                                                    min="0"
                                                    max="10"
                                                    step="0.5"
                                                    value={grade.final}
                                                    onChange={(e) =>
                                                        handleGradeChange(grade.id, 'final', e.target.value)
                                                    }
                                                    className="w-20 px-3 py-2 border-2 border-gray-200 rounded-lg text-center focus:outline-none focus:border-primary"
                                                />
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <span className="font-bold text-lg text-primary">
                                                    {grade.total.toFixed(1)}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Statistics */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">
                        <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 text-center">
                            <p className="text-gray-600 mb-2">Điểm trung bình</p>
                            <p className="text-3xl font-bold text-primary">{statistics.average.toFixed(2)}</p>
                        </div>
                        <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 text-center">
                            <p className="text-gray-600 mb-2">Số sinh viên</p>
                            <p className="text-3xl font-bold text-blue-600">{statistics.total}</p>
                        </div>
                        <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 text-center">
                            <p className="text-gray-600 mb-2">Đạt (≥ 5.0)</p>
                            <p className="text-3xl font-bold text-green-600">{statistics.passed}</p>
                        </div>
                        <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 text-center">
                            <p className="text-gray-600 mb-2">Không đạt (&lt; 5.0)</p>
                            <p className="text-3xl font-bold text-red-600">{statistics.failed}</p>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}

export default GradesPage;
