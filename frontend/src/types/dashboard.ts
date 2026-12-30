export type DashboardCounts = {
  fish: number
  education_materials: number
  quizzes: number
  fishing_methods: number
  fishing_techniques: number
  articles: number
  water_etiquette: number
}

export type DashboardDailyActivity = {
  date: string
  fish: number
  education_materials: number
  quizzes: number
  fishing_methods: number
  fishing_techniques: number
  articles: number
  water_etiquette: number
  total: number
}

export type DashboardStatistics = {
  counts: DashboardCounts
  daily_activity: DashboardDailyActivity[]
  unpublished: {
  fish: number
  education_materials: number
  quizzes: number
  fishing_methods: number
  fishing_techniques: number
  articles: number
  water_etiquette: number
}
  period: {
    start: string
    end: string
  }
}