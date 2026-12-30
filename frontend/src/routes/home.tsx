import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useRef } from 'react'

import {
  Box,
  Typography,
  Paper,
  Button,
  CircularProgress,
  IconButton,
} from '@mui/material'

import PhishingIcon from '@mui/icons-material/Phishing'
import FolderIcon from '@mui/icons-material/Folder'
import QuizIcon from '@mui/icons-material/Quiz'
import ArticleIcon from '@mui/icons-material/Article'
import AddIcon from '@mui/icons-material/Add'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import AutoStoriesIcon from '@mui/icons-material/AutoStories'
import WaterIcon from '@mui/icons-material/Water'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'

import { useFetchDashboardStatistics } from '../hooks/useFetchDashboardStatistics'

export const Route = createFileRoute('/home')({
  component: RouteComponent,
})

function RouteComponent() {
  const navigate = useNavigate()

  const {
    data: dashboard,
    isLoading,
    isError,
  } = useFetchDashboardStatistics()

  const statsRef = useRef<HTMLDivElement>(null)

  const scrollStats = (direction: 'left' | 'right') => {
    if (!statsRef.current) return

    statsRef.current.scrollBy({
      left: direction === 'right' ? 280 : -280,
      behavior: 'smooth',
    })
  }

  const counts = dashboard?.counts

  const stats = [
    {
      title: 'Ryby',
      value: counts?.fish,
      description: 'Gatunki w bazie',
      icon: PhishingIcon,
      color: '#5D87FF',
      path: '/fish',
    },
    {
      title: 'Metody połowu',
      value: counts?.fishing_methods,
      description: 'Metody w bazie',
      icon: WaterIcon,
      color: '#13C9A6',
      path: '/fishingMethod?type=method',
    },
    {
      title: 'Techniki połowu',
      value: counts?.fishing_techniques,
      description: 'Techniki w bazie',
      icon: TrendingUpIcon,
      color: '#29B6F6',
      path: '/fishingMethod?type=technique',
    },
    {
      title: 'Zachowanie nad wodą',
      value: counts?.water_etiquette,
      description: 'Zasady i porady',
      icon: WaterIcon,
      color: '#AB8CE4',
      path: '/waterEtiquette',
    },
    {
      title: 'Materiały edukacyjne',
      value: counts?.education_materials,
      description: 'Pliki PDF i filmy',
      icon: FolderIcon,
      color: '#5D87FF',
      path: '/material',
    },
    {
      title: 'Quizy',
      value: counts?.quizzes,
      description: 'Quizy w bazie',
      icon: QuizIcon,
      color: '#FFAE1F',
      path: '/quiz',
    },
    {
      title: 'Artykuły',
      value: counts?.articles,
      description: 'Artykuły w bazie',
      icon: ArticleIcon,
      color: '#FA896B',
      path: '/articles',
    },
  ]

  const actions = [
    {
      title: 'Dodaj rybę',
      description: 'Dodaj nowy gatunek ryby',
      icon: PhishingIcon,
      path: '/fish/create',
    },
    {
      title: 'Dodaj materiał',
      description: 'Dodaj materiał edukacyjny',
      icon: FolderIcon,
      path: '/material/create',
    },
    {
      title: 'Dodaj quiz',
      description: 'Utwórz nowy quiz',
      icon: QuizIcon,
      path: '/quiz/create',
    },
    {
      title: 'Dodaj artykuł',
      description: 'Opublikuj nowy artykuł',
      icon: ArticleIcon,
      path: '/articles/create',
    },
  ]

  const today = new Date().toLocaleDateString('pl-PL', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 800,
            letterSpacing: '-1px',
            mb: 0.5,
          }}
        >
          Strona Główna
        </Typography>

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ textTransform: 'capitalize' }}
        >
          {today}
        </Typography>
      </Box>

      <Box>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            mb: 2,
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Statystyki serwisu
          </Typography>

          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton
              onClick={() => scrollStats('left')}
              size="small"
              sx={{
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <ChevronLeftIcon />
            </IconButton>

            <IconButton
              onClick={() => scrollStats('right')}
              size="small"
              sx={{
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <ChevronRightIcon />
            </IconButton>
          </Box>
        </Box>

        <Box
          ref={statsRef}
          sx={{
            display: 'flex',
            gap: 2,
            overflowX: 'auto',
            scrollBehavior: 'smooth',
            pt: 1,
            pb: 2,
            scrollbarWidth: 'thin',
            scrollbarColor: '#B8C4D8 transparent',
            '&::-webkit-scrollbar': {
              height: 3,
            },
            '&::-webkit-scrollbar-track': {
              backgroundColor: 'transparent',
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: '#B8C4D8',
              borderRadius: 10,
            },
            '&::-webkit-scrollbar-thumb:hover': {
              backgroundColor: '#8D9BB3',
            },
          }}
        >
          {stats.map((stat) => {
            const Icon = stat.icon

            return (
              <Paper
                key={stat.title}
                elevation={0}
                onClick={() => navigate({ to: stat.path })}
                sx={{
                  flex: '0 0 240px',
                  minWidth: 0,
                  p: 2.5,
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 3,
                  cursor: 'pointer',
                  transition: '0.2s',
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    borderColor: stat.color,
                  },
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mb: 2,
                  }}
                >
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: 2,
                      bgcolor: `${stat.color}20`,
                      color: stat.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon />
                  </Box>

                  <ArrowForwardIcon
                    sx={{
                      color: 'text.secondary',
                      fontSize: 20,
                    }}
                  />
                </Box>

                <Typography
                  variant="h4"
                  sx={{ fontWeight: 800, mb: 0.5 }}
                >
                  {isLoading ? (
                    <CircularProgress size={25} />
                  ) : isError ? (
                    '—'
                  ) : (
                    stat.value ?? 0
                  )}
                </Typography>

                <Typography sx={{ fontWeight: 600 }}>
                  {stat.title}
                </Typography>

                <Typography variant="caption" color="text.secondary">
                  {stat.description}
                </Typography>
              </Paper>
            )
          })}
        </Box>
      </Box>

      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, sm: 3 },
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 3,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            mb: 0.5,
          }}
        >
          <AddIcon color="primary" />

          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Szybki dostęp
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: '1fr 1fr',
              lg: 'repeat(4, 1fr)',
            },
            gap: 2,
          }}
        >
          {actions.map((action) => {
            const Icon = action.icon

            return (
              <Button
                key={action.title}
                variant="outlined"
                color="inherit"
                onClick={() => navigate({ to: action.path })}
                sx={{
                  p: 2,
                  minHeight: 90,
                  justifyContent: 'flex-start',
                  textAlign: 'left',
                  borderColor: 'divider',
                  borderRadius: 2,
                  textTransform: 'none',
                  '&:hover': {
                    borderColor: 'primary.main',
                    bgcolor: 'action.hover',
                  },
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                  }}
                >
                  <Icon color="primary" />

                  <Box>
                    <Typography sx={{ fontWeight: 700 }}>
                      {action.title}
                    </Typography>

                    <Typography
                      variant="caption"
                      color="text.secondary"
                    >
                      {action.description}
                    </Typography>
                  </Box>
                </Box>
              </Button>
            )
          })}
        </Box>
      </Paper>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            lg: '1fr 1fr',
          },
          gap: 2,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            p: 3,
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 3,
            minHeight: 220,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              mb: 1,
            }}
          >
            <TrendingUpIcon color="primary" />

            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Aktywność
            </Typography>
          </Box>

          <Typography variant="body2" color="text.secondary">
            Liczba dodanych treści w ciągu ostatnich 30 dni.
          </Typography>

          <Box sx={{ mt: 3, width: '100%', height: 240 }}>
            {isLoading ? (
              <Box
                sx={{
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <CircularProgress />
              </Box>
            ) : isError ? (
              <Typography color="error" variant="body2">
                Nie udało się pobrać danych wykresu.
              </Typography>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dashboard?.daily_activity ?? []}>
                  <defs>
                    <linearGradient
                      id="activityGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#5D87FF"
                        stopOpacity={0.3}
                      />
                      <stop
                        offset="95%"
                        stopColor="#5D87FF"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="rgba(128,128,128,0.2)"
                  />

                  <XAxis
                    dataKey="date"
                    tickFormatter={(value) => {
                      const date = new Date(`${value}T00:00:00`)
                      return `${date.getDate()}.${date.getMonth() + 1}`
                    }}
                    tick={{ fontSize: 11 }}
                    interval={4}
                  />

                  <YAxis
                    allowDecimals={false}
                    tick={{ fontSize: 11 }}
                    width={30}
                  />

                  <Tooltip
                    labelFormatter={(value) =>
                      new Date(`${value}T00:00:00`).toLocaleDateString(
                        'pl-PL',
                      )
                    }
                    formatter={(value) => [value, 'Dodane treści']}
                  />

                  <Area
                    type="monotone"
                    dataKey="total"
                    stroke="#5D87FF"
                    strokeWidth={3}
                    fill="url(#activityGradient)"
                    activeDot={{ r: 6 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </Box>
        </Paper>

        <Paper
          elevation={0}
          sx={{
            p: 3,
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 3,
            minHeight: 220,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              mb: 1,
            }}
          >
            <AutoStoriesIcon color="primary" />

            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Elementy wymagające uwagi
            </Typography>
          </Box>

          <Typography variant="body2" color="text.secondary">
            Treści, które nie zostały jeszcze opublikowane.
          </Typography>

          <Box
            sx={{
              mt: 3,
              display: 'flex',
              flexDirection: 'column',
              gap: 1.5,
            }}
          >
            {isLoading ? (
              <CircularProgress size={24} />
            ) : isError ? (
              <Typography color="error" variant="body2">
                Nie udało się pobrać danych.
              </Typography>
            ) : (
              (() => {
                const unpublishedItems = [
                  {
                    label: 'Nieopublikowane ryby',
                    value: dashboard?.unpublished.fish ?? 0,
                  },
                  {
                    label: 'Nieopublikowane materiały edukacyjne',
                    value: dashboard?.unpublished.education_materials ?? 0,
                  },
                  {
                    label: 'Nieopublikowane quizy',
                    value: dashboard?.unpublished.quizzes ?? 0,
                  },
                  {
                    label: 'Nieopublikowane metody połowu',
                    value: dashboard?.unpublished.fishing_methods ?? 0,
                  },
                  {
                    label: 'Nieopublikowane techniki połowu',
                    value: dashboard?.unpublished.fishing_techniques ?? 0,
                  },
                  {
                    label: 'Nieopublikowane artykuły',
                    value: dashboard?.unpublished.articles ?? 0,
                  },
                  {
                    label: 'Nieopublikowane porady dotyczące zachowania nad wodą',
                    value: dashboard?.unpublished.water_etiquette ?? 0,
                  },
                ]

                const itemsToShow = unpublishedItems.filter(
                  (item) => item.value > 0,
                )

                return itemsToShow.length > 0 ? (
                  itemsToShow.map((item) => (
                    <Box
                      key={item.label}
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 2,
                        p: 2,
                        borderRadius: 2,
                        bgcolor: 'action.hover',
                      }}
                    >
                      <Typography variant="body2">
                        {item.label}
                      </Typography>

                      <Typography
                        sx={{
                          fontWeight: 800,
                          color: 'warning.main',
                          flexShrink: 0,
                        }}
                      >
                        {item.value}
                      </Typography>
                    </Box>
                  ))
                ) : (
                  <Typography
                    variant="body2"
                    color="success.main"
                    sx={{ py: 1 }}
                  >
                    Wszystkie treści są opublikowane.
                  </Typography>
                )
              })()
            )}
          </Box>
        </Paper>
      </Box>
    </Box>
  )
}
