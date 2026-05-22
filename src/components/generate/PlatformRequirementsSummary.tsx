import { Table } from 'antd'
import { useGenerateStore } from '../../store/generateStore'
import { PLATFORM_MAP } from '../../constants/platforms'
import { PLATFORM_RULES } from '../../constants/platformRules'
import type { PlatformId } from '../../types'

const repShort = (platformId: PlatformId) => {
  const r = PLATFORM_RULES[platformId].representatives
  const parts: string[] = []
  if (r.includes('uk')) parts.push('英')
  if (r.includes('turkey')) parts.push('土')
  if (r.includes('eu')) parts.push('欧')
  return parts.join('+') || '欧'
}

/** 已选平台的包装 / EAN / 代表人 要求速览 */
export function PlatformRequirementsSummary() {
  const { platforms } = useGenerateStore()

  if (platforms.length === 0) return null

  const data = platforms.map((id) => ({
    key: id,
    platform: PLATFORM_MAP[id]?.name ?? id,
    packaging: PLATFORM_RULES[id].requiresPackagingPerCountry ? '每国必选' : '不需要',
    ean: PLATFORM_RULES[id].eanRequired ? '必填' : '选填',
    reps: repShort(id),
    special: PLATFORM_RULES[id].specialNotes ?? '—',
  }))

  return (
    <Table
      size="small"
      pagination={false}
      className="platform-req-table"
      columns={[
        { title: '平台', dataIndex: 'platform', width: 100 },
        { title: '包装材料', dataIndex: 'packaging', width: 88 },
        { title: 'EAN', dataIndex: 'ean', width: 56 },
        { title: '代表人', dataIndex: 'reps', width: 72 },
        { title: '特殊要求', dataIndex: 'special', ellipsis: true },
      ]}
      dataSource={data}
    />
  )
}
