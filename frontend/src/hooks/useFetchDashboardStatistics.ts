import { useQuery } from '@tanstack/react-query'
import { fetchDashboardStatistics } from '../api/dashboard/fetchDashboardStatistics'

export const useFetchDashboardStatistics = () => {
  return useQuery({
    queryKey: ['dashboard-statistics'],
    queryFn: fetchDashboardStatistics,
  })
}