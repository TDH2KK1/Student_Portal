import React from 'react';
import { Link } from 'react-router-dom';
import logo1 from '../assets/images/logo1.png';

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
                        <img
                            src={logo1}
                            alt="Logo"
                            className="w-25 h-25 object-contain"
                        />

                        {/* University Name and Description */}
                        <div className="text-white">
                            <h1 className="text-lg font-bold uppercase tracking-wide">ĐẠI HỌC CÔNG NGHỆ SÀI GÒN</h1>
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
                        <Link
                            to="/login"
                            className="text-white hover:text-yellow-300 transition-colors uppercase text-sm font-medium"
                        >
                            CỔNG THÔNG TIN
                        </Link>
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
