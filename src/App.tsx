import { RouterProvider } from 'react-router-dom'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import { router } from './router'
import { NEZHA_THEME } from './constants/theme'

const theme = {
  token: {
    colorPrimary: NEZHA_THEME.primary,
    colorLink: NEZHA_THEME.primary,
    borderRadius: 4,
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif",
  },
  components: {
    Button: {
      primaryShadow: 'none',
      defaultShadow: 'none',
    },
    Table: {
      headerBg: NEZHA_THEME.borderLight,
      headerColor: NEZHA_THEME.text,
    },
  },
}

function App() {
  return (
    <ConfigProvider locale={zhCN} theme={theme}>
      <RouterProvider router={router} />
    </ConfigProvider>
  )
}

export default App
