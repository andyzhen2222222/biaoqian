import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Alert, Button, Spin, Input, Tag, message } from 'antd'
import { useGenerateStore } from '../../store/generateStore'
import { recommendRegulations } from '../../services/mockApi'
import { PLATFORM_MAP } from '../../constants/platforms'

const { TextArea } = Input

export function AiRecommendPage() {
  const navigate = useNavigate()
  const { platforms, product, countries, recommendation, setRecommendation } =
    useGenerateStore()
  const [loading, setLoading] = useState(true)
  const [text, setText] = useState('')

  const primaryPlatform = platforms[0]

  useEffect(() => {
    if (!product || platforms.length === 0) {
      navigate('/ai-label/generate/product')
      return
    }
    setLoading(true)
    recommendRegulations(product, primaryPlatform, countries)
      .then((rec) => {
        setRecommendation(rec)
        setText(rec.declarationText)
      })
      .finally(() => setLoading(false))
  }, [product, primaryPlatform, platforms.length, countries, navigate, setRecommendation])

  const platformLabel = platforms.map((id) => PLATFORM_MAP[id]?.name).join(' / ')

  return (
    <div className="page generate-page ai-page">
      <h1 className="page-title center">
        系统推荐合规信息
        {platformLabel && <span className="platform-tag">({platformLabel})</span>}
      </h1>
      <p className="page-desc center">标签生成 · 第 3 步 / 共 5 步</p>

      <Alert
        type="warning"
        showIcon
        title="温馨提示"
        description="您可以对系统推荐生成下方英文合规声明文本进行修改，编辑内容自动保存。"
        style={{ maxWidth: 720, margin: '0 auto 24px' }}
      />

      {loading ? (
        <div className="loading-center">
          <Spin size="large" tip="AI 正在分析适用法规..." />
        </div>
      ) : (
        <>
          {recommendation && (
            <div className="ai-meta">
              <Tag color={recommendation.riskLevel === 'high' ? 'red' : 'orange'}>
                风险等级：
                {recommendation.riskLevel === 'high'
                  ? '高'
                  : recommendation.riskLevel === 'medium'
                    ? '中'
                    : '低'}
              </Tag>
              {recommendation.icons.map((i) => (
                <Tag key={i} color="orange">
                  {i}
                </Tag>
              ))}
            </div>
          )}

          <div className="declaration-editor">
            <TextArea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={18}
              className="declaration-textarea"
            />
          </div>
        </>
      )}

      <div className="page-actions">
        <Button onClick={() => navigate('/ai-label/generate/product')}>上一步</Button>
        <Button
          type="primary"
          size="large"
          disabled={loading}
          onClick={() => {
            if (recommendation) {
              setRecommendation({ ...recommendation, declarationText: text })
            }
            message.success('已保存修改')
            navigate('/ai-label/generate/preview')
          }}
        >
          下一步：预览标签和 DOC
        </Button>
      </div>
    </div>
  )
}
