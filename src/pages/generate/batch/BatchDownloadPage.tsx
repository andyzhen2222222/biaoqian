import { useNavigate } from 'react-router-dom'
import { Button, Card } from 'antd'
import { DownloadOutlined, FileZipOutlined } from '@ant-design/icons'

/** 批量生成 · 第 7 步：批量下载 */
export function BatchDownloadPage() {
  const navigate = useNavigate()

  return (
    <div className="page generate-page">
      <h1 className="page-title center">批量下载</h1>
      <p className="page-desc center">批量生成 · 第 7 步 / 共 7 步</p>

      <Card className="download-card highlight" style={{ maxWidth: 480, margin: '0 auto' }}>
        <FileZipOutlined className="download-card__icon" />
        <h4>Nezha_AI_Label_Batch.zip</h4>
        <p>含 96 个 SKU 的标签 PDF、DOC、二维码及生成清单 Excel</p>
        <Button type="primary" size="large" icon={<DownloadOutlined />}>
          下载完整 ZIP 包
        </Button>
      </Card>

      <div className="page-actions">
        <Button type="primary" onClick={() => navigate('/ai-label/history')}>
          完成
        </Button>
      </div>
    </div>
  )
}
