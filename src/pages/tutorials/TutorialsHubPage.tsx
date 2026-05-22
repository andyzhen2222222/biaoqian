import { Link } from 'react-router-dom'
import { Card, Row, Col, Tag } from 'antd'
import {
  ThunderboltOutlined,
  DatabaseOutlined,
  ReadOutlined,
} from '@ant-design/icons'
import { ALL_TUTORIALS } from '../../constants/tutorials'

const LEGACY_LINKS = [
  {
    slug: 'single',
    title: '单个生成',
    desc: '已并入标签生成，点击查看说明',
  },
  {
    slug: 'multi-platform',
    title: '多平台生成',
    desc: '已并入标签生成，点击查看说明',
  },
]

export function TutorialsHubPage() {
  return (
    <div className="page tutorial-hub-page">
      <h1 className="page-title">
        <ReadOutlined style={{ marginRight: 8 }} />
        使用教程
      </h1>
      <p className="page-desc">
        参考{' '}
        <a href="https://singulabel.com/tutorials/single" target="_blank" rel="noreferrer">
          Singulabel 教程
        </a>{' '}
        结构，跟随流程图完成哪吒AI标签生成。
      </p>

      <Row gutter={[20, 20]}>
        {ALL_TUTORIALS.map((t) => (
          <Col xs={24} md={12} key={t.id}>
            <Link to={`/ai-label/tutorials/${t.slug}`} className="tutorial-hub-card">
              <Card hoverable className="tutorial-hub-card__inner">
                {t.id === 'batch' ? (
                  <DatabaseOutlined className="tutorial-hub-card__icon" />
                ) : (
                  <ThunderboltOutlined className="tutorial-hub-card__icon" />
                )}
                <h3>
                  {t.title}
                  {t.id === 'label' && (
                    <Tag color="orange" style={{ marginLeft: 8 }}>
                      含多平台
                    </Tag>
                  )}
                </h3>
                <p>{t.intro}</p>
                <span className="tutorial-hub-card__cta">查看教程 →</span>
              </Card>
            </Link>
          </Col>
        ))}
      </Row>

      <h2 className="section-title" style={{ marginTop: 32 }}>
        历史入口说明
      </h2>
      <Row gutter={[16, 16]}>
        {LEGACY_LINKS.map((item) => (
          <Col xs={24} sm={12} key={item.slug}>
            <Link to={`/ai-label/tutorials/${item.slug}`} className="tutorial-legacy-link">
              <span className="tutorial-legacy-link__title">{item.title}</span>
              <span className="tutorial-legacy-link__desc">{item.desc}</span>
            </Link>
          </Col>
        ))}
      </Row>
    </div>
  )
}
