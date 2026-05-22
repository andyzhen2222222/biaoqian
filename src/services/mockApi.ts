import type { ProductForm, RegulationRecommendation, GenerationTask } from '../types'
import { isHighRiskCategory } from '../constants/categories'
import {
  recommendRegulationsApi,
  generateSingleApi,
  fetchHistoryApi,
} from './api'

export async function recommendRegulations(
  product: ProductForm,
  platform: string,
  countries: string[],
): Promise<RegulationRecommendation> {
  try {
    const data = await recommendRegulationsApi({
      product: {
        ...product,
        is_electrical: product.isElectrical,
        has_battery: product.hasBattery,
        wireless_type: product.wirelessType,
      },
      platform,
      countries,
    })
    return {
      riskLevel: (data.risk_level as RegulationRecommendation['riskLevel']) || 'medium',
      regulations: data.recommended_regulations,
      standards: [],
      icons: data.required_icons,
      warnings: data.warnings,
      missingFields: data.missing_fields,
      needHumanReview: data.need_human_review,
      declarationText: data.declaration_text,
    }
  } catch {
    return recommendRegulationsLocal(product)
  }
}

export async function generateLabel(_taskId: string) {
  try {
    const data = await generateSingleApi({ task_id: _taskId })
    return {
      taskId: data.task_id,
      status: 'success' as const,
      labelPdfUrl: data.label_pdf_url,
      docPdfUrl: data.doc_pdf_url,
      qrUrl: data.qr_url,
      publicDocUrl: data.public_doc_url,
    }
  } catch {
    await delay(800)
    return {
      taskId: `T${Date.now()}`,
      status: 'success' as const,
      labelPdfUrl: '#',
      docPdfUrl: '#',
      qrUrl: '#',
      publicDocUrl: `/public/compliance-doc/DOC-${Date.now()}`,
    }
  }
}

export async function fetchHistory(): Promise<GenerationTask[]> {
  try {
    const { list } = await fetchHistoryApi()
    return list.map((item) => ({
      id: String(item.id),
      type: (item.type as GenerationTask['type']) || 'single',
      platform: String(item.platform),
      productName: String(item.product_name),
      productCount: Number(item.product_count),
      status: (item.status as GenerationTask['status']) || 'success',
      successCount: Number(item.success_count),
      failedCount: Number(item.failed_count),
      createdAt: String(item.created_at),
      downloadUrl: '#',
    }))
  } catch {
    return fetchHistoryLocal()
  }
}

function recommendRegulationsLocal(product: ProductForm): RegulationRecommendation {
  const regs = [
    'Regulation (EU) 2023/988 (GPSR)',
    'Regulation (EC) No 1907/2006 (REACH)',
  ]
  const standards: string[] = []
  const icons: string[] = []

  if (product.isElectrical) {
    regs.push(
      'Directive 2014/30/EU (EMC)',
      'Directive 2011/65/EU (RoHS)',
      'Directive 2012/19/EU (WEEE)',
    )
    standards.push('EN IEC 63000:2018', 'EN 55014-1:2017+A11:2020')
    icons.push('CE', 'WEEE crossed-out wheeled bin')
  }
  if (product.wirelessType !== 'none') regs.push('Directive 2014/53/EU (RED)')
  if (product.hasBattery) {
    regs.push('Regulation (EU) 2023/1542 (Batteries)')
    icons.push('Battery recycling symbol')
  }

  return {
    riskLevel: isHighRiskCategory(product.categoryId) ? 'high' : 'medium',
    regulations: regs,
    standards,
    icons,
    warnings: [
      'Keep away from children under 3 years old.',
      'Do not expose the product to fire or high temperature.',
    ],
    missingFields: [],
    needHumanReview: isHighRiskCategory(product.categoryId),
    declarationText: [
      '01 EAN:',
      '',
      'Product complies with the following EU directives/regulations:',
      ...regs.map((r) => `• ${r}`),
    ].join('\n'),
  }
}

function fetchHistoryLocal(): GenerationTask[] {
  return [
    {
      id: 'T202605200001',
      type: 'label',
      platform: 'eMAG',
      productName: 'Bluetooth Earbuds',
      productCount: 1,
      status: 'success',
      successCount: 1,
      failedCount: 0,
      createdAt: '2026-05-20 14:32:00',
      downloadUrl: '#',
    },
  ]
}

function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms))
}
