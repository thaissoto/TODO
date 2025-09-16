import { useState,useEffect } from 'react'
import FormatoTarea from '../components/FormatoTarea'
import Navbar from '../components/Navbar'
import Tareas from '../components/Tareas'
import Lista from '../components/lista'
import { getData } from '../services/fetch.js'

function Inicio() {
  const [recargar, setRecargar] = useState(false);
  const [listaTareas,setListaTareas] = useState([])

    useEffect(() => {
    const fetchTareas = async () => {
      try {
        const tareas = await getData("tareas"); 
        setListaTareas(tareas); 
      } catch (error) {
        console.error("Error al cargar las tareas:", error);
      }
    }
    fetchTareas()
    },[listaTareas]); 


return (
  <div className="todo-container">
    <Navbar />
    <Tareas onRefresh={() => setRefresh(!refresh)} />
    <Lista listaTareas={listaTareas} onRefresh={() => setRefresh(!refresh)} />
  </div>
)

}

export default Inicio