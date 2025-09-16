import { useState } from "react"
import Login from "../components/Login"
import Register from "../components/RegistroCuenta"
import Inicio from "../pages/Inicio"
import "../styles/styles.css"
function App() {
  const [usuario, setUsuario] = useState(null)
  const [mostrarRegistro, setMostrarRegistro] = useState(false)

  if (!usuario) {
    return (
      <div>
        {mostrarRegistro ? (
          <Register onRegister={() => setMostrarRegistro(false)} />
        ) : (
          <Login onLogin={(u) => setUsuario(u)} />
        )}

        <p>
          {mostrarRegistro ? "¿Ya tienes cuenta?" : "¿No tienes cuenta?"}
          <button onClick={() => setMostrarRegistro(!mostrarRegistro)}>
            {mostrarRegistro ? "Inicia Sesión" : "Regístrate"}
          </button>
        </p>
      </div>
    )
  }

  return <Inicio />
}

export default App