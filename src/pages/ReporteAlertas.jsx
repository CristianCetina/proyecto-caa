import { useState } from "react";
import { alertas } from "../data.js";

export default function ReporteAlertas() {
  const [minimo, setMinimo] = useState(3);
  const [ficha, setFicha] = useState("Todas");

  // Equivale al HAVING COUNT(*) >= 3 de la consulta SQL
  const filas = alertas
    .filter((a) => a.fallas >= minimo && (ficha === "Todas" || a.ficha === ficha))
    .sort((a, b) => b.fallas - a.fallas);

  const nivel = (f) => (f >= 3 ? ["Riesgo de deserción", "rojo"] : ["En observación", "amarillo"]);

  return (
    <div>
      <h2>Reporte de alertas de deserción</h2>
      <p className="sub">Aprendices con inasistencias injustificadas acumuladas.</p>

      <section className="resumen">
        <div className="tarjeta mini">
          <span className="num rojo-txt">{alertas.filter((a) => a.fallas >= 3).length}</span>
          <span>Aprendices en riesgo</span>
        </div>
        <div className="tarjeta mini">
          <span className="num">{alertas.length}</span>
          <span>Con al menos 1 falla</span>
        </div>
      </section>

      <section className="tarjeta">
        <div className="fila">
          <div>
            <label>Ficha</label>
            <select value={ficha} onChange={(e) => setFicha(e.target.value)}>
              <option>Todas</option>
              <option>3147201</option>
              <option>3147305</option>
            </select>
          </div>
          <div>
            <label>Mínimo de fallas</label>
            <input type="number" min="1" value={minimo} onChange={(e) => setMinimo(Number(e.target.value))} />
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th>Aprendiz</th>
              <th>Ficha</th>
              <th>Fallas injustificadas</th>
              <th>Última falla</th>
              <th>Nivel</th>
            </tr>
          </thead>
          <tbody>
            {filas.map((a) => {
              const [texto, color] = nivel(a.fallas);
              return (
                <tr key={a.id}>
                  <td>{a.nombre}</td>
                  <td>{a.ficha}</td>
                  <td><b>{a.fallas}</b></td>
                  <td>{a.ultima}</td>
                  <td><span className={`badge ${color}`}>{texto}</span></td>
                </tr>
              );
            })}
            {filas.length === 0 && (
              <tr><td colSpan="5">Ningún aprendiz cumple el criterio.</td></tr>
            )}
          </tbody>
        </table>

        <div className="acciones">
          <button className="btn-sec">Exportar reporte</button>
        </div>
      </section>
    </div>
  );
}
