import { type Phase } from '../types/progress.types'
import { ProgressBar } from './ProgressBar'
import { TaskItem } from './TaskItem'

interface PhaseCardProps {
  phase: Phase
  progress: number
  onToggle: (taskId: string) => void
}

export function PhaseCard({ phase, progress, onToggle }: PhaseCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-900">{phase.title}</h2>
        <p className="text-sm text-gray-500 mt-1">{phase.description}</p>
      </div>
      <ProgressBar value={progress} label="Progress" />
      <ul className="mt-4 divide-y divide-gray-100">
        {phase.tasks.map((task) => (
          <TaskItem key={task.id} task={task} onToggle={onToggle} />
        ))}
      </ul>
    </div>
  )
}
