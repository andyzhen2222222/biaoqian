import type { PlatformId } from '../types'

export type PlatformExtraFieldType = 'text' | 'select' | 'textarea' | 'number'

export interface PlatformExtraFieldDef {
  key: string
  label: string
  type: PlatformExtraFieldType
  required?: boolean
  placeholder?: string
  options?: { value: string; label: string }[]
  hint?: string
}

/** 各平台需额外填写的字段（除 EAN、包装外） */
export const PLATFORM_EXTRA_FIELDS: Partial<Record<PlatformId, PlatformExtraFieldDef[]>> = {
  temu: [
    {
      key: 'temuSkuId',
      label: 'Temu SKU ID',
      type: 'text',
      placeholder: '平台 SKU',
    },
    {
      key: 'goodsId',
      label: 'Goods ID',
      type: 'text',
    },
  ],
  emag: [
    {
      key: 'emagCategory',
      label: 'eMAG 类目代码',
      type: 'text',
      required: true,
      placeholder: '如：Electronics > Audio',
    },
    {
      key: 'pnk',
      label: 'PNK 编号',
      type: 'text',
    },
  ],
  allegro: [
    {
      key: 'allegroOfferId',
      label: 'Allegro Offer ID',
      type: 'text',
    },
  ],
  cdiscount: [
    {
      key: 'cdiscountEanType',
      label: 'EAN 类型',
      type: 'select',
      options: [
        { value: 'standard', label: '标准 EAN-13' },
        { value: 'internal', label: '内部编码' },
      ],
    },
  ],
  kaufland: [
    {
      key: 'kauflandUnit',
      label: '销售单位',
      type: 'select',
      options: [
        { value: 'piece', label: '件' },
        { value: 'set', label: '套' },
      ],
    },
  ],
}

export const EAN_UPLOAD_HINT =
  '要求：PDF 格式，尺寸 70×20mm (±2mm)，最大 5MB'
