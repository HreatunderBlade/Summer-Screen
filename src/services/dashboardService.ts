import axios from 'axios'
import type { DashboardData, AlertItem } from '@/types/dashboard'
import { mockSummaryData } from '@/mocks/summary'
import {
  mockAccessTrendData,
  mockCategoryPieData,
  mockCityRankData,
  mockRadarAbilityData,
  mockCenterSituationData,
  mockAlertsData,
} from '@/mocks/chartData'

const dataSource = import.meta.env.VITE_DATA_SOURCE || 'mock'
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || '/api'

const axiosInstance = axios.create({
  baseURL: apiBaseUrl,
  timeout: 10000,
})

async function fetchFromApi(): Promise<DashboardData> {
  const response = await axiosInstance.get('/dashboard')
  return response.data.data
}

function fetchFromMock(): DashboardData {
  return {
    summary: mockSummaryData,
    accessTrend: mockAccessTrendData,
    categoryPie: mockCategoryPieData,
    cityRank: mockCityRankData,
    radarAbility: mockRadarAbilityData,
    centerSituation: mockCenterSituationData,
    alerts: mockAlertsData,
  }
}

export async function getDashboardData(): Promise<DashboardData> {
  if (dataSource === 'api') {
    return fetchFromApi()
  }
  return fetchFromMock()
}

export async function refreshAlerts(): Promise<AlertItem[]> {
  if (dataSource === 'api') {
    const response = await axiosInstance.get('/dashboard/alerts')
    return response.data.data
  }
  return mockAlertsData
}
