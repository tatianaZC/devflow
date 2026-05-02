import { useProgressStore } from '../hooks/useProgressStore'
import { PhaseCard } from './PhaseCard'
import { ProgressBar } from './ProgressBar'

export function ProgressPage() {
  const { phases, toggleTask, getPhaseProgress, globalProgress } = useProgressStore()

  return (
    <div className="max-w-3xl mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">My Progress</h1>
        <p className="text-gray-500 mt-1">Overall roadmap progress</p>
        <div className="mt-4">
          <ProgressBar value={globalProgress} label="Total progress" />
        </div>
      </div>

      <div className="flex flex-col gap-6">
        {phases.map((phase) => (
          <PhaseCard
            key={phase.id}
            phase={phase}
            progress={getPhaseProgress(phase.id)}
            onToggle={toggleTask}
          />
        ))}
      </div>
    </div>
  )
}
