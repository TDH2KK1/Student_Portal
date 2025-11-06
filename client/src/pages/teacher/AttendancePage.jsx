import { ClipboardList, Calendar, Check, X, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { Button, message } from 'antd';

function AttendancePage() {
    const [selectedCourse, setSelectedCourse] = useState('cs301');
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    
    const courses = [
        { id: 'cs301', name: 'Lập trình Web - CNTT K17A' },
        { id: 'cs205', name: 'Cơ sở dữ liệu - CNTT K17B' },
        { id: 'cs401', name: 'Học máy - CNTT K16' },
        { id: 'cs302', name: 'Lập trình Hướng đối tượng - CNTT K17A' },
    ];

    const [attendance, setAttendance] = useState([
        { id: 1, code: '20110001', name: 'Nguyễn Văn A', status: 'present', note: '' },
        { id: 2, code: '20110002', name: 'Trần Thị B', status: 'present', note: '' },
        { id: 3, code: '20110003', name: 'Lê Văn C', status: 'absent', note: 'Ốm' },
        { id: 4, code: '20110004', name: 'Phạm Thị D', status: 'late', note: 'Đến muộn 10 phút' },
        { id: 5, code: '20110005', name: 'Hoàng Văn E', status: 'present', note: '' },
    ]);

    const handleStatusChange = (id, newStatus) => {
        setAttendance(attendance.map((item) => (item.id === id ? { ...item, status: newStatus } : item)));
    };

    const handleNoteChange = (id, note) => {
        setAttendance(attendance.map((item) => (item.id === id ? { ...item, note } : item)));
    };

    const handleSave = () => {
        message.success('Đã lưu điểm danh thành công!');
    };

    const getStatusButton = (currentStatus, targetStatus, icon, label, colorClass) => {
        const isActive = currentStatus === targetStatus;
        return (
            <button
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all font-semibold ${
                    isActive ? colorClass : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
            >
                {icon}
                <span className="text-sm">{label}</span>
            </button>
        );
    };

    const stats = {
        present: attendance.filter((a) => a.status === 'present').length,
        absent: attendance.filter((a) => a.status === 'absent').length,
        late: attendance.filter((a) => a.status === 'late').length,
        total: attendance.length,
    };

    return (
        <div className="p-8 min-h-screen" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <ClipboardList size={32} style={{ color: '#a11c2d' }} />
                            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                                Điểm danh
                            </h1>
                        </div>
                        <p className="text-gray-600 text-lg">Điểm danh sinh viên</p>
                    </div>
                    <Button
                        type="primary"
                        onClick={handleSave}
                        size="large"
                        style={{
                            backgroundColor: '#a11c2d',
                            borderColor: '#a11c2d',
                            borderRadius: '12px',
                            fontWeight: 600,
                            height: '48px',
                        }}
                    >
                        Lưu điểm danh
                    </Button>
                </div>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-4">
                        <div
                            className="p-4 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #0EA5E9 0%, #38bdf8 100%)' }}
                        >
                            <ClipboardList size={28} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium">Tổng số SV</p>
                            <p className="text-3xl font-bold text-gray-800">{stats.total}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-4">
                        <div
                            className="p-4 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)' }}
                        >
                            <Check size={28} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium">Có mặt</p>
                            <p className="text-3xl font-bold text-gray-800">{stats.present}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-4">
                        <div
                            className="p-4 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #a11c2d 0%, #f05a6b 100%)' }}
                        >
                            <X size={28} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium">Vắng mặt</p>
                            <p className="text-3xl font-bold text-gray-800">{stats.absent}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-4">
                        <div
                            className="p-4 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)' }}
                        >
                            <AlertCircle size={28} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium">Đi muộn</p>
                            <p className="text-3xl font-bold text-gray-800">{stats.late}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-2xl shadow-md p-6 mb-6 border border-gray-100">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Chọn học phần</label>
                        <select
                            value={selectedCourse}
                            onChange={(e) => setSelectedCourse(e.target.value)}
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary transition-all appearance-none"
                        >
                            {courses.map((course) => (
                                <option key={course.id} value={course.id}>
                                    {course.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Ngày điểm danh</label>
                        <div className="relative">
                            <Calendar
                                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                                size={20}
                            />
                            <input
                                type="date"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary transition-all"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Attendance List */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-primary to-secondary text-white">
                            <tr>
                                <th className="px-6 py-4 text-left font-semibold">STT</th>
                                <th className="px-6 py-4 text-left font-semibold">Mã SV</th>
                                <th className="px-6 py-4 text-left font-semibold">Họ và tên</th>
                                <th className="px-6 py-4 text-center font-semibold">Trạng thái</th>
                                <th className="px-6 py-4 text-left font-semibold">Ghi chú</th>
                            </tr>
                        </thead>
                        <tbody>
                            {attendance.map((student, index) => (
                                <tr
                                    key={student.id}
                                    className={`border-b border-gray-100 hover:bg-gray-50 transition-all ${
                                        index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                                    }`}
                                >
                                    <td className="px-6 py-4 text-center font-semibold text-gray-700">{index + 1}</td>
                                    <td className="px-6 py-4">
                                        <span className="font-mono text-gray-600">{student.code}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="font-semibold text-gray-800">{student.name}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex gap-2 justify-center">
                                            <div onClick={() => handleStatusChange(student.id, 'present')}>
                                                {getStatusButton(
                                                    student.status,
                                                    'present',
                                                    <Check size={16} />,
                                                    'Có mặt',
                                                    'bg-green-100 text-green-700'
                                                )}
                                            </div>
                                            <div onClick={() => handleStatusChange(student.id, 'absent')}>
                                                {getStatusButton(
                                                    student.status,
                                                    'absent',
                                                    <X size={16} />,
                                                    'Vắng',
                                                    'bg-red-100 text-red-700'
                                                )}
                                            </div>
                                            <div onClick={() => handleStatusChange(student.id, 'late')}>
                                                {getStatusButton(
                                                    student.status,
                                                    'late',
                                                    <AlertCircle size={16} />,
                                                    'Muộn',
                                                    'bg-yellow-100 text-yellow-700'
                                                )}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <input
                                            type="text"
                                            value={student.note}
                                            onChange={(e) => handleNoteChange(student.id, e.target.value)}
                                            placeholder="Nhập ghi chú..."
                                            className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary"
                                        />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default AttendancePage;


