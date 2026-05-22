import { COUNTRIES } from '../../constants/countries'
import type { CountryCode } from '../../types'

interface CountrySelectorProps {
  value: CountryCode[]
  recommended?: CountryCode[]
  onChange: (codes: CountryCode[]) => void
}

export function CountrySelector({ value, recommended = [], onChange }: CountrySelectorProps) {
  const recommendedSet = new Set(recommended)

  const toggle = (code: CountryCode) => {
    onChange(
      value.includes(code) ? value.filter((c) => c !== code) : [...value, code],
    )
  }

  return (
    <div className="country-grid">
      {COUNTRIES.map((c) => {
        const selected = value.includes(c.code)
        const isRecommended = recommendedSet.has(c.code)
        const className = [
          'country-card',
          selected ? 'selected' : '',
          !selected && isRecommended ? 'recommended' : '',
        ]
          .filter(Boolean)
          .join(' ')

        return (
          <button key={c.code} type="button" className={className} onClick={() => toggle(c.code)}>
            <span className="country-card__flag">{c.flag}</span>
            <span className="country-card__code">{c.code}</span>
            <span className="country-card__name">{c.name}</span>
            {isRecommended && !selected && (
              <span className="country-card__hint">推荐</span>
            )}
          </button>
        )
      })}
    </div>
  )
}
