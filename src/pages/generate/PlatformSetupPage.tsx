import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, message, Alert } from 'antd'
import { PlatformSelector } from '../../components/common/PlatformSelector'
import { CountrySelector } from '../../components/common/CountrySelector'
import { useGenerateStore } from '../../store/generateStore'
import { PLATFORM_MAP } from '../../constants/platforms'
import { getMergedRecommendedCountries } from '../../constants/platformCountries'

/** 标签生成 · 第 1 步：多选平台，国家自动推荐 */
export function PlatformSetupPage() {
  const navigate = useNavigate()
  const { platforms, countries, setPlatforms, setCountries, setGenerationType } =
    useGenerateStore()

  const recommendedCountries = useMemo(
    () => getMergedRecommendedCountries(platforms),
    [platforms],
  )

  const handleNext = () => {
    if (platforms.length === 0) {
      message.warning('请选择销售平台')
      return
    }
    if (countries.length === 0) {
      message.warning('请至少保留一个目标国家/地区')
      return
    }
    setGenerationType('label')
    navigate('/ai-label/generate/product')
  }

  return (
    <div className="page generate-page">
      <h1 className="page-title">产品信息</h1>
      <p className="page-desc">标签生成 · 第 1 步 / 共 5 步</p>

      <section className="form-section">
        <h3>销售平台</h3>
        <PlatformSelector
          multiple
          values={platforms}
          onChange={() => {}}
          onMultiChange={setPlatforms}
        />
        {platforms.length > 0 && (
          <p className="hint">
            已选 {platforms.length} 个平台：
            {platforms.map((id) => PLATFORM_MAP[id]?.name).join('、')}
          </p>
        )}
      </section>

      <section className="form-section">
        <h3>目标国家/地区</h3>
        <Alert
          type="info"
          showIcon
          title="国家根据平台选择自动推荐"
          description={
            platforms.length > 0
              ? `已根据所选平台自动勾选 ${countries.length} 个国家/地区，您可手动增删。`
              : '请先选择销售平台，系统将自动推荐并勾选对应国家。'
          }
          style={{ marginBottom: 16 }}
        />
        <CountrySelector
          value={countries}
          recommended={recommendedCountries}
          onChange={setCountries}
        />
      </section>

      <div className="page-actions">
        <Button type="primary" size="large" onClick={handleNext}>
          下一步：填写产品信息
        </Button>
      </div>
    </div>
  )
}
