import { useEffect, useState } from 'react';
import { BookOpen, CheckCircle2, ClipboardList } from 'lucide-react';
import { TaskInput } from './components/TaskInput';
import { TaskItem } from './components/TaskItem';
import type { Task, TaskFilter } from './types/task';
import { loadTasks, saveTasks } from './utils/storage';

function createTaskId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export default function App() {
  // Load saved tasks immediately from LocalStorage on initial render
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks());
  const [filter, setFilter] = useState<TaskFilter>('all');

  // Save tasks to LocalStorage whenever the task list changes
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  function handleAddTask(text: string) {
    const newTask: Task = {
      id: createTaskId(),
      text,
      completed: false,
      createdAt: Date.now(),
    };

    setTasks((prevTasks) => [newTask, ...prevTasks]);
  }

  function handleToggleComplete(id: string) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function handleDeleteTask(id: string) {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  }

  function handleClearCompleted() {
    setTasks((prevTasks) => prevTasks.filter((task) => !task.completed));
  }

  const totalCount = tasks.length;
  const completedCount = tasks.filter((task) => task.completed).length;
  const pendingCount = totalCount - completedCount;
  const completionPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Blue and white header */}
      <header className="bg-blue-600 text-white border-b border-blue-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-white/15 shrink-0">
              <BookOpen className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">
                Student Task Manager
              </h1>
              <p className="mt-1 text-sm sm:text-base text-blue-100">
                Keep track of your assignments, readings, and daily study tasks.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main workspace */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Task creation card */}
        <section
          aria-label="Add a new task"
          className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6"
        >
          <TaskInput onAddTask={handleAddTask} />
        </section>

        {/* Task summary, progress, and filter toolbar */}
        <section aria-label="Task list" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600 tabular-nums">
                <span className="font-semibold text-slate-900">{totalCount} total</span>
                <span aria-hidden="true">·</span>
                <span>{pendingCount} pending</span>
                <span aria-hidden="true">·</span>
                <span className="text-blue-700 font-medium">{completedCount} completed</span>
              </div>

              {totalCount > 0 && (
                <div className="flex items-center gap-3">
                  <progress
                    value={completionPercent}
                    max={100}
                    aria-label="Task completion progress"
                    className="w-40 sm:w-48 h-2 rounded-full overflow-hidden appearance-none bg-slate-200 [&::-webkit-progress-bar]:bg-slate-200 [&::-webkit-progress-value]:bg-blue-600 [&::-webkit-progress-value]:transition-all [&::-webkit-progress-value]:duration-200 [&::-moz-progress-bar]:bg-blue-600"
                  />
                  <span className="text-xs font-medium text-slate-500 tabular-nums">
                    {completionPercent}% done
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Filter segmented buttons */}
              <div
                role="group"
                aria-label="Filter tasks"
                className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
              >
                <button
                  type="button"
                  onClick={() => setFilter('all')}
                  aria-pressed={filter === 'all'}
                  className={`min-h-[36px] px-3 py-1.5 text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    filter === 'all'
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  All
                </button>
                <button
                  type="button"
                  onClick={() => setFilter('active')}
                  aria-pressed={filter === 'active'}
                  className={`min-h-[36px] px-3 py-1.5 text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    filter === 'active'
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Pending
                </button>
                <button
                  type="button"
                  onClick={() => setFilter('completed')}
                  aria-pressed={filter === 'completed'}
                  className={`min-h-[36px] px-3 py-1.5 text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    filter === 'completed'
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Completed
                </button>
              </div>

              {completedCount > 0 && (
                <button
                  type="button"
                  onClick={handleClearCompleted}
                  className="min-h-[40px] px-3.5 py-2 text-sm font-medium text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  Clear completed
                </button>
              )}
            </div>
          </div>

          {/* Task list surface */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            {filteredTasks.length > 0 ? (
              <ul className="divide-y divide-slate-100">
                {filteredTasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggleComplete={handleToggleComplete}
                    onDeleteTask={handleDeleteTask}
                  />
                ))}
              </ul>
            ) : tasks.length === 0 ? (
              <div className="px-6 py-12 text-center">
                <div className="mx-auto flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 text-blue-600 mb-4">
                  <ClipboardList className="w-6 h-6" aria-hidden="true" />
                </div>
                <h2 className="text-base font-semibold text-slate-900">
                  No tasks yet
                </h2>
                <p className="mt-1.5 text-sm text-slate-500 max-w-md mx-auto">
                  Add your first assignment, project, or study goal using the input box above. Your tasks are saved automatically in your browser.
                </p>
              </div>
            ) : (
              <div className="px-6 py-12 text-center">
                <div className="mx-auto flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 text-blue-600 mb-4">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <h2 className="text-base font-semibold text-slate-900">
                  {filter === 'active' ? 'No pending tasks' : 'No completed tasks yet'}
                </h2>
                <p className="mt-1.5 text-sm text-slate-500">
                  {filter === 'active'
                    ? 'Great job! Every task on your list is completed.'
                    : 'Check off a task to mark it as completed.'}
                </p>
                <button
                  type="button"
                  onClick={() => setFilter('all')}
                  className="mt-4 inline-flex items-center justify-center min-h-[40px] px-4 py-2 text-sm font-medium text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors duration-150 whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  Show all tasks
                </button>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
