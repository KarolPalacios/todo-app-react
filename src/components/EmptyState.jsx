import '../styles/EmptyState.css'

function EmptyState() {
  return (
    <div className="empty-state">
      <div className="empty-icon">
        ✓
      </div>

      <h2>No tienes tareas</h2>
      <p>
        Comienza agregando tu primera tarea usando el botón de arriba
      </p>
    </div>
  )
}

export default EmptyState
