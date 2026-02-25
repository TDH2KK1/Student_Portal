import { useEffect, useState } from 'react';
import { Calendar, Clock, MapPin, User, BookOpen } from 'lucide-react';
import { Tag, message, Select } from 'antd';
import dayjs from 'dayjs';
import { requestGetMySchedule } from '../../config/ScheduleRequest';

function SchedulePage() {
    const [schedules, setSchedules] = useState([]);
    const [loading, setLoading] = useState(false);
    // Chọn tuần theo danh sách tuần trong học kỳ

    useEffect(() => {
        fetchSchedules();
    }, []);

    const fetchSchedules = async () => {
        setLoading(true);
        try {
            const res = await requestGetMySchedule();
            console.log('Schedules response:', res);
            setSchedules(res.metadata || []);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching schedules:', error);
            message.error('Không thể tải lịch học. Vui lòng thử lại!');
            setLoading(false);
        }
    };

    const getDayColor = (day) => {
        const colors = {
            'Thứ 2': 'blue',
            'Thứ 3': 'green',
            'Thứ 4': 'orange',
            'Thứ 5': 'purple',
            'Thứ 6': 'red',
            'Thứ 7': 'cyan',
            'Chủ nhật': 'magenta',
        };
        return colors[day] || 'default';
    };

    const columns = [
        {
            title: 'Thứ',
            dataIndex: 'dayOfWeek',
            key: 'dayOfWeek',
            width: 120,
            align: 'center',
            render: (day) => (
                <Tag color={getDayColor(day)} className="font-semibold">
                    {day}
                </Tag>
            ),
        },
        {
            title: 'Mã môn',
            dataIndex: 'courseCode',
            key: 'courseCode',
            width: 120,
            render: (text) => <span className="font-semibold text-primary">{text}</span>,
        },
        {
            title: 'Tên môn học',
            dataIndex: 'courseName',
            key: 'courseName',
            width: 250,
            render: (text) => (
                <div className="flex items-center gap-2">
                    <BookOpen size={16} className="text-gray-400" />
                    <span className="font-medium">{text}</span>
                </div>
            ),
        },
        {
            title: 'Tín chỉ',
            dataIndex: 'credits',
            key: 'credits',
            width: 100,
            align: 'center',
            render: (credits) => (
                <Tag color="blue" className="font-semibold">
                    {credits} TC
                </Tag>
            ),
        },
        {
            title: 'Giờ học',
            key: 'time',
            width: 150,
            align: 'center',
            render: (_, record) => (
                <div className="flex items-center gap-2 justify-center">
                    <Clock size={14} className="text-gray-400" />
                    <span className="font-medium">
                        {record.startTime} - {record.endTime}
                    </span>
                </div>
            ),
        },
        {
            title: 'Phòng',
            dataIndex: 'room',
            key: 'room',
            width: 100,
            align: 'center',
            render: (room) => (
                <div className="flex items-center gap-2 justify-center">
                    <MapPin size={14} className="text-gray-400" />
                    <span className="font-semibold" style={{ color: '#a11c2d' }}>
                        {room}
                    </span>
                </div>
            ),
        },
        {
            title: 'Giảng viên',
            dataIndex: 'teacherName',
            key: 'teacherName',
            width: 200,
            render: (name) => (
                <div className="flex items-center gap-2">
                    <User size={14} className="text-gray-400" />
                    <span>{name}</span>
                </div>
            ),
        },
    ];

    // Group schedules by day for summary view
    const month = dayjs().month() + 1; // 1-12
    const year = dayjs().year();
    const currentSemester = month >= 2 && month <= 6 ? 2 : month >= 7 && month <= 8 ? 3 : 1;

    const getCurrentSemesterBounds = () => {
        if (currentSemester === 1) {
            const startYear = month >= 9 ? year : year - 1;
            const endYear = month >= 9 ? year + 1 : year;
            const start = dayjs(`${startYear}-09-01`);
            const end = dayjs(`${endYear}-01-31`).endOf('day');
            return { start, end };
        }
        if (currentSemester === 2) {
            const start = dayjs(`${year}-02-01`);
            const end = dayjs(`${year}-06-30`).endOf('day');
            return { start, end };
        }
        const start = dayjs(`${year}-07-01`);
        const end = dayjs(`${year}-08-31`).endOf('day');
        return { start, end };
    };

    const { start: semStart, end: semEnd } = getCurrentSemesterBounds();

    const getWeeksInSemester = () => {
        const weeks = [];
        const startDow = semStart.day();
        const firstMonday =
            startDow === 1 ? semStart.startOf('day') : semStart.add((8 - startDow) % 7, 'day').startOf('day');
        let cur = firstMonday;
        while (cur.isBefore(semEnd, 'day') || cur.isSame(semEnd, 'day')) {
            const end = cur.add(6, 'day').endOf('day');
            weeks.push({
                start: cur,
                end,
                label: `Tuần ${weeks.length + 1} [Từ ${cur.format('DD/MM/YYYY')} -- Đến ${end.format('DD/MM/YYYY')}]`,
            });
            cur = cur.add(7, 'day');
        }
        return weeks;
    };

    const weeks = getWeeksInSemester();
    const now = dayjs();
    const defaultIndex =
        weeks.findIndex((w) => now.isAfter(w.start, 'day') && now.isBefore(w.end, 'day')) !== -1
            ? weeks.findIndex((w) => now.isAfter(w.start, 'day') && now.isBefore(w.end, 'day'))
            : 0;
    const [selectedWeekIndex, setSelectedWeekIndex] = useState(defaultIndex);

    const isInCurrentSemesterRange = (startDate, endDate) => {
        const s = dayjs(startDate);
        const e = dayjs(endDate);
        if (!s.isValid() || !e.isValid()) return true;
        return !(e.isBefore(semStart, 'day') || s.isAfter(semEnd, 'day'));
    };

    const weekStart = weeks[selectedWeekIndex]?.start || semStart;
    const weekEnd = weeks[selectedWeekIndex]?.end || semEnd;

    const filteredSchedules = schedules.filter((s) => {
        const sDate = dayjs(s.startDate);
        const eDate = dayjs(s.endDate);
        if (!sDate.isValid() || !eDate.isValid()) return true;
        if (eDate.isBefore(weekStart, 'day')) return false;
        if (sDate.isAfter(weekEnd, 'day')) return false;
        return true;
    });

    const schedulesByDay = filteredSchedules.reduce((acc, schedule) => {
        const day = schedule.dayOfWeek;
        if (!acc[day]) {
            acc[day] = [];
        }
        acc[day].push(schedule);
        return acc;
    }, {});

    const daysOrder = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ nhật'];

    return (
        <div className="p-8 min-h-screen" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
            {/* Header */}
            <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                    <Calendar size={32} style={{ color: '#a11c2d' }} />
                    <h1 className="text-3xl font-bold text-text">Lịch học</h1>
                </div>
                <p className="text-gray-500">Xem thời khóa biểu các môn học đã đăng ký</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #a11c2d 0%, #f05a6b 100%)' }}
                        >
                            <BookOpen size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Tổng số môn</p>
                            <p className="text-3xl font-bold" style={{ color: '#a11c2d' }}>
                                {[...new Set(schedules.map((s) => s.openCourseId))].length}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)' }}
                        >
                            <Calendar size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Tổng số buổi học</p>
                            <p className="text-3xl font-bold text-green-600">{schedules.length}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #0EA5E9 0%, #06B6D4 100%)' }}
                        >
                            <Clock size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Tổng tín chỉ</p>
                            <p className="text-3xl font-bold text-blue-600">
                                {(() => {
                                    const uniqueCourses = [...new Set(schedules.map((sc) => sc.openCourseId))];
                                    return uniqueCourses.reduce((total, courseId) => {
                                        const course = schedules.find((sc) => sc.openCourseId === courseId);
                                        return total + (course?.credits || 0);
                                    }, 0);
                                })()}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Weekly View */}
            <div className="bg-white rounded-2xl shadow-md p-6 mb-6 border border-gray-100">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2" style={{ color: '#a11c2d' }}>
                    <Calendar size={20} />
                    Lịch học trong tuần
                </h2>
                <div className="mb-4 flex items-center gap-3">
                    <Select
                        value={selectedWeekIndex}
                        onChange={(v) => setSelectedWeekIndex(v)}
                        options={weeks.map((w, idx) => ({ label: w.label, value: idx }))}
                        style={{ minWidth: 320 }}
                    />
                    <span className="text-sm text-gray-600">
                        Tuần: {weekStart.format('DD/MM/YYYY')} — {weekEnd.format('DD/MM/YYYY')}
                    </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {daysOrder.map((day) => {
                        const daySchedules = schedulesByDay[day] || [];
                        return (
                            <div
                                key={day}
                                className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow"
                            >
                                <div className="flex items-center gap-2 mb-3">
                                    <Tag color={getDayColor(day)} className="font-semibold">
                                        {day}
                                    </Tag>
                                    <span className="text-sm text-gray-500">({daySchedules.length} buổi)</span>
                                </div>
                                {daySchedules.length === 0 ? (
                                    <p className="text-gray-400 text-sm italic">Không có lịch học</p>
                                ) : (
                                    <div className="space-y-2">
                                        {daySchedules.map((schedule) => (
                                            <div
                                                key={schedule.id}
                                                className="bg-gray-50 rounded-lg p-3 border border-gray-100"
                                            >
                                                <p className="font-semibold text-sm mb-1">{schedule.courseName}</p>
                                                <div className="flex items-center gap-2 text-xs text-gray-600 mb-1">
                                                    <Clock size={12} />
                                                    {schedule.startTime} - {schedule.endTime}
                                                </div>
                                                <div className="flex items-center gap-2 text-xs text-gray-600">
                                                    <MapPin size={12} />
                                                    Phòng {schedule.room}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export default SchedulePage;
