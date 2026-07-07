export interface SummaryMetric {
  id: string
  name: string
  value: number
  unit: string
  change: number
  changeType: 'up' | 'down' | 'stable'
}

export interface AlertItem {
  id: string
  type: 'info' | 'warning' | 'error' | 'success'
  title: string
  message: string
  time: string
}

export interface DashboardData {
  summary: SummaryMetric[]
  accessTrend: AccessTrendData
  categoryPie: CategoryPieData
  cityRank: CityRankData
  radarAbility: RadarAbilityData
  centerSituation: CenterSituationData
  alerts: AlertItem[]
}

export interface AccessTrendData {
  labels: string[]
  data: number[]
}

export interface CategoryPieData {
  name: string
  data: { value: number; name: string }[]
}

export interface CityRankData {
  cities: string[]
  values: number[]
}

export interface RadarAbilityData {
  indicators: { name: string; max: number }[]
  data: { value: number[]; name: string }[]
}

export interface CenterSituationData {
  nodes: { id: string; name: string; x: number; y: number; category: string }[]
  links: { source: string; target: string; value: number }[]
}
