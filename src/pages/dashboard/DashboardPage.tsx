import { Link } from 'react-router-dom'
import { Card, Col, Row, Statistic, Table, Tag, Button, Alert } from 'antd'
import {
  ThunderboltOutlined,
  FileAddOutlined,
  DatabaseOutlined,
  HistoryOutlined,
  ReadOutlined,
} from '@ant-design/icons'
import { useEffect, useState } from 'react'
import { fetchHistory } from '../../services/mockApi'
import type { GenerationTask } from '../../types'

export function DashboardPage() {
  const [tasks, setTasks] = useState<GenerationTask[]>([])

  useEffect(() => {
    fetchHistory().then(setTasks)
  }, [])

  const columns = [
    { title: '产品', dataIndex: 'productName', key: 'productName' },
    { title: '平台', dataIndex: 'platform', key: 'platform' },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (s: string) => {
        const map: Record<string, { color: string; text: string }> = {
          success: { color: 'green', text: '成功' },
          failed: { color: 'red', text: '失败' },
          partial: { color: 'orange', text: '部分成功' },
          processing: { color: 'blue', text: '生成中' },
        }
        const m = map[s] ?? { color: 'default', text: s }
        return <Tag color={m.color}>{m.text}</Tag>
      },
    },
    { title: '时间', dataIndex: 'createdAt', key: 'createdAt' },
    {
      title: '操作',
      key: 'action',
      render: () => <Button type="link">下载</Button>,
    },
  ]

  return (
    <div className="page dashboard-page">
      <h1 className="page-title">工作台</h1>

      <Row gutter={[16, 16]} className="stat-row">
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title="今日生成" value={3} suffix="个" />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title="本月生成" value={28} suffix="个" />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title="剩余额度" value={10} suffix="SKU" valueStyle={{ color: '#FF8C00' }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title="错误任务" value={1} valueStyle={{ color: '#f59e0b' }} />
          </Card>
        </Col>
      </Row>

      <Alert
        type="warning"
        showIcon
        message="合规提醒"
        description="GPSR、电池法规 (EU) 2023/1542 已更新，建议重新生成近 30 天内的电子类产品标签。"
        style={{ marginBottom: 24 }}
      />

      <h2 className="section-title">快捷入口</h2>
      <Row gutter={[16, 16]} className="quick-entry">
        <Col xs={24} sm={12} md={6}>
          <Link to="/ai-label/generate/platform" className="quick-card">
            <ThunderboltOutlined />
            <span>标签生成</span>
            <small className="quick-card__sub">支持多选平台</small>
          </Link>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Link to="/ai-label/generate/batch/template" className="quick-card">
            <DatabaseOutlined />
            <span>批量生成</span>
          </Link>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Link to="/ai-label/tutorials" className="quick-card">
            <ReadOutlined />
            <span>使用教程</span>
          </Link>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Link to="/ai-label/history" className="quick-card">
            <HistoryOutlined />
            <span>历史记录</span>
          </Link>
        </Col>
      </Row>

      <Card title="使用教程" style={{ marginBottom: 24 }} className="tutorial-mini-cards">
        <Row gutter={12}>
          <Col span={8}>
            <Link to="/ai-label/tutorials/label">标签生成教程</Link>
          </Col>
          <Col span={8}>
            <Link to="/ai-label/tutorials/batch">批量生成教程</Link>
          </Col>
          <Col span={8}>
            <Link to="/ai-label/tutorials/multi-platform">多平台说明</Link>
          </Col>
        </Row>
      </Card>

      <Card
        title="最近生成记录"
        extra={
          <Link to="/ai-label/history">
            <FileAddOutlined /> 查看全部
          </Link>
        }
      >
        <Table
          rowKey="id"
          dataSource={tasks}
          columns={columns}
          pagination={false}
          size="middle"
        />
      </Card>
    </div>
  )
}
