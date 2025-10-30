import { useEffect } from "react"
import TaskCard from "../components/TaskCard";
import { UseTasks } from "../context/TaskContext";

function TasksPage() {

  const {tasks, loadTasks} = UseTasks();


  useEffect(() => {
    
    loadTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

  return (
    <div className="max-w-4xl mx-auto mt-14 pt-8 px-4">
      <h1 className="text-3xl font-bold mb-6 text-gray-200 text-center">TAREAS</h1>
      <div className="grid sm:grid-cols-2 gap-4">
        {tasks.length === 0 ? (
                <h1>No hay tareas disponibles</h1>
            ) : (
                tasks.map(task => (
                    <TaskCard task={task} key={task.id} />
                ))
        )}
      </div>  
    </div>
  )
}

export default TasksPage