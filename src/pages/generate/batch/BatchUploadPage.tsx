import { useNavigate } from 'react-router-dom'
import { Button, Upload, message } from 'antd'
import { InboxOutlined } from '@ant-design/icons'
import { PlatformSelector } from '../../../components/common/PlatformSelector'
import { useGenerateStore } from '../../../store/generateStore'
const { Dragger } = Upload

/** 批量生成 · 第 3 步：上传文件 */
export function BatchUploadPage() {
  const navigate = useNavigate()
  const { platforms, setPlatforms, setGenerationType } = useGenerateStore()

  const handleNext = () => {
    if (platforms.length === 0) {
      message.warning('请至少选择一个销售平台')
      return
    }
    setGenerationType('batch')
    navigate('/ai-label/generate/batch/validate')
  }

  return (
    <div className="page generate-page">
      <h1 className="page-title center">上传文件</h1>
      <p className="page-desc center">批量生成 · 第 3 步 / 共 7 步</p>

      <section className="form-section">
        <h3>销售平台</h3>
        <PlatformSelector
          multiple
          values={platforms}
          onChange={() => {}}
          onMultiChange={setPlatforms}
        />
      </section>

      <section className="form-section">
        <Dragger
          accept=".xlsx,.xls"
          maxCount={1}
          beforeUpload={() => false}
        >
          <p className="ant-upload-drag-icon">
            <InboxOutlined />
          </p>
          <p>拖拽或点击上传已填写的 Excel 文件</p>
        </Dragger>
      </section>

      <div className="page-actions">
        <Button onClick={() => navigate('/ai-label/generate/batch/template')}>上一步</Button>
        <Button type="primary" size="large" onClick={handleNext}>
          下一步：数据校验
        </Button>
      </div>
    </div>
  )
}
