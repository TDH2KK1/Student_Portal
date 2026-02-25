import React from 'react';
import {
    BookOpen,
    Users,
    Award,
    Globe,
    ChevronRight,
    Calendar,
    FileText,
    ArrowRight,
    MapPin,
    Phone,
    Mail,
    GraduationCap,
} from 'lucide-react';
import { Button, Card, Row, Col, Typography, Input, Space, Divider } from 'antd';
import { Link } from 'react-router-dom';
import bgrImage from '../../assets/images/bgr.jpg';

const { Title, Text, Paragraph } = Typography;

function HomePage() {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section className="relative h-[600px] flex items-center overflow-hidden">
                <div
                    className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-1000 hover:scale-105"
                    style={{
                        backgroundImage: `url(${bgrImage})`,
                        filter: 'brightness(0.6)',
                    }}
                ></div>
                <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#a11c2d]/80 to-transparent"></div>

                <div className="max-w-7xl mx-auto px-6 relative z-20 text-white w-full">
                    <div className="max-w-2xl animate-fade-in-up">
                        <h1 className="text-5xl md:text-6xl font-black mb-6 leading-tight drop-shadow-lg">
                            Định Hướng <br />
                            <span className="text-yellow-400">Tương Lai</span> Sáng Tạo
                        </h1>
                        <p className="text-xl mb-8 text-gray-100 leading-relaxed font-medium">
                            Chào mừng bạn đến với Hệ thống Quản trị Đại học trực tuyến. Nơi kết nối tri thức, công nghệ
                            và con người để xây dựng môi trường giáo dục đẳng cấp quốc tế.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            {/* <Link to="/login">
                                <Button
                                    size="large"
                                    className="bg-yellow-500 hover:bg-yellow-400 border-none text-red-900 font-bold h-14 px-8 rounded-lg flex items-center gap-2 text-lg shadow-xl translate-y-0 hover:-translate-y-1 transition-all"
                                >
                                    Bắt đầu ngay <ArrowRight size={20} />
                                </Button>
                            </Link> */}
                            {/* <Button
                                size="large"
                                ghost
                                className="h-14 px-8 rounded-lg border-2 text-lg font-semibold hover:bg-white/10 transition-all"
                            >
                                Tìm hiểu thêm
                            </Button> */}
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick Access Grid */}
            <section className="max-w-7xl mx-auto px-6 -mt-20 relative z-30 mb-20">
                <Row gutter={[24, 24]}>
                    {[
                        {
                            title: 'Dành cho Sinh viên',
                            icon: <GraduationCap size={40} className="text-yellow-500" />,
                            desc: 'Đăng ký học phần, xem kết quả học tập và thông tin lịch học.',
                            color: 'border-b-4 border-yellow-500',
                        },
                        {
                            title: 'Dành cho Giảng viên',
                            icon: <Users size={40} className="text-blue-500" />,
                            desc: 'Quản lý lớp học, nhập điểm và theo dõi tiến độ công việc.',
                            color: 'border-b-4 border-blue-500',
                        },
                        {
                            title: 'Cổng thông tin',
                            icon: <FileText size={40} className="text-green-500" />,
                            desc: 'Tin tức, thông báo mới nhất từ Nhà trường và các Khoa.',
                            color: 'border-b-4 border-green-500',
                        },
                        {
                            title: 'Nghiên cứu khoa học',
                            icon: <BookOpen size={40} className="text-purple-500" />,
                            desc: 'Thư viện số, đề tài nghiên cứu và các công bố khoa học.',
                            color: 'border-b-4 border-purple-500',
                        },
                    ].map((item, index) => (
                        <Col xs={24} md={12} lg={6} key={index}>
                            <Card
                                className={`h-full shadow-2xl hover:shadow-3xl transition-all duration-300 rounded-2xl group cursor-pointer overflow-hidden ${item.color}`}
                                bordered={false}
                            >
                                <div className="bg-gray-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white group-hover:scale-110 transition-all">
                                    {item.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-gray-800">{item.title}</h3>
                                <p className="text-gray-600 mb-4 leading-relaxed line-clamp-2">{item.desc}</p>
                                <div className="flex items-center text-primary font-bold group-hover:translate-x-2 transition-transform">
                                    Xem thêm <ChevronRight size={18} />
                                </div>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </section>

            {/* News & Events */}
            {/* <section className="bg-white py-20 border-y border-gray-100">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <span className="text-[#a11c2d] font-bold tracking-widest uppercase">Tin tức nổi bật</span>
                            <h2 className="text-4xl font-black text-gray-900 mt-2">Cập nhật mới nhất</h2>
                        </div>
                        <Button type="link" className="text-lg font-bold flex items-center gap-2 group text-[#a11c2d]">
                            Tất cả thông báo{' '}
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </div>

                    <Row gutter={[32, 32]}>
                        <Col xs={24} lg={12}>
                            <div className="relative group cursor-pointer overflow-hidden rounded-3xl aspect-video shadow-2xl">
                                <div
                                    className="absolute inset-0 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-700"
                                    style={{ backgroundImage: `url(${bgrImage})` }}
                                ></div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                                <div className="absolute bottom-0 left-0 p-8 text-white">
                                    <div className="flex items-center gap-4 mb-4">
                                        <span className="bg-[#a11c2d] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                            Tin quan trọng
                                        </span>
                                        <span className="flex items-center gap-2 text-sm text-gray-300">
                                            <Calendar size={14} /> 12 Tháng 10, 2023
                                        </span>
                                    </div>
                                    <h3 className="text-3xl font-bold leading-snug group-hover:text-yellow-400 transition-colors">
                                        Thông báo về kế hoạch đăng ký học phần học kỳ 1 năm học 2023-2024
                                    </h3>
                                </div>
                            </div>
                        </Col>

                        <Col xs={24} lg={12}>
                            <Space direction="vertical" size={24} className="w-full">
                                {[
                                    {
                                        date: '10/10/2023',
                                        title: 'Lễ khai giảng và chào mừng tân sinh viên khóa 68',
                                        tag: 'Sự kiện',
                                    },
                                    {
                                        date: '08/10/2023',
                                        title: 'Hướng dẫn chuẩn đầu ra ngoại ngữ cho sinh viên năm cuối',
                                        tag: 'Đào tạo',
                                    },
                                    {
                                        date: '05/10/2023',
                                        title: 'Cơ hội học bổng trao đổi sinh viên tại các nước Châu Âu năm 2024',
                                        tag: 'Hợp tác',
                                    },
                                ].map((news, idx) => (
                                    <div
                                        key={idx}
                                        className="flex gap-6 p-4 rounded-2xl hover:bg-gray-50 transition-colors group cursor-pointer border border-transparent hover:border-gray-200"
                                    >
                                        <div className="flex-shrink-0 w-16 h-16 bg-red-50 text-[#a11c2d] rounded-xl flex flex-col items-center justify-center">
                                            <span className="text-xl font-black">{news.date.split('/')[0]}</span>
                                            <span className="text-[10px] uppercase font-bold">Th10</span>
                                        </div>
                                        <div>
                                            <span className="text-xs font-bold text-[#a11c2d] uppercase tracking-wider">
                                                {news.tag}
                                            </span>
                                            <h4 className="text-lg font-bold text-gray-800 mt-1 line-clamp-1 group-hover:text-[#a11c2d] transition-colors">
                                                {news.title}
                                            </h4>
                                            <p className="text-gray-500 text-sm mt-1">
                                                Thông tin chi tiết về các hoạt động và quy trình đăng ký...
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </Space>
                        </Col>
                    </Row>
                </div>
            </section> */}

            {/* Stats Section */}
            <section className="py-20 bg-gradient-to-br from-[#a11c2d] to-[#7f1624] text-white">
                <div className="max-w-7xl mx-auto px-6">
                    <Row gutter={[48, 48]} className="text-center">
                        {[
                            { val: '40,000+', label: 'Sinh viên', icon: <Users size={32} /> },
                            { val: '2,500+', label: 'Giảng viên', icon: <GraduationCap size={32} /> },
                            { val: '120+', label: 'Chương trình đào tạo', icon: <BookOpen size={32} /> },
                            { val: '65+', label: 'Năm thành lập', icon: <Award size={32} /> },
                        ].map((stat, idx) => (
                            <Col xs={12} lg={6} key={idx}>
                                <div className="flex flex-col items-center animate-bounce-slow">
                                    <div className="p-4 bg-white/10 rounded-full mb-4">{stat.icon}</div>
                                    <h2 className="text-5xl font-black mb-2 tracking-tight">{stat.val}</h2>
                                    <p className="text-lg text-white/80 font-medium uppercase tracking-widest">
                                        {stat.label}
                                    </p>
                                </div>
                            </Col>
                        ))}
                    </Row>
                </div>
            </section>

            {/* Partners / Global Presence */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <h2 className="text-3xl font-black text-gray-900 mb-4">Mạng lưới Liên kết Toàn cầu</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto mb-16 text-lg italic">
                        "Hợp tác quốc tế là chìa khóa để kiến tạo những giá trị tri thức mới, vươn xa tầm nhìn."
                    </p>
                    <div className="flex flex-wrap justify-center items-center gap-x-20 gap-y-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                        {['Samsung', 'Microsoft', 'Google', 'VinFast', 'Viettel', 'FPT'].map((brand) => (
                            <span key={brand} className="text-2xl font-black tracking-tighter text-gray-400 font-serif">
                                {brand}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-20 bg-white">
                <div className="max-w-5xl mx-auto px-6">
                    <div className="bg-gray-900 rounded-[3rem] p-12 text-center relative overflow-hidden shadow-3xl">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/10 rounded-full -translate-y-32 translate-x-32 blur-3xl"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#a11c2d]/10 rounded-full translate-y-32 -translate-x-32 blur-3xl"></div>

                        <h2 className="text-4xl text-white font-black mb-6 relative z-10">
                            Sẵn sàng để kiến tạo <br /> tương lai của bạn?
                        </h2>
                        <p className="text-gray-400 text-xl mb-10 max-w-xl mx-auto relative z-10">
                            Hãy trở thành một phần của cộng đồng học thuật năng động và sáng tạo bậc nhất.
                        </p>
                        {/* <div className="flex justify-center gap-4 relative z-10">
                            <Button
                                size="large"
                                className="bg-[#a11c2d] hover:bg-[#b51e35] border-none text-white font-bold h-14 px-10 rounded-xl text-lg"
                            >
                                Tìm hiểu tuyển sinh
                            </Button>
                        </div> */}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default HomePage;
