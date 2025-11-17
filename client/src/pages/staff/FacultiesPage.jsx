import { useState } from 'react';
import { Building2, Plus, Search, Edit2, Trash2, Users, GraduationCap } from 'lucide-react';
import { Table, Button, Input, Modal, Form, message } from 'antd';

function FacultiesPage() {
    const [searchText, setSearchText] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [form] = Form.useForm();

    // Fake data cho khoa
    const faculties = [
        {
            key: '1',
            code: 'CNTT',
            name: 'Công nghệ thông tin',
            dean: 'PGS.TS Nguyễn Văn A',
            students: 450,
            classes: 25,
            status: 'active',
        },
        {
            key: '2',
            code: 'DDT',
            name: 'Điện - Điện tử',
            dean: 'TS. Trần Thị B',
            students: 380,
            classes: 20,
            status: 'active',
        },
        {
            key: '3',
            code: 'CK',
            name: 'Cơ khí',
            dean: 'PGS.TS Lê Văn C',
            students: 420,
            classes: 22,
            status: 'active',
        },
        {
            key: '4',
            code: 'HH',
            name: 'Hóa học',
            dean: 'TS. Phạm Thị D',
            students: 280,
            classes: 15,
            status: 'active',
        },
        {
            key: '5',
            code: 'VLKT',
            name: 'Vật lý kỹ thuật',
            dean: 'PGS.TS Hoàng Văn E',
            students: 310,
            classes: 18,
            status: 'active',
        },
    ];

    const columns = [
        {
            title: 'Mã khoa',
            dataIndex: 'code',
            key: 'code',
            width: 120,
            render: (text) => (
                <span className="font-semibold" style={{ color: '#a11c2d' }}>
                    {text}
                </span>
            ),
        },
        {
            title: 'Tên khoa',
            dataIndex: 'name',
            key: 'name',
            render: (text) => <span className="font-medium">{text}</span>,
        },
        {
            title: 'Trưởng khoa',
            dataIndex: 'dean',
            key: 'dean',
        },
        {
            title: 'Sinh viên',
            dataIndex: 'students',
            key: 'students',
            width: 120,
            render: (value) => (
                <div className="flex items-center gap-2">
                    <Users size={16} className="text-gray-500" />
                    <span>{value}</span>
                </div>
            ),
        },
        {
            title: 'Lớp học',
            dataIndex: 'classes',
            key: 'classes',
            width: 120,
            render: (value) => (
                <div className="flex items-center gap-2">
                    <GraduationCap size={16} className="text-gray-500" />
                    <span>{value}</span>
                </div>
            ),
        },
        {
            title: 'Trạng thái',
            dataIndex: 'status',
            key: 'status',
            width: 120,
            render: (status) => (
                <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                        status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}
                >
                    {status === 'active' ? 'Hoạt động' : 'Tạm dừng'}
                </span>
            ),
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
        console.log('Edit:', record);
        message.info(`Chỉnh sửa khoa: ${record.name}`);
    };

    const handleDelete = (record) => {
        console.log('Delete:', record);
        message.warning(`Xóa khoa: ${record.name}`);
    };

    const handleAddFaculty = () => {
        setIsModalOpen(true);
    };

    const handleModalOk = () => {
        form.validateFields()
            .then((values) => {
                console.log('Form values:', values);
                message.success('Thêm khoa thành công!');
                setIsModalOpen(false);
                form.resetFields();
            })
            .catch((error) => {
                console.log('Validation error:', error);
            });
    };

    const handleModalCancel = () => {
        setIsModalOpen(false);
        form.resetFields();
    };

    return (
        <div className="p-6 bg-background min-h-screen">
            {/* Header */}
            <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                    <Building2 size={32} style={{ color: '#a11c2d' }} />
                    <h1 className="text-3xl font-bold text-text">Quản lý khoa</h1>
                </div>
                <p className="text-gray-500">Quản lý thông tin các khoa trong trường</p>
            </div>

            {/* Action Bar */}
            <div className="bg-white rounded-xl shadow-md p-4 mb-6 border border-border">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex-1 max-w-md">
                        <Input
                            prefix={<Search size={18} className="text-gray-400" />}
                            placeholder="Tìm kiếm khoa..."
                            size="large"
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            className="rounded-lg"
                        />
                    </div>
                    <Button
                        type="primary"
                        size="large"
                        icon={<Plus size={18} />}
                        onClick={handleAddFaculty}
                        style={{ backgroundColor: '#a11c2d', borderColor: '#a11c2d' }}
                        className="flex items-center gap-2"
                    >
                        Thêm khoa mới
                    </Button>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow-md border border-border overflow-hidden">
                <Table
                    columns={columns}
                    dataSource={faculties}
                    pagination={{
                        pageSize: 10,
                        showSizeChanger: true,
                        showTotal: (total) => `Tổng ${total} khoa`,
                    }}
                    className="custom-table"
                />
            </div>

            {/* Add Faculty Modal */}
            <Modal
                title={
                    <div className="flex items-center gap-2">
                        <Building2 size={20} style={{ color: '#a11c2d' }} />
                        <span>Thêm khoa mới</span>
                    </div>
                }
                open={isModalOpen}
                onOk={handleModalOk}
                onCancel={handleModalCancel}
                okText="Thêm"
                cancelText="Hủy"
                okButtonProps={{ style: { backgroundColor: '#a11c2d' } }}
                width={600}
            >
                <Form form={form} layout="vertical" className="mt-4">
                    <Form.Item
                        name="code"
                        label="Mã khoa"
                        rules={[{ required: true, message: 'Vui lòng nhập mã khoa!' }]}
                    >
                        <Input placeholder="VD: CNTT" size="large" />
                    </Form.Item>
                    <Form.Item
                        name="name"
                        label="Tên khoa"
                        rules={[{ required: true, message: 'Vui lòng nhập tên khoa!' }]}
                    >
                        <Input placeholder="VD: Công nghệ thông tin" size="large" />
                    </Form.Item>
                    <Form.Item
                        name="dean"
                        label="Trưởng khoa"
                        rules={[{ required: true, message: 'Vui lòng nhập tên trưởng khoa!' }]}
                    >
                        <Input placeholder="VD: PGS.TS Nguyễn Văn A" size="large" />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}

export default FacultiesPage;

