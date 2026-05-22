import { CheckOutlined } from '@ant-design/icons'
import { PLATFORMS } from '../../constants/platforms'
import { getPlatformRecommendCount } from '../../constants/platformCountries'
import type { PlatformId } from '../../types'

interface PlatformSelectorProps {
  value?: PlatformId
  values?: PlatformId[]
  multiple?: boolean
  onChange: (id: PlatformId) => void
  onMultiChange?: (ids: PlatformId[]) => void
}

export function PlatformSelector({
  value,
  values = [],
  multiple,
  onChange,
  onMultiChange,
}: PlatformSelectorProps) {
  const isSelected = (id: PlatformId) =>
    multiple ? values.includes(id) : value === id

  const handleClick = (id: PlatformId) => {
    if (multiple && onMultiChange) {
      onMultiChange(
        values.includes(id) ? values.filter((v) => v !== id) : [...values, id],
      )
    } else {
      onChange(id)
    }
  }

  return (
    <div className="platform-grid">
      {PLATFORMS.map((p) => {
        const recommendCount = getPlatformRecommendCount(p.id)
        return (
          <button
            key={p.id}
            type="button"
            className={`platform-card ${isSelected(p.id) ? 'selected' : ''}`}
            onClick={() => handleClick(p.id)}
          >
            {isSelected(p.id) && (
              <span className="platform-card__check">
                <CheckOutlined />
              </span>
            )}
            {p.points && (
              <span className="platform-card__badge">标准{p.points}点</span>
            )}
            {multiple && (
              <span
                className={`platform-card__badge platform-card__badge--recommend${p.points ? ' platform-card__badge--lower' : ''}`}
              >
                推荐{recommendCount}国
              </span>
            )}
            <span className="platform-card__name">{p.name}</span>
          </button>
        )
      })}
    </div>
  )
}
