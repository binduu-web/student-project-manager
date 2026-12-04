import type { Task } from '../types/task';

const STORAGE_KEY = 'student_tasks';

/**
 * Loads saved tasks from the browser's LocalStorage.
 * Returns an empty array if nothing is saved yet or if stored data is invalid.
 */
export function loadTasks(): Task[] {
  try {
    const rawData = window.localStorage.getItem(STORAGE_KEY);
    if (!rawData) {
      return [];
    }

    const parsed: unknown = JSON.parse(rawData);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(
      (item): item is Task =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.id === 'string' &&
        typeof item.text === 'string' &&
        typeof item.completed === 'boolean' &&
        typeof item.createdAt === 'number'
    );
  } catch {
    return [];
  }
}

/**
 * Saves the current list of tasks to the browser's LocalStorage.
 */
export function saveTasks(tasks: Task[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully
  }
}
