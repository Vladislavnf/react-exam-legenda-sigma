export type TaskStatus = "active" | "deleted" | "completed";

export interface Task {
  id: number;
  title: string;
  description: string;
  tags: string[];
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
  completedAt?: string | null;

  backgroundColor?: string;
  backgroundImage?: string;
  backgroundOpacity?: number;
  backgroundSize?: string;
  backgroundPosition?: string;

  titleSize?: number;
  descriptionSize?: number;
  
  titleColor?: string;
  textColor?: string;
  tagColor?: string;

  fontFamily?: string;
  noteType?: "text" | "voice";
  voiceNote?: string; 
}
