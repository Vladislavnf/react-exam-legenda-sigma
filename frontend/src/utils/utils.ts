import type { Task } from "../types/Task";
/**
 * Функция слияния старых задач из локального кэша и новых измененных задач от сервера.
 * @param currentTasks - задачи, которые уже лежат в localStorage на клиенте.
 * @param updatedTasks - новые/измененные задачи, которые прислал сервер.
 */
export const mergeTasks = (currentTasks: Task[], updatedTasks: Task[]): Task[] => {
  // Чтобы не делать вложенный цикл (O(N^2)), используем Map.
  // Это значительно ускоряет поиск и замену элементов.
  const taskMap = new Map<number, Task>();

currentTasks.forEach(task => {
  taskMap.set(task.id, task);
});

updatedTasks.forEach(task => {
  taskMap.set(task.id, task);
});

  // Превращаем карту обратно в плоский массив задач
  return Array.from(taskMap.values());
};