import { Outlet } from 'react-router-dom'
import { AppHeader } from './AppHeader'
import { AppSidebar } from './AppSidebar'

/** 哪吒母系统标准布局：顶栏 + 侧栏 + 内容区 */
export function MasterLayout() {
  return (
    <div className="nezha-shell">
      <AppHeader />
      <div className="nezha-body">
        <AppSidebar />
        <main className="nezha-main">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
