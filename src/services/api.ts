const API_BASE = '/api/ai-label'

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    ...options,
  })
  if (!res.ok) {
    const err = await res.text()
    throw new Error(err || `HTTP ${res.status}`)
  }
  return res.json() as Promise<T>
}

export interface RecommendResponse {
  risk_level: string
  recommended_regulations: string[]
  required_icons: string[]
  warnings: string[]
  missing_fields: string[]
  need_human_review: boolean
  declaration_text: string
}

export function recommendRegulationsApi(body: {
  product: Record<string, unknown>
  platform?: string
  countries?: string[]
}) {
  return request<RecommendResponse>('/ai/recommend-regulations', {
    method: 'POST',
    body: JSON.stringify(body),
  })
}

export function generateSingleApi(body: Record<string, unknown>) {
  return request<{
    task_id: string
    status: string
    label_pdf_url: string
    doc_pdf_url: string
    qr_url: string
    public_doc_url: string
  }>('/generate/single', { method: 'POST', body: JSON.stringify(body) })
}

export function fetchHistoryApi() {
  return request<{ list: Array<Record<string, unknown>> }>('/history')
}

export function fetchQuotaApi() {
  return request<{ remaining: number; monthly_limit: number; plan: string }>('/quota')
}
