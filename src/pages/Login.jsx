import { useState } from "react";

export default function Login({ onLogin }) {
  const [correo, setCorreo] = useState("");
  const [clave, setClave] = useState("");
  const [rol, setRol] = useState("Instructor");
  const [error, setError] = useState("");

  const enviar = (e) => {
    e.preventDefault();
    if (!correo.includes("@") || clave.length < 4) {
      setError("Ingrese un correo institucional válido y su contraseña.");
      return;
    }
    setError("");
    onLogin(rol);
  };

  return (
    <div className="login-caja tarjeta">
      <h1 className="logo grande">SICA-ADSO</h1>
      <p className="sub">Sistema de Control de Asistencia de Aprendices — CEET</p>

      <form onSubmit={enviar}>
        <label>Correo institucional</label>
        <input
          type="email"
          placeholder="usuario@sena.edu.co"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
        />

        <label>Contraseña</label>
        <input
          type="password"
          placeholder="••••••••"
          value={clave}
          onChange={(e) => setClave(e.target.value)}
        />

        <label>Ingresar como</label>
        <select value={rol} onChange={(e) => setRol(e.target.value)}>
          <option>Administrador</option>
          <option>Instructor</option>
          <option>Aprendiz</option>
        </select>

        {error && <p className="error">{error}</p>}

        <button type="submit" className="btn">Iniciar sesión</button>
      </form>
    </div>
  );
}
