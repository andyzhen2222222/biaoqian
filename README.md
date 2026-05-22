# 哪吒AI标签

面向跨境电商卖家的 **欧盟合规标签与合规声明自动生成工具**（MVP 前端）。

## 功能概览

- 工作台：额度统计、快捷入口、最近生成记录
- 标签生成流程：平台选择 → 国家选择 → 单个/批量模式 → 产品信息 → AI 法规建议 → 标签预览
- 批量生成：Excel 模板下载与上传（UI 就绪，待接后端）
- 多平台生成：多平台勾选（UI 就绪）
- 历史记录、制造商/欧代管理
- 公开合规声明页（二维码落地页）

## 技术栈

- React 19 + TypeScript + Vite
- Ant Design 6
- React Router 7
- Zustand（生成向导状态持久化）

## 快速开始

```bash
npm install
npm run dev
```

访问 http://localhost:5173

## 流程顺序（对齐竞品 Singulabel 说明书）

### 单个生成（5 步）
1. 选择平台 → 2. 填写产品信息 → 3. 系统推荐合规信息 → 4. 预览标签和 DOC → 5. 下载文件

### 批量生成（7 步）
1. 下载模板 → 2. 填写 Excel → 3. 上传文件 → 4. 数据校验 → 5. 生成中 → 6. 预览结果 → 7. 批量下载

### 多平台生成（6 步）
1. 选择平台 → 2. 填写产品信息 → 3. 平台差异配置 → 4. 批量生成 → 5. 平台预览 → 6. 打包下载

定义见 `src/constants/workflows.ts`，侧栏步骤随路由自动切换。

## 路由结构

| 路径 | 页面 |
|------|------|
| `/ai-label/dashboard` | 工作台 |
| `/ai-label/generate/single/platform` | 单个 · 选平台 |
| `/ai-label/generate/single/product` | 单个 · 产品信息 |
| `/ai-label/generate/single/ai` | 单个 · 合规推荐 |
| `/ai-label/generate/single/preview` | 单个 · 预览 |
| `/ai-label/generate/single/download` | 单个 · 下载 |
| `/ai-label/generate/batch/*` | 批量 7 步 |
| `/ai-label/generate/multi/*` | 多平台 6 步 |
| `/ai-label/history` | 历史记录 |
| `/ai-label/settings/manufacturers` | 制造商管理 |
| `/ai-label/settings/eu-representatives` | 欧代管理 |
| `/public/compliance-doc/:docNo` | 公开 DOC 页 |

## 架构说明

当前为 **前端 MVP**，核心生成逻辑在 `src/services/mockApi.ts` 中以规则模拟：

1. **规则库优先**：`recommendRegulations` 根据品类、带电、电池、无线属性推导法规
2. **AI 辅助**：法规建议页支持用户编辑声明文本
3. **待对接后端**：`POST /api/ai-label/generate/single` 等接口见 PRD §14

## 后续开发建议

1. 接入后端 API 与真实 PDF/二维码生成（模板引擎 + 规则库）
2. Excel 校验与批量任务队列
3. 计费额度与水印策略
4. 与哪吒系统店铺/商品数据同步（V1.1）
