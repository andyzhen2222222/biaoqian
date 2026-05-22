import type { WorkflowStep } from './workflows'
import { LABEL_WORKFLOW, BATCH_WORKFLOW } from './workflows'

export interface TutorialStepDetail {
  step: number
  title: string
  description: string
  tips?: string[]
}

export interface TutorialConfig {
  id: string
  slug: string
  title: string
  subtitle: string
  intro: string
  workflowSteps: WorkflowStep[]
  stepDetails: TutorialStepDetail[]
  startPath: string
  startLabel: string
  /** 竞品对应页面（结构参考） */
  referenceUrl?: string
}

/** 标签生成（合并原「单个」+「多平台」，默认多选平台） */
export const TUTORIAL_LABEL: TutorialConfig = {
  id: 'label',
  slug: 'label',
  title: '标签生成',
  subtitle: '使用教程',
  intro: '跟随下图完成标签生成流程。支持一次多选销售平台，国家将根据平台自动推荐。',
  workflowSteps: LABEL_WORKFLOW,
  startPath: '/ai-label/generate/platform',
  startLabel: '开始标签生成',
  referenceUrl: 'https://singulabel.com/tutorials/single',
  stepDetails: [
    {
      step: 1,
      title: '选择平台与国家',
      description:
        '多选 Temu、eMAG、Allegro 等销售平台；系统按平台自动推荐并勾选目标国家，可手动调整。',
      tips: ['平台卡片显示「推荐 X 国」', '国家支持手动增删'],
    },
    {
      step: 2,
      title: '填写产品信息',
      description:
        '录入 SKU、品类、材质、带电/电池/无线等基础信息；使用左侧一键快捷配置包装材料；按平台填写 EAN 与平台专属字段。',
      tips: ['一键纸质/塑料/纸塑包装', '每平台单独上传 EAN PDF 或手填 EAN'],
    },
    {
      step: 3,
      title: '系统推荐合规信息',
      description: 'AI 根据产品属性推荐适用欧盟法规、协调标准与警示语，可编辑英文合规声明文本。',
      tips: ['高风险品类需人工确认', '修改内容自动保存'],
    },
    {
      step: 4,
      title: '预览标签和 DOC',
      description: '预览各平台版本商品标签与 EU Declaration of Conformity，核对欧代、制造商与二维码。',
      tips: ['多平台以 Tab 切换预览', '预览含水印'],
    },
    {
      step: 5,
      title: '下载文件',
      description: '下载 PDF/PNG 标签、DOC 声明、二维码及按平台打包的 ZIP 文件包。',
    },
  ],
}

export const TUTORIAL_BATCH: TutorialConfig = {
  id: 'batch',
  slug: 'batch',
  title: '批量生成',
  subtitle: '使用教程',
  intro: '跟随下图完成批量标签生成流程。适合多 SKU 一次性贴标与发货。',
  workflowSteps: BATCH_WORKFLOW,
  startPath: '/ai-label/generate/batch/template',
  startLabel: '开始批量生成',
  referenceUrl: 'https://singulabel.com/tutorials/batch',
  stepDetails: [
    {
      step: 1,
      title: '下载模板',
      description: '下载最新 Excel 导入模板，含 SKU、品类、材质、带电、平台等必填列说明。',
    },
    {
      step: 2,
      title: '填写 Excel',
      description: '按模板填写各 SKU 产品数据；平台列支持逗号分隔多平台。',
      tips: ['必填项勿留空', '品类须为系统枚举值'],
    },
    {
      step: 3,
      title: '上传文件',
      description: '选择销售平台（可多选）并上传已填写的 Excel 文件。',
    },
    {
      step: 4,
      title: '数据校验',
      description: '系统校验必填项、品类、SKU 重复等；查看错误行号与原因并修正后重新上传。',
      tips: ['错误行不允许生成', '警告项可继续但提示风险'],
    },
    {
      step: 5,
      title: '生成中',
      description: '批量生成标签、DOC 与二维码页面，可在进度条查看实时状态。',
    },
    {
      step: 6,
      title: '预览结果',
      description: '查看每个 SKU 生成结果，单独预览或下载失败项。',
    },
    {
      step: 7,
      title: '批量下载',
      description: '一键下载完整 ZIP：含全部标签 PDF、DOC、二维码及生成清单 Excel。',
    },
  ],
}

/** 多平台能力已并入「标签生成」，保留 slug 便于旧链接跳转 */
export const TUTORIAL_MULTI: TutorialConfig = {
  ...TUTORIAL_LABEL,
  id: 'multi-platform',
  slug: 'multi-platform',
  title: '多平台生成',
  subtitle: '使用教程',
  intro:
    '多平台生成已合并至「标签生成」：第 1 步即可多选平台，后续按平台×国家配置包装与 EAN，预览与下载支持分平台 Tab。',
  referenceUrl: 'https://singulabel.com/tutorials/multi-platform',
}

export const TUTORIAL_SINGLE: TutorialConfig = {
  ...TUTORIAL_LABEL,
  id: 'single',
  slug: 'single',
  title: '单个生成',
  subtitle: '使用教程',
  intro:
    '「单个生成」已升级为「标签生成」，仍支持单 SKU；第 1 步可只选一个平台，流程与下图一致。',
  referenceUrl: 'https://singulabel.com/tutorials/single',
}

export const ALL_TUTORIALS: TutorialConfig[] = [
  TUTORIAL_LABEL,
  TUTORIAL_BATCH,
]

export function getTutorialBySlug(slug: string): TutorialConfig | undefined {
  if (slug === 'single') return TUTORIAL_SINGLE
  if (slug === 'multi-platform') return TUTORIAL_MULTI
  return ALL_TUTORIALS.find((t) => t.slug === slug)
}
