import type { Task } from "./types/Task";

const BASE_URL = "http://localhost:5000";

interface AppData {
  tasks: Task[];
  settings: {
    cardBgColor: string;
    padding: number;
    titleFontSize: number;
    descFontSize: number;
  };
}

export const fetchTasks = async (
  lastSync: string | null
): Promise<Task[]> => {
  const url = new URL(`${BASE_URL}/api/data`);

  if (lastSync) {
    url.searchParams.append("lastSync", lastSync);
  }

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error("Помилка при завантаженні задач");
  }

  const data: AppData = await response.json();

  return data.tasks;
};