/** 哪吒AI 标签生成流程 */

export type WorkflowMode = 'label' | 'batch'

export interface WorkflowStep {
  step: number
  label: string
  path: string
}

/** 标签生成（统一，默认多平台）：5 步 */
export const LABEL_WORKFLOW: WorkflowStep[] = [
  { step: 1, label: '选择平台与国家', path: '/ai-label/generate/platform' },
  { step: 2, label: '填写产品信息', path: '/ai-label/generate/product' },
  { step: 3, label: '系统推荐合规信息', path: '/ai-label/generate/ai' },
  { step: 4, label: '预览标签和 DOC', path: '/ai-label/generate/preview' },
  { step: 5, label: '下载文件', path: '/ai-label/generate/download' },
]

/** 批量生成：7 步 */
export const BATCH_WORKFLOW: WorkflowStep[] = [
  { step: 1, label: '下载模板', path: '/ai-label/generate/batch/template' },
  { step: 2, label: '填写 Excel', path: '/ai-label/generate/batch/template' },
  { step: 3, label: '上传文件', path: '/ai-label/generate/batch/upload' },
  { step: 4, label: '数据校验', path: '/ai-label/generate/batch/validate' },
  { step: 5, label: '生成中', path: '/ai-label/generate/batch/progress' },
  { step: 6, label: '预览结果', path: '/ai-label/generate/batch/results' },
  { step: 7, label: '批量下载', path: '/ai-label/generate/batch/download' },
]

export function getWorkflowMode(pathname: string): WorkflowMode {
  if (pathname.includes('/generate/batch')) return 'batch'
  return 'label'
}

export function getWorkflowSteps(mode: WorkflowMode): WorkflowStep[] {
  return mode === 'batch' ? BATCH_WORKFLOW : LABEL_WORKFLOW
}

export function getActiveStep(pathname: string, steps: WorkflowStep[]): number {
  const matched = steps.filter((s) => pathname.startsWith(s.path))
  if (matched.length === 0) return 1
  return Math.max(...matched.map((s) => s.step))
}
