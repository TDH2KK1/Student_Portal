import { BookOpen, Award, Calendar, Clock, TrendingUp, CheckCircle, AlertCircle } from 'lucide-react';

function HomePage() {
    // Fake data
    const stats = [
        {
            title: 'Tổng tín chỉ đã học',
            value: '45',
            icon: BookOpen,
            gradient: 'linear-gradient(135deg, #a11c2d 0%, #f05a6b 100%)',
            color: '#a11c2d',
        },
        {
            title: 'Điểm trung bình',
            value: '8.5',
            icon: Award,
            gradient: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
            color: '#10B981',
        },
        {
            title: 'Môn học kỳ này',
            value: '6',
            icon: BookOpen,
            gradient: 'linear-gradient(135deg, #0EA5E9 0%, #06B6D4 100%)',
            color: '#0EA5E9',
        },
        {
            title: 'Tín chỉ tích lũy',
            value: '120',
            icon: TrendingUp,
            gradient: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
            color: '#F59E0B',
        },
    ];

    const recentActivities = [
        {
            title: 'Đăng ký môn học thành công',
            description: 'Bạn đã đăng ký môn Cấu trúc dữ liệu và giải thuật',
            time: '2 giờ trước',
            icon: CheckCircle,
            color: 'text-green-600',
            bg: 'bg-green-50',
        },
        {
            title: 'Điểm mới được cập nhật',
            description: 'Môn Lập trình hướng đối tượng: 9.0',
            time: '5 giờ trước',
            icon: Award,
            color: 'text-blue-600',
            bg: 'bg-blue-50',
        },
        {
            title: 'Nhắc nhở nộp bài tập',
            description: 'Bài tập môn Cơ sở dữ liệu - Hạn: 25/10/2024',
            time: '1 ngày trước',
            icon: AlertCircle,
            color: 'text-orange-600',
            bg: 'bg-orange-50',
        },
    ];

    const upcomingSchedule = [
        {
            subject: 'Cấu trúc dữ liệu và giải thuật',
            time: '07:30 - 09:30',
            room: 'P.301',
            teacher: 'TS. Nguyễn Văn A',
            day: 'Thứ 2',
        },
        {
            subject: 'Lập trình Web',
            time: '09:45 - 11:45',
            room: 'P.205',
            teacher: 'ThS. Trần Thị B',
            day: 'Thứ 2',
        },
        {
            subject: 'Cơ sở dữ liệu',
            time: '13:30 - 15:30',
            room: 'P.102',
            teacher: 'TS. Lê Văn C',
            day: 'Thứ 3',
        },
    ];

    const currentSemester = [
        {
            code: 'IT301',
            name: 'Cấu trúc dữ liệu và giải thuật',
            credits: 4,
            teacher: 'TS. Nguyễn Văn A',
            status: 'active',
        },
        {
            code: 'IT302',
            name: 'Lập trình Web',
            credits: 3,
            teacher: 'ThS. Trần Thị B',
            status: 'active',
        },
        {
            code: 'IT303',
            name: 'Cơ sở dữ liệu',
            credits: 4,
            teacher: 'TS. Lê Văn C',
            status: 'active',
        },
    ];

    return (
        <div className="p-8 min-h-screen" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
            {/* Welcome Header */}
            <div className="mb-8 relative z-10">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                            Chào mừng trở lại! 👋
                        </h1>
                        <p className="text-gray-600 text-lg flex items-center gap-2">
                            Đây là tổng quan về kết quả học tập của bạn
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
                {stats.map((stat, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div
                                className="p-4 rounded-xl"
                                style={{
                                    background: stat.gradient,
                                }}
                            >
                                <stat.icon size={28} className="text-white" />
                            </div>
                        </div>
                        <p className="text-gray-500 text-sm font-medium mb-1">{stat.title}</p>
                        <p className="text-4xl font-bold" style={{ color: stat.color }}>
                            {stat.value}
                        </p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                {/* Recent Activities */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                        <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                            <Clock size={24} style={{ color: '#a11c2d' }} />
                            Hoạt động gần đây
                        </h2>
                        <div className="space-y-4">
                            {recentActivities.map((activity, index) => (
                                <div
                                    key={index}
                                    className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
                                >
                                    <div className={`p-3 rounded-xl ${activity.bg}`}>
                                        <activity.icon size={20} className={activity.color} />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-gray-800 mb-1">{activity.title}</h3>
                                        <p className="text-sm text-gray-600 mb-1">{activity.description}</p>
                                        <p className="text-xs text-gray-400">{activity.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Upcoming Schedule */}
                <div>
                    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                        <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                            <Calendar size={24} style={{ color: '#a11c2d' }} />
                            Lịch học tuần này
                        </h2>
                        <div className="space-y-4">
                            {upcomingSchedule.map((schedule, index) => (
                                <div key={index} className="p-4 rounded-xl bg-gradient-to-r from-red-50 to-pink-50">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-bold text-primary">{schedule.day}</span>
                                        <span className="text-xs text-gray-500">{schedule.time}</span>
                                    </div>
                                    <h3 className="font-semibold text-gray-800 text-sm mb-2">{schedule.subject}</h3>
                                    <div className="flex items-center justify-between text-xs text-gray-600">
                                        <span>{schedule.room}</span>
                                        <span>{schedule.teacher}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Current Semester Courses */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                    <BookOpen size={24} style={{ color: '#a11c2d' }} />
                    Môn học học kỳ này
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {currentSemester.map((course, index) => (
                        <div
                            key={index}
                            className="p-6 rounded-xl border-2 border-gray-100 hover:border-primary transition-all duration-300 hover:shadow-lg cursor-pointer"
                        >
                            <div className="flex items-center justify-between mb-3">
                                <span className="px-3 py-1 bg-red-50 text-primary text-xs font-bold rounded-full">
                                    {course.code}
                                </span>
                                <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded-full">
                                    {course.credits} TC
                                </span>
                            </div>
                            <h3 className="font-bold text-gray-800 mb-2 text-lg">{course.name}</h3>
                            <p className="text-sm text-gray-600">
                                <span className="font-medium">GV:</span> {course.teacher}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default HomePage;
