import { GraduationCap, Users, BookOpen, Clock, TrendingUp, AlertCircle } from 'lucide-react';

function TeacherHomePage() {
    const stats = [
        {
            title: 'Tổng học phần phụ trách',
            value: '12',
            icon: BookOpen,
            color: '#a11c2d',
            change: '+2',
        },
        {
            title: 'Tổng sinh viên',
            value: '245',
            icon: Users,
            color: '#059669',
            change: '+35',
        },
        {
            title: 'Điểm trung bình lớp',
            value: '8.2',
            icon: GraduationCap,
            color: '#0EA5E9',
            change: '+0.3',
        },
        {
            title: 'Giờ dạy (tháng)',
            value: '120h',
            icon: Clock,
            color: '#F59E0B',
            change: '+15h',
        },
    ];

    const upcomingCourses = [
        { time: '07:30', course: 'Lập trình Web', room: 'P.301', students: 45 },
        { time: '09:45', course: 'Cơ sở dữ liệu', room: 'P.205', students: 50 },
        { time: '13:30', course: 'Học máy', room: 'P.102', students: 38 },
    ];

    const recentActivities = [
        { course: 'Lập trình Web', action: 'Đã nhập điểm giữa kỳ', time: '2 giờ trước', type: 'success' },
        { course: 'Cơ sở dữ liệu', action: 'Đã upload bài tập', time: '5 giờ trước', type: 'info' },
        { course: 'Trí tuệ nhân tạo', action: 'Sinh viên phản hồi', time: '1 ngày trước', type: 'warning' },
        { course: 'Lập trình Hướng đối tượng', action: 'Đã cập nhật lịch học', time: '2 ngày trước', type: 'info' },
    ];

    return (
        <div className="p-8 min-h-screen" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
            {/* Header */}
            <div className="mb-8 relative z-10">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                            Dashboard
                        </h1>
                        <p className="text-gray-600 text-lg flex items-center gap-2">
                            <span className="text-2xl">👋</span>
                            Chào mừng bạn quay trở lại!
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-gray-500">Hôm nay</p>
                        <p className="text-lg font-semibold text-gray-700">
                            {new Date().toLocaleDateString('vi-VN', {
                                weekday: 'long',
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                            })}
                        </p>
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <div
                            key={index}
                            className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300"
                        >
                            <div className="flex items-center gap-4">
                                <div
                                    className="p-4 rounded-xl"
                                    style={{
                                        background: `linear-gradient(135deg, ${stat.color} 0%, ${stat.color}dd 100%)`,
                                    }}
                                >
                                    <Icon size={28} className="text-white" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-gray-500 text-sm font-medium mb-1">{stat.title}</p>
                                    <div className="flex items-center gap-2">
                                        <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                                        <span className="text-green-600 text-sm font-semibold flex items-center gap-1">
                                            <TrendingUp size={14} />
                                            {stat.change}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Upcoming Classes */}
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold text-gray-800">Lịch dạy hôm nay</h2>
                        <Clock size={24} className="text-primary" />
                    </div>
                    <div className="space-y-3">
                        {upcomingCourses.map((course, index) => (
                            <div
                                key={index}
                                className="p-4 bg-gradient-to-r from-red-50 to-orange-50 rounded-xl border border-red-100 hover:shadow-md transition-all"
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-bold text-primary" style={{ fontSize: '16px' }}>
                                        {course.time}
                                    </span>
                                    <span className="px-2 py-1 bg-primary text-white rounded-lg text-xs font-semibold">
                                        {course.room}
                                    </span>
                                </div>
                                <p className="font-semibold text-gray-800 mb-1">{course.course}</p>
                                <div className="flex items-center gap-1 text-sm text-gray-600">
                                    <Users size={14} />
                                    <span>{course.students} sinh viên</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recent Activities */}
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold text-gray-800">Hoạt động gần đây</h2>
                        <AlertCircle size={24} className="text-primary" />
                    </div>
                    <div className="space-y-3">
                        {recentActivities.map((activity, index) => (
                            <div
                                key={index}
                                className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition-all"
                            >
                                <div
                                    className={`w-2 h-2 rounded-full mt-2 ${
                                        activity.type === 'success'
                                            ? 'bg-green-500'
                                            : activity.type === 'warning'
                                            ? 'bg-yellow-500'
                                            : 'bg-blue-500'
                                    }`}
                                ></div>
                                <div className="flex-1">
                                    <p className="font-semibold text-gray-800">{activity.course}</p>
                                    <p className="text-sm text-gray-600">{activity.action}</p>
                                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TeacherHomePage;



