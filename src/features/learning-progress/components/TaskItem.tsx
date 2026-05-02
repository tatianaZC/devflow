import { type ProgressTask } from '../types/progress.types'

interface TaskItemProps {
  task: ProgressTask
  onToggle: (id: string) => void
}

export function TaskItem({ task, onToggle }: TaskItemProps) {
  return (
    <li className="flex items-center gap-3 py-2">
      <input
        type="checkbox"
        id={task.id}
        checked={task.status === 'done'}
        onChange={() => onToggle(task.id)}
        className="w-4 h-4 accent-indigo-500 cursor-pointer"
      />
      <label
        htmlFor={task.id}
        className={`text-sm cursor-pointer select-none ${
          task.status === 'done' ? 'line-through text-gray-400' : 'text-gray-700'
        }`}
      >
        {task.label}
      </label>
    </li>
  )
}
