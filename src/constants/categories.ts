export interface ProductSubcategory {
  id: string
  label: string
}

export interface ProductCategory {
  id: string
  label: string
  subcategories: ProductSubcategory[]
  /** 类别说明 / 重要提示 */
  hint?: string
  /** 是否高风险（需人工复核） */
  highRisk?: boolean
}

/** 产品类别及子类（至少 1 个、最多 3 个，对齐 Singulabel） */
export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'general_life',
    label: '常规生活',
    hint: '适用于日常家居或杂货类产品',
    subcategories: [
      { id: 'general_consumer', label: '一般消费品/非食品' },
      { id: 'chemical_cleaning', label: '化学产品/清洁用品' },
      { id: 'packaging_disposable', label: '包装/一次性制品' },
    ],
  },
  {
    id: 'electronics_battery',
    label: '电子产品（有电池）',
    hint: '含电池产品需标识电池回收信息',
    subcategories: [
      { id: 'wireless_comm', label: '无线通信设备' },
      { id: 'battery_device', label: '含电池设备' },
      { id: 'rechargeable', label: '可充电设备' },
      { id: 'high_power', label: '高功率设备' },
    ],
  },
  {
    id: 'textile',
    label: '纺织服饰',
    hint: '关注纤维成分标识',
    subcategories: [
      { id: 'textile_general', label: '纺织品' },
      { id: 'skin_contact', label: '直接接触皮肤' },
      { id: 'children_clothing', label: '儿童服装' },
      { id: 'functional_apparel', label: '功能性服装' },
    ],
  },
  {
    id: 'cosmetics',
    label: '化妆护理',
    hint: '化妆品需标注 PAO（开封后使用期限）',
    subcategories: [
      { id: 'chemical_formula', label: '含化学配方' },
      { id: 'spray_product', label: '喷雾型产品' },
      { id: 'pao_period', label: '开封后使用期限' },
    ],
  },
  {
    id: 'baby_child',
    label: '母婴/儿童',
    hint: '涉及儿童安全标准，需警示语',
    highRisk: true,
    subcategories: [
      { id: 'children_product', label: '儿童用产品' },
      { id: 'mouth_contact', label: '可入口产品' },
      { id: 'children_electronics', label: '儿童电子产品' },
      { id: 'children_tableware', label: '儿童餐具' },
    ],
  },
  {
    id: 'food_contact',
    label: '食品接触',
    hint: '符合食品接触材料法规要求',
    highRisk: true,
    subcategories: [
      { id: 'food_utensil', label: '食品器具/容器' },
      { id: 'high_heat', label: '可高温使用' },
      { id: 'long_contact', label: '长期接触' },
      { id: 'plastic_food_pack', label: '塑料包装' },
    ],
  },
  {
    id: 'industrial_machinery',
    label: '工业/机械设备',
    hint: '需符合机械指令和安全防护标准',
    highRisk: true,
    subcategories: [
      { id: 'machinery', label: '机器设备' },
      { id: 'protective_equipment', label: '防护装备' },
      { id: 'high_risk_equipment', label: '高风险设备' },
    ],
  },
  {
    id: 'building_home',
    label: '建筑与家装',
    hint: '需符合建筑产品法规（CPR）',
    subcategories: [
      { id: 'building_material', label: '建筑材料' },
      { id: 'structural', label: '结构应用' },
      { id: 'long_term_install', label: '长期安装' },
    ],
  },
  {
    id: 'medical_health',
    label: '医疗健康',
    hint: '涉及 MDR/IVDR CE 认证，必须分类准确',
    highRisk: true,
    subcategories: [
      { id: 'md_class_i', label: 'I 类医疗器械' },
      { id: 'measuring_class_i', label: 'I 类测量器械' },
      { id: 'md_class_iia_iib_iii', label: 'IIa/IIb/III 类' },
      { id: 'electronic_medical', label: '电子医疗设备' },
      { id: 'ivd', label: '体外诊断设备' },
    ],
  },
]

export const PRODUCT_CATEGORY_MAP = Object.fromEntries(
  PRODUCT_CATEGORIES.map((c) => [c.id, c]),
) as Record<string, ProductCategory>

export const MIN_SUBCATEGORIES = 1
export const MAX_SUBCATEGORIES = 3

/** 通用产品字段说明（所有平台） */
export const COMMON_PRODUCT_FIELDS = [
  '产品名称',
  '型号/代码',
  '主要材料',
  '用途/使用场景',
  '警示/注意事项',
  'EAN 条码',
  '制造商信息及相应代表人信息',
] as const

export function isHighRiskCategory(categoryId: string): boolean {
  return PRODUCT_CATEGORY_MAP[categoryId]?.highRisk === true
}

export const DISCLAIMER_TEXT = `本工具基于公开可查询法规、标准信息及用户输入资料进行智能推理和文档生成，仅作为合规资料准备的辅助工具，不构成法律意见、认证结论或检测报告。用户应根据实际产品、测试报告、目标市场和平台要求进行最终确认，并对所使用的标签和声明内容承担责任。`
