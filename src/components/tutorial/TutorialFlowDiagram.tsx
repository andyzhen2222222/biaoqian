import type { TutorialStepDetail } from '../../constants/tutorials'

interface TutorialFlowDiagramProps {
  steps: TutorialStepDetail[]
  variant?: 'label' | 'batch'
}

/** 教程流程示意图（对标 Singulabel 长图式引导） */
export function TutorialFlowDiagram({ steps, variant = 'label' }: TutorialFlowDiagramProps) {
  return (
    <div className={`tutorial-diagram tutorial-diagram--${variant}`}>
      <div className="tutorial-diagram__track">
        {steps.map((step, index) => (
          <div key={step.step} className="tutorial-diagram__node">
            <div className="tutorial-diagram__step-badge">{step.step}</div>
            <div className="tutorial-diagram__card">
              <div className="tutorial-diagram__mock-bar" />
              <h4>{step.title}</h4>
              <p>{step.description}</p>
              {step.tips && step.tips.length > 0 && (
                <ul className="tutorial-diagram__tips">
                  {step.tips.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
            </div>
            {index < steps.length - 1 && (
              <div className="tutorial-diagram__arrow" aria-hidden>
                →
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="tutorial-diagram__legend">
        <span className="tutorial-diagram__legend-item">
          <i className="dot dot--platform" /> 平台/国家
        </span>
        <span className="tutorial-diagram__legend-item">
          <i className="dot dot--form" /> 填写信息
        </span>
        <span className="tutorial-diagram__legend-item">
          <i className="dot dot--ai" /> AI 合规
        </span>
        <span className="tutorial-diagram__legend-item">
          <i className="dot dot--output" /> 预览下载
        </span>
      </div>
    </div>
  )
}
