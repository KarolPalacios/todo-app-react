import React, { useState } from 'react'
import '../styles/TodoForm.css'


function TodoForm({onAddTask, onClose}) {

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "",
    category: ""
  })

  const [errors, setErrors] = useState({
    title: null,
    priority: null,
    category: null
  })
  
  const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData((prev) => ({
        ...prev,
        [name]: value
      }))
  }

  const validateTitle = (value) => {
    if (value === '') {
      return 'El título es obligatorio'
    }
    return null
  }

  const validatePriority = (value) => {
    if (value === '') {
      return 'Debes seleccionar una prioridad'
    }
    return null
  }

  const validateCategory = (value) => {
    if (value === '') {
      return 'Debes seleccionar una categoría'
    }
    return null
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    //Validaciones
    const titleError = validateTitle(formData.title);                 
    const priorityError = validatePriority(formData.priority);
    const categoryError = validateCategory(formData.category);

    setErrors({                                                        
      title: titleError,
      priority: priorityError,
      category: categoryError
    })

    //Si hay errores = no sigue
    if (titleError || priorityError || categoryError) {
      return
    } else {
      
      //Crea la tarea
      const newTask = {
        id: Date.now(),
        title: formData.title,
        description: formData.description,
        priority: formData.priority,
        category: formData.category,
        completed: false
      }
      onAddTask(newTask)

      //Limpiar el formulario
      setFormData({
    title: "",
    description: "",
    priority: "",
    category: ""
  })

    setErrors({
      title: null,
      priority: null,
      category: null
    })
      
    }
    onClose()
  }

  const handleBlur = (e) => {
    const {name, value} = e.target;
    let error = null

    if (name === 'title') {
      error = validateTitle(value)
    }

    if (name === 'priority') {
      error = validatePriority(value)
    }

    if (name === 'category') {
      error = validateCategory(value)
    }

    setErrors((prev) => ({
      ...prev,
      [name]: error
    }))
  }

  const isValidForm = 
  String(formData.title).trim() !== '' &&
  formData.priority !== '' &&
  formData.category !== '' &&
  errors.title === null &&
  errors.priority === null &&
  errors.category === null

  return (
    <form onSubmit={handleSubmit} className='todo-form'>
        <h2 >Nueva Tarea</h2>
        <label>Título</label>
        <input 
          type="text" 
          name='title' 
          id='Title' 
          placeholder='Titulo'
          value={formData.title}
          onChange={handleChange}
          onBlur={handleBlur}
        />

        {errors.title && (
          <p className='error-text'>{errors.title}</p>
        )}
        
        <label >Descripción</label>
        <textarea 
          id='Description' 
          name='description' 
          placeholder='Descripción'
          value={formData.description}
          onChange={handleChange}
        />

        <div className='form-row'>
          <div>
            <label>Prioridad</label>
        <select 
        id="Priority" 
        name='priority'
        value={formData.priority}
        onChange={handleChange}
        onBlur={handleBlur}
        >
          <option value="" disabled>Prioridad</option>
          <option value="Alto">Alto</option>
          <option value="Medio">Medio</option>
          <option value="Bajo">Bajo</option>
        </select>

        {errors.priority && (
          <p className='error-text'>{errors.priority}</p>
        )}
          </div>
          <div>
            <label>Categoría</label>
        <select 
        id="Category" 
        name='category'
        value={formData.category}
        onChange={handleChange}
        onBlur={handleBlur}
        >
          <option value="" disabled>Categoría</option>
          <option value="Trabajo">Trabajo</option>
          <option value="personal">Personal</option>
          <option value="Estudio">Estudio</option>
          <option value="Salud">Salud</option>
        </select>

        {errors.category && (
          <p className='error-text'>{errors.category}</p>
        )}
          </div>
        </div>

        <div className='form-actions'>
        <button type='button' className='btn-secondary' onClick={onClose}>
          Cancelar
        </button>
        <button 
        className='btn-primary'
        type='submit'
        disabled={!isValidForm}
        >
          Agregar
        </button>
        </div>
      </form>
  )
}

export default TodoForm;
