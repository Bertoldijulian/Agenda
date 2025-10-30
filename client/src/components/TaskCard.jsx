import { UseTasks } from "../context/TaskContext";
import { useNavigate } from "react-router-dom";


/* eslint-disable react/prop-types */

function TaskCard({ task }) {

  const { taskDelete, taskFinish } = UseTasks();

  const navigate = useNavigate();

  const handleDone = async () => {
    await taskFinish(task.id)
  };
  

  return (
      <div className= {`p-4 mb-4 rounded-2xl shadow-md border transition-all duration-300
      ${task.done ? "bg-green-100 border-green-400" : "bg-red-100 border-red-400"}
      hover:shadow-lg`}>
        <h2 className="text-xl font-semibold text-gray-800">{task.title}</h2>
        <p className="text-gray-600 mb-2">{task.description}</p>
        <span 
          className={`inline-block px-2 py-1 rounded-full text-sm font-medium mb-2
          ${task.done ? "bg-green-300 text-green-900" : "bg-red-300 text-red-900"}`}>{task.done ? "Tarea realizada " : "Tarea pendiente "}
        </span>
        <p className="text-xs text-gray-500 mb-4">
          Creada el {new Date(task.createAt).toLocaleString()}
        </p>
        <div className="flex gap-2 mt-2">
          <button
            onClick={() => taskDelete(task.id)}
            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm transition-colors"
          >
            Eliminar
          </button>
          <button
            onClick={() => navigate(`/edit/${task.id}`)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg text-sm transition-colors"
          >
            Editar
          </button>
          <button
            onClick={() => handleDone(task.done)}
            className="bg-gray-400 hover:bg-gray-600 text-white px-3 py-1 rounded-lg text-sm transition-colors"
          >
            Realizado
          </button>
        </div>
      </div>
  )
}

export default TaskCard