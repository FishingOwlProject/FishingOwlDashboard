import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  beforeLoad: ({ context }) => {
    if (context.auth.isAuthenticated) {
      throw redirect({
        to: '/home',
        replace: true,
      })
    }

    throw redirect({
      to: '/login',
      search: {
        redirect: '/home',
      },
      replace: true,
    })
  },
})