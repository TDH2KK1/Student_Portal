import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { Bell, Search, User } from 'lucide-react';
import { useStore } from '../../hooks/useStore';

function TeacherLayout() {
    const { dataUser } = useStore();

    console.log(dataUser);

    return (
        <div className="flex h-screen bg-background overflow-hidden">
            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Top Bar */}
                <header className="h-20 bg-white shadow-md relative z-20 flex-shrink-0">
                    <div className="h-full px-8 flex items-center justify-between">
                        {/* Search Bar */}
                        <div className="flex-1 max-w-xl">
                            <div className="relative group">
                                <Search
                                    className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-hover:text-primary transition-colors"
                                    size={20}
                                />
                                <input
                                    type="text"
                                    placeholder="Tìm kiếm học phần, sinh viên..."
                                    className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary hover:border-gray-300 transition-all duration-300 bg-gray-50 focus:bg-white text-sm font-medium"
                                    style={{
                                        boxShadow: '0 2px 4px rgba(0,0,0,0.04)',
                                    }}
                                />
                            </div>
                        </div>

                        {/* Right Side - Notifications & Profile */}
                        <div className="flex items-center gap-6">
                            {/* Notifications */}
                            <button className="relative p-3 hover:bg-red-50 rounded-xl transition-all duration-300 group">
                                <Bell size={22} className="text-gray-600 group-hover:text-primary transition-colors" />
                                <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-danger rounded-full animate-pulse"></span>
                                <span className="absolute top-1.5 right-1.5 w-3.5 h-3.5 bg-danger rounded-full opacity-50"></span>
                            </button>

                            {/* Profile */}
                            <div className="flex items-center gap-3 pl-6 border-l-2 border-gray-200">
                                <div className="text-right">
                                    <p className="text-sm font-bold text-gray-800">{dataUser.fullName}</p>
                                    <p className="text-xs text-gray-500 font-medium">Giảng viên</p>
                                </div>
                                <button
                                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 relative overflow-hidden group"
                                    style={{ background: 'linear-gradient(135deg, #a11c2d 0%, #f05a6b 100%)' }}
                                >
                                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                                    <User size={22} />
                                </button>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default TeacherLayout;
