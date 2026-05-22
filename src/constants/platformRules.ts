import type { PlatformId } from '../types'

/** 代表人类型（制造商 + 各区域授权代表） */
export type RepresentativeType = 'manufacturer' | 'uk' | 'turkey' | 'eu'

export interface PlatformRule {
  id: PlatformId
  /** 是否需按国家选择包装材料 */
  requiresPackagingPerCountry: boolean
  /** 包装材料选项（仅 requiresPackagingPerCountry 时有效） */
  packagingOptions?: string[]
  /** EAN 是否必填（上传 PDF 或手动） */
  eanRequired: boolean
  /** 该平台需要的代表人类型（不含 manufacturer，制造商始终必填） */
  representatives: RepresentativeType[]
  /** 特殊信息或语言要求说明 */
  specialNotes?: string
}

export const REPRESENTATIVE_LABELS: Record<RepresentativeType, string> = {
  manufacturer: '制造商（名称、地址、邮箱）',
  uk: '英国代表',
  turkey: '土耳其代表',
  eu: '欧盟代表',
}

/** 各平台填写规则（对齐 Singulabel 实测归纳） */
export const PLATFORM_RULES: Record<PlatformId, PlatformRule> = {
  temu: {
    id: 'temu',
    requiresPackagingPerCountry: true,
    packagingOptions: ['纸质包装', '塑料包装', '泡沫包装', '复合包装'],
    eanRequired: true,
    representatives: ['manufacturer', 'uk', 'turkey', 'eu'],
    specialNotes: '无特殊语言要求；多国销售时每国包装材料需分别选择。',
  },
  emag: {
    id: 'emag',
    requiresPackagingPerCountry: false,
    eanRequired: true,
    representatives: ['manufacturer', 'uk', 'turkey', 'eu'],
    specialNotes:
      '须选择罗马尼亚语、匈牙利语、保加利亚语；产品照片必填；签名/盖章选填。',
  },
  allegro: {
    id: 'allegro',
    requiresPackagingPerCountry: false,
    eanRequired: true,
    representatives: ['manufacturer', 'uk', 'eu'],
  },
  kaufland: {
    id: 'kaufland',
    requiresPackagingPerCountry: false,
    eanRequired: true,
    representatives: ['manufacturer', 'eu'],
  },
  aliexpress: {
    id: 'aliexpress',
    requiresPackagingPerCountry: true,
    eanRequired: true,
    representatives: ['manufacturer', 'uk', 'turkey', 'eu'],
  },
  tiktok: {
    id: 'tiktok',
    requiresPackagingPerCountry: true,
    eanRequired: true,
    representatives: ['manufacturer', 'uk', 'eu'],
  },
  cdiscount: {
    id: 'cdiscount',
    requiresPackagingPerCountry: true,
    eanRequired: true,
    representatives: ['manufacturer', 'eu'],
  },
  shein: {
    id: 'shein',
    requiresPackagingPerCountry: true,
    eanRequired: true,
    representatives: ['manufacturer', 'uk', 'turkey', 'eu'],
    specialNotes: 'EAN 仅允许填写 1 个（上传或手动）。',
  },
  zalando: {
    id: 'zalando',
    requiresPackagingPerCountry: true,
    eanRequired: true,
    representatives: ['manufacturer', 'eu'],
  },
  ebay: {
    id: 'ebay',
    requiresPackagingPerCountry: true,
    eanRequired: true,
    representatives: ['manufacturer', 'uk', 'eu'],
  },
  bol: {
    id: 'bol',
    requiresPackagingPerCountry: false,
    eanRequired: true,
    representatives: ['manufacturer', 'eu'],
  },
  otto: {
    id: 'otto',
    requiresPackagingPerCountry: false,
    eanRequired: true,
    representatives: ['manufacturer', 'eu'],
  },
}

export function getPlatformRule(platformId: PlatformId): PlatformRule {
  return PLATFORM_RULES[platformId]
}

export function platformRequiresPackaging(platformId: PlatformId): boolean {
  return PLATFORM_RULES[platformId].requiresPackagingPerCountry
}

/** 已选平台中需要配置包装的平台 */
export function filterPackagingPlatforms(platformIds: PlatformId[]): PlatformId[] {
  return platformIds.filter(platformRequiresPackaging)
}

/** 合并已选平台所需的代表人类型（去重，制造商排首） */
export function getMergedRepresentatives(platformIds: PlatformId[]): RepresentativeType[] {
  const order: RepresentativeType[] = ['manufacturer', 'uk', 'turkey', 'eu']
  const set = new Set<RepresentativeType>()
  for (const id of platformIds) {
    for (const r of PLATFORM_RULES[id].representatives) {
      set.add(r)
    }
  }
  return order.filter((r) => set.has(r))
}

export function getPlatformPackagingOptionLabels(platformId: PlatformId): string[] {
  return (
    PLATFORM_RULES[platformId].packagingOptions ?? [
      '纸质包装',
      '塑料包装',
      '纸塑包装',
      '复合包装',
    ]
  )
}
