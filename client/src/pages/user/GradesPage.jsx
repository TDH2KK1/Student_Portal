import { useEffect, useState } from 'react';
import { Award, Search, TrendingUp, TrendingDown } from 'lucide-react';
import { Table, Input, Select, Tag } from 'antd';
import { requestGetScoreStudent } from '../../config/studentCourse';

function GradesPage() {
    const [searchText, setSearchText] = useState('');
    const [selectedSemester, setSelectedSemester] = useState('all');
    const [scoreStudent, setScoreStudent] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchScoreStudent();
    }, []);

    const fetchScoreStudent = async () => {
        setLoading(true);
        try {
            const res = await requestGetScoreStudent();
            setScoreStudent(res.metadata);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching scores:', error);
            setLoading(false);
        }
    };

    // Transform API data to match table structure
    const grades = scoreStudent.map((item) => ({
        id: item.id,
        semester: item.course?.semester || 0,
        courseCode: item.course?.courseCode || 'N/A',
        courseName: item.course?.courseName || 'N/A',
        credits: item.course?.credit || 0,
        score: item.totalScore || item.score, // Sử dụng totalScore (điểm tổng kết)
        attendanceScore: item.attendanceScore || 0,
        midtermScore: item.midtermScore || 0,
        finalScore: item.finalScore || 0,
        status: item.status,
    }));

    const getGradeColor = (score) => {
        if (score === null) return 'default';
        if (score >= 9.0) return 'green';
        if (score >= 8.0) return 'blue';
        if (score >= 7.0) return 'orange';
        if (score >= 5.5) return 'yellow';
        return 'red';
    };

    const getGradeText = (score) => {
        if (score === null) return 'Chưa có điểm';
        if (score >= 9.0) return 'Xuất sắc';
        if (score >= 8.0) return 'Giỏi';
        if (score >= 7.0) return 'Khá';
        if (score >= 5.5) return 'Trung bình';
        return 'Yếu';
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'registered':
                return 'blue';
            case 'completed':
                return 'green';
            case 'failed':
                return 'red';
            default:
                return 'default';
        }
    };

    const getStatusText = (status) => {
        switch (status) {
            case 'registered':
                return 'Đang học';
            case 'completed':
                return 'Đã hoàn thành';
            case 'failed':
                return 'Chưa đạt';
            default:
                return status;
        }
    };

    const columns = [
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
            width: 300,
            render: (text) => <span className="font-medium">{text}</span>,
        },
        {
            title: 'Tín chỉ',
            dataIndex: 'credits',
            key: 'credits',
            width: 100,
            align: 'center',
            render: (credits) => (
                <Tag color="blue" className="font-semibold">
                    {credits} Tín chỉ
                </Tag>
            ),
        },
        {
            title: 'Chuyên cần (10%)',
            dataIndex: 'attendanceScore',
            key: 'attendanceScore',
            width: 120,
            align: 'center',
            render: (score) => (
                <span className="font-semibold text-blue-600">
                    {score > 0 ? score.toFixed(1) : '-'}
                </span>
            ),
        },
        {
            title: 'Giữa kỳ (30%)',
            dataIndex: 'midtermScore',
            key: 'midtermScore',
            width: 120,
            align: 'center',
            render: (score) => (
                <span className="font-semibold text-orange-600">
                    {score > 0 ? score.toFixed(1) : '-'}
                </span>
            ),
        },
        {
            title: 'Cuối kỳ (60%)',
            dataIndex: 'finalScore',
            key: 'finalScore',
            width: 120,
            align: 'center',
            render: (score) => (
                <span className="font-semibold text-purple-600">
                    {score > 0 ? score.toFixed(1) : '-'}
                </span>
            ),
        },
        {
            title: 'Tổng kết',
            dataIndex: 'score',
            key: 'score',
            width: 120,
            align: 'center',
            render: (score) => (
                <span
                    className="font-bold text-lg"
                    style={{
                        color:
                            score === null
                                ? '#6B7280'
                                : score >= 8.0
                                ? '#10B981'
                                : score >= 5.5
                                ? '#F59E0B'
                                : '#EF4444',
                    }}
                >
                    {score === null || score === 0 ? 'Chưa có' : score.toFixed(1)}
                </span>
            ),
        },
        {
            title: 'Xếp loại',
            dataIndex: 'score',
            key: 'gradeText',
            width: 150,
            align: 'center',
            render: (score) => (
                <Tag color={getGradeColor(score)} className="font-semibold">
                    {getGradeText(score)}
                </Tag>
            ),
        },
    ];

    const filteredGrades = grades.filter((grade) => {
        const matchesSearch =
            grade.courseCode.toLowerCase().includes(searchText.toLowerCase()) ||
            grade.courseName.toLowerCase().includes(searchText.toLowerCase());
        const matchesSemester = selectedSemester === 'all' || grade.semester.toString() === selectedSemester;
        return matchesSearch && matchesSemester;
    });

    // Calculate statistics - only for courses with scores
    const gradesWithScore = grades.filter((g) => g.score !== null);
    const totalCredits = gradesWithScore.reduce((sum, grade) => sum + grade.credits, 0);
    const totalPoints = gradesWithScore.reduce((sum, grade) => sum + grade.score * grade.credits, 0);
    const gpa = totalCredits > 0 ? totalPoints / totalCredits : 0;

    // Calculate GPA hệ 4
    const calculateGrade4 = (score) => {
        if (score >= 9.0) return 4.0;
        if (score >= 8.5) return 3.7;
        if (score >= 8.0) return 3.5;
        if (score >= 7.0) return 3.0;
        if (score >= 6.5) return 2.5;
        if (score >= 5.5) return 2.0;
        if (score >= 5.0) return 1.5;
        if (score >= 4.0) return 1.0;
        return 0;
    };

    const gpa4 =
        totalCredits > 0
            ? gradesWithScore.reduce((sum, grade) => sum + calculateGrade4(grade.score) * grade.credits, 0) /
              totalCredits
            : 0;

    const semesterGPA = (semester) => {
        const semesterGrades = gradesWithScore.filter((g) => g.semester === parseInt(semester));
        if (semesterGrades.length === 0) return 0;
        const credits = semesterGrades.reduce((sum, g) => sum + g.credits, 0);
        const points = semesterGrades.reduce((sum, g) => sum + g.score * g.credits, 0);
        return credits > 0 ? points / credits : 0;
    };

    // Get unique semesters from data
    const uniqueSemesters = [...new Set(grades.map((g) => g.semester))].sort((a, b) => a - b);

    return (
        <div className="p-8 min-h-screen" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
            {/* Header */}
            <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                    <Award size={32} style={{ color: '#a11c2d' }} />
                    <h1 className="text-3xl font-bold text-text">Bảng điểm</h1>
                </div>
                <p className="text-gray-500">Xem kết quả học tập của bạn</p>
            </div>

            {/* Overall Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #a11c2d 0%, #f05a6b 100%)' }}
                        >
                            <Award size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">GPA (Hệ 10)</p>
                            <p className="text-3xl font-bold" style={{ color: '#a11c2d' }}>
                                {gpa.toFixed(2)}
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
                            <Award size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">GPA (Hệ 4)</p>
                            <p className="text-3xl font-bold text-green-600">{gpa4.toFixed(2)}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #0EA5E9 0%, #06B6D4 100%)' }}
                        >
                            <TrendingUp size={24} className="text-white" />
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
                            style={{ background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' }}
                        >
                            <Award size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Xếp loại</p>
                            <p className="text-2xl font-bold text-orange-600">{getGradeText(gpa)}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Semester Performance */}

            {/* Action Bar */}
            <div className="bg-white rounded-2xl shadow-md p-6 mb-6 border border-gray-100">
                <div className="flex items-center gap-4 flex-wrap">
                    <div className="flex-1 max-w-md">
                        <Input
                            prefix={<Search size={18} className="text-gray-400" />}
                            placeholder="Tìm kiếm theo mã môn, tên môn..."
                            size="large"
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            className="rounded-xl"
                        />
                    </div>
                </div>
            </div>

            {/* Grades Table */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                <Table
                    columns={columns}
                    dataSource={filteredGrades}
                    loading={loading}
                    rowKey="id"
                    scroll={{ x: 1000 }}
                    pagination={{
                        pageSize: 10,
                        showSizeChanger: true,
                        showTotal: (total) => `Tổng ${total} môn học`,
                    }}
                    className="custom-table"
                />
            </div>
        </div>
    );
}

export default GradesPage;
