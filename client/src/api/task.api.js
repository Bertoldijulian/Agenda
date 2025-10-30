import axios from 'axios'


export const getAllTasks = async() => await axios.get('http://localhost:4000/tasks');
export const taskRequest = async (task) => await axios.post('http://localhost:4000/tasks', task);
export const deleteTask = async (id) => await axios.delete(`http://localhost:4000/tasks/${id}`);
export const getOneTask = async (id) => await axios.get(`http://localhost:4000/tasks/${id}`);
export const updateTask = async (id, newTask) => await axios.put(`http://localhost:4000/tasks/${id}`, newTask);
export const finishTask = async (id, done) =>
  await axios.put(`http://localhost:4000/tasks/${id}/done`, { done });