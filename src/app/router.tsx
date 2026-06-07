import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AppShell } from '@/shared/components/AppShell'
import { AuthGuard } from '@/features/auth'
import { LoginPage } from '@/features/auth'
import { ProjectsPage } from '@/pages/ProjectsPage'
import { ProgressPage } from '@/pages/ProgressPage'

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/',
    element: (
      <AuthGuard>
        <AppShell />
      </AuthGuard>
    ),
    children: [
      { index: true, element: <Navigate to="/projects" replace /> },
      { path: 'projects', element: <ProjectsPage /> },
      { path: 'progress', element: <ProgressPage /> },
    ],
  },
])
