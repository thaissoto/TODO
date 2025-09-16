import FormatoTarea from "./FormatoTarea"
import { deleteData, patchData } from "../services/fetch.js"
import { useState } from "react";

function Lista({ listaTareas, onRefresh }) {
  const [visible, setVisible] = useState(false)
  const [tituloActualizar, setTituloActualizar] = useState("")
  const editarTarea = async (id, nuevoTexto) => {
    try {
      await patchData("tareas", { texto: nuevoTexto }, id);
      setVisible(false)
    } catch (error) {
      console.error("Error al editar tarea:", error);
    }
  }

  const eliminarTarea = async (id) => {
    try {
      await deleteData("tareas", id);
      onRefresh()
    } catch (error) {
      console.error("Error al eliminar tarea:", error);
    }
  };

  const completarTarea = async (id,estado)=>{
    await patchData("tareas",estado,id)
  }
  return (
    <div className="todo-list">
      {listaTareas.map((tarea) => (
        <FormatoTarea
          key={tarea.id}
          texto={tarea.texto}
          estado={tarea.completada}
          clickEliminar={() => eliminarTarea(tarea.id)}
          clickEditar={() => {
            localStorage.setItem("idTarea", tarea.id)
            setVisible(!visible)
          }}
            clickCompletar={()=>{
            completarTarea(tarea.id,{
              "completada": tarea.completada === "pendiente" ? "completada" : "pendiente"
            })
          }}
          
        />
      ))}
      {visible && (
        <div className="todo-edit">
          <input
            onChange={(e) => setTituloActualizar(e.target.value)}
            placeholder="Cambie el título"
            type="text"
          />
          <button onClick={() => editarTarea(localStorage.getItem("idTarea"), tituloActualizar)}>
            Actualizar
          </button>
        </div>
      )}
    </div>
  )
}

export default Lista