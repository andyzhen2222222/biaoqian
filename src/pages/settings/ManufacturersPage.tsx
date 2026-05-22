import { Button, Table, Tag } from 'antd'
import { PlusOutlined, EditOutlined } from '@ant-design/icons'

const mockData = [
  {
    id: 1,
    name: '示例科技有限公司',
    nameEn: 'Example Tech Co., Ltd.',
    country: 'China',
    addressEn: 'No.123, Tech Road, Shenzhen, China',
    email: 'contact@exampletech.com',
    isDefault: true,
  },
]

export function ManufacturersPage() {
  const columns = [
    { title: '制造商名称', dataIndex: 'name', key: 'name' },
    { title: '英文名称', dataIndex: 'nameEn', key: 'nameEn' },
    { title: '国家', dataIndex: 'country', key: 'country' },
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
        <h1 className="page-title">制造商管理</h1>
        <Button type="primary" icon={<PlusOutlined />}>
          新增制造商
        </Button>
      </div>
      <Table rowKey="id" dataSource={mockData} columns={columns} pagination={false} />
    </div>
  )
}
