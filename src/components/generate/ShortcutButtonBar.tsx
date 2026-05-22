import { PACKAGING_SHORTCUTS } from '../../constants/packaging'

interface ShortcutButtonBarProps {
  activeId?: string
  onSelect: (shortcutId: string) => void
}

/** 左侧一键快捷操作栏 */
export function ShortcutButtonBar({ activeId, onSelect }: ShortcutButtonBarProps) {
  return (
    <div className="shortcut-bar">
      {PACKAGING_SHORTCUTS.map((s) => (
        <button
          key={s.id}
          type="button"
          className={`shortcut-bar__btn${activeId === s.id ? ' active' : ''}`}
          onClick={() => onSelect(s.id)}
        >
          {s.label}
        </button>
      ))}
    </div>
  )
}
