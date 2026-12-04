import { useRef, useState, type FormEvent } from 'react';
import { Plus } from 'lucide-react';

interface TaskInputProps {
  onAddTask: (text: string) => void;
}

export function TaskInput({ onAddTask }: TaskInputProps) {
  const [taskText, setTaskText] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedText = taskText.trim();
    if (!trimmedText) {
      setErrorMessage('Please enter a task before clicking Add Task.');
      inputRef.current?.focus();
      return;
    }

    onAddTask(trimmedText);
    setTaskText('');
    setErrorMessage('');
    inputRef.current?.focus();
  }

  return (
    <form onSubmit={handleSubmit} className="w-full" noValidate>
      <label htmlFor="new-task-input" className="block text-sm font-medium text-slate-700 mb-2">
        New study task
      </label>

      <div className="flex flex-col sm:flex-row gap-3">
        <input
          ref={inputRef}
          id="new-task-input"
          type="text"
          value={taskText}
          onChange={(event) => {
            setTaskText(event.target.value);
            if (errorMessage) {
              setErrorMessage('');
            }
          }}
          placeholder="e.g., Read Chapter 4 for Biology or finish math worksheet"
          maxLength={200}
          aria-invalid={Boolean(errorMessage)}
          aria-describedby={errorMessage ? 'task-input-error' : undefined}
          className="flex-1 min-h-[44px] px-4 py-2.5 text-base text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:border-blue-600"
        />

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Add Task</span>
        </button>
      </div>

      {errorMessage && (
        <p id="task-input-error" role="alert" className="mt-2 text-sm text-red-600">
          {errorMessage}
        </p>
      )}
    </form>
  );
}
