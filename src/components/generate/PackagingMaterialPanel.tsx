import { Select, Tag } from 'antd'
import { useState } from 'react'
import { ShortcutButtonBar } from './ShortcutButtonBar'
import { useGenerateStore } from '../../store/generateStore'
import { PLATFORM_MAP } from '../../constants/platforms'
import { COUNTRIES } from '../../constants/countries'
import { getPackagingOptions, slotKey } from '../../constants/packaging'
import { filterPackagingPlatforms } from '../../constants/platformRules'
import { listPlatformSlots } from '../../utils/platformSlots'

/** 产品包装材料：快捷栏 + 平台×国家卡片 */
export function PackagingMaterialPanel() {
  const {
    platforms,
    countries,
    platformSlots,
    applyPackagingShortcut,
    updatePlatformSlot,
  } = useGenerateStore()
  const [activeShortcut, setActiveShortcut] = useState<string>()

  const packagingPlatforms = filterPackagingPlatforms(platforms)
  const slots = listPlatformSlots(packagingPlatforms, countries, platformSlots)
  const skipPlatforms = platforms.filter((p) => !packagingPlatforms.includes(p))

  if (platforms.length === 0 || countries.length === 0) {
    return (
      <div className="shortcut-panel empty-hint">
        请先选择销售平台与目标国家，再配置包装材料
      </div>
    )
  }

  const handleShortcut = (id: string) => {
    setActiveShortcut(id)
    applyPackagingShortcut(id)
  }

  if (packagingPlatforms.length === 0) {
    return (
      <div className="shortcut-panel empty-hint">
        当前所选平台（{skipPlatforms.map((p) => PLATFORM_MAP[p]?.name).join('、')}）无需配置包装材料
      </div>
    )
  }

  return (
    <div className="shortcut-panel">
      <div className="shortcut-panel__head">
        <h3>产品包装材料</h3>
        <p className="hint">
          Temu、AliExpress 等平台需为每个国家选择包装（纸质/塑料/泡沫/复合等）
          {skipPlatforms.length > 0 &&
            `；${skipPlatforms.map((p) => PLATFORM_MAP[p]?.name).join('、')} 无需此项`}
        </p>
      </div>
      <div className="shortcut-panel__body">
        <ShortcutButtonBar activeId={activeShortcut} onSelect={handleShortcut} />
        <div className="shortcut-panel__cards">
          {slots.map((slot) => {
            const key = slotKey(slot.platformId, slot.countryCode)
            const country = COUNTRIES.find((c) => c.code === slot.countryCode)
            const options = getPackagingOptions(slot.platformId, slot.countryCode)
            return (
              <div key={key} className="platform-slot-card">
                <div className="platform-slot-card__title">
                  {PLATFORM_MAP[slot.platformId]?.name} - {country?.name}
                </div>
                <Select
                  style={{ width: '100%' }}
                  placeholder="选择包装材料"
                  value={slot.packagingMaterial || undefined}
                  options={options}
                  onChange={(value) => {
                    const opt = options.find((o) => o.value === value)
                    updatePlatformSlot(key, {
                      packagingMaterial: value,
                      packagingTag: opt?.label ?? value,
                    })
                  }}
                />
                {slot.packagingTag && (
                  <Tag color="orange" className="platform-slot-card__tag">
                    {slot.packagingTag}
                  </Tag>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
