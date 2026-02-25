import { useState, useEffect, useCallback } from 'react';
import { GraduationCap, Plus, Search, Edit2, Trash2, AlertTriangle } from 'lucide-react';
import { Table, Button, Input, Modal, Form, Select, message, Tooltip, Tag } from 'antd';
import {
    requestCreateMajor,
    requestDeleteMajor,
    requestGetMajors,
    requestUpdateMajor,
} from '../../config/MajorsRequest';
import { requestGetDepartments } from '../../config/DepartmentRequest';

function MajorsPage() {
    const [searchText, setSearchText] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingMajor, setEditingMajor] = useState(null);
    const [majors, setMajors] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(false);
    const [form] = Form.useForm();

    // Pagination state
    const [pagination, setPagination] = useState({
        current: 1,
        pageSize: 5,
        total: 0,
    });

    const fetchMajors = useCallback(async (page = 1, limit = 5, search = '') => {
        setLoading(true);
        try {
            const res = await requestGetMajors({ page, limit, search });
            setMajors(res.metadata);
            setPagination({
                current: res.pagination.page,
                pageSize: res.pagination.limit,
                total: res.pagination.total,
            });
            setLoading(false);
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    }, []);

    const fetchDepartments = async () => {
        try {
            const res = await requestGetDepartments({ limit: 1000 });
            setDepartments(res.metadata);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchMajors();
        fetchDepartments();
    }, [fetchMajors]);

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(() => {
            fetchMajors(1, pagination.pageSize, searchText);
        }, 500);
        return () => clearTimeout(timer);
    }, [searchText]);

    const handleTableChange = (paginationConfig) => {
        fetchMajors(paginationConfig.current, paginationConfig.pageSize, searchText);
    };

    const columns = [
        {
            title: 'Mã ngành',
            dataIndex: 'majorCode',
            key: 'majorCode',
            width: 150,
            render: (text) => <span className="font-semibold text-primary">{text}</span>,
        },
        {
            title: 'Tên ngành',
            dataIndex: 'majorName',
            key: 'majorName',
            render: (text) => <span className="font-medium">{text}</span>,
        },
        {
            title: 'Khoa',
            dataIndex: 'departmentName',
            key: 'departmentName',
            width: 200,
            render: (text) => <span className="text-gray-600">{text}</span>,
        },
        {
            title: 'Mô tả',
            dataIndex: 'description',
            key: 'description',
            render: (text) => <span className="text-gray-600 text-sm">{text || 'Chưa có mô tả'}</span>,
        },
        {
            title: 'Dữ liệu liên quan',
            key: 'relations',
            width: 180,
            render: (_, record) => {
                const relations = record.relations || {};
                const totalRelations = (relations.courses || 0) + (relations.users || 0) + (relations.openCourses || 0);

                if (totalRelations === 0) {
                    return <Tag color="green">Không có</Tag>;
                }

                return (
                    <Tooltip
                        title={
                            <div>
                                <p>Môn học: {relations.courses || 0}</p>
                                <p>Người dùng: {relations.users || 0}</p>
                                <p>Học phần mở: {relations.openCourses || 0}</p>
                            </div>
                        }
                    >
                        <Tag color="orange" className="cursor-pointer">
                            <AlertTriangle size={12} className="inline mr-1" />
                            {totalRelations} liên kết
                        </Tag>
                    </Tooltip>
                );
            },
        },
        {
            title: 'Thao tác',
            key: 'actions',
            width: 120,
            render: (_, record) => (
                <div className="flex gap-2">
                    <button
                        className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                        onClick={() => handleEdit(record)}
                    >
                        <Edit2 size={16} className="text-blue-500" />
                    </button>
                    <Tooltip title={!record.canDelete ? 'Không thể xóa vì có dữ liệu liên quan' : 'Xóa ngành'}>
                        <button
                            className={`p-2 rounded-lg transition-colors ${
                                record.canDelete
                                    ? 'hover:bg-red-50 cursor-pointer'
                                    : 'opacity-50 cursor-not-allowed bg-gray-100'
                            }`}
                            onClick={() => record.canDelete && handleDelete(record)}
                            disabled={!record.canDelete}
                        >
                            <Trash2 size={16} className={record.canDelete ? 'text-red-500' : 'text-gray-400'} />
                        </button>
                    </Tooltip>
                </div>
            ),
        },
    ];

    const handleEdit = (record) => {
        setEditingMajor(record);
        form.setFieldsValue({
            majorCode: record.majorCode,
            majorName: record.majorName,
            description: record.description,
            departmentId: record.departmentId,
        });
        setIsModalOpen(true);
    };

    const handleDelete = (record) => {
        if (!record.canDelete) {
            message.warning('Không thể xóa ngành này vì có dữ liệu liên quan!');
            return;
        }

        Modal.confirm({
            title: 'Xác nhận xóa',
            content: `Bạn có chắc chắn muốn xóa ngành "${record.majorName}"?`,
            okText: 'Xóa',
            cancelText: 'Hủy',
            okButtonProps: {
                danger: true,
            },
            onOk: async () => {
                try {
                    await requestDeleteMajor(record.id);

                    message.success('Xóa ngành thành công!');
                    fetchMajors(pagination.current, pagination.pageSize, searchText);
                } catch (error) {
                    message.error(error.response?.data?.message || 'Lỗi khi xóa ngành');
                }
            },
        });
    };

    const handleAddNew = () => {
        setEditingMajor(null);
        form.resetFields();
        setIsModalOpen(true);
    };

    const handleModalOk = () => {
        form.validateFields()
            .then(async (values) => {
                try {
                    if (editingMajor) {
                        await requestUpdateMajor(editingMajor.id, values);
                        message.success('Cập nhật ngành thành công!');
                    } else {
                        await requestCreateMajor(values);
                        message.success('Thêm ngành thành công!');
                    }

                    setIsModalOpen(false);
                    form.resetFields();
                    setEditingMajor(null);
                    const totalAfter = pagination.total + (editingMajor ? 0 : 1);
                    const lastPageAfter = Math.max(1, Math.ceil(totalAfter / pagination.pageSize));
                    setPagination((prev) => ({ ...prev, current: lastPageAfter, total: totalAfter }));
                    fetchMajors(lastPageAfter, pagination.pageSize, searchText);
                } catch (error) {
                    message.error(error.response?.data?.message || 'Có lỗi xảy ra');
                }
            })
            .catch((error) => {
                message.error('Vui lòng nhập đúng điều kiện');
            });
    };

    const handleModalCancel = () => {
        setIsModalOpen(false);
        form.resetFields();
        setEditingMajor(null);
    };

    return (
        <div className="p-8 min-h-screen" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
            {/* Header */}
            <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                    <GraduationCap size={32} style={{ color: '#a11c2d' }} />
                    <h1 className="text-3xl font-bold text-text">Quản lý ngành học</h1>
                </div>
                <p className="text-gray-500">Quản lý thông tin các ngành học trong trường</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <p className="text-gray-600 text-sm mb-1">Tổng số ngành</p>
                    <p className="text-3xl font-bold" style={{ color: '#a11c2d' }}>
                        {pagination.total}
                    </p>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <p className="text-gray-600 text-sm mb-1">Đang hiển thị</p>
                    <p className="text-3xl font-bold text-blue-600">{majors.length}</p>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <p className="text-gray-600 text-sm mb-1">Số khoa</p>
                    <p className="text-3xl font-bold" style={{ color: '#f05a6b' }}>
                        {departments.length}
                    </p>
                </div>
            </div>

            {/* Action Bar */}
            <div className="bg-white rounded-2xl shadow-md p-6 mb-6 border border-gray-100">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex-1 max-w-md">
                        <Input
                            prefix={<Search size={18} className="text-gray-400" />}
                            placeholder="Tìm kiếm theo mã ngành hoặc tên ngành..."
                            size="large"
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            className="rounded-xl"
                            allowClear
                        />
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
                        Thêm ngành mới
                    </Button>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                <Table
                    columns={columns}
                    dataSource={majors}
                    loading={loading}
                    rowKey="id"
                    pagination={{
                        current: pagination.current,
                        pageSize: pagination.pageSize,
                        total: pagination.total,
                        showSizeChanger: false,
                        showTotal: (total) => `Tổng ${total} ngành`,
                    }}
                    onChange={handleTableChange}
                    className="custom-table"
                />
            </div>

            {/* Add/Edit Modal */}
            <Modal
                title={
                    <div className="flex items-center gap-2">
                        <GraduationCap size={20} style={{ color: '#a11c2d' }} />
                        <span>{editingMajor ? 'Chỉnh sửa ngành học' : 'Thêm ngành học mới'}</span>
                    </div>
                }
                open={isModalOpen}
                onOk={handleModalOk}
                onCancel={handleModalCancel}
                okText={editingMajor ? 'Cập nhật' : 'Thêm'}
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
                width={600}
            >
                <Form form={form} layout="vertical" className="mt-4">
                    <Form.Item
                        name="majorCode"
                        label="Mã ngành"
                        rules={[
                            { required: true, message: 'Vui lòng nhập mã ngành!' },
                            { max: 20, message: 'Mã ngành không quá 20 ký tự!' },
                        ]}
                    >
                        <Input placeholder="VD: CNTT01" size="large" disabled={!!editingMajor} />
                    </Form.Item>

                    <Form.Item
                        name="majorName"
                        label="Tên ngành"
                        rules={[
                            { required: true, message: 'Vui lòng nhập tên ngành!' },
                            { max: 255, message: 'Tên ngành không quá 255 ký tự!' },
                        ]}
                    >
                        <Input placeholder="VD: Khoa học máy tính" size="large" />
                    </Form.Item>

                    <Form.Item
                        name="departmentId"
                        label="Khoa"
                        rules={[{ required: true, message: 'Vui lòng chọn khoa!' }]}
                    >
                        <Select placeholder="Chọn khoa" size="large">
                            {departments.map((dept) => (
                                <Select.Option key={dept.id} value={dept.id}>
                                    {dept.departmentName}
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item>

                    <Form.Item
                        name="description"
                        label="Mô tả"
                        rules={[{ max: 1000, message: 'Mô tả không quá 1000 ký tự!' }]}
                    >
                        <Input.TextArea placeholder="Nhập mô tả về ngành học..." rows={4} size="large" />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}

export default MajorsPage;
