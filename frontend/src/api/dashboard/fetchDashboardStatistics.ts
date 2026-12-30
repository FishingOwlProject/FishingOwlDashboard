import { authFetch } from '../authFetch'
import type { DashboardStatistics } from '../../types/dashboard'

export const fetchDashboardStatistics =
  async (): Promise<DashboardStatistics> => {
    const response = await authFetch(
      '/api/v1/dashboard/statistics',
    )

    if (!response.ok) {
      throw new Error('Nie udało się pobrać statystyk dashboardu.')
    }

    return response.json()
  }