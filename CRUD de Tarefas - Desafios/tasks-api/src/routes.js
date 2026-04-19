import { Router } from 'express';
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  completeTask,
  importTasks
} from './controllers/tasksController.js';

const routes = Router();

routes.post('/tasks', createTask);
routes.get('/tasks', getTasks);
routes.put('/tasks/:id', updateTask);
routes.delete('/tasks/:id', deleteTask);
routes.patch('/tasks/:id/complete', completeTask);
routes.post('/tasks/import', importTasks);

export default routes;