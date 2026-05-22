import { Link, useParams, Navigate } from 'react-router-dom'
import { Button, Collapse, Tag } from 'antd'
import { PlayCircleOutlined, ArrowLeftOutlined, BookOutlined } from '@ant-design/icons'
import { getTutorialBySlug } from '../../constants/tutorials'
import { TutorialFlowDiagram } from '../../components/tutorial/TutorialFlowDiagram'

export function TutorialDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const tutorial = slug ? getTutorialBySlug(slug) : undefined

  if (!tutorial) {
    return <Navigate to="/ai-label/tutorials" replace />
  }

  const variant = tutorial.id === 'batch' ? 'batch' : 'label'
  const isLegacy =
    tutorial.slug === 'single' || tutorial.slug === 'multi-platform'

  return (
    <div className="page tutorial-page">
      <Link to="/ai-label/tutorials" className="tutorial-back">
        <ArrowLeftOutlined /> 返回教程中心
      </Link>

      <header className="tutorial-header">
        <h1 className="page-title">
          {tutorial.title} · {tutorial.subtitle}
        </h1>
        <p className="tutorial-intro">{tutorial.intro}</p>
        {isLegacy && (
          <Tag color="orange" style={{ marginBottom: 12 }}>
            已合并至「标签生成」，本页保留说明与流程图
          </Tag>
        )}
      </header>

      <section className="tutorial-visual">
        <h2 className="tutorial-section-title">
          <BookOutlined /> 跟随下图完成流程
        </h2>
        <TutorialFlowDiagram steps={tutorial.stepDetails} variant={variant} />
      </section>

      <section className="tutorial-steps-list">
        <h2 className="tutorial-section-title">分步说明</h2>
        <Collapse
          accordion
          defaultActiveKey={['1']}
          items={tutorial.stepDetails.map((s) => ({
            key: String(s.step),
            label: (
              <span>
                <strong>步骤 {s.step}</strong> — {s.title}
              </span>
            ),
            children: (
              <div>
                <p>{s.description}</p>
                {s.tips?.map((tip) => (
                  <p key={tip} className="tutorial-tip-line">
                    · {tip}
                  </p>
                ))}
                {tutorial.workflowSteps.find((w) => w.step === s.step)?.path && (
                  <Link
                    to={tutorial.workflowSteps.find((w) => w.step === s.step)!.path}
                    className="tutorial-step-link"
                  >
                    前往该步骤 →
                  </Link>
                )}
              </div>
            ),
          }))}
        />
      </section>

      <div className="tutorial-actions">
        <Link to={tutorial.startPath}>
          <Button type="primary" size="large" icon={<PlayCircleOutlined />}>
            {tutorial.startLabel}
          </Button>
        </Link>
        {tutorial.referenceUrl && (
          <a
            href={tutorial.referenceUrl}
            target="_blank"
            rel="noreferrer"
            className="tutorial-ref-link"
          >
            参考 Singulabel 同类教程结构
          </a>
        )}
      </div>
    </div>
  )
}
