import { FileText, Plus, Calendar, Users, Download, Eye } from 'lucide-react';
import { Button } from 'antd';

function AssignmentsPage() {
    const assignments = [
        {
            id: 1,
            title: 'Bài tập lớn: Xây dựng Website',
            course: 'Lập trình Web',
            type: 'assignment',
            dueDate: '2024-01-15',
            submissions: 42,
            totalStudents: 45,
            status: 'active',
        },
        {
            id: 2,
            title: 'Đề thi giữa kỳ - HK1 2023-2024',
            course: 'Cơ sở dữ liệu',
            type: 'exam',
            dueDate: '2024-01-10',
            submissions: 50,
            totalStudents: 50,
            status: 'completed',
        },
        {
            id: 3,
            title: 'Bài tập tuần 5: Thuật toán K-means',
            course: 'Học máy',
            type: 'assignment',
            dueDate: '2024-01-20',
            submissions: 15,
            totalStudents: 38,
            status: 'active',
        },
        {
            id: 4,
            title: 'Đề thi cuối kỳ - HK1 2023-2024',
            course: 'Lập trình Hướng đối tượng',
            type: 'exam',
            dueDate: '2024-01-25',
            submissions: 0,
            totalStudents: 42,
            status: 'upcoming',
        },
    ];

    const getStatusBadge = (status) => {
        const styles = {
            active: 'bg-green-100 text-green-700',
            completed: 'bg-blue-100 text-blue-700',
            upcoming: 'bg-orange-100 text-orange-700',
        };
        const labels = {
            active: 'Đang diễn ra',
            completed: 'Đã hoàn thành',
            upcoming: 'Sắp diễn ra',
        };
        return (
            <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${styles[status]}`}>{labels[status]}</span>
        );
    };

    const getTypeBadge = (type) => {
        return type === 'exam' ? (
            <span className="px-3 py-1 bg-red-100 text-primary rounded-lg text-xs font-semibold">Đề thi</span>
        ) : (
            <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-lg text-xs font-semibold">Bài tập</span>
        );
    };

    return (
        <div className="p-8 min-h-screen" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <FileText size={32} style={{ color: '#a11c2d' }} />
                            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                                Bài tập & Đề thi
                            </h1>
                        </div>
                        <p className="text-gray-600 text-lg">Quản lý bài tập và đề thi</p>
                    </div>
                    <Button
                        type="primary"
                        icon={<Plus size={18} />}
                        size="large"
                        style={{
                            backgroundColor: '#a11c2d',
                            borderColor: '#a11c2d',
                            borderRadius: '12px',
                            fontWeight: 600,
                            height: '48px',
                        }}
                    >
                        Tạo mới
                    </Button>
                </div>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-4">
                        <div
                            className="p-4 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #a11c2d 0%, #f05a6b 100%)' }}
                        >
                            <FileText size={28} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium">Tổng số</p>
                            <p className="text-3xl font-bold text-gray-800">{assignments.length}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-4">
                        <div
                            className="p-4 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)' }}
                        >
                            <FileText size={28} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium">Đang diễn ra</p>
                            <p className="text-3xl font-bold text-gray-800">
                                {assignments.filter((a) => a.status === 'active').length}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-4">
                        <div
                            className="p-4 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #0EA5E9 0%, #38bdf8 100%)' }}
                        >
                            <FileText size={28} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium">Đã hoàn thành</p>
                            <p className="text-3xl font-bold text-gray-800">
                                {assignments.filter((a) => a.status === 'completed').length}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-4">
                        <div
                            className="p-4 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)' }}
                        >
                            <FileText size={28} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium">Sắp diễn ra</p>
                            <p className="text-3xl font-bold text-gray-800">
                                {assignments.filter((a) => a.status === 'upcoming').length}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Assignments List */}
            <div className="space-y-4">
                {assignments.map((assignment) => (
                    <div
                        key={assignment.id}
                        className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300"
                    >
                        <div className="p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-3">
                                        {getTypeBadge(assignment.type)}
                                        {getStatusBadge(assignment.status)}
                                        <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs font-semibold">
                                            {assignment.course}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-800 mb-2">{assignment.title}</h3>
                                    <div className="flex items-center gap-6 text-gray-600 text-sm">
                                        <div className="flex items-center gap-2">
                                            <Calendar size={16} />
                                            <span>Hạn nộp: {new Date(assignment.dueDate).toLocaleDateString('vi-VN')}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Users size={16} />
                                            <span>
                                                Đã nộp: {assignment.submissions}/{assignment.totalStudents}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <Button
                                        icon={<Eye size={18} />}
                                        size="large"
                                        style={{ borderRadius: '12px', fontWeight: 600 }}
                                    >
                                        Xem
                                    </Button>
                                    <Button
                                        icon={<Download size={18} />}
                                        size="large"
                                        style={{ borderRadius: '12px', fontWeight: 600 }}
                                    >
                                        Tải về
                                    </Button>
                                </div>
                            </div>

                            {/* Progress Bar */}
                            <div className="mt-4">
                                <div className="flex items-center justify-between mb-2 text-sm">
                                    <span className="text-gray-600 font-medium">Tiến độ nộp bài</span>
                                    <span className="font-bold text-gray-800">
                                        {Math.round((assignment.submissions / assignment.totalStudents) * 100)}%
                                    </span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                                    <div
                                        className="h-full rounded-full transition-all duration-500"
                                        style={{
                                            width: `${(assignment.submissions / assignment.totalStudents) * 100}%`,
                                            background: 'linear-gradient(90deg, #a11c2d 0%, #f05a6b 100%)',
                                        }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default AssignmentsPage;


