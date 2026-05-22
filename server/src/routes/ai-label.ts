import { Router } from 'express'

export const aiLabelRouter = Router()

function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms))
}

/** POST /api/ai-label/ai/recommend-regulations */
aiLabelRouter.post('/ai/recommend-regulations', async (req, res) => {
  await delay(600)
  const product = req.body?.product ?? {}
  const regs = [
    'Regulation (EU) 2023/988 (GPSR)',
    'Regulation (EC) No 1907/2006 (REACH)',
  ]
  if (product.is_electrical ?? product.isElectrical) {
    regs.push(
      'Directive 2014/30/EU (EMC)',
      'Directive 2011/65/EU (RoHS)',
      'Directive 2012/19/EU (WEEE)',
    )
  }
  if (product.wireless_type && product.wireless_type !== 'none') {
    regs.push('Directive 2014/53/EU (RED)')
  }
  if (product.has_battery ?? product.hasBattery) {
    regs.push('Regulation (EU) 2023/1542 (Batteries)')
  }

  res.json({
    risk_level: 'medium',
    recommended_regulations: regs,
    required_icons: ['CE', 'WEEE crossed-out wheeled bin', 'Battery recycling'],
    warnings: [
      'Keep away from children under 3 years old.',
      'Do not expose the product to fire or high temperature.',
      'Dispose of batteries according to local regulations.',
    ],
    missing_fields: [],
    need_human_review: false,
    declaration_text: [
      product.ean ? `01 EAN: ${product.ean}` : '01 EAN:',
      '',
      'Product complies with the following EU directives/regulations:',
      ...regs.map((r) => `• ${r}`),
    ].join('\n'),
  })
})

/** POST /api/ai-label/generate/single */
aiLabelRouter.post('/generate/single', async (req, res) => {
  await delay(800)
  const taskId = `T${Date.now()}`
  res.json({
    task_id: taskId,
    status: 'success',
    label_pdf_url: `/api/ai-label/files/${taskId}/label.pdf`,
    doc_pdf_url: `/api/ai-label/files/${taskId}/doc.pdf`,
    qr_url: `/api/ai-label/files/${taskId}/qr.png`,
    public_doc_url: `/public/compliance-doc/DOC-${taskId}`,
  })
})

/** POST /api/ai-label/import/excel */
aiLabelRouter.post('/import/excel', async (_req, res) => {
  await delay(500)
  res.json({
    import_id: `IMP${Date.now()}`,
    total: 100,
    success: 96,
    error: 4,
    warnings: 12,
    error_rows: [
      { row: 5, field: 'product_category', message: '产品品类不在系统枚举中' },
      { row: 12, field: 'sku', message: 'SKU 重复' },
    ],
  })
})

/** GET /api/ai-label/history */
aiLabelRouter.get('/history', async (_req, res) => {
  res.json({
    list: [
      {
        id: 'T202605200001',
        type: 'single',
        platform: 'eMAG',
        product_name: 'Bluetooth Earbuds',
        product_count: 1,
        status: 'success',
        success_count: 1,
        failed_count: 0,
        created_at: '2026-05-20 14:32:00',
      },
      {
        id: 'T202605180002',
        type: 'batch',
        platform: 'Temu',
        product_name: '批量任务-48SKU',
        product_count: 48,
        status: 'partial',
        success_count: 45,
        failed_count: 3,
        created_at: '2026-05-18 09:15:00',
      },
    ],
  })
})

/** GET /api/ai-label/quota */
aiLabelRouter.get('/quota', (_req, res) => {
  res.json({ remaining: 10, monthly_limit: 10, plan: 'free' })
})
