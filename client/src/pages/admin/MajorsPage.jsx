import { useState, useEffect } from 'react';
import { GraduationCap, Plus, Search, Edit2, Trash2 } from 'lucide-react';
import { Table, Button, Input, Modal, Form, Select, message } from 'antd';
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

    useEffect(() => {
        fetchMajors();
        fetchDepartments();
    }, []);

    const fetchMajors = async () => {
        setLoading(true);
        try {
            const res = await requestGetMajors();
            setMajors(res.metadata);
            setLoading(false);
        } catch (error) {
            message.error('Lỗi khi tải danh sách ngành học');
            setLoading(false);
        }
    };

    const fetchDepartments = async () => {
        try {
            const res = await requestGetDepartments();
            setDepartments(res.metadata);
        } catch (error) {
            message.error('Lỗi khi tải danh sách khoa');
        }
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
                    fetchMajors();
                } catch (error) {
                    message.error('Lỗi khi xóa ngành');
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
                    fetchMajors();
                } catch (error) {
                    message.error(editingMajor ? 'Lỗi khi cập nhật ngành' : 'Lỗi khi thêm ngành');
                }
            })
            .catch((error) => {
                console.log('Validation error:', error);
            });
    };

    const handleModalCancel = () => {
        setIsModalOpen(false);
        form.resetFields();
        setEditingMajor(null);
    };

    const filteredMajors = majors.filter(
        (major) =>
            major.majorCode.toLowerCase().includes(searchText.toLowerCase()) ||
            major.majorName.toLowerCase().includes(searchText.toLowerCase()) ||
            major.departmentName.toLowerCase().includes(searchText.toLowerCase()),
    );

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
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <p className="text-gray-600 text-sm mb-1">Tổng số ngành</p>
                    <p className="text-3xl font-bold" style={{ color: '#a11c2d' }}>
                        {majors.length}
                    </p>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <p className="text-gray-600 text-sm mb-1">Đang hoạt động</p>
                    <p className="text-3xl font-bold text-green-600">{majors.length}</p>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <p className="text-gray-600 text-sm mb-1">Kết quả tìm kiếm</p>
                    <p className="text-3xl font-bold text-blue-600">{filteredMajors.length}</p>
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
                            placeholder="Tìm kiếm theo mã ngành, tên ngành hoặc khoa..."
                            size="large"
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            className="rounded-xl"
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
                    dataSource={filteredMajors}
                    loading={loading}
                    rowKey="id"
                    pagination={{
                        pageSize: 10,
                        showSizeChanger: true,
                        showTotal: (total) => `Tổng ${total} ngành`,
                    }}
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
                                    {dept.departmentCode} - {dept.departmentName}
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
