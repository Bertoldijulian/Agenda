import { Router } from "express";
import { createTask, deleteTask, getTask, getTasks, updateTask, updateTaskDone } from "../controllers/tasks.controllers.js";

const router = Router();

router.get('/tasks', getTasks);

router.get('/tasks/:id', getTask);

router.post('/tasks', createTask);

router.put('/tasks/:id', updateTask);

router.delete('/tasks/:id', deleteTask);

router.put("/tasks/:id/done", updateTaskDone);



export default router;