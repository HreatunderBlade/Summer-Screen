import { http, HttpResponse } from 'msw'
import { mockSummaryData } from './summary'
import {
  mockAccessTrendData,
  mockCategoryPieData,
  mockCityRankData,
  mockRadarAbilityData,
  mockCenterSituationData,
  mockAlertsData,
} from './chartData'

export const handlers = [
  http.get('/api/dashboard', () => {
    return HttpResponse.json({
      code: 200,
      message: 'success',
      data: {
        summary: mockSummaryData,
        accessTrend: mockAccessTrendData,
        categoryPie: mockCategoryPieData,
        cityRank: mockCityRankData,
        radarAbility: mockRadarAbilityData,
        centerSituation: mockCenterSituationData,
        alerts: mockAlertsData,
      },
    })
  }),
  http.get('/api/dashboard/summary', () => {
    return HttpResponse.json({
      code: 200,
      message: 'success',
      data: mockSummaryData,
    })
  }),
  http.get('/api/dashboard/alerts', () => {
    return HttpResponse.json({
      code: 200,
      message: 'success',
      data: mockAlertsData,
    })
  }),
]
