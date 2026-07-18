import { Router } from 'express';
import { 
  getAppData, 
  createTask, 
  updateTaskPatch, 
  updateSettings 
} from '../controllers/tasksController';

const router = Router();

router.get('/data', getAppData);
router.post('/tasks', createTask);
router.patch('/tasks/:id', updateTaskPatch); // Використовуємо PATCH для мінімальної передачі даних
router.put('/settings', updateSettings);

export default router;