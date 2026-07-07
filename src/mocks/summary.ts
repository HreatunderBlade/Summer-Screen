import type { SummaryMetric } from '@/types/dashboard'

export const mockSummaryData: SummaryMetric[] = [
  {
    id: 'total_users',
    name: '总用户数',
    value: 12847653,
    unit: '人',
    change: 12.5,
    changeType: 'up',
  },
  {
    id: 'active_users',
    name: '活跃用户',
    value: 3842190,
    unit: '人',
    change: 8.3,
    changeType: 'up',
  },
  {
    id: 'total_revenue',
    name: '总收入',
    value: 89234765,
    unit: '元',
    change: -2.1,
    changeType: 'down',
  },
  {
    id: 'conversion_rate',
    name: '转化率',
    value: 6.78,
    unit: '%',
    change: 0.5,
    changeType: 'up',
  },
]
