import { Alert, Tag } from 'antd'
import { useGenerateStore } from '../../store/generateStore'
import { PLATFORM_MAP } from '../../constants/platforms'
import {
  getMergedRepresentatives,
  getPlatformRule,
  REPRESENTATIVE_LABELS,
} from '../../constants/platformRules'

/** 按已选平台汇总制造商与各区域代表人填写要求 */
export function RepresentativeRequirementsPanel() {
  const { platforms } = useGenerateStore()

  if (platforms.length === 0) {
    return null
  }

  const merged = getMergedRepresentatives(platforms)

  return (
    <div className="shortcut-panel rep-requirements">
      <div className="shortcut-panel__head">
        <h3>制造商与代表人信息</h3>
        <p className="hint">
          根据已选平台，需填写以下主体信息（可在「制造商管理」「欧代管理」中维护后关联）
        </p>
      </div>

      <div className="rep-requirements__tags">
        {merged.map((type) => (
          <Tag key={type} color={type === 'manufacturer' ? 'orange' : 'default'}>
            {REPRESENTATIVE_LABELS[type]}
          </Tag>
        ))}
      </div>

      <Alert
        type="info"
        showIcon
        style={{ marginTop: 12 }}
        message="各平台差异一览"
        description={
          <ul className="rep-requirements__list">
            {platforms.map((id) => {
              const rule = getPlatformRule(id)
              const reps = rule.representatives
                .filter((r) => r !== 'manufacturer')
                .map((r) => REPRESENTATIVE_LABELS[r].replace(/（.*）/, ''))
              return (
                <li key={id}>
                  <strong>{PLATFORM_MAP[id]?.name}</strong>：
                  {reps.length > 0 ? reps.join('、') : '仅欧盟代表'}
                  {rule.specialNotes ? ` — ${rule.specialNotes}` : ''}
                </li>
              )
            })}
          </ul>
        }
      />
    </div>
  )
}
