import { useEffect, useState } from 'react'
import { Table, Tag, Button, Space, Input } from 'antd'
import { SearchOutlined, DownloadOutlined, ReloadOutlined } from '@ant-design/icons'
import { fetchHistory } from '../../services/mockApi'
import type { GenerationTask } from '../../types'

export function HistoryPage() {
  const [data, setData] = useState<GenerationTask[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHistory().then((d) => {
      setData(d)
      setLoading(false)
    })
  }, [])

  const columns = [
    { title: '任务编号', dataIndex: 'id', key: 'id', width: 160 },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      render: (t: string) =>
        ({ label: '标签', single: '标签', batch: '批量', multi_platform: '多平台' })[t] ??
          t,
    },
    { title: '平台', dataIndex: 'platform', key: 'platform' },
    { title: '产品/任务', dataIndex: 'productName', key: 'productName' },
    { title: '数量', dataIndex: 'productCount', key: 'productCount' },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (s: string) => {
        const colors: Record<string, string> = {
          success: 'green',
          failed: 'red',
          partial: 'orange',
          processing: 'blue',
        }
        const labels: Record<string, string> = {
          success: '成功',
          failed: '失败',
          partial: '部分成功',
          processing: '生成中',
        }
        return <Tag color={colors[s]}>{labels[s]}</Tag>
      },
    },
    {
      title: '成功/失败',
      key: 'counts',
      render: (_: unknown, r: GenerationTask) => `${r.successCount}/${r.failedCount}`,
    },
    { title: '创建时间', dataIndex: 'createdAt', key: 'createdAt' },
    {
      title: '操作',
      key: 'action',
      render: () => (
        <Space>
          <Button type="link" icon={<DownloadOutlined />}>
            下载
          </Button>
          <Button type="link" icon={<ReloadOutlined />}>
            重新生成
          </Button>
        </Space>
      ),
    },
  ]

  return (
    <div className="page">
      <h1 className="page-title">历史记录</h1>
      <Input
        prefix={<SearchOutlined />}
        placeholder="搜索任务编号、产品名称..."
        style={{ maxWidth: 360, marginBottom: 16 }}
        allowClear
      />
      <Table
        rowKey="id"
        loading={loading}
        dataSource={data}
        columns={columns}
        pagination={{ pageSize: 10 }}
      />
    </div>
  )
}
