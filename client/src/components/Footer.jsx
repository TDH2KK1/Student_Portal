import React from 'react';
import {
    Building2,
    MapPin,
    Phone,
    Mail,
    Facebook,
    Twitter,
    Linkedin,
    Youtube,
    Globe,
    ArrowUpRight,
} from 'lucide-react';
import { Divider } from 'antd';
import { Link } from 'react-router-dom';

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 text-gray-300">
            <div className="max-w-7xl mx-auto px-6 pt-20 pb-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Logo & About */}
                    <div className="col-span-1 lg:col-span-1">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 border-2 border-[#a11c2d] flex items-center justify-center bg-white rounded-lg">
                                <span className="text-[#a11c2d] font-black text-xl">BK</span>
                            </div>
                            <h2 className="text-xl font-black text-white tracking-tighter">ĐẠI HỌC BÁCH KHOA</h2>
                        </div>
                        <p className="text-gray-400 leading-relaxed mb-8">
                            Cơ sở đào tạo kỹ thuật hàng đầu Việt Nam, nơi ươm mầm những tài năng công nghệ và định hình
                            tương lai số.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Twitter, Linkedin, Youtube].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-[#a11c2d] hover:text-white transition-all"
                                >
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                            Liên kết nhanh
                            <div className="w-8 h-px bg-[#a11c2d]"></div>
                        </h3>
                        <ul className="space-y-4">
                            {['Trang chủ', 'Giảng viên', 'Sinh viên', 'Cổng thông tin', 'Tuyển sinh'].map((link) => (
                                <li key={link}>
                                    <a
                                        href="#"
                                        className="flex items-center gap-2 hover:text-[#a11c2d] transition-colors group"
                                    >
                                        <ArrowUpRight
                                            size={14}
                                            className="opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0"
                                        />
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                            Hỗ trợ & Dịch vụ
                            <div className="w-8 h-px bg-[#a11c2d]"></div>
                        </h3>
                        <ul className="space-y-4">
                            {[
                                'Hệ thống quản trị',
                                'Thư viện số',
                                'Email sinh viên',
                                'Ký túc xá',
                                'Y tế & Bảo hiểm',
                            ].map((link) => (
                                <li key={link}>
                                    <a
                                        href="#"
                                        className="flex items-center gap-2 hover:text-[#a11c2d] transition-colors group"
                                    >
                                        <ArrowUpRight
                                            size={14}
                                            className="opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0"
                                        />
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                            Thông tin liên hệ
                            <div className="w-8 h-px bg-[#a11c2d]"></div>
                        </h3>
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <MapPin size={24} className="text-[#a11c2d] flex-shrink-0" />
                                <p className="text-sm">Số 1 Đại Cồ Việt, Hai Bà Trưng, Hà Nội, Việt Nam</p>
                            </div>
                            <div className="flex gap-4">
                                <Phone size={20} className="text-[#a11c2d] flex-shrink-0" />
                                <p className="text-sm">024 3869 4242</p>
                            </div>
                            <div className="flex gap-4">
                                <Mail size={20} className="text-[#a11c2d] flex-shrink-0" />
                                <p className="text-sm">ccpr@hust.edu.vn</p>
                            </div>
                            <div className="flex gap-4">
                                <Globe size={20} className="text-[#a11c2d] flex-shrink-0" />
                                <p className="text-sm">www.hust.edu.vn</p>
                            </div>
                        </div>
                    </div>
                </div>

                <Divider className="border-gray-800 m-0" />

                <div className="py-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-500">
                        © {currentYear} Đại học Bách Khoa Hà Nội. Tất cả quyền được bảo lưu.
                    </p>
                    <div className="flex gap-8 text-sm text-gray-500">
                        <a href="#" className="hover:text-white transition-colors">
                            Chính sách bảo mật
                        </a>
                        <a href="#" className="hover:text-white transition-colors">
                            Điều khoản sử dụng
                        </a>
                        <a href="#" className="hover:text-white transition-colors">
                            Sitemap
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
