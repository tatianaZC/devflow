import { Avatar } from '@/shared/components/Avatar'
import { Badge } from '@/shared/components/Badge'
import { type Project, type ProjectStatus } from '../types/project.types'

const statusVariant: Record<ProjectStatus, 'done' | 'in-progress' | 'todo'> = {
  active:   'in-progress',
  planning: 'todo',
  archived: 'done',
}

const statusLabel: Record<ProjectStatus, string> = {
  active:   'Active',
  planning: 'Planning',
  archived: 'Archived',
}

type ProjectCardProps = Pick<Project, 'name' | 'description' | 'status' | 'issueCount' | 'members'>

export function ProjectCard({ name, description, status, issueCount, members }: ProjectCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 flex flex-col gap-3 hover:shadow-sm transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <h2 className="font-semibold text-gray-900">{name}</h2>
        <Badge variant={statusVariant[status]} label={statusLabel[status]} />
      </div>

      <p className="text-sm text-gray-500 line-clamp-2">{description}</p>

      <div className="flex items-center justify-between mt-auto">
        <span className="text-xs text-gray-400">{issueCount} issues</span>
        <div className="flex -space-x-2">
          {members.slice(0, 4).map((member) => (
            <Avatar key={member.id} name={member.name} src={member.avatarUrl} size="sm" />
          ))}
        </div>
      </div>
    </div>
  )
}
