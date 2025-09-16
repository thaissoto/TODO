import { useState } from "react"
import { postData } from "../services/fetch.js"
import { useEffect } from "react"

function Tareas() {
  const [textoTarea, setTextoTarea] = useState('')

  const agregarTarea = async () => {
    const nuevaTarea = {
      texto: textoTarea,
      completada: "pendiente",
    }

    try {
      const respuesta = await postData("tareas", nuevaTarea)
      console.log("Tarea agregada:", respuesta)
      setTextoTarea("")
      onRefresh() 
    } catch (error) {
      console.error("Error al agregar tarea:", error)
    }
  }

  return (
    <div className="todo-input">
      <input
        type="text"
        value={textoTarea}
        onChange={(e) => setTextoTarea(e.target.value)}
        placeholder="Ingresar tarea"
        onKeyDown={(e)=>{
          if (e.key === "Enter") {
            agregarTarea()
          }
        }}
      />
      <button 
        onClick={agregarTarea}
      className="btn-add">Agregar</button>
    </div>
  )
}
export default Tareas