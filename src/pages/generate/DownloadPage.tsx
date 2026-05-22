import { useNavigate } from 'react-router-dom'
import { Button, Card, message, Tabs } from 'antd'
import {
  DownloadOutlined,
  FilePdfOutlined,
  FileZipOutlined,
  FileWordOutlined,
} from '@ant-design/icons'
import { useGenerateStore } from '../../store/generateStore'
import { PLATFORM_MAP } from '../../constants/platforms'

export function DownloadPage() {
  const navigate = useNavigate()
  const { platforms, product } = useGenerateStore()

  const tabItems = platforms.map((id) => ({
    key: id,
    label: PLATFORM_MAP[id]?.name ?? id,
    children: (
      <div className="download-grid">
        <Card className="download-card">
          <FilePdfOutlined className="download-card__icon" />
          <h4>商品标签 · {PLATFORM_MAP[id]?.name}</h4>
          <Button type="primary" icon={<DownloadOutlined />}>
            下载 PDF
          </Button>
        </Card>
        <Card className="download-card">
          <FileWordOutlined className="download-card__icon" />
          <h4>EU DOC</h4>
          <Button type="primary" icon={<DownloadOutlined />}>
            下载 PDF
          </Button>
        </Card>
      </div>
    ),
  }))

  return (
    <div className="page generate-page">
      <h1 className="page-title center">下载文件</h1>
      <p className="page-desc center">
        标签生成 · 第 5 步 / 共 5 步
        {platforms.length > 0 && ` · ${platforms.length} 个平台`}
      </p>

      {platforms.length > 1 ? (
        <Tabs items={tabItems} />
      ) : (
        tabItems[0]?.children
      )}

      <Card className="download-card highlight" style={{ marginTop: 24 }}>
        <FileZipOutlined className="download-card__icon" />
        <h4>全部平台打包</h4>
        <p>{product?.sku ? `SKU: ${product.sku}` : ''}</p>
        <Button
          type="primary"
          size="large"
          icon={<DownloadOutlined />}
          onClick={() => message.success('ZIP 下载（演示）')}
        >
          一键下载 ZIP
        </Button>
      </Card>

      <div className="page-actions">
        <Button onClick={() => navigate('/ai-label/generate/preview')}>返回预览</Button>
        <Button type="primary" onClick={() => navigate('/ai-label/history')}>
          完成
        </Button>
      </div>
    </div>
  )
}
