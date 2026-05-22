import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Spin, Space, QRCode, Tabs } from 'antd'
import { DownloadOutlined } from '@ant-design/icons'
import { useGenerateStore } from '../../store/generateStore'
import { generateLabel } from '../../services/mockApi'
import { PLATFORM_MAP } from '../../constants/platforms'
import type { PlatformId } from '../../types'

function LabelPreviewBlock({
  platformId,
  product,
  recommendation,
  docUrl,
}: {
  platformId: PlatformId
  product: NonNullable<ReturnType<typeof useGenerateStore.getState>['product']>
  recommendation: ReturnType<typeof useGenerateStore.getState>['recommendation']
  docUrl: string
}) {
  return (
    <div className="label-preview">
      <div className="label-preview__platform-badge">{PLATFORM_MAP[platformId]?.name}</div>
      <div className="label-preview__header">
        <strong>Product name:</strong> {product.nameEn}
        <br />
        <span className="muted">Material: {product.materials}</span>
      </div>
      <div className="label-preview__section">
        <strong>Batch:</strong> {product.batchNo}
      </div>
      <div className="label-preview__warnings">
        {recommendation?.warnings?.slice(0, 1).map((w) => (
          <p key={w}>{w}</p>
        ))}
      </div>
      <div className="label-preview__icons">
        <span className="ce-mark">CE</span>
      </div>
      <div className="label-preview__qr">
        <QRCode value={docUrl} size={72} />
      </div>
    </div>
  )
}

export function PreviewPage() {
  const navigate = useNavigate()
  const { platforms, product, recommendation } = useGenerateStore()
  const [loading, setLoading] = useState(true)
  const [docUrl, setDocUrl] = useState('')

  useEffect(() => {
    if (!product || platforms.length === 0) {
      navigate('/ai-label/generate/platform')
      return
    }
    generateLabel('preview').then((res) => {
      setDocUrl(res.publicDocUrl)
      setLoading(false)
    })
  }, [product, platforms.length, navigate])

  return (
    <div className="page generate-page preview-page">
      <h1 className="page-title center">预览标签和 DOC</h1>
      <p className="page-desc center">
        标签生成 · 第 4 步 / 共 5 步 · {platforms.length} 个平台
      </p>

      {loading ? (
        <div className="loading-center">
          <Spin size="large" tip="正在生成标签与声明..." />
        </div>
      ) : (
        <>
          {platforms.length > 1 ? (
            <Tabs
              items={platforms.map((id) => ({
                key: id,
                label: PLATFORM_MAP[id]?.name ?? id,
                children: product ? (
                  <LabelPreviewBlock
                    platformId={id}
                    product={product}
                    recommendation={recommendation}
                    docUrl={docUrl || 'https://nezha.ai/doc'}
                  />
                ) : null,
              }))}
            />
          ) : (
            product &&
            platforms[0] && (
              <LabelPreviewBlock
                platformId={platforms[0]}
                product={product}
                recommendation={recommendation}
                docUrl={docUrl || 'https://nezha.ai/doc'}
              />
            )
          )}

          <Space className="preview-actions" style={{ marginTop: 24 }}>
            <Button type="primary" icon={<DownloadOutlined />}>
              下载当前平台 PDF
            </Button>
          </Space>
        </>
      )}

      <div className="page-actions">
        <Button onClick={() => navigate('/ai-label/generate/ai')}>上一步</Button>
        <Button type="primary" size="large" onClick={() => navigate('/ai-label/generate/download')}>
          下一步：下载文件
        </Button>
      </div>
    </div>
  )
}
