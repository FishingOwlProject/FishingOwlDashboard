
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

import { useFetchFishCount } from '../hooks/useFetchFishCount'
import { useFetchArticles } from '../hooks/useFetchArticles'
import { useFetchEducationMaterials } from '../hooks/useFetchEducationMaterials'
import { useFetchEducationQuizzes } from '../hooks/useFetchEducationQuizzes'

import {
  useFetchWaterEtiquette,
} from '../Pages/WaterEtiquette/WaterEtiquetteTable/useFetchWaterEtiquette'

import {
  useFetchFishingMethods,
  useFetchFishingTechniques,
} from '../Pages/FishingMethod/FishingTable/useFetchFishingData'

export const Route = createFileRoute('/home')({
  component: RouteComponent,
})

function RouteComponent() {
  const navigate = useNavigate()

  const {
    data: fishCount,
    isLoading: fishCountLoading,
    isError: fishCountError,
  } = useFetchFishCount()

  const {
    data: methods,
    isLoading: methodsLoading,
    isError: methodsError,
  } = useFetchFishingMethods()

  const {
    data: techniques,
    isLoading: techniquesLoading,
    isError: techniquesError,
  } = useFetchFishingTechniques()

  const {
    data: etiquette,
    isLoading: etiquetteLoading,
    isError: etiquetteError,
  } = useFetchWaterEtiquette()

  const {
    data: materials,
    isLoading: materialsLoading,
    isError: materialsError,
  } = useFetchEducationMaterials()

  const {
    data: quizzes,
    isLoading: quizzesLoading,
    isError: quizzesError,
  } = useFetchEducationQuizzes()

  const {
    data: articles,
    isLoading: articlesLoading,
    isError: articlesError,
  } = useFetchArticles()

  const statsRef = useRef<HTMLDivElement>(null)

  const scrollStats = (direction: 'left' | 'right') => {
    if (!statsRef.current) return

    statsRef.current.scrollBy({
      left: direction === 'right' ? 280 : -280,
      behavior: 'smooth',
    })
  }
  const stats = [
    {
      title: 'Ryby',
      value: fishCountLoading
        ? null
        : fishCountError
          ? '—'
          : fishCount?.count ?? 0,
      description: 'Gatunki w bazie',
      icon: PhishingIcon,
      color: '#5D87FF',
      path: '/fish',
    },
    {
      title: 'Metody połowu',
      value: methodsLoading
        ? null
        : methodsError
          ? '—'
          : methods?.length ?? 0,
      description: 'Metody w bazie',
      icon: WaterIcon,
      color: '#13C9A6',
      path: '/fishingMethod?type=method',
    },
    {
      title: 'Techniki połowu',
      value: techniquesLoading
        ? null
        : techniquesError
          ? '—'
          : techniques?.length ?? 0,
      description: 'Techniki w bazie',
      icon: TrendingUpIcon,
      color: '#29B6F6',
      path: '/fishingMethod?type=technique',
    },
    {
      title: 'Zachowanie nad wodą',
      value: etiquetteLoading
        ? null
        : etiquetteError
          ? '—'
          : etiquette?.length ?? 0,
      description: 'Zasady i porady',
      icon: WaterIcon,
      color: '#AB8CE4',
      path: '/waterEtiquette',
    },

    {
      title: 'Materiały edukacyjne',
      value: materialsLoading
        ? null
        : materialsError
          ? '—'
          : materials?.length ?? 0,
      description: 'Pliki PDF i filmy',
      icon: FolderIcon,
      color: '#5D87FF',
      path: '/material',
    },

    {
      title: 'Quizy',
      value: quizzesLoading
        ? null
        : quizzesError
          ? '—'
          : quizzes?.length ?? 0,
      description: 'Quizy w bazie',
      icon: QuizIcon,
      color: '#FFAE1F',
      path: '/quiz',
    },
    {
      title: 'Artykuły',
      value: articlesLoading
        ? null
        : articlesError
          ? '—'
          : articles?.length ?? 0,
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
            pb: 1,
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
                  {stat.value === null ? (
                    <CircularProgress size={25} />
                  ) : (
                    stat.value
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

        <Typography
          color="text.secondary"
          variant="body2"
          sx={{ mb: 3 }}
         >
        </Typography>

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
            Wykres aktywności panelu z ostatnich 30 dni.
          </Typography>

          <Box
            sx={{
              mt: 3,
              minHeight: 110,
              borderRadius: 2,
              bgcolor: 'action.hover',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              px: 2,
            }}
          >
            <Typography variant="body2" color="text.secondary">
              WYKRES
            </Typography>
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
              Ostatnia aktywność
            </Typography>
          </Box>

          <Typography variant="body2" color="text.secondary">
            Ostatnio dodane i edytowane treści.
          </Typography>

          <Box
            sx={{
              mt: 3,
              minHeight: 110,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 2,
              bgcolor: 'action.hover',
              px: 2,
            }}
          >
            <Typography variant="body2" color="text.secondary">
              HISTORIA AKTYWNOSCI.
            </Typography>
          </Box>
        </Paper>
      </Box>

    </Box>
  )
}
