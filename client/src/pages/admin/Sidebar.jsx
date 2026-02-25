import { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Building2,
    Users,
    UserCheck,
    UserCog,
    GraduationCap,
    BookOpen,
    Library,
    Calendar,
    CalendarClock,
    ChevronLeft,
    ChevronRight,
    LogOut,
} from 'lucide-react';
import { requestLogout } from '../../config/UserRequest';
import { message } from 'antd';

function Sidebar() {
    const [collapsed, setCollapsed] = useState(false);

    const menuItems = [
        {
            title: 'Thống kê',
            icon: LayoutDashboard,
            path: '/admin',
        },
        {
            title: 'Quản lý khoa',
            icon: Building2,
            path: '/admin/faculties',
        },
        {
            title: 'Quản lý ngành',
            icon: BookOpen,
            path: '/admin/majors',
        },
        {
            title: 'Quản lý môn học',
            icon: Library,
            path: '/admin/courses',
        },
        {
            title: 'Quản lý học phần mở',
            icon: Calendar,
            path: '/admin/open-courses',
        },
        {
            title: 'Quản lý lịch học',
            icon: CalendarClock,
            path: '/admin/schedules',
        },
        {
            title: 'Quản lý lớp',
            icon: GraduationCap,
            path: '/admin/classes',
        },
        {
            title: 'Quản lý sinh viên',
            icon: Users,
            path: '/admin/students',
        },
        {
            title: 'Quản lý giảng viên',
            icon: UserCheck,
            path: '/admin/teachers',
        },
        {
            title: 'Quản lý nhân viên',
            icon: UserCog,
            path: '/admin/staff',
        },
    ];

    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await requestLogout();
            message.success('Đăng xuất thành công');
            setTimeout(() => {
                window.location.reload();
            }, 1000);
            navigate('/login');
        } catch (error) {
            message.error('Đăng xuất thất bại');
        }
    };

    return (
        <div
            className={`${collapsed ? 'w-20' : 'w-64'} h-screen transition-all duration-300 ease-in-out relative`}
            style={{
                background: 'linear-gradient(180deg, #a11c2d 0%, #8f1a26 100%)',
                boxShadow: '2px 0 8px rgba(0, 0, 0, 0.1)',
            }}
        >
            {/* Header */}
            <div className="h-16 flex items-center justify-center border-b border-white border-opacity-10 px-4">
                {!collapsed ? (
                    <div className="text-white text-center">
                        <h1 className="font-bold text-lg">ADMIN PANEL</h1>
                        <p className="text-xs opacity-80">Quản lý học phần</p>
                    </div>
                ) : (
                    <div className="text-white font-bold text-xl">AP</div>
                )}
            </div>

            {/* Menu Items */}
            <nav className="mt-6 px-3">
                {menuItems.map((item, index) => {
                    const Icon = item.icon;
                    return (
                        <NavLink
                            key={index}
                            to={item.path}
                            end={item.path === '/admin'}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 mb-2 rounded-lg transition-all duration-200 relative group ${
                                    isActive
                                        ? 'bg-white bg-opacity-95 text-primary shadow-lg'
                                        : 'text-white text-opacity-80'
                                }`
                            }
                            style={({ isActive }) => ({
                                fontWeight: isActive ? '600' : '500',
                            })}
                        >
                            {({ isActive }) => (
                                <>
                                    {isActive && (
                                        <div
                                            className="absolute left-0 top-0 bottom-0 w-1 rounded-r-full"
                                            style={{ backgroundColor: '#c02134' }}
                                        ></div>
                                    )}
                                    <Icon size={20} strokeWidth={2.5} />
                                    {!collapsed && <span className="text-sm">{item.title}</span>}
                                    {!isActive && (
                                        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-100 rounded-lg transition-opacity duration-200"></div>
                                    )}
                                    {!isActive && (
                                        <div
                                            className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center gap-3 px-4"
                                            style={{ color: '#c02134' }}
                                        >
                                            <Icon size={20} strokeWidth={2.5} />
                                            {!collapsed && <span className="text-sm font-semibold">{item.title}</span>}
                                        </div>
                                    )}
                                </>
                            )}
                        </NavLink>
                    );
                })}
            </nav>

            {/* Logout Button */}
            <div className="absolute bottom-6 left-0 right-0 px-3">
                <button
                    className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all 
                    duration-200 w-full text-white text-opacity-80 hover:bg-white 
                    hover:bg-opacity-10 cursor-pointer"
                    onClick={handleLogout}
                >
                    <LogOut size={20} strokeWidth={2} />
                    {!collapsed && <span className="font-medium text-sm">Đăng xuất</span>}
                </button>
            </div>

            {/* Toggle Button */}
            <button
                onClick={() => setCollapsed(!collapsed)}
                className="absolute -right-3 top-20 bg-white rounded-full p-1.5 shadow-lg hover:shadow-xl transition-all duration-200"
                style={{ color: '#a11c2d' }}
            >
                {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </button>
        </div>
    );
}

export default Sidebar;
