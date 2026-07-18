import { Request, Response } from 'express';
import { taskService } from '../services/taskService';
import { Task } from '../types/Task';

export const getAppData = async (req: Request, res: Response) => {
  try 
  {
    const data = await taskService.getData();
    const lastSync = req.query.lastSync as string;

    if (lastSync)
    {
      data.tasks = data.tasks.filter((task) => task.updatedAt > lastSync);
    }

    res.json(data);
  } 
  catch (error)
  {
    res.status(500).json({ message: 'Помилка при завантаженні даних' });
  }
};

export const createTask = async (req: Request, res: Response) => {
  try {
    const { title, description, tags, backgroundColor, bgImage } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: 'Шапка та опис є обов’язковими' });
    }

    const data = await taskService.getData();
    
    const now = new Date().toISOString();
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      description,
      tags: tags || [],
      status: 'active',
      createdAt: now,
      updatedAt: now,
      backgroundColor: backgroundColor || '#ffffff',
      bgImage: bgImage || { opacity: 1 },
    };

    data.tasks.push(newTask);
    await taskService.saveData(data);
    
    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({ message: 'Помилка при створенні картки' });
  }
};

export const updateTaskPatch = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body; // Приймає лише змінені поля для оптимізації

    const data = await taskService.getData();
    const taskIndex = data.tasks.findIndex((t) => t.id === id);

    if (taskIndex === -1) {
      return res.status(404).json({ message: 'Картку не знайдено' });
    }

    // Заборона редагування дат створення з фронтенду
    delete updates.createdAt;
    delete updates.id;

    const currentTask = data.tasks[taskIndex];

    // Логіка зміни статусів відповідно до ТЗ
    if (updates.status === 'deleted' && currentTask.status !== 'deleted') {
      updates.deletedAt = new Date().toISOString();
    } else if (updates.status === 'completed' && currentTask.status !== 'completed') {
      updates.completedAt = new Date().toISOString();
    } else if (updates.status === 'active') {
      // Якщо відновлюємо картку
      updates.deletedAt = undefined;
      updates.completedAt = undefined;
    }

    // Оновлюємо картку, зливаючи старі дані та оптимізований PATCH пакет
    const updatedTask: Task = {
      ...currentTask,
      ...updates,
      updatedAt: new Date().toISOString(), 
    };

    data.tasks[taskIndex] = updatedTask;
    await taskService.saveData(data);

    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: 'Помилка при оновленні картки' });
  }
};

export const updateSettings = async (req: Request, res: Response) => {
  try {
    const data = await taskService.getData();
    data.settings = { ...data.settings, ...req.body };
    
    await taskService.saveData(data);
    res.json(data.settings);
  } catch (error) {
    res.status(500).json({ message: 'Помилка при збереженні налаштувань' });
  }
};