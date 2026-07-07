import { describe, it, expect, vi } from 'vitest'
import { getDashboardData } from '@/services/dashboardService'

describe('dashboardService', () => {
  it('should return mock data when VITE_DATA_SOURCE is mock', async () => {
    vi.stubEnv('VITE_DATA_SOURCE', 'mock')

    const data = await getDashboardData()

    expect(data.summary).toBeDefined()
    expect(data.accessTrend).toBeDefined()
    expect(data.categoryPie).toBeDefined()
    expect(data.cityRank).toBeDefined()
    expect(data.radarAbility).toBeDefined()
    expect(data.centerSituation).toBeDefined()
    expect(data.alerts).toBeDefined()

    expect(data.summary.length).toBeGreaterThan(0)
    expect(data.alerts.length).toBeGreaterThan(0)
  })
})
