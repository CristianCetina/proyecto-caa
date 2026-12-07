import { useState } from "react";
import Login from "./pages/Login.jsx";
import PanelAsistencia from "./pages/PanelAsistencia.jsx";
import HistorialAprendiz from "./pages/HistorialAprendiz.jsx";
import ReporteAlertas from "./pages/ReporteAlertas.jsx";

const PANTALLAS = [
  { id: "login", etiqueta: "a) Inicio de sesión" },
  { id: "asistencia", etiqueta: "b) Toma de asistencia" },
  { id: "historial", etiqueta: "c) Historial del aprendiz" },
  { id: "alertas", etiqueta: "d) Reporte de alertas" },
];

// Pantalla a la que va cada rol después de iniciar sesión
const INICIO_POR_ROL = {
  Administrador: "alertas",
  Instructor: "asistencia",
  Aprendiz: "historial",
};

export default function App() {
  const [pantalla, setPantalla] = useState("login");
  const [rol, setRol] = useState(null);

  const iniciarSesion = (rolElegido) => {
    setRol(rolElegido);
    setPantalla(INICIO_POR_ROL[rolElegido]);
  };

  const cerrarSesion = () => {
    setRol(null);
    setPantalla("login");
  };

  return (
    <div>
      {/* Barra solo para navegar entre los mockups durante la sustentación */}
      <nav className="demo-nav">
        <strong>Prototipo SICA-ADSO</strong>
        {PANTALLAS.map((p) => (
          <button
            key={p.id}
            className={pantalla === p.id ? "activo" : ""}
            onClick={() => setPantalla(p.id)}
          >
            {p.etiqueta}
          </button>
        ))}
      </nav>

      {pantalla !== "login" && (
        <header className="topbar">
          <span className="logo">SICA-ADSO</span>
          <span>
            {rol ? `Rol: ${rol}` : "Vista de demostración"}
            <button className="btn-link" onClick={cerrarSesion}>Cerrar sesión</button>
          </span>
        </header>
      )}

      <main className="contenedor">
        {pantalla === "login" && <Login onLogin={iniciarSesion} />}
        {pantalla === "asistencia" && <PanelAsistencia />}
        {pantalla === "historial" && <HistorialAprendiz />}
        {pantalla === "alertas" && <ReporteAlertas />}
      </main>
    </div>
  );
}
