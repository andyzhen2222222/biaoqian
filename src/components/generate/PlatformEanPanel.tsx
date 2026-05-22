import { useState } from 'react'
import { Upload, Input, Tabs } from 'antd'
import { InboxOutlined } from '@ant-design/icons'
import { useGenerateStore } from '../../store/generateStore'
import { PLATFORM_MAP } from '../../constants/platforms'
import { EAN_UPLOAD_HINT } from '../../constants/platformExtras'
import { getPlatformRule } from '../../constants/platformRules'
import type { PlatformId } from '../../types'

const { Dragger } = Upload
const { TextArea } = Input

/** 按平台配置 EAN：左侧平台 Tab + 上传/手动输入 */
export function PlatformEanPanel() {
  const { platforms, platformGlobals, updatePlatformGlobal, setActivePlatformTab, activePlatformTab } =
    useGenerateStore()

  const active = activePlatformTab ?? platforms[0]
  const [eanInput, setEanInput] = useState<Record<string, string>>({})

  if (platforms.length === 0) {
    return <div className="shortcut-panel empty-hint">请先选择至少一个销售平台</div>
  }

  const tabItems = platforms.map((id) => ({
    key: id,
    label: PLATFORM_MAP[id]?.name ?? id,
  }))

  const global = active ? platformGlobals[active] : undefined

  return (
    <div className="shortcut-panel ean-panel">
      <div className="shortcut-panel__head">
        <h3>EAN 文件上传 <span className="required-badge">必填</span></h3>
        <p className="hint">每个平台须上传 EAN 条形码 PDF 或手动填写（Shein 等平台仅允许 1 个）</p>
      </div>

      <Tabs
        activeKey={active}
        items={tabItems}
        onChange={(k) => setActivePlatformTab(k as PlatformId)}
        className="platform-tabs"
      />

      {active && getPlatformRule(active).eanRequired && (
        <div className="ean-panel__grid">
          <div className="ean-panel__upload">
            <div className="ean-panel__method-title">方式一：文件上传 EAN</div>
            <Dragger
              maxCount={1}
              accept=".pdf"
              beforeUpload={() => false}
              onChange={(info) => {
                const file = info.file
                updatePlatformGlobal(active, {
                  eanPdfName: file.name,
                })
              }}
            >
              <p className="ant-upload-drag-icon">
                <InboxOutlined />
              </p>
              <p className="ant-upload-text">上传 EAN 条形码 PDF</p>
              <p className="ant-upload-hint">点击或拖拽 PDF 文件到此处</p>
              <p className="ant-upload-hint muted">{EAN_UPLOAD_HINT}</p>
            </Dragger>
            {global?.eanPdfName && (
              <p className="hint">已选文件：{global.eanPdfName}</p>
            )}
          </div>

          <div className="ean-panel__manual">
            <div className="ean-panel__method-title">方式二：手动输入 EAN</div>
            <TextArea
              rows={6}
              placeholder="点击此处手动输入产品 EAN（只允许填写 1 个）：&#10;例如：1234567890123"
              value={eanInput[active] ?? global?.ean ?? ''}
              onChange={(e) => {
                const v = e.target.value.replace(/\D/g, '').slice(0, 13)
                setEanInput((prev) => ({ ...prev, [active]: v }))
                updatePlatformGlobal(active, { ean: v })
              }}
            />
            <p className="ean-panel__counter">
              已输入 {(eanInput[active] ?? global?.ean ?? '').length > 0 ? 1 : 0}/1 个
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
