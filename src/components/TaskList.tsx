'use client'

import { useState, useEffect } from 'react'
import toast, { Toaster } from 'react-hot-toast';

interface Task {
  id: string
  title: string
  description: string | null
  completed: boolean
  createdAt: string
  updatedAt: string
  deadline : string
}

interface TaskListProps {
  refreshTrigger: number
}

export default function TaskList({ refreshTrigger }: TaskListProps) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  
  const fetchTasks = async () => {
    try {
      const response = await fetch('/api/tasks')
      if (response.ok) {
        const data = await response.json()
        setTasks(data)
      }
    } catch (error) {
      console.error('Failed to fetch tasks:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [refreshTrigger])

  const toggleComplete = async (id: string, completed: boolean) => {
    const loadingToast = toast.loading("Task is updating...");
    try {

      const response = await fetch(`/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !completed })
      })

      toast.dismiss(loadingToast)

      if (response.ok) {
        toast.success("Task updated successfully.")
        fetchTasks()
      } else {
        const errorData = await response.json();
        toast.error(errorData.error || "Failed to update task.")
      }
    } catch (error) {
      console.error('Failed to update task:', error)
      toast.error("Network Error. Please, try again later.")
    }
  }

  const deleteTask = async (id: string) => {
    if (!confirm('Are you sure you want to delete this task?')) return

    const loadingToast = toast.loading("Task is deleting...")

    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'DELETE'
      })

      toast.dismiss(loadingToast)

      if (response.ok) {
        toast.success("Task deleted Successfully.")
        fetchTasks()
      } else {
        const errorData = await response.json()
        toast.error(errorData.error || "Failed to delete the task.")
      }
    } catch (error) {
      console.error('Failed to delete task:', error)
      toast.error("Network Error. Please, Try again later.")
    } 
  }

  if (loading) {
    return <div className="text-center py-8 text-gray-800">Loading tasks...</div>
  }

  if (tasks.length === 0) {
    return (
      <div className="text-center py-8 text-gray-600">
        No tasks yet. Add your first task above!
      </div>
    )
  }

  return (
    <div className="flex flex-wrap gap-3">
      <Toaster position="top-center" />
      {tasks.map((task) => (
        <div
          key={task.id}
          className={`bg-white p-6 rounded-lg max-w-[400px] flex flex-col justify-between ${
            task.completed ? 'border-green-500 bg-green-50' : 'border-blue-500'
          }`}
        >
          <div className="">
            <div className="flex-1">
              <p className="text-sm text-gray-500 my-2">
                Created: {new Date(task.createdAt).toLocaleDateString()}
              </p>
              <h3 className={`text-lg font-semibold ${
                task.completed ? 'line-through text-gray-600' : 'text-gray-800'
              }`}>
                {task.title}
              </h3>
              {task.description && (
                <p className={`mt-2 ${
                  task.completed ? 'text-gray-500' : 'text-gray-600'
                }`}>
                  {task.description}
                </p>
              )}
              <p className="text-sm text-red-400 mt-2">
                Dealine: {new Date(task.deadline).toLocaleDateString()}
              </p>
            </div>

            <div className='flex flex-row justify-between items-center'>

                {
                  task.completed ? 
                  <button className='px-3 py-2 bg-green-600 text-white rounded-full inline-block my-4 text-sm'
                  onClick={() => toggleComplete(task.id, task.completed)}
                  >
                    Completed
                  </button> 
                  :
                  <button className='px-3 py-2 bg-red-400 text-white rounded-full inline-block my-4 text-sm' 
                  onClick={() => toggleComplete(task.id, task.completed)}
                  >
                    Incomplete
                  </button>
                }

                <div className="flex space-x-2 ml-4">

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="px-3 py-1 rounded-lg text-red-700 cursor-pointer transition duration-200 bg-red-200 hover:bg-red-300"
                  >
                    Delete
                  </button>
              </div>

            </div>

          </div>
          
        </div>

      ))}
    </div>
  )
}