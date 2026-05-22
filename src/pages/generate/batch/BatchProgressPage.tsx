import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Progress, Typography } from 'antd'

/** 批量生成 · 第 5 步：生成中 */
export function BatchProgressPage() {
  const navigate = useNavigate()

  useEffect(() => {
    const t = setTimeout(() => navigate('/ai-label/generate/batch/results'), 2500)
    return () => clearTimeout(t)
  }, [navigate])

  return (
    <div className="page generate-page">
      <h1 className="page-title center">生成中</h1>
      <p className="page-desc center">批量生成 · 第 5 步 / 共 7 步</p>
      <div className="progress-block">
        <Progress percent={72} status="active" strokeColor="#FF8C00" />
        <Typography.Text type="secondary">正在生成标签、DOC 与二维码… 69 / 96</Typography.Text>
      </div>
    </div>
  )
}
