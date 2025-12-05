import { Form, Input, Button, Checkbox } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import imgBgr from '../assets/images/bgr.jpg';
import { requestLogin } from '../config/UserRequest';
import { toast } from 'react-toastify';

import { useNavigate } from 'react-router-dom';

function LoginPage() {
    const [form] = Form.useForm();

    const navigate = useNavigate();

    const onFinish = async (values) => {
        try {
            const res = await requestLogin(values);
            toast.success(res.message);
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
                        <a href="#" className="text-sm text-gray-500 hover:text-gray-700 italic">
                            Quên mật khẩu?
                        </a>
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
        </div>
    );
}

export default LoginPage;
