import { Button, Table, Tag } from 'antd'
import { PlusOutlined, EditOutlined } from '@ant-design/icons'

const mockData = [
  {
    id: 1,
    name: '示例欧盟代表有限公司',
    nameEn: 'Example EU Representative GmbH',
    country: 'Germany',
    address: 'Berlin, Germany',
    email: 'eu-rep@example.com',
    isDefault: true,
  },
]

export function EuRepPage() {
  const columns = [
    { title: '欧代名称', dataIndex: 'name', key: 'name' },
    { title: '英文名称', dataIndex: 'nameEn', key: 'nameEn' },
    { title: '国家', dataIndex: 'country', key: 'country' },
    { title: '地址', dataIndex: 'address', key: 'address' },
    { title: '邮箱', dataIndex: 'email', key: 'email' },
    {
      title: '默认',
      dataIndex: 'isDefault',
      key: 'isDefault',
      render: (v: boolean) => (v ? <Tag color="orange">默认</Tag> : null),
    },
    {
      title: '操作',
      key: 'action',
      render: () => (
        <Button type="link" icon={<EditOutlined />}>
          编辑
        </Button>
      ),
    },
  ]

  return (
    <div className="page">
      <div className="page-header-row">
        <h1 className="page-title">欧代/责任人管理</h1>
        <Button type="primary" icon={<PlusOutlined />}>
          新增欧代
        </Button>
      </div>
      <Table rowKey="id" dataSource={mockData} columns={columns} pagination={false} />
    </div>
  )
}
