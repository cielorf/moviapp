import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../components/Login";
import Dashboard from "../components/Dashboard";
import Peliculas from "../components/Peliculas";
import Usuarios from "../components/Usuarios";
import Sesiones from "../components/Sesiones";


function App() {
    return(
        <BrowserRouter>
            <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/peliculas" element={<Peliculas />} />
            <Route path="/usuarios" element={<Usuarios />} />
            <Route path="/sesiones" element={<Sesiones />} />
            </Routes>
        </BrowserRouter>


    );
}


export default App;
