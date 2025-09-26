'use client'

import { useState } from 'react'
import toast, { Toaster } from 'react-hot-toast';

interface TaskFormProps {
  
  onTaskCreated: () => void,
  onTaskCancel: () => void

}

export default function TaskForm({ onTaskCreated, onTaskCancel }: TaskFormProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [deadline, setDeadline] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) {
      toast.error('Task title is required!')
      return
    }
    
    if (!deadline) {
      toast.error('Deadline is required!')
      return
    }

    setIsLoading(true)

    const loadingToast = toast.loading("Task is creating...")


    try {

      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, deadline })
      })

      toast.dismiss(loadingToast)

      if (response.ok) {
        toast.success("Task Created Successfully")
        setTitle('')
        setDescription(''),
        setDeadline(''),
        onTaskCreated()
      } else {
        const errorData = await response.json()
        toast.error(errorData || "Failed to create task")
      }
    } catch (error) {
      toast.dismiss(loadingToast)
      console.error('Failed to create task:', error)
      toast.error("Network error. Please, try again...")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-6">
      <Toaster position="top-center" />
      <div className='flex flex-row justify-between mb-4'>  
        <h2 className="text-xl text-gray-800 font-semibold mb-4">Add New Task</h2>
        <button className='bg-red-200 hover:bg-red-300 text-red-700 py-2 px-4 rounded-md cursor-pointer'
        onClick={() => onTaskCancel()}
        > Cancel </button>
      </div>
      
      
      <div className="mb-4 text-gray-950">
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 border rounded-lg focus:border-transparent bg-green-200 border-green-800"
          required
        />
      </div>
      
      <div className="mb-4 text-gray-950">
        <textarea
          placeholder="Task description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-3 border rounded-lg focus:border-transparent h-24 resize-none bg-green-200 border-green-800"
        />
      </div>

      <div className="mb-4 text-gray-950">
        <label className='mr-4 font-bold text-gray-700' htmlFor="deadline"> Deadline </label>
        <input type='date' className='border-2 p-1 cursor-pointer rounded-md bg-green-200 border-green-800' 
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
        />
      </div>
      
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gren-400 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 cursor-pointer"
      >
        {isLoading ? 'Adding...' : 'Add Task'}
      </button>
    </form>
  )
}
