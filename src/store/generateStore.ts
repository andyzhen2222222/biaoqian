import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type {
  GenerateWizardState,
  GenerationType,
  PlatformId,
  CountryCode,
  PlatformSlotConfig,
  PlatformGlobalConfig,
} from '../types'
import { PACKAGING_SHORTCUTS, slotKey } from '../constants/packaging'
import { buildPlatformSlots } from '../utils/platformSlots'
import { getMergedRecommendedCountries } from '../constants/platformCountries'

interface GenerateStore extends GenerateWizardState {
  setPlatforms: (platforms: PlatformId[]) => void
  togglePlatform: (id: PlatformId) => void
  setCountries: (countries: CountryCode[]) => void
  toggleCountry: (code: CountryCode) => void
  setGenerationType: (type: GenerationType) => void
  syncPlatformSlots: () => void
  updatePlatformSlot: (key: string, partial: Partial<PlatformSlotConfig>) => void
  applyPackagingShortcut: (shortcutId: string) => void
  updatePlatformGlobal: (
    platformId: PlatformId,
    partial: Partial<PlatformGlobalConfig>,
  ) => void
  setActivePlatformTab: (id: PlatformId) => void
  updateProduct: (partial: Partial<GenerateWizardState['product']>) => void
  setManufacturerId: (id: number) => void
  setEuRepId: (id: number) => void
  setRecommendation: (rec: GenerateWizardState['recommendation']) => void
  setDisclaimerAccepted: (accepted: boolean) => void
  reset: () => void
}

const initialState: GenerateWizardState = {
  platforms: [],
  countries: [],
  generationType: 'label',
  platformSlots: {},
  platformGlobals: {},
  disclaimerAccepted: false,
}

export const useGenerateStore = create<GenerateStore>()(
  persist(
    (set, get) => ({
      ...initialState,
      setPlatforms: (platforms) => {
        const countries =
          platforms.length > 0 ? getMergedRecommendedCountries(platforms) : []
        set({ platforms, countries })
        get().syncPlatformSlots()
        if (platforms.length && !get().activePlatformTab) {
          set({ activePlatformTab: platforms[0] })
        }
      },
      togglePlatform: (id) => {
        const cur = get().platforms
        const platforms = cur.includes(id) ? cur.filter((p) => p !== id) : [...cur, id]
        get().setPlatforms(platforms)
      },
      setCountries: (countries) => {
        set({ countries })
        get().syncPlatformSlots()
      },
      toggleCountry: (code) => {
        const cur = get().countries
        const countries = cur.includes(code)
          ? cur.filter((c) => c !== code)
          : [...cur, code]
        set({ countries })
        get().syncPlatformSlots()
      },
      setGenerationType: (generationType) => set({ generationType }),
      syncPlatformSlots: () => {
        const { platforms, countries, platformSlots } = get()
        set({
          platformSlots: buildPlatformSlots(platforms, countries, platformSlots),
        })
      },
      updatePlatformSlot: (key, partial) =>
        set((s) => ({
          platformSlots: {
            ...s.platformSlots,
            [key]: { ...s.platformSlots[key], ...partial },
          },
        })),
      applyPackagingShortcut: (shortcutId) => {
        const shortcut = PACKAGING_SHORTCUTS.find((s) => s.id === shortcutId)
        if (!shortcut) return
        const { platforms, countries, platformSlots } = get()
        const next = { ...platformSlots }
        for (const platformId of platforms) {
          for (const countryCode of countries) {
            const key = slotKey(platformId, countryCode)
            const countryOverride = shortcut.byCountry?.[countryCode]
            const value = countryOverride?.value ?? shortcut.material
            const tag = countryOverride?.tag ?? value
            next[key] = {
              ...(next[key] ?? { platformId, countryCode }),
              platformId,
              countryCode,
              packagingMaterial: value,
              packagingTag: tag,
            }
          }
        }
        set({ platformSlots: next })
      },
      updatePlatformGlobal: (platformId, partial) =>
        set((s) => ({
          platformGlobals: {
            ...s.platformGlobals,
            [platformId]: {
              platformId,
              ...s.platformGlobals[platformId],
              ...partial,
            },
          },
        })),
      setActivePlatformTab: (activePlatformTab) => set({ activePlatformTab }),
      updateProduct: (partial) =>
        set((s) => ({
          product: { ...(s.product ?? getDefaultProduct()), ...partial },
        })),
      setManufacturerId: (manufacturerId) => set({ manufacturerId }),
      setEuRepId: (euRepId) => set({ euRepId }),
      setRecommendation: (recommendation) => set({ recommendation }),
      setDisclaimerAccepted: (disclaimerAccepted) => set({ disclaimerAccepted }),
      reset: () => set(initialState),
    }),
    { name: 'nezha-generate-wizard-v2' },
  ),
)

function getDefaultProduct() {
  return {
    sku: '',
    nameCn: '',
    nameEn: '',
    categoryId: 'electronics_battery',
    subcategoryIds: ['wireless_comm'],
    materials: '',
    usage: '',
    isElectrical: true,
    hasBattery: true,
    wirelessType: 'bluetooth' as const,
    batchNo: `LB${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-01`,
    originCountry: 'China',
  }
}
