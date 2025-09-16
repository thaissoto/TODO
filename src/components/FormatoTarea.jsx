const FormatoTarea = ({texto,estado,clickEliminar,clickEditar,clickCompletar}) => {
  return (
    <div className={`todo-item`}>
      <span>{texto}</span>
      <div className="todo-actions">
        <button className="btn-edit" onClick={clickEditar}>Editar ✏️</button>
        <button className="btn-delete" onClick={clickEliminar}>Eliminar 🗑️</button>
        <button onClick={clickCompletar}>{estado}</button>
      </div>
    </div>
  )
}

export default FormatoTarea