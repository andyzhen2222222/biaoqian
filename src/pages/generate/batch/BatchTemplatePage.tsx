import { useNavigate } from 'react-router-dom'
import { Button, Alert, Table } from 'antd'
import { DownloadOutlined, FileExcelOutlined } from '@ant-design/icons'

const templateColumns = [
  { title: 'SKU', dataIndex: 'sku' },
  { title: '产品名称英文', dataIndex: 'nameEn' },
  { title: '产品品类', dataIndex: 'category' },
  { title: '是否带电', dataIndex: 'electrical' },
]

const sampleRows = [
  { key: 1, sku: 'SKU-001', nameEn: 'Bluetooth Earbuds', category: '电子产品', electrical: '是' },
  { key: 2, sku: 'SKU-002', nameEn: 'USB Charger', category: '充电器', electrical: '是' },
]

/** 批量生成 · 第 1-2 步：下载模板 / 填写 Excel */
export function BatchTemplatePage() {
  const navigate = useNavigate()

  return (
    <div className="page generate-page">
      <h1 className="page-title center">下载模板并填写 Excel</h1>
      <p className="page-desc center">批量生成 · 第 1-2 步 / 共 7 步</p>

      <Alert
        type="info"
        showIcon
        message="请使用最新版模板填写，字段说明见表头批注"
        style={{ marginBottom: 24 }}
      />

      <div className="batch-step-card">
        <FileExcelOutlined className="batch-step-card__icon" />
        <div>
          <h4>第 1 步：下载模板</h4>
          <p>包含 SKU、品类、材质、带电/电池/无线等必填列</p>
          <Button type="primary" size="large" icon={<DownloadOutlined />}>
            下载 Excel 模板 (.xlsx)
          </Button>
        </div>
      </div>

      <div className="batch-step-card">
        <h4>第 2 步：填写 Excel（示意）</h4>
        <Table
          size="small"
          pagination={false}
          columns={templateColumns}
          dataSource={sampleRows}
          style={{ marginTop: 12 }}
        />
      </div>

      <div className="page-actions">
        <Button type="primary" size="large" onClick={() => navigate('/ai-label/generate/batch/upload')}>
          下一步：上传文件
        </Button>
      </div>
    </div>
  )
}
