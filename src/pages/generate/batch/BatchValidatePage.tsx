import { useNavigate } from 'react-router-dom'
import { Button, Statistic, Row, Col, Card, Table, Tag } from 'antd'

const errorRows = [
  { row: 5, field: 'product_category', message: '产品品类不在系统枚举中' },
  { row: 12, field: 'sku', message: 'SKU 重复' },
]

/** 批量生成 · 第 4 步：数据校验 */
export function BatchValidatePage() {
  const navigate = useNavigate()

  return (
    <div className="page generate-page">
      <h1 className="page-title center">数据校验</h1>
      <p className="page-desc center">批量生成 · 第 4 步 / 共 7 步</p>

      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={8}>
          <Card><Statistic title="总计" value={100} /></Card>
        </Col>
        <Col span={8}>
          <Card><Statistic title="通过" value={96} valueStyle={{ color: '#16a34a' }} /></Card>
        </Col>
        <Col span={8}>
          <Card><Statistic title="失败" value={4} valueStyle={{ color: '#dc2626' }} /></Card>
        </Col>
      </Row>

      <Table
        size="small"
        pagination={false}
        title={() => '错误明细（需修正后重新上传）'}
        columns={[
          { title: '行号', dataIndex: 'row', width: 80 },
          { title: '字段', dataIndex: 'field' },
          { title: '原因', dataIndex: 'message' },
          {
            title: '等级',
            render: () => <Tag color="red">错误</Tag>,
          },
        ]}
        dataSource={errorRows.map((r, i) => ({ ...r, key: i }))}
      />

      <div className="page-actions">
        <Button onClick={() => navigate('/ai-label/generate/batch/upload')}>上一步</Button>
        <Button type="primary" size="large" onClick={() => navigate('/ai-label/generate/batch/progress')}>
          校验通过，开始生成（96 条）
        </Button>
      </div>
    </div>
  )
}
