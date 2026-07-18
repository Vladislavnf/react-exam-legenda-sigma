export type TaskStatus = 'active' | 'deleted' | 'completed';

export interface TaskBgImage {
  url?: string;
  base64?: string; // Для локально завантажених картинок з пристрою
  opacity?: number;
  size?: string;
  position?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  tags: string[];
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string;
  completedAt?: string;
  backgroundColor?: string;
  bgImage?: TaskBgImage;
}

export interface GlobalSettings {
  cardBgColor: string;
  padding: number;
  titleFontSize: number;
  descFontSize: number;
}

export interface AppSchema {
  tasks: Task[];
  settings: GlobalSettings;
}