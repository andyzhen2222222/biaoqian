import type { PlatformId, CountryCode, PlatformSlotConfig } from '../types'
import { slotKey } from '../constants/packaging'

export function buildPlatformSlots(
  platforms: PlatformId[],
  countries: CountryCode[],
  existing: Record<string, PlatformSlotConfig> = {},
): Record<string, PlatformSlotConfig> {
  const next: Record<string, PlatformSlotConfig> = { ...existing }
  for (const platformId of platforms) {
    for (const countryCode of countries) {
      const key = slotKey(platformId, countryCode)
      if (!next[key]) {
        next[key] = {
          platformId,
          countryCode,
          packagingMaterial: '',
          packagingTag: '',
          ean: '',
        }
      }
    }
  }
  const validKeys = new Set(
    platforms.flatMap((p) => countries.map((c) => slotKey(p, c))),
  )
  for (const key of Object.keys(next)) {
    if (!validKeys.has(key)) delete next[key]
  }
  return next
}

export function listPlatformSlots(
  platforms: PlatformId[],
  countries: CountryCode[],
  slots: Record<string, PlatformSlotConfig>,
): PlatformSlotConfig[] {
  return platforms.flatMap((platformId) =>
    countries.map((countryCode) => {
      const key = slotKey(platformId, countryCode)
      return (
        slots[key] ?? {
          platformId,
          countryCode,
          packagingMaterial: '',
          packagingTag: '',
          ean: '',
        }
      )
    }),
  )
}
