
import { Route, Routes } from 'react-router-dom'
import './App.css'
import TasksPage from './pages/TasksPage'
import TaskForm from './pages/TaskForm'
import NotFoundPage from './pages/NotFoundPage'
import NavBar from './components/NavBar'
import { TaskContextProvider } from './context/TaskContext'

function App() {

  return (
    <div className='bg-white dark:bg-gray-900 rounded-lg ring shadow-xl ring-gray-900/5'>
      <TaskContextProvider>
        <NavBar/>
        <Routes>
          <Route path='/' element={<TasksPage/>} />
          <Route path='/new' element={<TaskForm/>} />
          <Route path='/edit/:id' element={<TaskForm/>} />
          <Route path='*' element={ <NotFoundPage/>} />
        </Routes>
      </TaskContextProvider>
    </div>

  )
}

export default App
