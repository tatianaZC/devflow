import { ProjectCard } from '@/features/projects'
import { PROJECTS } from '@/features/projects/data/projects.data'

export function ProjectsPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
        <span className="text-sm text-gray-400">{PROJECTS.length} projects</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {PROJECTS.map((project) => (
          <ProjectCard
            key={project.id}
            name={project.name}
            description={project.description}
            status={project.status}
            issueCount={project.issueCount}
            members={project.members}
          />
        ))}
      </div>
    </div>
  )
}
