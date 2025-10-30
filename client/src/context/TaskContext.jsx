import { createContext, useContext, useState } from "react";
import PropTypes from "prop-types";
import { getAllTasks, deleteTask, taskRequest, getOneTask, updateTask, finishTask } from "../api/task.api";


// eslint-disable-next-line react-refresh/only-export-components
export const TaskContext = createContext();

export const UseTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTaks must to be used within in a TaskContextProvider"); 
  }
  return context;
}

export const TaskContextProvider = ({ children }) => {

  const [tasks, setTasks] = useState([]);

  const [setError] = useState(null);

  async function loadTasks() {
      try {
        const response = await getAllTasks();
        setTasks(response.data);
      } catch (error) {
        setError("Error al cargar las tareas");
        console.error(error);
      }
  };

  const taskDelete = async (id) => {
    try {
      // eslint-disable-next-line no-unused-vars
      const response = await deleteTask(id);
      setTasks(tasks.filter( task => task.id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  const createTask = async (task) => {
    try {
          await taskRequest(task);
        } catch (error) {
          console.log(error);
        }
  };
  const getTask = async (id) => {
    try {
      const response = await getOneTask(id);
      return response.data
    } catch (error) {
      console.log(error);
    }
  };

  const taskUpdate = async (id, newTask) => {
    try {
      const response = await updateTask(id, newTask);
      console.log(response)
    } catch (error) {
      console.log(error);
    }
  };

  const taskFinish = async (id) => {
    try {
    const taskFound = tasks.find((task) => task.id == id);
    if (!taskFound) return; // Evita errores si no encuentra la tarea

    const newDoneValue = !taskFound.done;
    await finishTask(id, newDoneValue);
    setTasks(tasks.map(task => task.id === id ? { ...task, done: newDoneValue } : task));
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <TaskContext.Provider value={{ tasks, loadTasks, taskDelete, createTask, getTask, taskUpdate, taskFinish}}>
      { children }
    </TaskContext.Provider>
  );
};

TaskContextProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
