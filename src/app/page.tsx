'use client'

import { useState } from 'react'
import TaskForm from '@/components/TaskForm'
import TaskList from '@/components/TaskList'

export default function Home() {
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const [ addTaskForm, setAddTaskForm ] = useState(false);

  const handleTaskCreated = () => {
    setRefreshTrigger(prev => prev + 1)
  }
  const handleTaskCancel = () => {
    setAddTaskForm(prev => !prev) 
  }

  return (
    <main className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Task Manager
          </h1>
        </header>

        {
          addTaskForm ? <TaskForm onTaskCreated={handleTaskCreated} onTaskCancel = {handleTaskCancel} /> 
          : 
          <div className='flex flex-row justify-end'> 
            <button className='bg-blue-600 hover:bg-blue-700 py-2 px-4 rounded-md mb-4'
            onClick={() => setAddTaskForm(prev => !prev)}
            > + Add Task </button>
          </div>
        }
        
        {
          !addTaskForm && <TaskList refreshTrigger={refreshTrigger} />
        }

      </div>
    </main>
  )
}
