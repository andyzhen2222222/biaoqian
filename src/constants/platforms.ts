import type { Platform } from '../types'

export const PLATFORMS: Platform[] = [
  { id: 'temu', name: 'Temu', nameEn: 'Temu', mvp: true, priority: 'high', points: 20 },
  { id: 'emag', name: 'eMAG', nameEn: 'eMAG', mvp: true, priority: 'high' },
  { id: 'allegro', name: 'Allegro', nameEn: 'Allegro', mvp: true, priority: 'high' },
  { id: 'kaufland', name: 'Kaufland', nameEn: 'Kaufland', mvp: true, priority: 'high' },
  { id: 'cdiscount', name: 'Cdiscount', nameEn: 'Cdiscount', mvp: true, priority: 'high' },
  { id: 'tiktok', name: 'TikTok Shop', nameEn: 'TikTok Shop EU', mvp: true, priority: 'high' },
  { id: 'aliexpress', name: 'AliExpress', nameEn: 'AliExpress', mvp: true, priority: 'medium' },
  { id: 'shein', name: 'Shein', nameEn: 'Shein', mvp: true, priority: 'medium' },
  { id: 'ebay', name: 'eBay', nameEn: 'eBay', mvp: true, priority: 'medium' },
  { id: 'bol', name: 'Bol', nameEn: 'Bol', mvp: true, priority: 'medium' },
  { id: 'otto', name: 'Otto', nameEn: 'Otto', mvp: true, priority: 'medium' },
  { id: 'zalando', name: 'Zalando', nameEn: 'Zalando', mvp: true, priority: 'medium' },
]

export const PLATFORM_MAP = Object.fromEntries(
  PLATFORMS.map((p) => [p.id, p]),
) as Record<string, Platform>
