import { Form, Input, Button, Checkbox, Modal, message } from 'antd';
import { useState } from 'react';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import imgBgr from '../assets/images/bgr.jpg';
import { requestLogin, requestForgotPassword, requestResetPassword } from '../config/UserRequest';
import { toast } from 'react-toastify';

import { useNavigate } from 'react-router-dom';

function LoginPage() {
    const [form] = Form.useForm();
    const [fpForm] = Form.useForm();
    const [rpForm] = Form.useForm();
    const [isForgotOpen, setIsForgotOpen] = useState(false);
    const [isResetStep, setIsResetStep] = useState(false);
    const [debugOtp, setDebugOtp] = useState('');
    const [resPreviewUrl, setResPreviewUrl] = useState('');

    const navigate = useNavigate();

    const onFinish = async (values) => {
        try {
            const res = await requestLogin(values);
            toast.success(res.message);
            if (res?.metadata?.token) {
                sessionStorage.setItem('token', res.metadata.token);
            }
            if (res?.metadata?.refreshToken) {
                sessionStorage.setItem('refreshToken', res.metadata.refreshToken);
            }
            setTimeout(() => {
                window.location.reload();
            }, 1000);

            if (res.metadata.role === 'admin') {
                navigate('/admin');
            } else if (res.metadata.role === 'student') {
                navigate('/user/profile');
            } else if (res.metadata.role === 'teacher') {
                navigate('/teacher');
            } else if (res.metadata.role === 'staff') {
                navigate('/staff');
            }
        } catch (error) {
            toast.error(error.response.data.message);
        }
    };

    return (
        <div
            className="min-h-screen w-full flex items-center justify-center p-4"
            style={{
                backgroundImage: `url(${imgBgr})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
            }}
        >
            {/* Login Form Card */}
            <div className="relative bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
                {/* Title */}
                <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">Đăng nhập</h1>

                {/* Form */}
                <Form
                    form={form}
                    name="login"
                    onFinish={onFinish}
                    layout="vertical"
                    requiredMark={false}
                    className="space-y-4"
                >
                    {/* Username Field */}
                    <Form.Item
                        name="email"
                        label={
                            <span className="text-gray-700 font-medium">
                                Email <span className="text-red-500">*</span>
                            </span>
                        }
                        rules={[
                            {
                                required: true,
                                message: 'Vui lòng nhập email!',
                            },
                            {
                                type: 'email',
                                message: 'Vui lòng nhập đúng email!',
                            },
                        ]}
                    >
                        <Input
                            prefix={<UserOutlined className="text-gray-400" />}
                            placeholder="Nhập email"
                            size="large"
                            className="rounded-lg"
                            style={{
                                backgroundColor: '#f8f9fa',
                                border: 'none',
                                padding: '12px 16px',
                            }}
                        />
                    </Form.Item>

                    {/* Password Field */}
                    <Form.Item
                        name="password"
                        label={
                            <span className="text-gray-700 font-medium">
                                Mật khẩu <span className="text-red-500">*</span>
                            </span>
                        }
                        rules={[
                            {
                                required: true,
                                message: 'Vui lòng nhập mật khẩu!',
                            },
                        ]}
                    >
                        <Input.Password
                            prefix={<LockOutlined className="text-gray-400" />}
                            placeholder="Nhập mật khẩu"
                            size="large"
                            className="rounded-lg"
                            style={{
                                backgroundColor: '#f8f9fa',
                                border: 'none',
                                padding: '12px 16px',
                            }}
                        />
                    </Form.Item>

                    {/* Forgot Password Link */}
                    <div className="text-right mb-4">
                        <button
                            type="button"
                            className="text-sm text-gray-500 hover:text-gray-700 italic cursor-pointer"
                            onClick={() => setIsForgotOpen(true)}
                        >
                            Quên mật khẩu?
                        </button>
                    </div>

                    {/* Submit Button */}
                    <Form.Item className="mb-0">
                        <Button
                            type="primary"
                            htmlType="submit"
                            size="large"
                            style={{
                                width: '100%',
                            }}
                            className="rounded-full font-medium text-base h-12"
                        >
                            Đăng nhập
                        </Button>
                    </Form.Item>
                </Form>
            </div>
            <Modal
                title={isResetStep ? 'Đặt lại mật khẩu' : 'Quên mật khẩu'}
                open={isForgotOpen}
                onCancel={() => {
                    setIsForgotOpen(false);
                    setIsResetStep(false);
                    setDebugOtp('');
                    setResPreviewUrl('');
                    fpForm.resetFields();
                    rpForm.resetFields();
                }}
                onOk={async () => {
                    if (!isResetStep) {
                        try {
                            const { email } = await fpForm.validateFields();
                            const res = await requestForgotPassword(email);
                            message.success('OTP đã được gửi tới email của bạn');
                            const inline = !!res.metadata?.inline;
                            if (inline) {
                                setDebugOtp(res.metadata?.otp || '');
                                setResPreviewUrl(res.metadata?.previewUrl || '');
                                rpForm.setFieldsValue({ otp: res.metadata?.otp || '' });
                            } else {
                                setDebugOtp('');
                                setResPreviewUrl('');
                                rpForm.resetFields();
                            }
                            setIsResetStep(true);
                        } catch (error) {
                            message.error(error.response?.data?.message || 'Có lỗi xảy ra');
                        }
                    } else {
                        try {
                            const { email } = fpForm.getFieldsValue();
                            const { otp, newPassword, confirmPassword } = await rpForm.validateFields();
                            if (newPassword !== confirmPassword) {
                                message.error('Mật khẩu không khớp');
                                return;
                            }
                            await requestResetPassword({ email, otp, newPassword });
                            message.success('Đặt lại mật khẩu thành công');
                            setIsForgotOpen(false);
                            setIsResetStep(false);
                            fpForm.resetFields();
                            rpForm.resetFields();
                        } catch (error) {
                            message.error(error.response?.data?.message || 'Có lỗi xảy ra');
                        }
                    }
                }}
                okText={isResetStep ? 'Đặt lại' : 'Gửi OTP'}
                cancelText="Đóng"
            >
                {!isResetStep ? (
                    <Form form={fpForm} layout="vertical">
                        <Form.Item
                            name="email"
                            label="Email"
                            rules={[
                                { required: true, message: 'Nhập email' },
                                { type: 'email', message: 'Email không hợp lệ' },
                            ]}
                        >
                            <Input size="large" />
                        </Form.Item>
                        {debugOtp && (
                            <p className="text-xs text-gray-500">
                                Mã OTP thử nghiệm: <span className="font-mono">{debugOtp}</span>
                            </p>
                        )}
                        {resPreviewUrl && (
                            <p className="text-xs">
                                <a
                                    href={resPreviewUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-blue-600 underline"
                                >
                                    Xem email mẫu (Ethereal)
                                </a>
                            </p>
                        )}
                        {resPreviewUrl && (
                            <p className="text-xs">
                                <a
                                    href={resPreviewUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-blue-600 underline"
                                >
                                    Xem email mẫu (Ethereal)
                                </a>
                            </p>
                        )}
                    </Form>
                ) : (
                    <>
                        <Form form={fpForm} layout="vertical">
                            <Form.Item name="email" label="Email">
                                <Input size="large" disabled />
                            </Form.Item>
                        </Form>
                        <Form form={rpForm} layout="vertical">
                            <Form.Item name="otp" label="OTP" rules={[{ required: true, message: 'Nhập OTP' }]}>
                                <Input size="large" />
                            </Form.Item>
                            <Form.Item
                                name="newPassword"
                                label="Mật khẩu mới"
                                rules={[
                                    { required: true, message: 'Nhập mật khẩu mới' },
                                    { min: 6, message: 'Tối thiểu 6 ký tự' },
                                ]}
                            >
                                <Input.Password size="large" />
                            </Form.Item>
                            <Form.Item
                                name="confirmPassword"
                                label="Xác nhận mật khẩu"
                                rules={[{ required: true, message: 'Xác nhận mật khẩu' }]}
                            >
                                <Input.Password size="large" />
                            </Form.Item>
                        </Form>
                    </>
                )}
            </Modal>
        </div>
    );
}

export default LoginPage;
