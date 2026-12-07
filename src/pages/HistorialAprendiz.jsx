import { useState } from "react";
import { historial, aprendizActual } from "../data.js";

const colorEstado = {
  Presente: "verde",
  Ausente: "rojo",
  Retardo: "amarillo",
  "Excusa Justificada": "azul",
};

export default function HistorialAprendiz() {
  const [desde, setDesde] = useState("");
  const [hasta, setHasta] = useState("");

  // Filtro por rango de fechas (RF-06)
  const filas = historial.filter(
    (h) => (!desde || h.fecha >= desde) && (!hasta || h.fecha <= hasta)
  );

  const total = filas.length;
  const asistidas = filas.filter((h) => h.estado === "Presente" || h.estado === "Retardo").length;
  const injustificadas = filas.filter((h) => h.estado === "Ausente").length;
  const porcentaje = total ? Math.round((asistidas / total) * 100) : 0;

  return (
    <div>
      <h2>Mi historial de asistencia</h2>
      <p className="sub">
        {aprendizActual.nombre} — Ficha {aprendizActual.ficha}
      </p>

      <section className="resumen">
        <div className="tarjeta mini"><span className="num">{porcentaje}%</span><span>Asistencia acumulada</span></div>
        <div className="tarjeta mini"><span className="num">{total}</span><span>Sesiones</span></div>
        <div className="tarjeta mini"><span className="num rojo-txt">{injustificadas}</span><span>Faltas injustificadas</span></div>
      </section>

      <section className="tarjeta">
        <div className="fila">
          <div>
            <label>Desde</label>
            <input type="date" value={desde} onChange={(e) => setDesde(e.target.value)} />
          </div>
          <div>
            <label>Hasta</label>
            <input type="date" value={hasta} onChange={(e) => setHasta(e.target.value)} />
          </div>
          <button className="btn-sec" onClick={() => { setDesde(""); setHasta(""); }}>Limpiar</button>
        </div>

        <table>
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Competencia</th>
              <th>Instructor</th>
              <th>Estado</th>
              <th>Observación</th>
            </tr>
          </thead>
          <tbody>
            {filas.map((h) => (
              <tr key={h.fecha}>
                <td>{h.fecha}</td>
                <td>{h.competencia}</td>
                <td>{h.instructor}</td>
                <td><span className={`badge ${colorEstado[h.estado]}`}>{h.estado}</span></td>
                <td>{h.obs || "—"}</td>
              </tr>
            ))}
            {filas.length === 0 && (
              <tr><td colSpan="5">No hay registros en ese rango de fechas.</td></tr>
            )}
          </tbody>
        </table>

        <div className="acciones">
          <button className="btn-sec">Descargar resumen de fallas</button>
        </div>
      </section>
    </div>
  );
}
