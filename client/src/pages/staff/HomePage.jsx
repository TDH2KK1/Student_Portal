import { Users, Building2, GraduationCap, TrendingUp, Calendar, BookOpen, UserCheck, AlertCircle } from 'lucide-react';

function HomePage() {
    // Fake data cho thống kê
    const stats = [
        {
            title: 'Tổng số người dùng',
            value: '1,234',
            change: '+12.5%',
            icon: Users,
            color: '#a11c2d',
            bgColor: '#f7b2b7',
        },
        {
            title: 'Tổng số khoa',
            value: '18',
            change: '+2',
            icon: Building2,
            color: '#f05a6b',
            bgColor: '#f7b2b7',
        },
        {
            title: 'Tổng số lớp',
            value: '156',
            change: '+8',
            icon: GraduationCap,
            color: '#a11c2d',
            bgColor: '#f7b2b7',
        },
        {
            title: 'Học phần đang mở',
            value: '89',
            change: '+15',
            icon: BookOpen,
            color: '#f05a6b',
            bgColor: '#f7b2b7',
        },
    ];

    // Fake data cho hoạt động gần đây
    const recentActivities = [
        {
            user: 'Nguyễn Văn A',
            action: 'đăng ký học phần',
            course: 'Lập trình Web',
            time: '5 phút trước',
            type: 'register',
        },
        {
            user: 'Trần Thị B',
            action: 'hoàn thành bài tập',
            course: 'Cơ sở dữ liệu',
            time: '10 phút trước',
            type: 'complete',
        },
        {
            user: 'Lê Văn C',
            action: 'nộp đơn xin nghỉ',
            course: 'Toán cao cấp',
            time: '15 phút trước',
            type: 'request',
        },
        {
            user: 'Phạm Thị D',
            action: 'cập nhật thông tin',
            course: 'Hồ sơ cá nhân',
            time: '30 phút trước',
            type: 'update',
        },
        {
            user: 'Hoàng Văn E',
            action: 'đăng ký lớp mới',
            course: 'Học máy',
            time: '1 giờ trước',
            type: 'register',
        },
    ];

    // Fake data cho khoa
    const topFaculties = [
        { name: 'Công nghệ thông tin', students: 450, classes: 25 },
        { name: 'Điện - Điện tử', students: 380, classes: 20 },
        { name: 'Cơ khí', students: 420, classes: 22 },
        { name: 'Hóa học', students: 280, classes: 15 },
        { name: 'Vật lý kỹ thuật', students: 310, classes: 18 },
    ];

    const getActivityIcon = (type) => {
        switch (type) {
            case 'register':
                return <UserCheck size={16} className="text-green-500" />;
            case 'complete':
                return <TrendingUp size={16} className="text-blue-500" />;
            case 'request':
                return <AlertCircle size={16} className="text-yellow-500" />;
            case 'update':
                return <Calendar size={16} className="text-purple-500" />;
            default:
                return null;
        }
    };

    return (
        <div
            className="p-8 min-h-screen relative"
            style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}
        >
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary to-transparent opacity-5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-secondary to-transparent opacity-5 rounded-full blur-3xl"></div>

            {/* Header */}
            <div className="mb-8 relative z-10">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                            Dashboard
                        </h1>
                        <p className="text-gray-600 text-lg flex items-center gap-2">
                            <span className="text-2xl">👋</span>
                            Chào mừng bạn quay trở lại! Đây là tổng quan hệ thống.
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 relative z-10">
                {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <div
                            key={index}
                            className="bg-white rounded-2xl hover:shadow-2xl transition-all duration-500 p-6 border-2 border-transparent hover:border-opacity-20 group cursor-pointer relative overflow-hidden transform hover:-translate-y-2"
                            style={{
                                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                            }}
                        >
                            {/* Decorative gradient background */}
                            <div
                                className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500"
                                style={{
                                    background: `linear-gradient(135deg, ${stat.color} 0%, transparent 100%)`,
                                }}
                            ></div>

                            <div className="relative z-10">
                                <div className="flex items-center justify-between mb-4">
                                    <div
                                        className="p-4 rounded-xl shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500"
                                        style={{
                                            background: `linear-gradient(135deg, ${stat.color} 0%, ${stat.bgColor} 100%)`,
                                        }}
                                    >
                                        <Icon size={28} className="text-white" />
                                    </div>
                                    <div className="flex items-center gap-1 text-green-600 text-sm font-bold bg-green-50 px-3 py-1.5 rounded-full">
                                        <TrendingUp size={14} />
                                        {stat.change}
                                    </div>
                                </div>
                                <h3 className="text-gray-500 text-sm font-medium mb-2">{stat.title}</h3>
                                <p className="text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                                    {stat.value}
                                </p>
                            </div>

                            {/* Hover effect border */}
                            <div
                                className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                style={{ backgroundColor: stat.color }}
                            ></div>
                        </div>
                    );
                })}
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">
                {/* Recent Activities */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div
                                className="p-2 rounded-lg"
                                style={{ background: 'linear-gradient(135deg, #a11c2d 0%, #f05a6b 100%)' }}
                            >
                                <Calendar size={20} className="text-white" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-800">Hoạt động gần đây</h2>
                        </div>
                        <button
                            className="text-sm font-semibold px-4 py-2 rounded-lg hover:bg-red-50 transition-colors duration-300"
                            style={{ color: '#a11c2d' }}
                        >
                            Xem tất cả →
                        </button>
                    </div>
                    <div className="space-y-3">
                        {recentActivities.map((activity, index) => (
                            <div
                                key={index}
                                className="flex items-start gap-4 p-4 rounded-xl hover:shadow-md transition-all duration-300 border border-gray-100 hover:border-primary hover:border-opacity-30 group cursor-pointer"
                                style={{ backgroundColor: '#fafafa' }}
                            >
                                <div className="mt-1 p-2.5 rounded-lg bg-white shadow-sm group-hover:scale-110 transition-transform duration-300">
                                    {getActivityIcon(activity.type)}
                                </div>
                                <div className="flex-1">
                                    <p className="text-gray-800 leading-relaxed">
                                        <span className="font-bold text-gray-900">{activity.user}</span>
                                        <span className="text-gray-600"> {activity.action} </span>
                                        <span className="font-semibold" style={{ color: '#a11c2d' }}>
                                            {activity.course}
                                        </span>
                                    </p>
                                    <p className="text-xs text-gray-500 mt-1.5 flex items-center gap-1">
                                        <Calendar size={12} />
                                        {activity.time}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Top Faculties */}
                <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                    <div className="flex items-center gap-3 mb-6">
                        <div
                            className="p-2 rounded-lg"
                            style={{ background: 'linear-gradient(135deg, #a11c2d 0%, #f05a6b 100%)' }}
                        >
                            <Building2 size={20} className="text-white" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-800">Khoa nổi bật</h2>
                    </div>
                    <div className="space-y-3">
                        {topFaculties.map((faculty, index) => (
                            <div
                                key={index}
                                className="p-4 rounded-xl hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-primary hover:border-opacity-30 group cursor-pointer relative overflow-hidden"
                                style={{ backgroundColor: '#fafafa' }}
                            >
                                {/* Rank badge */}
                                <div
                                    className="absolute -right-2 -top-2 w-12 h-12 flex items-center justify-center font-bold text-white text-sm rounded-full shadow-lg transform rotate-12"
                                    style={{
                                        background:
                                            index === 0
                                                ? 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)'
                                                : 'linear-gradient(135deg, #a11c2d 0%, #f05a6b 100%)',
                                    }}
                                >
                                    #{index + 1}
                                </div>

                                <div className="flex items-center gap-3 mb-3">
                                    <div
                                        className="p-3 rounded-xl shadow-sm group-hover:scale-110 transition-transform duration-300"
                                        style={{ background: 'linear-gradient(135deg, #f7b2b7 0%, #f05a6b 100%)' }}
                                    >
                                        <Building2 size={20} className="text-white" />
                                    </div>
                                    <h3 className="font-bold text-gray-800 text-sm flex-1">{faculty.name}</h3>
                                </div>
                                <div className="flex items-center justify-between text-sm ml-1">
                                    <div className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-lg shadow-sm">
                                        <Users size={16} style={{ color: '#a11c2d' }} />
                                        <span className="font-semibold text-gray-700">{faculty.students}</span>
                                        <span className="text-gray-500 text-xs">SV</span>
                                    </div>
                                    <div className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-lg shadow-sm">
                                        <GraduationCap size={16} style={{ color: '#f05a6b' }} />
                                        <span className="font-semibold text-gray-700">{faculty.classes}</span>
                                        <span className="text-gray-500 text-xs">lớp</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 relative z-10">
                <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 group cursor-pointer relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary to-transparent opacity-5 rounded-full transform translate-x-8 -translate-y-8 group-hover:scale-150 transition-transform duration-500"></div>
                    <div className="flex items-center gap-4 relative z-10">
                        <div
                            className="p-4 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300"
                            style={{ background: 'linear-gradient(135deg, #a11c2d 0%, #f05a6b 100%)' }}
                        >
                            <Calendar size={28} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium mb-1">Học kỳ hiện tại</p>
                            <p className="text-2xl font-bold text-gray-800">Học kỳ 1 - 2024</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 group cursor-pointer relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-secondary to-transparent opacity-5 rounded-full transform translate-x-8 -translate-y-8 group-hover:scale-150 transition-transform duration-500"></div>
                    <div className="flex items-center gap-4 relative z-10">
                        <div
                            className="p-4 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300"
                            style={{ background: 'linear-gradient(135deg, #f05a6b 0%, #f7b2b7 100%)' }}
                        >
                            <TrendingUp size={28} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium mb-1">Tỷ lệ hoàn thành</p>
                            <p className="text-2xl font-bold text-green-600">87.5%</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 group cursor-pointer relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary to-transparent opacity-5 rounded-full transform translate-x-8 -translate-y-8 group-hover:scale-150 transition-transform duration-500"></div>
                    <div className="flex items-center gap-4 relative z-10">
                        <div
                            className="p-4 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300"
                            style={{ background: 'linear-gradient(135deg, #a11c2d 0%, #d94b5c 100%)' }}
                        >
                            <BookOpen size={28} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium mb-1">Môn học đang mở</p>
                            <p className="text-2xl font-bold text-gray-800">45 môn</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default HomePage;
