import { Form, Input, Select, InputNumber, Row, Col } from 'antd'
import { useGenerateStore } from '../../store/generateStore'
import { PLATFORM_MAP } from '../../constants/platforms'
import { PLATFORM_EXTRA_FIELDS } from '../../constants/platformExtras'
/** 平台级额外信息（选中平台后各填一次） */
export function PlatformExtraFieldsPanel() {
  const { platforms, platformGlobals, updatePlatformGlobal } = useGenerateStore()

  const platformsWithExtras = platforms.filter(
    (id) => (PLATFORM_EXTRA_FIELDS[id]?.length ?? 0) > 0,
  )

  if (platformsWithExtras.length === 0) {
    return null
  }

  return (
    <div className="shortcut-panel platform-extras">
      <div className="shortcut-panel__head">
        <h3>平台专属信息</h3>
        <p className="hint">以下平台需要额外填写上架/合规字段，请分别完成</p>
      </div>

      {platformsWithExtras.map((platformId) => {
        const fields = PLATFORM_EXTRA_FIELDS[platformId] ?? []
        const global = platformGlobals[platformId]
        const extras = global?.extras ?? {}

        return (
          <div key={platformId} className="platform-extra-block">
            <h4 className="platform-extra-block__title">
              {PLATFORM_MAP[platformId]?.name} 专属信息
            </h4>
            <Form layout="vertical" size="middle">
              <Row gutter={16}>
                {fields.map((field) => (
                  <Col key={field.key} xs={24} sm={12}>
                    <Form.Item
                      label={field.label}
                      required={field.required}
                      help={field.hint}
                    >
                      {field.type === 'select' ? (
                        <Select
                          placeholder={field.placeholder}
                          options={field.options}
                          value={extras[field.key]}
                          onChange={(v) =>
                            updatePlatformGlobal(platformId, {
                              extras: { ...extras, [field.key]: v },
                            })
                          }
                        />
                      ) : field.type === 'number' ? (
                        <InputNumber
                          style={{ width: '100%' }}
                          placeholder={field.placeholder}
                          value={extras[field.key] ? Number(extras[field.key]) : undefined}
                          onChange={(v) =>
                            updatePlatformGlobal(platformId, {
                              extras: { ...extras, [field.key]: String(v ?? '') },
                            })
                          }
                        />
                      ) : (
                        <Input
                          placeholder={field.placeholder}
                          value={extras[field.key]}
                          onChange={(e) =>
                            updatePlatformGlobal(platformId, {
                              extras: { ...extras, [field.key]: e.target.value },
                            })
                          }
                        />
                      )}
                    </Form.Item>
                  </Col>
                ))}
                <Col xs={24} sm={12}>
                  <Form.Item label="标签尺寸 (mm)">
                    <div className="label-size-row">
                      <InputNumber
                        min={20}
                        max={120}
                        placeholder="宽"
                        value={global?.labelWidthMm}
                        onChange={(v) =>
                          updatePlatformGlobal(platformId, { labelWidthMm: v ?? undefined })
                        }
                      />
                      <span>×</span>
                      <InputNumber
                        min={15}
                        max={80}
                        placeholder="高"
                        value={global?.labelHeightMm}
                        onChange={(v) =>
                          updatePlatformGlobal(platformId, { labelHeightMm: v ?? undefined })
                        }
                      />
                    </div>
                  </Form.Item>
                </Col>
              </Row>
            </Form>
          </div>
        )
      })}
    </div>
  )
}
