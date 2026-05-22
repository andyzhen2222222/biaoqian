import type { ReactNode } from 'react'
import {
  DashboardOutlined,
  ThunderboltOutlined,
  DatabaseOutlined,
  HistoryOutlined,
  TeamOutlined,
  FileTextOutlined,
  SafetyCertificateOutlined,
} from '@ant-design/icons'

export interface SidebarMenuItem {
  key: string
  label: string
  path: string
  icon: ReactNode
  match?: (pathname: string) => boolean
}

export const AI_LABEL_SIDEBAR: SidebarMenuItem[] = [
  {
    key: 'dashboard',
    label: '工作台',
    path: '/ai-label/dashboard',
    icon: <DashboardOutlined />,
    match: (p) => p === '/ai-label/dashboard',
  },
  {
    key: 'generate',
    label: '标签生成',
    path: '/ai-label/generate/platform',
    icon: <ThunderboltOutlined />,
    match: (p) =>
      p.includes('/ai-label/generate') &&
      !p.includes('/batch'),
  },
  {
    key: 'batch',
    label: '批量生成',
    path: '/ai-label/generate/batch/template',
    icon: <DatabaseOutlined />,
    match: (p) => p.includes('/generate/batch'),
  },
  {
    key: 'history',
    label: '历史记录',
    path: '/ai-label/history',
    icon: <HistoryOutlined />,
    match: (p) => p === '/ai-label/history',
  },
  {
    key: 'manufacturers',
    label: '制造商管理',
    path: '/ai-label/settings/manufacturers',
    icon: <TeamOutlined />,
    match: (p) => p.includes('/settings/manufacturers'),
  },
  {
    key: 'eu-rep',
    label: '欧代管理',
    path: '/ai-label/settings/eu-representatives',
    icon: <SafetyCertificateOutlined />,
    match: (p) => p.includes('/settings/eu-representatives'),
  },
  {
    key: 'templates',
    label: '模板管理',
    path: '/ai-label/templates/labels',
    icon: <FileTextOutlined />,
    match: (p) => p.includes('/templates'),
  },
]
