import React from 'react'
import '../styles/TodoItem.css'

function TodoItem({task, onToggleCompleted, onDeletedTask}) {
  return (
    <li className={`todo-item ${task.completed ? 'completed' : ''}`}>
      
      <div className='todo-left'>
      <input
      className='todo-checkbox' 
      type="checkbox" 
      checked={task.completed}
      onChange={() => onToggleCompleted(task.id)}
      />
      <div className='todo-content'>
        <h3 className='task-title'>{task.title}</h3>
        <p className='task-description'>{task.description}</p>
        
        <div className='todo-meta'>
          <span className={`badge ${
                task.priority === 'Alta'
                  ? 'badge-high'
                  : task.priority === 'Media'
                  ? 'badge-medium'
                  : 'badge-low'
              }`}
              >
                {task.priority}
              </span>

          <span className="badge badge-category">{task.category}</span>
        </div>
      </div>
      </div>

      <button
      className='todo-delete'
      onClick={() => onDeletedTask(task.id)}
      >
        🗑️
        </button>
    </li>
  )
}

export default TodoItem
