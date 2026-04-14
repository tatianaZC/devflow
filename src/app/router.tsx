import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AppShell } from '@/shared/components/AppShell'
import { ProjectsPage } from '@/pages/ProjectsPage'
import { ProgressPage } from '@/pages/ProgressPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <Navigate to="/projects" replace /> },
      { path: 'projects', element: <ProjectsPage /> },
      { path: 'progress', element: <ProgressPage /> },
    ],
  },
])
