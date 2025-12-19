import React, { useState } from 'react';
import {
    MapPin,
    Phone,
    Mail,
    Clock,
    Send,
    MessageSquare,
    HelpCircle,
    Globe,
    Facebook,
    Twitter,
    Linkedin,
    Youtube,
} from 'lucide-react';
import { Form, Input, Button, Row, Col, Typography, Card, Space, message, Divider } from 'antd';

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;

function ContactPage() {
    const [loading, setLoading] = useState(false);
    const [form] = Form.useForm();

    const onFinish = (values) => {
        setLoading(true);
        console.log('Feedback received:', values);

        // Simulate API call
        setTimeout(() => {
            message.success('Cảm ơn bạn đã gửi phản hồi! Chúng tôi sẽ phản hồi trong thời gian sớm nhất.');
            form.resetFields();
            setLoading(false);
        }, 1500);
    };

    const mapQuery = '180 Cao Lỗ, Phường Chánh Hưng, Tp. Hồ Chí Minh';

    const contactInfo = [
        {
            icon: <MapPin className="text-[#a11c2d]" size={24} />,
            title: 'Địa chỉ trụ sở',
            content: '180 Cao Lỗ, Phường Chánh Hưng, Tp. Hồ Chí Minh',
            link: '#',
        },
        {
            icon: <Phone className="text-[#a11c2d]" size={24} />,
            title: 'Số điện thoại',
            content: '024 3869 4242',
            link: 'tel:02438694242',
        },
        {
            icon: <Mail className="text-[#a11c2d]" size={24} />,
            title: 'Email hỗ trợ',
            content: 'ccpr@hust.edu.vn',
            link: 'mailto:ccpr@hust.edu.vn',
        },
        {
            icon: <Clock className="text-[#a11c2d]" size={24} />,
            title: 'Giờ làm việc',
            content: 'Thứ 2 - Thứ 6: 08:00 - 17:00',
            link: null,
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Page Header */}
            <section className="bg-gradient-to-br from-[#a11c2d] to-[#7f1624] py-24 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-500/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>

                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <h1 className="text-5xl font-black text-white mb-6 tracking-tight animate-fade-in">
                        Liên hệ & Phản hồi
                    </h1>
                    <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed font-medium">
                        Chúng tôi luôn sẵn sàng lắng nghe và giải đáp mọi thắc mắc của bạn. Hãy kết nối với chúng tôi để
                        xây dựng một môi trường học thuật tốt hơn.
                    </p>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-6 -mt-16 relative z-20">
                <Row gutter={[32, 32]}>
                    {/* Contact Details */}
                    <Col xs={24} lg={9}>
                        <Card className="shadow-2xl rounded-3xl border-none h-full overflow-hidden">
                            <div className="p-4">
                                <h2 className="text-2xl font-black text-gray-900 mb-8 flex items-center gap-3">
                                    <div className="w-1.5 h-8 bg-[#a11c2d] rounded-full"></div>
                                    Thông tin liên hệ
                                </h2>

                                <Space direction="vertical" size={32} className="w-full">
                                    {contactInfo.map((item, idx) => (
                                        <div key={idx} className="flex gap-5 group cursor-pointer">
                                            <div className="flex-shrink-0 w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center group-hover:bg-[#a11c2d] transition-all duration-300">
                                                <div className="group-hover:text-white transition-colors">
                                                    {item.icon}
                                                </div>
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">
                                                    {item.title}
                                                </h4>
                                                {item.link ? (
                                                    <a
                                                        href={item.link}
                                                        className="text-lg font-bold text-gray-800 hover:text-[#a11c2d] transition-colors leading-tight"
                                                    >
                                                        {item.content}
                                                    </a>
                                                ) : (
                                                    <p className="text-lg font-bold text-gray-800 leading-tight">
                                                        {item.content}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </Space>

                                <div className="mt-16 pt-8 border-t border-gray-100">
                                    <iframe
                                        className="mb-4"
                                        src={`https://www.google.com/maps?q=${encodeURIComponent(
                                            mapQuery,
                                        )}&output=embed`}
                                        width="100%"
                                        height="250"
                                        style={{ border: 0, borderRadius: '8px' }}
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        title="Property Location"
                                    />
                                </div>
                            </div>
                        </Card>
                    </Col>

                    {/* Feedback Form */}
                    <Col xs={24} lg={15}>
                        <Card className="shadow-2xl rounded-3xl border-none h-full bg-white p-4">
                            <div className="mb-10">
                                <h2 className="text-3xl font-black text-gray-900 mb-2">Gửi phản hồi cho chúng tôi</h2>
                                <p className="text-gray-500">
                                    Ý kiến của bạn là động lực để chúng tôi hoàn thiện chất lượng dịch vụ.
                                </p>
                            </div>

                            <Form
                                form={form}
                                layout="vertical"
                                onFinish={onFinish}
                                autoComplete="off"
                                className="contact-form"
                            >
                                <Row gutter={24}>
                                    <Col xs={24} md={12}>
                                        <Form.Item
                                            name="fullName"
                                            label={<span className="font-bold text-gray-700">Họ và tên</span>}
                                            rules={[{ required: true, message: 'Vui lòng nhập họ tên!' }]}
                                        >
                                            <Input
                                                size="large"
                                                placeholder="Nguyễn Văn A"
                                                className="rounded-xl h-12"
                                            />
                                        </Form.Item>
                                    </Col>
                                    <Col xs={24} md={12}>
                                        <Form.Item
                                            name="email"
                                            label={<span className="font-bold text-gray-700">Địa chỉ Email</span>}
                                            rules={[
                                                { required: true, message: 'Vui lòng nhập email!' },
                                                { type: 'email', message: 'Email không hợp lệ!' },
                                            ]}
                                        >
                                            <Input
                                                size="large"
                                                placeholder="email@example.com"
                                                className="rounded-xl h-12"
                                            />
                                        </Form.Item>
                                    </Col>
                                </Row>

                                <Form.Item
                                    name="subject"
                                    label={<span className="font-bold text-gray-700">Chủ đề</span>}
                                    rules={[{ required: true, message: 'Vui lòng chọn chủ đề!' }]}
                                >
                                    <Input
                                        size="large"
                                        placeholder="Vấn đề bạn đang quan tâm..."
                                        className="rounded-xl h-12"
                                    />
                                </Form.Item>

                                <Form.Item
                                    name="message"
                                    label={<span className="font-bold text-gray-700">Nội dung phản hồi</span>}
                                    rules={[{ required: true, message: 'Vui lòng nhập nội dung!' }]}
                                >
                                    <TextArea
                                        rows={5}
                                        placeholder="Chi tiết thắc mắc hoặc góp ý của bạn..."
                                        className="rounded-2xl p-4"
                                    />
                                </Form.Item>

                                <Form.Item className="mb-0">
                                    <Button
                                        type="primary"
                                        htmlType="submit"
                                        loading={loading}
                                        size="large"
                                        className="bg-[#a11c2d] hover:bg-[#b51e35] border-none font-bold h-14 px-12 rounded-xl text-lg flex items-center gap-3 shadow-xl w-full md:w-auto"
                                    >
                                        Gửi yêu cầu <Send size={20} />
                                    </Button>
                                </Form.Item>
                            </Form>
                        </Card>
                    </Col>
                </Row>

                {/* FAQ Section */}
                <section className="mt-32">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">Câu hỏi thường gặp</h2>
                        <p className="text-gray-500 max-w-xl mx-auto text-lg">
                            Tìm nhanh câu trả lời cho những vấn đề phổ biến nhất.
                        </p>
                    </div>

                    <Row gutter={[24, 24]}>
                        {[
                            {
                                q: 'Làm thế nào để đăng ký tài khoản sinh viên?',
                                a: 'Tài khoản sinh viên được cấp tự động sau khi hoàn tất thủ tục nhập học. Bạn sẽ nhận được thông tin đăng nhập qua email cá nhân đã đăng ký.',
                            },
                            {
                                q: 'Tôi quên mật khẩu thì phải làm sao?',
                                a: "Bạn có thể sử dụng tính năng 'Quên mật khẩu' tại trang đăng nhập hoặc liên hệ trực tiếp với Phòng Đào tạo (P.101) để được hỗ trợ cấp lại.",
                            },
                            {
                                q: 'Quy trình đăng ký học phần như thế nào?',
                                a: "Đăng ký học phần được thực hiện trực tuyến theo thời gian quy định trong kế hoạch đào tạo. Sinh viên đăng nhập vào hệ thống và chọn môn học tại mục 'Đăng ký học'.",
                            },
                            {
                                q: 'Làm sao để xem bảng điểm chính thức?',
                                a: "Bạn có thể xem điểm tại mục 'Kết quả học tập'. Đối với bảng điểm có dấu xác nhận, vui lòng đăng ký trực tuyến và nhận tại Bộ phận Một cửa.",
                            },
                        ].map((faq, i) => (
                            <Col xs={24} md={12} key={i}>
                                <Card className="rounded-3xl hover:shadow-xl transition-shadow border border-gray-100 h-full group">
                                    <div className="flex gap-4">
                                        <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-[#a11c2d] group-hover:text-white transition-colors">
                                            <HelpCircle size={20} />
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold text-gray-900 mb-3">{faq.q}</h4>
                                            <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                                        </div>
                                    </div>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </section>

                {/* Map Section */}
                <section className="mt-32 rounded-[3rem] overflow-hidden shadow-3xl h-[500px] border-8 border-white p-0">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.729700301413!2d105.840744615332!3d21.0034893940173!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ac76ccab6dd3%3A0x67647346597d84d4!2zQsOhY2ggS2hvYSBIw6AgTuG7mWk!5e0!3m2!1svi!2s!4v1655888888888!5m2!1svi!2s"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </section>
            </div>
        </div>
    );
}

export default ContactPage;
