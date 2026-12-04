import { Check, Trash2 } from 'lucide-react';
import type { Task } from '../types/task';

interface TaskItemProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

export function TaskItem({ task, onToggleComplete, onDeleteTask }: TaskItemProps) {
  const formattedDate = new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
  }).format(task.createdAt);

  return (
    <li className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6 transition-colors duration-150 hover:bg-blue-50/40">
      <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
        <button
          type="button"
          onClick={() => onToggleComplete(task.id)}
          aria-pressed={task.completed}
          aria-label={task.completed ? `Mark "${task.text}" as incomplete` : `Mark "${task.text}" as completed`}
          className="flex items-center justify-center w-11 h-11 -ml-2 shrink-0 rounded-lg cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <span
            className={`flex items-center justify-center w-5 h-5 rounded border transition-colors duration-150 ${
              task.completed
                ? 'bg-blue-600 border-blue-600 text-white'
                : 'bg-white border-slate-300 text-transparent hover:border-blue-500'
            }`}
          >
            <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
          </span>
        </button>

        <div className="min-w-0 flex-1 py-1">
          <p
            onClick={() => onToggleComplete(task.id)}
            className={`text-base leading-snug break-words cursor-pointer select-none transition-colors duration-150 ${
              task.completed ? 'line-through text-slate-400' : 'text-slate-900 font-medium'
            }`}
          >
            {task.text}
          </p>

          <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
            <span className={task.completed ? 'text-blue-700 font-medium' : 'text-slate-500'}>
              {task.completed ? 'Completed' : 'Pending'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Added {formattedDate}</span>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onDeleteTask(task.id)}
        aria-label={`Delete task "${task.text}"`}
        className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-red-50 hover:text-red-700 hover:border-red-200 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
      >
        <Trash2 className="w-4 h-4" aria-hidden="true" />
        <span>Delete</span>
      </button>
    </li>
  );
}
