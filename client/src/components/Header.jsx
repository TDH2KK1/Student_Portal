import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
    return (
        <div className="relative w-full">
            {/* Top Header Bar */}
            <div
                className="w-full py-4 px-6 relative"
                style={{
                    backgroundColor: '#a11c2d',
                    boxShadow: '0 4px 8px rgba(161, 28, 45, 0.3), 0 2px 4px rgba(161, 28, 45, 0.2)',
                    background: 'linear-gradient(180deg, #b51e35 0%, #a11c2d 50%, #8f1a26 100%)',
                }}
            >
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    {/* Left Side - Logo and University Info */}
                    <div className="flex items-center space-x-4">
                        {/* Logo */}
                        <div
                            className="border-2 border-white p-2 flex items-center justify-center relative"
                            style={{
                                backgroundColor: '#a11c2d',
                                boxShadow: '0 2px 4px rgba(161, 28, 45, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                                background: 'linear-gradient(180deg, #b51e35 0%, #a11c2d 50%, #8f1a26 100%)',
                            }}
                        >
                            <div className="relative">
                                {/* Compass and Ruler Icon */}
                                <div className="w-8 h-8 relative">
                                    <div className="absolute top-0 left-0 w-2 h-2 bg-yellow-400 rounded-full"></div>
                                    <div className="absolute top-1 left-1 w-6 h-6 border-2 border-white rounded-full"></div>
                                    <div className="absolute top-3 left-3 w-2 h-2 bg-white rounded-full"></div>
                                    <div className="absolute top-2 left-2 w-4 h-0.5 bg-white"></div>
                                    <div className="absolute top-2.5 left-2 w-4 h-0.5 bg-white"></div>
                                </div>
                                {/* Yellow band with text */}
                                <div className="absolute -bottom-1 left-0 right-0 h-3 bg-yellow-400 flex items-center justify-center">
                                    <span className="text-xs font-bold text-white">BÁCH KHOA</span>
                                </div>
                            </div>
                        </div>

                        {/* University Name and Description */}
                        <div className="text-white">
                            <h1 className="text-lg font-bold uppercase tracking-wide">ĐẠI HỌC BÁCH KHOA HÀ NỘI</h1>
                            <p className="text-sm uppercase tracking-wide">HỆ THỐNG QUẢN TRỊ ĐẠI HỌC TRỰC TUYẾN</p>
                        </div>
                    </div>

                    {/* Right Side - Language and Login */}
                    <div className="flex items-center space-x-4">
                        {/* Login Button */}
                        <Link to="/login">
                            <button
                                className="px-4 py-2 border border-white rounded text-white hover:bg-white transition-all duration-200 relative cursor-pointer"
                                style={{
                                    backgroundColor: '#a11c2d',
                                    boxShadow:
                                        '0 2px 4px rgba(161, 28, 45, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                                    background: 'linear-gradient(180deg, #b51e35 0%, #a11c2d 50%, #8f1a26 100%)',
                                }}
                            >
                                ĐĂNG NHẬP
                            </button>
                        </Link>
                    </div>
                </div>

                {/* Navigation Links */}
                <div className="max-w-7xl mx-auto mt-4">
                    <nav className="flex justify-center space-x-8">
                        <Link
                            to="/"
                            className="text-white hover:text-yellow-300 transition-colors uppercase text-sm font-medium"
                        >
                            TRANG CHỦ
                        </Link>
                        <a
                            href="#"
                            className="text-white hover:text-yellow-300 transition-colors uppercase text-sm font-medium"
                        >
                            GIẢNG VIÊN
                        </a>
                        <a
                            href="#"
                            className="text-white hover:text-yellow-300 transition-colors uppercase text-sm font-medium"
                        >
                            SINH VIÊN
                        </a>
                        <a
                            href="#"
                            className="text-white hover:text-yellow-300 transition-colors uppercase text-sm font-medium"
                        >
                            CỔNG THÔNG TIN
                        </a>
                        <Link
                            to="/contact"
                            className="text-white hover:text-yellow-300 transition-colors uppercase text-sm font-medium"
                        >
                            LIÊN HỆ VÀ PHẢN HỒI
                        </Link>
                    </nav>
                </div>
            </div>
        </div>
    );
}

export default Header;
