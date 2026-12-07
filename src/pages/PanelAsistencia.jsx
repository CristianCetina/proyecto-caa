import { useState } from "react";
import { aprendices, sesiones, ficha, ESTADOS } from "../data.js";

export default function PanelAsistencia() {
  const [idSesion, setIdSesion] = useState(sesiones[0].id);
  const [registros, setRegistros] = useState(
    aprendices.map((a) => ({ ...a, estado: "Presente", obs: "" }))
  );
  const [mensaje, setMensaje] = useState("");

  const sesion = sesiones.find((s) => s.id === Number(idSesion));

  const cambiar = (id, campo, valor) => {
    setMensaje("");
    setRegistros(registros.map((r) => (r.id === id ? { ...r, [campo]: valor } : r)));
  };

  const contar = (estado) => registros.filter((r) => r.estado === estado).length;

  const guardar = () => {
    setMensaje(`Asistencia guardada: ${registros.length} aprendices registrados en la sesión del ${sesion.fecha}.`);
  };

  return (
    <div>
      <h2>Toma de asistencia diaria</h2>

      <section className="tarjeta">
        <div className="fila">
          <div>
            <label>Sesión de formación</label>
            <select value={idSesion} onChange={(e) => setIdSesion(e.target.value)}>
              {sesiones.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.fecha} — {s.competencia}
                </option>
              ))}
            </select>
          </div>
          <div className="info">
            <p><b>Ficha:</b> {ficha.codigo} ({ficha.jornada})</p>
            <p><b>Horario:</b> {sesion.horario}</p>
            <p><b>Ambiente:</b> {sesion.ambiente}</p>
            <p><span className="badge verde">{ficha.estado}</span></p>
          </div>
        </div>
      </section>

      <section className="resumen">
        {ESTADOS.map((e) => (
          <div key={e} className="tarjeta mini">
            <span className="num">{contar(e)}</span>
            <span>{e}</span>
          </div>
        ))}
      </section>

      <section className="tarjeta">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Aprendiz</th>
              <th>Estado</th>
              <th>Observaciones</th>
            </tr>
          </thead>
          <tbody>
            {registros.map((r, i) => (
              <tr key={r.id}>
                <td>{i + 1}</td>
                <td>{r.nombre}</td>
                <td>
                  <select value={r.estado} onChange={(e) => cambiar(r.id, "estado", e.target.value)}>
                    {ESTADOS.map((e) => <option key={e}>{e}</option>)}
                  </select>
                </td>
                <td>
                  <input
                    placeholder="Opcional"
                    value={r.obs}
                    onChange={(e) => cambiar(r.id, "obs", e.target.value)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="acciones">
          <button className="btn" onClick={guardar}>Guardar asistencia</button>
        </div>
        {mensaje && <p className="ok">{mensaje}</p>}
      </section>
    </div>
  );
}
