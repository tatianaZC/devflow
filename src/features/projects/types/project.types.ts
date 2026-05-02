export type ProjectStatus = 'active' | 'planning' | 'archived'

export interface ProjectMember {
  id: string
  name: string
  avatarUrl?: string
}

export interface Project {
  id: string
  name: string
  description: string
  status: ProjectStatus
  issueCount: number
  members: ProjectMember[]
  updatedAt: string
}
