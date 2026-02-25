import { useState, useEffect, useCallback } from 'react';
import { Building2, Plus, Search, Edit2, Trash2, X, AlertTriangle } from 'lucide-react';
import { Table, Button, Input, Modal, Form, message, Tooltip, Tag } from 'antd';
import {
    requestCreateDepartment,
    requestDeleteDepartment,
    requestGetDepartments,
    requestUpdateDepartment,
} from '../../config/DepartmentRequest';

function DepartmentsPage() {
    const [searchText, setSearchText] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingDepartment, setEditingDepartment] = useState(null);
    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(false);
    const [form] = Form.useForm();

    // Pagination state
    const [pagination, setPagination] = useState({
        current: 1,
        pageSize: 5,
        total: 0,
    });

    const fetchDepartments = useCallback(async (page = 1, limit = 5, search = '') => {
        setLoading(true);
        try {
            const res = await requestGetDepartments({ page, limit, search });
            setDepartments(res.metadata);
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

    useEffect(() => {
        fetchDepartments();
    }, [fetchDepartments]);

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(() => {
            fetchDepartments(1, pagination.pageSize, searchText);
        }, 500);
        return () => clearTimeout(timer);
    }, [searchText]);

    const handleTableChange = (paginationConfig) => {
        fetchDepartments(paginationConfig.current, paginationConfig.pageSize, searchText);
    };

    const columns = [
        {
            title: 'Mã khoa',
            dataIndex: 'departmentCode',
            key: 'departmentCode',
            width: 150,
            render: (text) => <span className="font-semibold text-primary">{text}</span>,
        },
        {
            title: 'Tên khoa',
            dataIndex: 'departmentName',
            key: 'departmentName',
            render: (text) => <span className="font-medium">{text}</span>,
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
            width: 200,
            render: (_, record) => {
                const relations = record.relations || {};
                const totalRelations =
                    (relations.majors || 0) +
                    (relations.classes || 0) +
                    (relations.users || 0) +
                    (relations.courses || 0);

                if (totalRelations === 0) {
                    return <Tag color="green">Không có</Tag>;
                }

                return (
                    <Tooltip
                        title={
                            <div>
                                <p>Ngành học: {relations.majors || 0}</p>
                                <p>Lớp học: {relations.classes || 0}</p>
                                <p>Người dùng: {relations.users || 0}</p>
                                <p>Môn học: {relations.courses || 0}</p>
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
                    <Tooltip title={!record.canDelete ? 'Không thể xóa vì có dữ liệu liên quan' : 'Xóa khoa'}>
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
        setEditingDepartment(record);
        form.setFieldsValue({
            departmentCode: record.departmentCode,
            departmentName: record.departmentName,
            description: record.description,
        });
        setIsModalOpen(true);
    };

    const handleDelete = (record) => {
        if (!record.canDelete) {
            message.warning('Không thể xóa khoa này vì có dữ liệu liên quan!');
            return;
        }

        Modal.confirm({
            title: 'Xác nhận xóa',
            content: `Bạn có chắc chắn muốn xóa khoa "${record.departmentName}"?`,
            okText: 'Xóa',
            cancelText: 'Hủy',
            okButtonProps: {
                danger: true,
            },
            onOk: async () => {
                try {
                    await requestDeleteDepartment(record.id);

                    message.success('Xóa khoa thành công!');
                    fetchDepartments(pagination.current, pagination.pageSize, searchText);
                } catch (error) {
                    message.error(error.response?.data?.message || 'Lỗi khi xóa khoa');
                }
            },
        });
    };

    const handleAddNew = () => {
        setEditingDepartment(null);
        form.resetFields();
        setIsModalOpen(true);
    };

    const handleModalOk = () => {
        form.validateFields()
            .then(async (values) => {
                try {
                    if (editingDepartment) {
                        await requestUpdateDepartment(editingDepartment.id, values);
                        message.success('Cập nhật khoa thành công!');
                    } else {
                        await requestCreateDepartment(values);
                        message.success('Thêm khoa thành công!');
                    }

                    setIsModalOpen(false);
                    form.resetFields();
                    setEditingDepartment(null);
                    const totalAfter = pagination.total + (editingDepartment ? 0 : 1);
                    const lastPageAfter = Math.max(1, Math.ceil(totalAfter / pagination.pageSize));
                    setPagination((prev) => ({ ...prev, current: lastPageAfter, total: totalAfter }));
                    fetchDepartments(lastPageAfter, pagination.pageSize, searchText);
                } catch (error) {
                    message.error(editingDepartment ? 'Lỗi khi cập nhật khoa' : 'Lỗi khi thêm khoa');
                }
            })
            .catch((error) => {
                console.log('Validation error:', error);
            });
    };

    const handleModalCancel = () => {
        setIsModalOpen(false);
        form.resetFields();
        setEditingDepartment(null);
    };

    return (
        <div className="p-8 min-h-screen" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
            {/* Header */}
            <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                    <Building2 size={32} style={{ color: '#a11c2d' }} />
                    <h1 className="text-3xl font-bold text-text">Quản lý khoa</h1>
                </div>
                <p className="text-gray-500">Quản lý thông tin các khoa trong trường</p>
            </div>
            {/* Action Bar */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-100">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex-1 max-w-md">
                        <Input
                            prefix={<Search size={18} className="text-gray-400" />}
                            placeholder="Tìm kiếm theo mã khoa hoặc tên khoa..."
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
                        Thêm khoa mới
                    </Button>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                <Table
                    columns={columns}
                    dataSource={departments}
                    loading={loading}
                    rowKey="id"
                    pagination={{
                        current: pagination.current,
                        pageSize: pagination.pageSize,
                        total: pagination.total,
                        showSizeChanger: false,
                        showTotal: (total) => `Tổng ${total} khoa`,
                    }}
                    onChange={handleTableChange}
                    className="custom-table"
                />
            </div>

            {/* Add/Edit Modal */}
            <Modal
                title={
                    <div className="flex items-center gap-2">
                        <Building2 size={20} style={{ color: '#a11c2d' }} />
                        <span>{editingDepartment ? 'Chỉnh sửa khoa' : 'Thêm khoa mới'}</span>
                    </div>
                }
                open={isModalOpen}
                onOk={handleModalOk}
                onCancel={handleModalCancel}
                okText={editingDepartment ? 'Cập nhật' : 'Thêm'}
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
                        name="departmentCode"
                        label="Mã khoa"
                        rules={[
                            { required: true, message: 'Vui lòng nhập mã khoa!' },
                            { max: 20, message: 'Mã khoa không quá 20 ký tự!' },
                        ]}
                    >
                        <Input placeholder="VD: CNTT" size="large" disabled={!!editingDepartment} />
                    </Form.Item>

                    <Form.Item
                        name="departmentName"
                        label="Tên khoa"
                        rules={[
                            { required: true, message: 'Vui lòng nhập tên khoa!' },
                            { max: 255, message: 'Tên khoa không quá 255 ký tự!' },
                        ]}
                    >
                        <Input placeholder="VD: Công nghệ thông tin" size="large" />
                    </Form.Item>

                    <Form.Item
                        name="description"
                        label="Mô tả"
                        rules={[{ max: 1000, message: 'Mô tả không quá 1000 ký tự!' }]}
                    >
                        <Input.TextArea placeholder="Nhập mô tả về khoa..." rows={4} size="large" />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}

export default DepartmentsPage;
