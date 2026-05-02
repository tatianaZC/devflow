export type TaskStatus = 'pending' | 'in-progress' | 'done'
export type PhaseId = 'phase-1' | 'phase-2' | 'phase-3' | 'phase-4'

export interface ProgressTask {
  id: string
  label: string
  status: TaskStatus
  phase: PhaseId
}

export interface Phase {
  id: PhaseId
  title: string
  description: string
  tasks: ProgressTask[]
}
