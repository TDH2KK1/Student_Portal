import { User, Mail, Phone, MapPin, Calendar, CreditCard, Building2 } from 'lucide-react';

function ProfilePage() {
    // Fake student data
    const studentInfo = {
        studentId: 'SV2021001',
        fullName: 'Nguyễn Văn A',
        email: 'nguyenvana@university.edu.vn',
        phone: '0901234567',
        birthDay: '15/05/2003',
        gender: 'Nam',
        address: 'Hà Nội',
        class: 'CNTT-K65',
        faculty: 'Công nghệ thông tin',
        major: 'Khoa học máy tính',
        admissionYear: '2021',
        status: 'Đang học',
    };

    return (
        <div className="p-8 min-h-screen" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
            {/* Header */}
            <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                    <User size={32} style={{ color: '#a11c2d' }} />
                    <h1 className="text-3xl font-bold text-text">Thông tin cá nhân</h1>
                </div>
                <p className="text-gray-500">Thông tin chi tiết về tài khoản sinh viên</p>
            </div>

            {/* Profile Card */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 mb-8">
                {/* Avatar and Basic Info */}
                <div className="flex items-start gap-8 mb-8 pb-8 border-b border-gray-200">
                    <div
                        className="w-32 h-32 rounded-2xl flex items-center justify-center text-white shadow-lg"
                        style={{ background: 'linear-gradient(135deg, #a11c2d 0%, #f05a6b 100%)' }}
                    >
                        <User size={64} />
                    </div>
                    <div className="flex-1">
                        <h2 className="text-3xl font-bold text-gray-800 mb-2">{studentInfo.fullName}</h2>
                        <p className="text-lg text-gray-600 mb-4">
                            <span className="font-semibold">Mã sinh viên:</span> {studentInfo.studentId}
                        </p>
                        <div className="flex items-center gap-4">
                            <span
                                className="px-4 py-2 rounded-lg text-sm font-semibold text-white"
                                style={{ background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)' }}
                            >
                                {studentInfo.status}
                            </span>
                            <span className="text-sm text-gray-600">
                                Niên khóa: <span className="font-semibold">{studentInfo.admissionYear}</span>
                            </span>
                        </div>
                    </div>
                </div>

                {/* Detailed Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Personal Information */}
                    <div>
                        <h3 className="text-lg font-bold text-gray-800 mb-4">Thông tin cá nhân</h3>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                <Mail size={20} className="text-gray-500" />
                                <div>
                                    <p className="text-xs text-gray-500">Email</p>
                                    <p className="font-semibold text-gray-800">{studentInfo.email}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                <Phone size={20} className="text-gray-500" />
                                <div>
                                    <p className="text-xs text-gray-500">Số điện thoại</p>
                                    <p className="font-semibold text-gray-800">{studentInfo.phone}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                <Calendar size={20} className="text-gray-500" />
                                <div>
                                    <p className="text-xs text-gray-500">Ngày sinh</p>
                                    <p className="font-semibold text-gray-800">{studentInfo.birthDay}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                <MapPin size={20} className="text-gray-500" />
                                <div>
                                    <p className="text-xs text-gray-500">Địa chỉ</p>
                                    <p className="font-semibold text-gray-800">{studentInfo.address}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Academic Information */}
                    <div>
                        <h3 className="text-lg font-bold text-gray-800 mb-4">Thông tin học tập</h3>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                <Building2 size={20} className="text-gray-500" />
                                <div>
                                    <p className="text-xs text-gray-500">Khoa</p>
                                    <p className="font-semibold text-gray-800">{studentInfo.faculty}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                <CreditCard size={20} className="text-gray-500" />
                                <div>
                                    <p className="text-xs text-gray-500">Ngành học</p>
                                    <p className="font-semibold text-gray-800">{studentInfo.major}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                <User size={20} className="text-gray-500" />
                                <div>
                                    <p className="text-xs text-gray-500">Lớp</p>
                                    <p className="font-semibold text-gray-800">{studentInfo.class}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                <Calendar size={20} className="text-gray-500" />
                                <div>
                                    <p className="text-xs text-gray-500">Năm nhập học</p>
                                    <p className="font-semibold text-gray-800">{studentInfo.admissionYear}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Academic Progress */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-4">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #a11c2d 0%, #f05a6b 100%)' }}
                        >
                            <CreditCard size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Tín chỉ tích lũy</p>
                            <p className="text-3xl font-bold" style={{ color: '#a11c2d' }}>
                                120
                            </p>
                        </div>
                    </div>
                    <div className="mt-4">
                        <div className="flex justify-between text-sm mb-2">
                            <span className="text-gray-600">Tiến độ</span>
                            <span className="font-semibold text-gray-800">80%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                                className="h-2 rounded-full"
                                style={{ width: '80%', background: 'linear-gradient(90deg, #a11c2d 0%, #f05a6b 100%)' }}
                            ></div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-4">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)' }}
                        >
                            <User size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Điểm trung bình</p>
                            <p className="text-3xl font-bold text-green-600">8.5</p>
                        </div>
                    </div>
                    <div className="mt-4">
                        <div className="flex justify-between text-sm mb-2">
                            <span className="text-gray-600">Xếp loại</span>
                            <span className="font-semibold text-green-600">Giỏi</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                                className="h-2 rounded-full"
                                style={{ width: '85%', background: 'linear-gradient(90deg, #10B981 0%, #059669 100%)' }}
                            ></div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-4">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #0EA5E9 0%, #06B6D4 100%)' }}
                        >
                            <Calendar size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Học kỳ hiện tại</p>
                            <p className="text-3xl font-bold text-blue-600">5</p>
                        </div>
                    </div>
                    <div className="mt-4">
                        <div className="flex justify-between text-sm mb-2">
                            <span className="text-gray-600">Năm học</span>
                            <span className="font-semibold text-gray-800">2024-2025</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                                className="h-2 rounded-full"
                                style={{ width: '50%', background: 'linear-gradient(90deg, #0EA5E9 0%, #06B6D4 100%)' }}
                            ></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProfilePage;
