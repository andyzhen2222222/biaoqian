import { useNavigate } from 'react-router-dom'
import { Button, Table, Tag, Space } from 'antd'
import { EyeOutlined, DownloadOutlined } from '@ant-design/icons'

const results = [
  { key: 1, sku: 'SKU-001', name: 'Bluetooth Earbuds', status: 'success' },
  { key: 2, sku: 'SKU-002', name: 'USB Charger', status: 'success' },
  { key: 3, sku: 'SKU-003', name: 'Wireless Mouse', status: 'failed' },
]

/** 批量生成 · 第 6 步：预览结果 */
export function BatchResultsPage() {
  const navigate = useNavigate()

  return (
    <div className="page generate-page">
      <h1 className="page-title center">预览结果</h1>
      <p className="page-desc center">批量生成 · 第 6 步 / 共 7 步</p>

      <Table
        dataSource={results}
        columns={[
          { title: 'SKU', dataIndex: 'sku' },
          { title: '产品名称', dataIndex: 'name' },
          {
            title: '状态',
            dataIndex: 'status',
            render: (s: string) =>
              s === 'success' ? <Tag color="green">成功</Tag> : <Tag color="red">失败</Tag>,
          },
          {
            title: '操作',
            render: () => (
              <Space>
                <Button type="link" icon={<EyeOutlined />}>查看标签</Button>
                <Button type="link" icon={<DownloadOutlined />}>下载</Button>
              </Space>
            ),
          },
        ]}
      />

      <div className="page-actions">
        <Button type="primary" size="large" onClick={() => navigate('/ai-label/generate/batch/download')}>
          下一步：批量下载
        </Button>
      </div>
    </div>
  )
}
