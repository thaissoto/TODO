import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Inicio from "../pages/Inicio";
import App from "../pages/Sesion";
import Register from "../components/RegistroCuenta";
import Registro from "../pages/Registro";

function Routing() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Inicio/>}/>
                <Route path="/cuenta" element={<App/>}/>
                <Route path="/registro" element={<Registro/>}/>
            </Routes>
        </Router>
    )
}

export default Routing;