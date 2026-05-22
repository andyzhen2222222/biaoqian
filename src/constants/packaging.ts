import type { CountryCode, PlatformId } from '../types'
import {
  getPlatformPackagingOptionLabels,
  platformRequiresPackaging,
} from './platformRules'

export interface PackagingShortcut {
  id: string
  label: string
  /** 默认材质值 */
  material: string
  /** 按国家覆盖的标签/细分值 */
  byCountry?: Partial<Record<CountryCode, { value: string; tag: string }>>
}

export const PACKAGING_SHORTCUTS: PackagingShortcut[] = [
  {
    id: 'paper',
    label: '一键纸质包装',
    material: '纸质',
    byCountry: {
      FR: { value: '纸质', tag: '纸质' },
      DE: { value: 'Papier', tag: 'Papier' },
    },
  },
  {
    id: 'plastic',
    label: '一键塑料包装',
    material: '塑料',
    byCountry: {
      FR: { value: '塑料', tag: '塑料' },
      ES: { value: '塑料容器/开关 Recicla/Amarillo-Plastico', tag: 'Recicla/Amarillo-Plastico' },
      IT: { value: '塑料袋 PE7', tag: 'PE7' },
    },
  },
  {
    id: 'paper-plastic',
    label: '一键纸塑包装',
    material: '纸塑复合',
    byCountry: {
      FR: { value: '纸塑复合', tag: '纸塑' },
    },
  },
  {
    id: 'composite',
    label: '一键复合包装',
    material: '复合材质',
  },
  {
    id: 'foam',
    label: '一键泡沫包装',
    material: '泡沫包装',
  },
]

/** 各平台×国家可选包装材质 */
export function getPackagingOptions(
  platformId: PlatformId,
  countryCode: CountryCode,
): { value: string; label: string }[] {
  const platformLabels = getPlatformPackagingOptionLabels(platformId)
  const base = platformLabels.map((label) => ({ value: label, label }))
  if (!platformRequiresPackaging(platformId)) {
    return base
  }
  const legacy = [
    { value: '纸质', label: '纸质' },
    { value: '塑料', label: '塑料' },
    { value: '纸塑复合', label: '纸塑复合' },
    { value: '复合材质', label: '复合材质' },
    { value: '玻璃', label: '玻璃' },
    { value: '金属', label: '金属' },
  ]
  const merged = [...base]
  for (const item of legacy) {
    if (!merged.some((m) => m.value === item.value)) merged.push(item)
  }
  if (countryCode === 'ES') {
    return [
      ...merged,
      {
        value: '塑料容器/开关 Recicla/Amarillo-Plastico',
        label: '塑料容器/开关 Recicla/Amarillo-Plastico',
      },
    ]
  }
  if (countryCode === 'IT') {
    return [...merged, { value: '塑料袋 PE7', label: '塑料袋 PE7' }]
  }
  return merged
}

export function slotKey(platformId: PlatformId, countryCode: CountryCode) {
  return `${platformId}__${countryCode}`
}
