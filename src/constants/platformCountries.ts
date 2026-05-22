import type { CountryCode, PlatformId } from '../types'
import { COUNTRIES } from './countries'

const ALL_CODES = COUNTRIES.map((c) => c.code)

/** 各平台推荐销售国家（选择平台后自动勾选） */
export const PLATFORM_RECOMMENDED_COUNTRIES: Record<PlatformId, CountryCode[]> = {
  temu: [...ALL_CODES],
  emag: ['RO', 'PL', 'HU', 'BG', 'DE', 'FR', 'IT', 'ES', 'NL', 'CZ'],
  allegro: ['PL', 'CZ', 'DE', 'HU', 'RO', 'BG'],
  kaufland: ['DE', 'CZ', 'PL', 'HU'],
  cdiscount: ['FR', 'ES', 'IT', 'DE', 'PT'],
  tiktok: ['GB', 'FR', 'DE', 'IT', 'ES', 'PL', 'NL', 'SE', 'IE'],
  aliexpress: ['GB', 'FR', 'DE', 'IT', 'ES', 'PL', 'NL', 'PT', 'GR'],
  shein: ['GB', 'FR', 'DE', 'IT', 'ES', 'PL', 'NL', 'PT', 'SE'],
  ebay: ['GB', 'FR', 'DE', 'IT', 'ES', 'PL', 'NL', 'IE', 'PT'],
  bol: ['NL'],
  otto: ['DE'],
  zalando: ['DE', 'FR', 'IT', 'ES', 'NL', 'PL', 'SE'],
}

export function getPlatformRecommendedCountries(platformId: PlatformId): CountryCode[] {
  return PLATFORM_RECOMMENDED_COUNTRIES[platformId] ?? []
}

export function getPlatformRecommendCount(platformId: PlatformId): number {
  return getPlatformRecommendedCountries(platformId).length
}

/** 多平台并集：自动推荐国家 */
export function getMergedRecommendedCountries(platformIds: PlatformId[]): CountryCode[] {
  const set = new Set<CountryCode>()
  for (const id of platformIds) {
    for (const code of getPlatformRecommendedCountries(id)) {
      set.add(code)
    }
  }
  return ALL_CODES.filter((c) => set.has(c))
}
