import { Link, useLocation } from 'react-router-dom'
import { Button, Dropdown, Space } from 'antd'
import {
  HomeOutlined,
  SettingOutlined,
  ShopOutlined,
  RobotOutlined,
  DollarOutlined,
  CarOutlined,
  ToolOutlined,
  DownOutlined,
  DownloadOutlined,
} from '@ant-design/icons'

const TOP_NAV = [
  { key: 'home', label: '首页', icon: <HomeOutlined />, href: '/' },
  { key: 'settings', label: '设置', icon: <SettingOutlined />, href: '#' },
  { key: 'shop', label: '商店', icon: <ShopOutlined />, href: '#' },
  { key: 'ai-select', label: 'AI选品', icon: <RobotOutlined />, href: '#' },
  { key: 'ai-price', label: 'AI调价', icon: <DollarOutlined />, href: '#' },
  { key: 'ai-dropship', label: 'AI代发', icon: <CarOutlined />, href: '#' },
  { key: 'ai-label', label: 'AI标签', icon: <FileTextIcon />, href: '/ai-label/dashboard', internal: true },
]

function FileTextIcon() {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 2l5 5h-5V4zM8 12h8v2H8v-2zm0 4h5v2H8v-2z" />
    </svg>
  )
}

const toolMenuItems = [
  { key: '1', label: '合规工具' },
  { key: '2', label: '数据导出' },
]

export function AppHeader() {
  const location = useLocation()
  const isAiLabel = location.pathname.startsWith('/ai-label')

  return (
    <header className="nezha-header">
      <div className="nezha-header__brand">
        <Link to="/" className="nezha-header__logo-link">
          <span className="nezha-header__logo-icon">哪</span>
          <span className="nezha-header__logo-text">
            <strong>哪吒科技</strong>
            <em>电子商务自动化</em>
          </span>
        </Link>
      </div>

      <nav className="nezha-header__nav">
        {TOP_NAV.map((item) => {
          const active = item.key === 'ai-label' && isAiLabel
          const className = `nezha-header__nav-item${active ? ' active' : ''}`
          const content = (
            <>
              <span className="nezha-header__nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </>
          )
          if (item.internal) {
            return (
              <Link key={item.key} to={item.href} className={className}>
                {content}
              </Link>
            )
          }
          return (
            <a key={item.key} href={item.href} className={className}>
              {content}
            </a>
          )
        })}
        <Dropdown menu={{ items: toolMenuItems }} trigger={['click']}>
          <span className="nezha-header__nav-item nezha-header__nav-dropdown">
            <ToolOutlined />
            <span>工具</span>
            <DownOutlined style={{ fontSize: 10 }} />
          </span>
        </Dropdown>
      </nav>

      <div className="nezha-header__actions">
        <Button className="nezha-btn-outline">授权店铺</Button>
        <Button className="nezha-btn-outline">购买套餐</Button>
        <Button icon={<DownloadOutlined />} className="nezha-btn-ghost">
          下载助手
        </Button>
        <Link to="/ai-label/tutorials" className="nezha-btn-ghost" style={{ lineHeight: '32px' }}>
          使用教程
        </Link>
        <Dropdown
          menu={{
            items: [
              { key: '1', label: <Link to="/ai-label/tutorials">帮助中心</Link> },
              { key: '2', label: '退出登录' },
            ],
          }}
          trigger={['click']}
        >
          <Button type="text" className="nezha-btn-more">
            更多 <DownOutlined />
          </Button>
        </Dropdown>
        <Space className="nezha-header__user" size={8}>
          <span className="nezha-header__avatar">商</span>
          <span className="nezha-header__username">目不落大商号(测试)</span>
        </Space>
      </div>
    </header>
  )
}
