import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { DashboardData, SummaryMetric, AlertItem } from '@/types/dashboard'
import { getDashboardData, refreshAlerts } from '@/services/dashboardService'

export const useDashboardStore = defineStore('dashboard', () => {
  const summary = ref<SummaryMetric[]>([])
  const accessTrend = ref<DashboardData['accessTrend']>({ labels: [], data: [] })
  const categoryPie = ref<DashboardData['categoryPie']>({ name: '', data: [] })
  const cityRank = ref<DashboardData['cityRank']>({ cities: [], values: [] })
  const radarAbility = ref<DashboardData['radarAbility']>({ indicators: [], data: [] })
  const centerSituation = ref<DashboardData['centerSituation']>({ nodes: [], links: [] })
  const alerts = ref<AlertItem[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function loadDashboardData() {
    loading.value = true
    error.value = null
    try {
      const data = await getDashboardData()
      summary.value = data.summary
      accessTrend.value = data.accessTrend
      categoryPie.value = data.categoryPie
      cityRank.value = data.cityRank
      radarAbility.value = data.radarAbility
      centerSituation.value = data.centerSituation
      alerts.value = data.alerts
    } catch (err) {
      error.value = err instanceof Error ? err.message : '加载数据失败'
    } finally {
      loading.value = false
    }
  }

  async function loadAlerts() {
    try {
      const data = await refreshAlerts()
      alerts.value = data
    } catch (err) {
      console.error('刷新告警失败:', err)
    }
  }

  return {
    summary,
    accessTrend,
    categoryPie,
    cityRank,
    radarAbility,
    centerSituation,
    alerts,
    loading,
    error,
    loadDashboardData,
    loadAlerts,
  }
})
