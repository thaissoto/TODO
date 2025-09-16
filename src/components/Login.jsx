import { useState } from "react"

function Login({ onLogin }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = async () => {
    const res = await fetch(`http://localhost:3001/usuarios?email=${email}&password=${password}`)
    const data = await res.json()

    if (data.length > 0) {
      alert("Inicio de sesión exitoso 🎉")
      onLogin(data[0])
    } else {
      alert("Correo o contraseña incorrectos ❌")
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Iniciar Sesión</h2>
        <input 
          type="email" 
          placeholder="Correo" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
        />
        <input 
          type="password" 
          placeholder="Contraseña" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
        />
        <button onClick={handleLogin}>Ingresar</button>
      </div>
    </div>
  )
}

export default Login