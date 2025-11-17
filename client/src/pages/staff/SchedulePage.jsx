import { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Clock, Plus, Search, Edit2, Trash2, MapPin, User, Filter } from 'lucide-react';
import { Table, Button, Input, Modal, Form, Select, TimePicker, DatePicker, message, Tag, Tabs } from 'antd';
import dayjs from 'dayjs';
import {
    requestGetSchedules,
    requestCreateSchedule,
    requestUpdateSchedule,
    requestDeleteSchedule,
} from '../../config/ScheduleRequest';
import { requestGetOpenCourses } from '../../config/OpenCourse';
import { requestGetTeacher } from '../../config/UserRequest';
import { requestGetCourses } from '../../config/CoursesRequest';

const { RangePicker } = DatePicker;
const { TabPane } = Tabs;

function SchedulePage() {
    const [searchText, setSearchText] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingSchedule, setEditingSchedule] = useState(null);
    const [schedules, setSchedules] = useState([]);
    const [openCourses, setOpenCourses] = useState([]);
    const [teachers, setTeachers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedDayOfWeek, setSelectedDayOfWeek] = useState('all');
    const [selectedStatus, setSelectedStatus] = useState('all');
    const [viewMode, setViewMode] = useState('table'); // 'table' or 'calendar'
    const [form] = Form.useForm();

    useEffect(() => {
        fetchSchedules();
        fetchOpenCourses();
        fetchTeachers();
    }, []);

    const fetchSchedules = async () => {
        setLoading(true);
        try {
            const res = await requestGetSchedules();

            setSchedules(res.metadata || []);
        } catch (error) {
            message.error('Lỗi khi tải danh sách lịch học');
        } finally {
            setLoading(false);
        }
    };

    const fetchOpenCourses = async () => {
        try {
            const res = await requestGetOpenCourses();
            setOpenCourses(res.metadata || []);
        } catch (error) {
            message.error('Lỗi khi tải danh sách học phần');
        }
    };

    const fetchTeachers = async () => {
        try {
            const res = await requestGetTeacher();
            setTeachers(res.metadata || []);
        } catch (error) {
            message.error('Lỗi khi tải danh sách giảng viên');
        }
    };

    const dayOfWeekOptions = [
        { value: 'Thứ 2', label: 'Thứ 2', color: '#3B82F6' },
        { value: 'Thứ 3', label: 'Thứ 3', color: '#8B5CF6' },
        { value: 'Thứ 4', label: 'Thứ 4', color: '#10B981' },
        { value: 'Thứ 5', label: 'Thứ 5', color: '#F59E0B' },
        { value: 'Thứ 6', label: 'Thứ 6', color: '#EF4444' },
        { value: 'Thứ 7', label: 'Thứ 7', color: '#EC4899' },
        { value: 'Chủ nhật', label: 'Chủ nhật', color: '#6366F1' },
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'active':
                return 'green';
            case 'inactive':
                return 'orange';
            case 'cancelled':
                return 'red';
            default:
                return 'default';
        }
    };

    const getStatusText = (status) => {
        switch (status) {
            case 'active':
                return 'Đang hoạt động';
            case 'inactive':
                return 'Tạm dừng';
            case 'cancelled':
                return 'Đã hủy';
            default:
                return status;
        }
    };

    const getDayColor = (day) => {
        const found = dayOfWeekOptions.find((d) => d.value === day);
        return found ? found.color : '#6B7280';
    };

    const columns = [
        {
            title: 'Học phần',
            dataIndex: 'courseName',
            key: 'courseName',
            width: 180,
            render: (text, record) => (
                <div>
                    <div className="font-semibold text-gray-800">{text}</div>
                    <div className="text-xs text-gray-500">{record.courseCode}</div>
                </div>
            ),
        },
        {
            title: 'Giảng viên',
            dataIndex: 'teacherName',
            key: 'teacherName',
            width: 150,
            render: (text) => (
                <div className="flex items-center gap-2">
                    <User size={14} className="text-gray-400" />
                    <span>{text}</span>
                </div>
            ),
        },
        {
            title: 'Thứ',
            dataIndex: 'dayOfWeek',
            key: 'dayOfWeek',
            width: 100,
            align: 'center',
            render: (day) => (
                <Tag color={getDayColor(day)} className="font-semibold">
                    {day}
                </Tag>
            ),
        },
        {
            title: 'Giờ học',
            key: 'time',
            width: 130,
            render: (_, record) => (
                <div className="flex items-center gap-2 text-sm">
                    <Clock size={14} className="text-gray-400" />
                    <span className="font-medium">
                        {dayjs(record.startTime, 'HH:mm:ss').format('HH:mm')} -{' '}
                        {dayjs(record.endTime, 'HH:mm:ss').format('HH:mm')}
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
                <div className="flex items-center justify-center gap-1">
                    <MapPin size={14} className="text-gray-400" />
                    <span className="font-semibold text-primary">{room}</span>
                </div>
            ),
        },
        {
            title: 'Thời gian học',
            key: 'duration',
            width: 180,
            render: (_, record) => (
                <div className="text-xs text-gray-600">
                    <div className="mb-1">{dayjs(record.startDate).format('DD/MM/YYYY')}</div>
                    <div className="text-gray-400">đến {dayjs(record.endDate).format('DD/MM/YYYY')}</div>
                </div>
            ),
        },
        {
            title: 'Trạng thái',
            dataIndex: 'status',
            key: 'status',
            width: 120,
            align: 'center',
            render: (status) => <Tag color={getStatusColor(status)}>{getStatusText(status)}</Tag>,
        },
        {
            title: 'Thao tác',
            key: 'actions',
            width: 120,
            fixed: 'right',
            render: (_, record) => (
                <div className="flex gap-2">
                    <button
                        className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                        onClick={() => handleEdit(record)}
                    >
                        <Edit2 size={16} className="text-blue-500" />
                    </button>
                    <button
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                        onClick={() => handleDelete(record)}
                    >
                        <Trash2 size={16} className="text-red-500" />
                    </button>
                </div>
            ),
        },
    ];

    const handleEdit = (record) => {
        setEditingSchedule(record);
        form.setFieldsValue({
            openCourseId: record.openCourseId,
            teacherId: record.teacherId,
            room: record.room,
            dayOfWeek: record.dayOfWeek,
            time: [dayjs(record.startTime, 'HH:mm:ss'), dayjs(record.endTime, 'HH:mm:ss')],
            dateRange: [dayjs(record.startDate), dayjs(record.endDate)],
            status: record.status,
        });
        setIsModalOpen(true);
    };

    const handleDelete = (record) => {
        Modal.confirm({
            title: 'Xác nhận xóa',
            content: `Bạn có chắc chắn muốn xóa lịch học này?`,
            okText: 'Xóa',
            cancelText: 'Hủy',
            okButtonProps: {
                danger: true,
            },
            onOk: async () => {
                try {
                    await requestDeleteSchedule(record.id);
                    message.success('Xóa lịch học thành công!');
                    fetchSchedules();
                } catch (error) {
                    message.error('Lỗi khi xóa lịch học');
                }
            },
        });
    };

    const handleAddNew = () => {
        setEditingSchedule(null);
        form.resetFields();
        setIsModalOpen(true);
    };

    const handleModalOk = () => {
        form.validateFields()
            .then(async (values) => {
                try {
                    const formattedValues = {
                        openCourseId: values.openCourseId,
                        teacherId: values.teacherId,
                        room: values.room,
                        dayOfWeek: values.dayOfWeek,
                        startTime: values.time[0].format('HH:mm:ss'),
                        endTime: values.time[1].format('HH:mm:ss'),
                        startDate: values.dateRange[0].format('YYYY-MM-DD'),
                        endDate: values.dateRange[1].format('YYYY-MM-DD'),
                        status: values.status || 'active',
                    };

                    if (editingSchedule) {
                        await requestUpdateSchedule(editingSchedule.id, formattedValues);
                        message.success('Cập nhật lịch học thành công!');
                    } else {
                        await requestCreateSchedule(formattedValues);
                        message.success('Thêm lịch học thành công!');
                    }

                    setIsModalOpen(false);
                    form.resetFields();
                    setEditingSchedule(null);
                    fetchSchedules();
                } catch (error) {
                    message.error(error.response?.data?.message || 'Có lỗi xảy ra');
                }
            })
            .catch((error) => {
                message.error(error.response?.data?.message || 'Có lỗi xảy ra');
            });
    };

    const handleModalCancel = () => {
        setIsModalOpen(false);
        form.resetFields();
        setEditingSchedule(null);
    };

    const filteredSchedules = schedules.filter((schedule) => {
        const matchesSearch =
            schedule.courseName?.toLowerCase().includes(searchText.toLowerCase()) ||
            schedule.teacherName?.toLowerCase().includes(searchText.toLowerCase()) ||
            schedule.room?.toLowerCase().includes(searchText.toLowerCase());
        const matchesDayOfWeek = selectedDayOfWeek === 'all' || schedule.dayOfWeek === selectedDayOfWeek;
        const matchesStatus = selectedStatus === 'all' || schedule.status === selectedStatus;
        return matchesSearch && matchesDayOfWeek && matchesStatus;
    });

    // Calculate stats
    const activeCount = schedules.filter((s) => s.status === 'active').length;
    const totalRooms = new Set(schedules.map((s) => s.room)).size;
    const totalTeachers = new Set(schedules.map((s) => s.teacherId)).size;

    // Calendar view data
    const getSchedulesByDay = () => {
        const schedulesByDay = {};
        dayOfWeekOptions.forEach((day) => {
            schedulesByDay[day.value] = filteredSchedules.filter((s) => s.dayOfWeek === day.value);
        });
        return schedulesByDay;
    };

    const schedulesByDay = getSchedulesByDay();

    return (
        <div className="p-8 min-h-screen" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
            {/* Header */}
            <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                    <CalendarIcon size={32} style={{ color: '#a11c2d' }} />
                    <h1 className="text-3xl font-bold text-text">Quản lý lịch học</h1>
                </div>
                <p className="text-gray-500">Quản lý lịch học các học phần</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #a11c2d 0%, #f05a6b 100%)' }}
                        >
                            <CalendarIcon size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Tổng lịch học</p>
                            <p className="text-3xl font-bold" style={{ color: '#a11c2d' }}>
                                {schedules.length}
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
                            <Clock size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Đang hoạt động</p>
                            <p className="text-3xl font-bold text-green-600">{activeCount}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #0EA5E9 0%, #06B6D4 100%)' }}
                        >
                            <MapPin size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Tổng phòng học</p>
                            <p className="text-3xl font-bold text-blue-600">{totalRooms}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <div className="flex items-center gap-3">
                        <div
                            className="p-3 rounded-xl"
                            style={{ background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' }}
                        >
                            <User size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-gray-600 text-sm">Giảng viên giảng dạy</p>
                            <p className="text-3xl font-bold text-orange-600">{totalTeachers}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Action Bar */}
            <div className="bg-white rounded-2xl shadow-md p-6 mb-6 border border-gray-100">
                <div className="flex items-center justify-between gap-4 flex-wrap mb-4">
                    <div className="flex items-center gap-4 flex-1">
                        <div className="flex-1 max-w-md">
                            <Input
                                prefix={<Search size={18} className="text-gray-400" />}
                                placeholder="Tìm kiếm theo học phần, giảng viên, phòng..."
                                size="large"
                                value={searchText}
                                onChange={(e) => setSearchText(e.target.value)}
                                className="rounded-xl"
                            />
                        </div>
                        <Select
                            value={selectedDayOfWeek}
                            onChange={setSelectedDayOfWeek}
                            size="large"
                            style={{ width: 150 }}
                            suffixIcon={<Filter size={16} />}
                        >
                            <Select.Option value="all">Tất cả thứ</Select.Option>
                            {dayOfWeekOptions.map((day) => (
                                <Select.Option key={day.value} value={day.value}>
                                    {day.label}
                                </Select.Option>
                            ))}
                        </Select>
                        <Select
                            value={selectedStatus}
                            onChange={setSelectedStatus}
                            size="large"
                            style={{ width: 170 }}
                            suffixIcon={<Filter size={16} />}
                        >
                            <Select.Option value="all">Tất cả trạng thái</Select.Option>
                            <Select.Option value="active">Đang hoạt động</Select.Option>
                            <Select.Option value="inactive">Tạm dừng</Select.Option>
                            <Select.Option value="cancelled">Đã hủy</Select.Option>
                        </Select>
                    </div>
                    <Button
                        type="primary"
                        size="large"
                        icon={<Plus size={18} />}
                        onClick={handleAddNew}
                        style={{
                            backgroundColor: '#a11c2d',
                            borderColor: '#a11c2d',
                            height: '48px',
                            borderRadius: '12px',
                        }}
                        className="flex items-center gap-2 font-semibold"
                    >
                        Thêm lịch học
                    </Button>
                </div>

                {/* View Mode Tabs */}
                <Tabs activeKey={viewMode} onChange={setViewMode} className="custom-tabs">
                    <TabPane tab="Bảng chi tiết" key="table" />
                    <TabPane tab="Xem theo tuần" key="calendar" />
                </Tabs>
            </div>

            {/* Content based on view mode */}
            {viewMode === 'table' ? (
                /* Table View */
                <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                    <Table
                        columns={columns}
                        dataSource={filteredSchedules}
                        loading={loading}
                        rowKey="id"
                        scroll={{ x: 1400 }}
                        pagination={{
                            pageSize: 10,
                            showSizeChanger: true,
                            showTotal: (total) => `Tổng ${total} lịch học`,
                        }}
                        className="custom-table"
                    />
                </div>
            ) : (
                /* Calendar View */
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {dayOfWeekOptions.map((day) => (
                        <div key={day.value} className="bg-white rounded-2xl shadow-md border border-gray-100">
                            <div
                                className="p-4 rounded-t-2xl"
                                style={{ background: `linear-gradient(135deg, ${day.color} 0%, ${day.color}dd 100%)` }}
                            >
                                <h3 className="text-white font-bold text-center text-lg">{day.label}</h3>
                                <p className="text-white text-center text-sm opacity-90">
                                    {schedulesByDay[day.value]?.length || 0} lịch học
                                </p>
                            </div>
                            <div className="p-4 space-y-3 max-h-[600px] overflow-y-auto">
                                {schedulesByDay[day.value]?.length > 0 ? (
                                    schedulesByDay[day.value].map((schedule) => (
                                        <div
                                            key={schedule.id}
                                            className="p-3 border-2 border-gray-100 rounded-xl hover:shadow-md transition-all cursor-pointer hover:border-primary"
                                            onClick={() => handleEdit(schedule)}
                                        >
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-xs font-bold text-primary">{schedule.room}</span>
                                                <Tag color={getStatusColor(schedule.status)} className="text-xs">
                                                    {getStatusText(schedule.status)}
                                                </Tag>
                                            </div>
                                            <div className="font-semibold text-sm mb-1 line-clamp-2">
                                                {schedule.courseName}
                                            </div>
                                            <div className="flex items-center gap-1 text-xs text-gray-600 mb-1">
                                                <User size={12} />
                                                <span className="truncate">{schedule.teacherName}</span>
                                            </div>
                                            <div className="flex items-center gap-1 text-xs text-gray-600">
                                                <Clock size={12} />
                                                <span>
                                                    {dayjs(schedule.startTime, 'HH:mm:ss').format('HH:mm')} -{' '}
                                                    {dayjs(schedule.endTime, 'HH:mm:ss').format('HH:mm')}
                                                </span>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center py-8 text-gray-400">
                                        <CalendarIcon size={32} className="mx-auto mb-2 opacity-30" />
                                        <p className="text-sm">Không có lịch học</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Add/Edit Modal */}
            <Modal
                title={
                    <div className="flex items-center gap-2">
                        <CalendarIcon size={20} style={{ color: '#a11c2d' }} />
                        <span>{editingSchedule ? 'Chỉnh sửa lịch học' : 'Thêm lịch học'}</span>
                    </div>
                }
                open={isModalOpen}
                onOk={handleModalOk}
                onCancel={handleModalCancel}
                okText={editingSchedule ? 'Cập nhật' : 'Thêm'}
                cancelText="Hủy"
                okButtonProps={{
                    style: {
                        backgroundColor: '#a11c2d',
                        borderRadius: '8px',
                        height: '40px',
                        fontWeight: 600,
                    },
                }}
                cancelButtonProps={{
                    style: {
                        borderRadius: '8px',
                        height: '40px',
                        fontWeight: 600,
                    },
                }}
                width={700}
            >
                <Form form={form} layout="vertical" className="mt-4">
                    <Form.Item
                        name="openCourseId"
                        label="Học phần"
                        rules={[{ required: true, message: 'Vui lòng chọn học phần!' }]}
                    >
                        <Select placeholder="Chọn học phần" size="large" showSearch optionFilterProp="children">
                            {openCourses.map((course) => (
                                <Select.Option key={course.id} value={course.id}>
                                    {course.courseName} - {course.courseCode}
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item>

                    <Form.Item
                        name="teacherId"
                        label="Giảng viên"
                        rules={[{ required: true, message: 'Vui lòng chọn giảng viên!' }]}
                    >
                        <Select placeholder="Chọn giảng viên" size="large" showSearch optionFilterProp="children">
                            {teachers.map((teacher) => (
                                <Select.Option key={teacher.id} value={teacher.id}>
                                    {teacher.fullName}
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item>

                    <div className="grid grid-cols-2 gap-4">
                        <Form.Item
                            name="dayOfWeek"
                            label="Thứ"
                            rules={[{ required: true, message: 'Vui lòng chọn thứ!' }]}
                        >
                            <Select placeholder="Chọn thứ" size="large">
                                {dayOfWeekOptions.map((day) => (
                                    <Select.Option key={day.value} value={day.value}>
                                        {day.label}
                                    </Select.Option>
                                ))}
                            </Select>
                        </Form.Item>

                        <Form.Item
                            name="room"
                            label="Phòng học"
                            rules={[{ required: true, message: 'Vui lòng nhập phòng học!' }]}
                        >
                            <Input placeholder="VD: P.301" size="large" />
                        </Form.Item>
                    </div>

                    <Form.Item
                        name="time"
                        label="Giờ học"
                        rules={[{ required: true, message: 'Vui lòng chọn giờ học!' }]}
                    >
                        <TimePicker.RangePicker
                            format="HH:mm"
                            size="large"
                            style={{ width: '100%' }}
                            placeholder={['Giờ bắt đầu', 'Giờ kết thúc']}
                        />
                    </Form.Item>

                    <Form.Item
                        name="dateRange"
                        label="Thời gian học"
                        rules={[{ required: true, message: 'Vui lòng chọn thời gian học!' }]}
                    >
                        <RangePicker
                            size="large"
                            style={{ width: '100%' }}
                            format="DD/MM/YYYY"
                            placeholder={['Ngày bắt đầu', 'Ngày kết thúc']}
                        />
                    </Form.Item>

                    <Form.Item name="status" label="Trạng thái" initialValue="active">
                        <Select size="large">
                            <Select.Option value="active">Đang hoạt động</Select.Option>
                            <Select.Option value="inactive">Tạm dừng</Select.Option>
                            <Select.Option value="cancelled">Đã hủy</Select.Option>
                        </Select>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}

export default SchedulePage;
