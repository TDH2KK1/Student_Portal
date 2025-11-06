import { Award, Search, Download, Upload, Save } from 'lucide-react';
import { useState } from 'react';
import { Button, message } from 'antd';

function GradesPage() {
    const [selectedCourse, setSelectedCourse] = useState('cs301');
    const [grades, setGrades] = useState([
        { id: 1, code: '20110001', name: 'Nguyễn Văn A', attendance: 10, midterm: 8.5, final: 9.0, total: 8.9 },
        { id: 2, code: '20110002', name: 'Trần Thị B', attendance: 10, midterm: 9.0, final: 9.5, total: 9.3 },
        { id: 3, code: '20110003', name: 'Lê Văn C', attendance: 9, midterm: 7.5, final: 8.0, total: 7.8 },
        { id: 4, code: '20110004', name: 'Phạm Thị D', attendance: 10, midterm: 8.0, final: 8.5, total: 8.3 },
    ]);

    const courses = [
        { id: 'cs301', name: 'Lập trình Web - CNTT K17A' },
        { id: 'cs205', name: 'Cơ sở dữ liệu - CNTT K17B' },
        { id: 'cs401', name: 'Học máy - CNTT K16' },
        { id: 'cs302', name: 'Lập trình Hướng đối tượng - CNTT K17A' },
    ];

    const handleGradeChange = (id, field, value) => {
        const numValue = parseFloat(value);
        if (numValue >= 0 && numValue <= 10) {
            setGrades(
                grades.map((grade) => {
                    if (grade.id === id) {
                        const updated = { ...grade, [field]: numValue };
                        // Recalculate total (example formula)
                        updated.total =
                            ((updated.attendance / 10) * 10 + updated.midterm * 30 + updated.final * 60) / 100;
                        return updated;
                    }
                    return grade;
                }),
            );
        }
    };

    const handleSave = () => {
        message.success('Đã lưu điểm thành công!');
    };

    const handleExport = () => {
        message.success('Đang xuất file Excel...');
    };

    const handleImport = () => {
        message.info('Chức năng import đang được phát triển...');
    };

    return (
        <div className="p-8 min-h-screen" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <Award size={32} style={{ color: '#a11c2d' }} />
                            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                                Quản lý điểm
                            </h1>
                        </div>
                        <p className="text-gray-600 text-lg">Nhập và quản lý điểm sinh viên</p>
                    </div>
                    <div className="flex gap-3">
                        <Button
                            icon={<Upload size={18} />}
                            onClick={handleImport}
                            size="large"
                            style={{ borderRadius: '12px', fontWeight: 600 }}
                        >
                            Import
                        </Button>
                        <Button
                            icon={<Download size={18} />}
                            onClick={handleExport}
                            size="large"
                            style={{ borderRadius: '12px', fontWeight: 600 }}
                        >
                            Export
                        </Button>
                        <Button
                            type="primary"
                            icon={<Save size={18} />}
                            onClick={handleSave}
                            size="large"
                            style={{
                                backgroundColor: '#a11c2d',
                                borderColor: '#a11c2d',
                                borderRadius: '12px',
                                fontWeight: 600,
                            }}
                        >
                            Lưu điểm
                        </Button>
                    </div>
                </div>
            </div>

            {/* Course Selection */}
            <div className="bg-white rounded-2xl shadow-md p-6 mb-6 border border-gray-100">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Chọn học phần</label>
                <select
                    value={selectedCourse}
                    onChange={(e) => setSelectedCourse(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary transition-all appearance-none text-lg font-semibold"
                >
                    {courses.map((course) => (
                        <option key={course.id} value={course.id}>
                            {course.name}
                        </option>
                    ))}
                </select>
            </div>

            {/* Grades Table */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-primary to-secondary text-white">
                            <tr>
                                <th className="px-6 py-4 text-left font-semibold">STT</th>
                                <th className="px-6 py-4 text-left font-semibold">Mã SV</th>
                                <th className="px-6 py-4 text-left font-semibold">Họ và tên</th>
                                <th className="px-6 py-4 text-center font-semibold">
                                    Chuyên cần
                                    <br />
                                    <span className="text-xs font-normal">(10%)</span>
                                </th>
                                <th className="px-6 py-4 text-center font-semibold">
                                    Giữa kỳ
                                    <br />
                                    <span className="text-xs font-normal">(30%)</span>
                                </th>
                                <th className="px-6 py-4 text-center font-semibold">
                                    Cuối kỳ
                                    <br />
                                    <span className="text-xs font-normal">(60%)</span>
                                </th>
                                <th className="px-6 py-4 text-center font-semibold">
                                    Tổng kết
                                    <br />
                                    <span className="text-xs font-normal">(10)</span>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {grades.map((grade, index) => (
                                <tr
                                    key={grade.id}
                                    className={`border-b border-gray-100 hover:bg-gray-50 transition-all ${
                                        index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                                    }`}
                                >
                                    <td className="px-6 py-4 text-center font-semibold text-gray-700">{index + 1}</td>
                                    <td className="px-6 py-4">
                                        <span className="font-mono text-gray-600">{grade.code}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="font-semibold text-gray-800">{grade.name}</span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <input
                                            type="number"
                                            min="0"
                                            max="10"
                                            step="0.5"
                                            value={grade.attendance}
                                            onChange={(e) => handleGradeChange(grade.id, 'attendance', e.target.value)}
                                            className="w-20 px-3 py-2 border-2 border-gray-200 rounded-lg text-center focus:outline-none focus:border-primary"
                                        />
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <input
                                            type="number"
                                            min="0"
                                            max="10"
                                            step="0.5"
                                            value={grade.midterm}
                                            onChange={(e) => handleGradeChange(grade.id, 'midterm', e.target.value)}
                                            className="w-20 px-3 py-2 border-2 border-gray-200 rounded-lg text-center focus:outline-none focus:border-primary"
                                        />
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <input
                                            type="number"
                                            min="0"
                                            max="10"
                                            step="0.5"
                                            value={grade.final}
                                            onChange={(e) => handleGradeChange(grade.id, 'final', e.target.value)}
                                            className="w-20 px-3 py-2 border-2 border-gray-200 rounded-lg text-center focus:outline-none focus:border-primary"
                                        />
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="font-bold text-lg text-primary">{grade.total.toFixed(1)}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 text-center">
                    <p className="text-gray-600 mb-2">Điểm trung bình</p>
                    <p className="text-3xl font-bold text-primary">
                        {(grades.reduce((sum, g) => sum + g.total, 0) / grades.length).toFixed(2)}
                    </p>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 text-center">
                    <p className="text-gray-600 mb-2">Số sinh viên</p>
                    <p className="text-3xl font-bold text-blue-600">{grades.length}</p>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 text-center">
                    <p className="text-gray-600 mb-2">Đạt (≥ 5.0)</p>
                    <p className="text-3xl font-bold text-green-600">{grades.filter((g) => g.total >= 5).length}</p>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 text-center">
                    <p className="text-gray-600 mb-2">Không đạt (≤ 5.0)</p>
                    <p className="text-3xl font-bold text-red-600">{grades.filter((g) => g.total < 5).length}</p>
                </div>
            </div>
        </div>
    );
}

export default GradesPage;
