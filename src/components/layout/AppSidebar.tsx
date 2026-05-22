import { Link, useLocation } from 'react-router-dom'
import { AI_LABEL_SIDEBAR } from '../../constants/sidebarMenus'
import {
  getWorkflowMode,
  getWorkflowSteps,
  getActiveStep,
} from '../../constants/workflows'

export function AppSidebar() {
  const location = useLocation()
  const pathname = location.pathname
  const inGenerate = pathname.includes('/ai-label/generate/')
  const workflowMode = inGenerate ? getWorkflowMode(pathname) : null
  const workflowSteps = workflowMode ? getWorkflowSteps(workflowMode) : []
  const activeStep = workflowMode ? getActiveStep(pathname, workflowSteps) : 0

  return (
    <aside className="nezha-sidebar">
      <nav className="nezha-sidebar__nav">
        {AI_LABEL_SIDEBAR.map((item) => {
          const active = item.match ? item.match(pathname) : pathname.startsWith(item.path)
          return (
            <Link
              key={item.key}
              to={item.path}
              className={`nezha-sidebar__item${active ? ' active' : ''}`}
            >
              <span className="nezha-sidebar__icon">{item.icon}</span>
              <span className="nezha-sidebar__label">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {inGenerate && workflowSteps.length > 0 && (
        <div className="nezha-sidebar__workflow">
          <div className="nezha-sidebar__workflow-title">
            {workflowMode === 'batch' ? '批量流程' : '标签生成流程'}
          </div>
          <ol className="nezha-sidebar__steps">
            {workflowSteps.map((step, index) => {
              const showOnce = index === 0 || step.path !== workflowSteps[index - 1]?.path
              if (!showOnce) return null
              const isActive = step.step === activeStep
              const isDone = step.step < activeStep
              return (
                <li
                  key={`${step.step}-${step.label}`}
                  className={isActive ? 'active' : isDone ? 'done' : ''}
                >
                  <span className="nezha-sidebar__step-num">{step.step}</span>
                  <span>{step.label}</span>
                </li>
              )
            })}
          </ol>
        </div>
      )}

      <div className="nezha-sidebar__assistant" title="AI 助手">
        <span className="nezha-sidebar__bot">🤖</span>
      </div>
    </aside>
  )
}
