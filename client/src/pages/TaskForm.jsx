import {Formik, Form} from 'formik';
import { UseTasks } from '../context/TaskContext';
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';


function TaskForm() {

  const {createTask, getTask, taskUpdate} = UseTasks();
  
  const [task, setTask] = useState({
    title: "",
    description: "",
  });

  const params = useParams();

  const navitage = useNavigate();

  useEffect(() => {
    const loadTask = async() => {
      if(params.id){
      const task = await getTask(params.id);
      setTask({
        title: task.title,
        description: task.description,
      });
      }
    };
    loadTask(); 
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id]);

  return (
    <div className="bg-slate-900 min-h-screen pt-16 pb-12 text-white font-inter">
      <h1 className="text-4xl font-extrabold text-center mb-10 tracking-tight">
        {params.id ? "Editar Tarea" : "Nueva Tarea"}
      </h1>

      <Formik 
        initialValues={task}
        enableReinitialize={true}
        onSubmit={async (values) => {

          if(params.id) {
            await taskUpdate(params.id, values);
            
          } else {
            await createTask(values);
          }
          navitage("/");
        }}
      >    
        {({
          handleChange, handleSubmit, values, isSubmitting
        }) => (
          <Form onSubmit={handleSubmit} className="max-w-md mt-14 mx-auto bg-gray-800 p-6 rounded-2xl shadow-lg text-white space-y-4">
            <h2 className="text-2xl font-semibold text-center mb-4">Crear / Editar Tarea</h2>
            <div>
              <label className="block text-sm font-medium mb-1">Título</label>
              <input
                type="text"
                name="title"
                placeholder="Escribir un título"
                onChange={handleChange}
                value={values.title}
                className="w-full px-3 py-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Descripción</label>
              <textarea
                name="description"
                rows={3}
                placeholder="Escribir una descripción"
                onChange={handleChange}
                value={values.description}
                className="w-full px-3 py-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400 resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-2 rounded-lg text-white font-semibold transition-all
                ${isSubmitting
                  ? "bg-gray-500 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 active:bg-blue-800"
                }`}
            >
              {isSubmitting ? "Guardando..." : "Guardar"}
            </button>
          </Form>
        )}   
      </Formik>
    </div>
  )
}

export default TaskForm