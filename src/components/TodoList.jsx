import React, { useEffect, useState } from 'react'
import TodoForm from "./TodoForm";
import TodoItem from './TodoItem';
import EmptyState from './EmptyState';
import useLocalStorage from '../hooks/useLocalStorage';
import Modal from '../components/Modal';
import '../styles/TodoList.css'


function TodoList() {

  const [tasks, setTasks] = useLocalStorage('tasks', [])
  const [filter, setFilter] = useState('all')
  const [isOpen, setIsOpen] = useState(false)

  const addTask = (task) => {
    setTasks((prev) =>([...prev, task]))
  } 

  const toggleTaskCompleted = (id) => {
    const updatedTasks = tasks.map(task => {
      if (id === task.id) {
        return {...task, completed: !task.completed }
      }
      return task
    })
    setTasks(updatedTasks)
  }

  const deletedTask = (id) => {
    const deleteTask = tasks.filter(task => task.id !== id)
    setTasks(deleteTask)
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') {
      return true
    }
    if (filter === 'completed') {
      return task.completed === true
    }
    if (filter === 'pending') {
      return task.completed === false
    }
  })

  return (
    <section className='todo-list-container'>

      <button className='add-task-btn' onClick={() => setIsOpen(true)}>
        ➕ Agregar nueva tarea
      </button>

      <div className='task-filter'>
        <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>Todas</button>
        <button className={filter === 'completed' ? 'active' : ''} onClick={() => setFilter('completed')}>Completadas</button>
        <button className={filter === 'pending' ? 'active' : ''} onClick={() => setFilter('pending')}>Pendientes</button>
      </div>

      { tasks.length === 0 ?(
        <EmptyState/>
      ) : (
        <ul className='task-list'>
          {
           filteredTasks.map(task => (
              <TodoItem onDeletedTask={deletedTask} onToggleCompleted={toggleTaskCompleted} task={task} key={task.id}/>
            ))}
        </ul>
      )}

    {isOpen && (
      <Modal onClose={() => setIsOpen(false)}>
      <TodoForm
        onAddTask={addTask}
        onClose={() => setIsOpen(false)}
      />
      </Modal>
    )}
    </section>
  )
}

export default TodoList
