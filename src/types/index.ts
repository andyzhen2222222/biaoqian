export type PlatformId =
  | 'temu'
  | 'emag'
  | 'allegro'
  | 'kaufland'
  | 'cdiscount'
  | 'tiktok'
  | 'aliexpress'
  | 'shein'
  | 'ebay'
  | 'bol'
  | 'otto'
  | 'zalando'

export type GenerationType = 'label' | 'batch'

export type CountryCode =
  | 'GB'
  | 'FR'
  | 'PL'
  | 'SE'
  | 'RO'
  | 'ES'
  | 'NL'
  | 'FI'
  | 'BG'
  | 'IE'
  | 'PT'
  | 'DK'
  | 'CZ'
  | 'DE'
  | 'IT'
  | 'NO'
  | 'HU'
  | 'GR'
  | 'TR'

export interface Platform {
  id: PlatformId
  name: string
  nameEn: string
  mvp: boolean
  priority: 'high' | 'medium' | 'low'
  points?: number
}

export interface Country {
  code: CountryCode
  name: string
  flag: string
}

export interface ProductForm {
  sku: string
  nameCn: string
  nameEn: string
  ean?: string
  brand?: string
  categoryId: string
  /** 子类 ID，至少 1 个、最多 3 个 */
  subcategoryIds?: string[]
  materials: string
  usage: string
  /** 警示/注意事项 */
  warningsNote?: string
  targetAudience?: string
  isElectrical: boolean
  hasBattery: boolean
  wirelessType: 'none' | 'bluetooth' | 'wifi' | 'cellular' | 'nfc'
  voltageInput?: string
  voltageOutput?: string
  power?: string
  packagingMaterial?: string
  batchNo: string
  originCountry: string
  imageUrl?: string
}

export interface RegulationRecommendation {
  riskLevel: 'low' | 'medium' | 'high'
  regulations: string[]
  standards: string[]
  icons: string[]
  warnings: string[]
  missingFields: string[]
  needHumanReview: boolean
  declarationText: string
}

export interface Manufacturer {
  id: number
  name: string
  nameEn: string
  country: string
  addressEn: string
  email: string
  phone?: string
  isDefault?: boolean
}

export interface EuRepresentative {
  id: number
  name: string
  nameEn: string
  address: string
  country: string
  email: string
  phone?: string
  isDefault?: boolean
}

export interface GenerationTask {
  id: string
  type: GenerationType
  platform: string
  productName: string
  productCount: number
  status: 'processing' | 'success' | 'failed' | 'partial'
  successCount: number
  failedCount: number
  createdAt: string
  downloadUrl?: string
}

/** 平台×国家 维度配置 */
export interface PlatformSlotConfig {
  platformId: PlatformId
  countryCode: CountryCode
  packagingMaterial?: string
  packagingTag?: string
  ean?: string
  eanPdfName?: string
  labelWidthMm?: number
  labelHeightMm?: number
  /** 平台级扩展字段 */
  extras?: Record<string, string>
}

/** 各平台全局扩展（与国家无关） */
export interface PlatformGlobalConfig {
  platformId: PlatformId
  ean?: string
  eanPdfName?: string
  labelWidthMm?: number
  labelHeightMm?: number
  extras?: Record<string, string>
}

export interface GenerateWizardState {
  platforms: PlatformId[]
  countries: CountryCode[]
  generationType: GenerationType
  platformSlots: Record<string, PlatformSlotConfig>
  platformGlobals: Partial<Record<PlatformId, PlatformGlobalConfig>>
  activePlatformTab?: PlatformId
  product?: ProductForm
  manufacturerId?: number
  euRepId?: number
  recommendation?: RegulationRecommendation
  disclaimerAccepted: boolean
}
