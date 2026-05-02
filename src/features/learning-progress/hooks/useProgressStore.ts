import { useState, useMemo } from 'react'
import { PHASES } from '../data/progress.data'
import { type Phase, type PhaseId, type TaskStatus } from '../types/progress.types'

export function useProgressStore() {
  const [phases, setPhases] = useState<Phase[]>(() => {
    const saved = localStorage.getItem('devflow-progress')
    return saved ? JSON.parse(saved) : PHASES
  })

  const toggleTask = (taskId: string) => {
    setPhases((prev) => {
      const next = prev.map((phase) => ({
        ...phase,
        tasks: phase.tasks.map((task) =>
          task.id === taskId
            ? { ...task, status: (task.status === 'done' ? 'pending' : 'done') as TaskStatus }
            : task
        ),
      }))
      localStorage.setItem('devflow-progress', JSON.stringify(next))
      return next
    })
  }

  const getPhaseProgress = (phaseId: PhaseId): number => {
    const phase = phases.find((p) => p.id === phaseId)
    if (!phase) return 0
    const done = phase.tasks.filter((t) => t.status === 'done').length
    return Math.round((done / phase.tasks.length) * 100)
  }

  const globalProgress = useMemo(() => {
    const allTasks = phases.flatMap((p) => p.tasks)
    const done = allTasks.filter((t) => t.status === 'done').length
    return Math.round((done / allTasks.length) * 100)
  }, [phases])

  return { phases, toggleTask, getPhaseProgress, globalProgress }
}
