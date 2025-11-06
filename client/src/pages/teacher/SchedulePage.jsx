import { Calendar, Clock, MapPin, Users, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { useState, useEffect, useMemo } from 'react';
import { requestGetScheduleOfTeacher } from '../../config/TeacherRequest';
import { message } from 'antd';
import dayjs from 'dayjs';
import isoWeek from 'dayjs/plugin/isoWeek';
import isBetween from 'dayjs/plugin/isBetween';

dayjs.extend(isoWeek);
dayjs.extend(isBetween);

function SchedulePage() {
    const [currentWeek, setCurrentWeek] = useState(0);
    const [allSchedules, setAllSchedules] = useState({
        'Thứ 2': [],
        'Thứ 3': [],
        'Thứ 4': [],
        'Thứ 5': [],
        'Thứ 6': [],
        'Thứ 7': [],
        'Chủ nhật': [],
    });
    const [loading, setLoading] = useState(false);

    const days = [
        { key: 'Thứ 2', label: 'Thứ Hai' },
        { key: 'Thứ 3', label: 'Thứ Ba' },
        { key: 'Thứ 4', label: 'Thứ Tư' },
        { key: 'Thứ 5', label: 'Thứ Năm' },
        { key: 'Thứ 6', label: 'Thứ Sáu' },
        { key: 'Thứ 7', label: 'Thứ Bảy' },
        { key: 'Chủ nhật', label: 'Chủ Nhật' },
    ];

    // Tính toán ngày bắt đầu và kết thúc tuần
    const weekRange = useMemo(() => {
        const startOfWeek = dayjs().add(currentWeek, 'week').startOf('isoWeek'); // Monday
        const endOfWeek = dayjs().add(currentWeek, 'week').endOf('isoWeek'); // Sunday
        return {
            start: startOfWeek,
            end: endOfWeek,
            startFormatted: startOfWeek.format('DD/MM/YYYY'),
            endFormatted: endOfWeek.format('DD/MM/YYYY'),
        };
    }, [currentWeek]);

    // Filter lịch học theo tuần hiện tại
    const filteredSchedule = useMemo(() => {
        const filtered = {};

        Object.keys(allSchedules).forEach((day) => {
            filtered[day] = allSchedules[day].filter((schedule) => {
                const scheduleStart = dayjs(schedule.startDate);
                const scheduleEnd = dayjs(schedule.endDate);

                // Kiểm tra nếu lịch học overlap với tuần hiện tại
                return scheduleStart.isBefore(weekRange.end) && scheduleEnd.isAfter(weekRange.start);
            });
        });

        return filtered;
    }, [allSchedules, weekRange]);

    const fetchSchedule = async () => {
        setLoading(true);
        try {
            const res = await requestGetScheduleOfTeacher();
            setAllSchedules(res.metadata);
        } catch (error) {
            message.error('Lỗi khi tải lịch giảng dạy');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    // Tính tổng số lịch học trong tuần
    const totalSchedulesThisWeek = useMemo(() => {
        return Object.values(filteredSchedule).reduce((total, schedules) => total + schedules.length, 0);
    }, [filteredSchedule]);

    useEffect(() => {
        fetchSchedule();
    }, []);

    return (
        <div className="p-8 min-h-screen" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <Calendar size={32} style={{ color: '#a11c2d' }} />
                            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                                Lịch giảng dạy
                            </h1>
                        </div>
                        <p className="text-gray-600 text-lg">Lịch giảng dạy trong tuần</p>
                    </div>
                    {!loading && (
                        <div className="text-right bg-white px-6 py-4 rounded-2xl shadow-md border border-gray-100">
                            <p className="text-gray-500 text-sm font-medium">Tổng lịch tuần này</p>
                            <p className="text-4xl font-bold text-primary">{totalSchedulesThisWeek}</p>
                            <p className="text-xs text-gray-400 mt-1">lịch học</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Week Navigation */}
            <div className="bg-white rounded-2xl shadow-md p-6 mb-6 border border-gray-100">
                <div className="flex items-center justify-between">
                    <button
                        onClick={() => setCurrentWeek(currentWeek - 1)}
                        className="p-3 hover:bg-gray-100 rounded-lg transition-all group"
                        title="Tuần trước"
                    >
                        <ChevronLeft size={24} className="text-gray-600 group-hover:text-primary transition-colors" />
                    </button>
                    <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-800">
                            {currentWeek === 0
                                ? 'Tuần này'
                                : currentWeek > 0
                                ? `Tuần sau ${currentWeek}`
                                : `Tuần trước ${Math.abs(currentWeek)}`}
                        </h2>
                        <p className="text-gray-600 mt-1 text-lg">
                            {weekRange.startFormatted} - {weekRange.endFormatted}
                        </p>
                        {currentWeek !== 0 && (
                            <button
                                onClick={() => setCurrentWeek(0)}
                                className="mt-2 text-sm text-primary hover:text-red-700 font-semibold transition-colors"
                            >
                                Về tuần hiện tại
                            </button>
                        )}
                    </div>
                    <button
                        onClick={() => setCurrentWeek(currentWeek + 1)}
                        className="p-3 hover:bg-gray-100 rounded-lg transition-all group"
                        title="Tuần sau"
                    >
                        <ChevronRight size={24} className="text-gray-600 group-hover:text-primary transition-colors" />
                    </button>
                </div>
            </div>

            {/* Schedule Grid */}
            <div className="grid grid-cols-1 gap-4">
                {loading ? (
                    <div className="text-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                        <p className="text-gray-500 mt-4">Đang tải lịch giảng dạy...</p>
                    </div>
                ) : (
                    days.map((day) => (
                        <div
                            key={day.key}
                            className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden"
                        >
                            <div
                                className="px-6 py-4 font-bold text-white flex items-center justify-between"
                                style={{ background: 'linear-gradient(90deg, #a11c2d 0%, #f05a6b 100%)' }}
                            >
                                <span>{day.label}</span>
                                {filteredSchedule[day.key] && filteredSchedule[day.key].length > 0 && (
                                    <span className="text-sm text-red-500 font-normal bg-white bg-opacity-20 px-3 py-1 rounded-full">
                                        {filteredSchedule[day.key].length} lịch học
                                    </span>
                                )}
                            </div>
                            <div className="p-6">
                                {filteredSchedule[day.key] && filteredSchedule[day.key].length > 0 ? (
                                    <div className="space-y-4">
                                        {filteredSchedule[day.key].map((item, index) => (
                                            <div
                                                key={item.id || index}
                                                className="p-4 bg-gradient-to-r from-red-50 to-orange-50 rounded-xl border border-red-100 hover:shadow-md transition-all"
                                            >
                                                <div className="flex items-start justify-between mb-3">
                                                    <div className="flex items-center gap-2">
                                                        <Clock size={20} className="text-primary" />
                                                        <span className="font-bold text-primary text-lg">
                                                            {item.time}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="px-3 py-1 bg-primary text-white rounded-lg text-sm font-semibold">
                                                            {item.room}
                                                        </span>
                                                        <span
                                                            className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                                                                item.status === 'active'
                                                                    ? 'bg-green-100 text-green-700'
                                                                    : item.status === 'inactive'
                                                                    ? 'bg-yellow-100 text-yellow-700'
                                                                    : 'bg-red-100 text-red-700'
                                                            }`}
                                                        >
                                                            {item.status === 'active'
                                                                ? 'Đang dạy'
                                                                : item.status === 'inactive'
                                                                ? 'Tạm dừng'
                                                                : 'Đã hủy'}
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2 mb-2">
                                                    <BookOpen size={18} className="text-gray-600" />
                                                    <h3 className="text-xl font-bold text-gray-800">{item.course}</h3>
                                                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-semibold">
                                                        {item.courseCode}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-4 text-gray-600 text-sm">
                                                    <div className="flex items-center gap-1">
                                                        <Users size={16} />
                                                        <span>Tối đa {item.maxStudents} sinh viên</span>
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <MapPin size={16} />
                                                        <span>{item.room}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-8 text-gray-400">
                                        <Calendar size={48} className="mx-auto mb-2 opacity-50" />
                                        <p>Không có lịch dạy</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default SchedulePage;
