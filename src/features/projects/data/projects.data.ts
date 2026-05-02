import { type Project } from '../types/project.types'

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    name: 'DevFlow',
    description: 'Project and task manager for dev teams.',
    status: 'active',
    issueCount: 12,
    members: [
      { id: 'u-1', name: 'Tatiana Zapata' },
      { id: 'u-2', name: 'Claudia Cano' },
    ],
    updatedAt: '2026-04-14T10:00:00Z',
  },
  {
    id: 'proj-2',
    name: 'API Gateway',
    description: 'Centralized gateway for microservices routing.',
    status: 'planning',
    issueCount: 4,
    members: [
      { id: 'u-1', name: 'Tatiana Zapata' },
    ],
    updatedAt: '2026-04-10T08:30:00Z',
  },
  {
    id: 'proj-3',
    name: 'Design System',
    description: 'Shared component library and visual guidelines.',
    status: 'archived',
    issueCount: 31,
    members: [
      { id: 'u-2', name: 'Claudia Cano' },
      { id: 'u-3', name: 'Maria Lopez' },
      { id: 'u-4', name: 'Victor Hugo' },
    ],
    updatedAt: '2026-03-01T14:00:00Z',
  },
]
