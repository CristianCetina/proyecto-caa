// Datos de ejemplo tomados del script "CAA (Fase No. 4).sql".
// Son datos fijos (mock): el prototipo no se conecta a MySQL.

export const ESTADOS = ["Presente", "Ausente", "Retardo", "Excusa Justificada"];

export const ficha = {
  codigo: "3147201",
  programa: "Análisis y Desarrollo de Software",
  jornada: "Mañana",
  estado: "En ejecución",
};

export const instructor = { id: 2, nombre: "Jorge Eduardo Salazar Pinto" };

export const sesiones = [
  { id: 1, fecha: "2026-10-05", competencia: "Diseño de bases de datos", horario: "07:00 - 12:00", ambiente: "Ambiente 301", instructor: "Jorge Salazar" },
  { id: 3, fecha: "2026-10-07", competencia: "Diseño de bases de datos", horario: "07:00 - 12:00", ambiente: "Ambiente 301", instructor: "Jorge Salazar" },
  { id: 5, fecha: "2026-10-09", competencia: "Diseño de bases de datos", horario: "07:00 - 12:00", ambiente: "Ambiente 301", instructor: "Jorge Salazar" },
];

// Aprendices de la ficha 3147201
export const aprendices = [
  { id: 5, nombre: "Andrés Felipe Rojas Gómez" },
  { id: 6, nombre: "Laura Camila Moreno Díaz" },
  { id: 7, nombre: "Juan David Castillo Pérez" },
  { id: 8, nombre: "Valentina Ortiz Herrera" },
  { id: 9, nombre: "Santiago Ramírez Cárdenas" },
  { id: 10, nombre: "Daniela Alejandra Vargas Ruiz" },
  { id: 11, nombre: "Cristian Camilo Suárez León" },
  { id: 12, nombre: "Mariana Gutiérrez Becerra" },
];

// Historial del aprendiz Juan David Castillo Pérez (id 7)
export const aprendizActual = { id: 7, nombre: "Juan David Castillo Pérez", ficha: "3147201" };

export const historial = [
  { fecha: "2026-10-05", competencia: "Diseño de bases de datos", instructor: "Jorge Salazar", estado: "Ausente", obs: "No asistió a la jornada" },
  { fecha: "2026-10-06", competencia: "Diseño de interfaces de usuario", instructor: "Marcela Torres", estado: "Ausente", obs: "No asistió a la jornada" },
  { fecha: "2026-10-07", competencia: "Diseño de bases de datos", instructor: "Jorge Salazar", estado: "Ausente", obs: "No asistió a la jornada" },
  { fecha: "2026-10-08", competencia: "Diseño de interfaces de usuario", instructor: "Marcela Torres", estado: "Presente", obs: "" },
  { fecha: "2026-10-09", competencia: "Diseño de bases de datos", instructor: "Jorge Salazar", estado: "Presente", obs: "" },
  { fecha: "2026-10-13", competencia: "Control de versiones con Git", instructor: "Marcela Torres", estado: "Retardo", obs: "Llegó 10 minutos tarde" },
];

// Reporte de alertas (inasistencias injustificadas acumuladas)
export const alertas = [
  { id: 7, nombre: "Juan David Castillo Pérez", ficha: "3147201", fallas: 3, ultima: "2026-10-07" },
  { id: 15, nombre: "Brayan Stiven Cortés Niño", ficha: "3147305", fallas: 3, ultima: "2026-10-07" },
  { id: 10, nombre: "Daniela Alejandra Vargas Ruiz", ficha: "3147201", fallas: 2, ultima: "2026-10-09" },
  { id: 16, nombre: "Karen Lizeth Beltrán Rincón", ficha: "3147305", fallas: 1, ultima: "2026-10-07" },
  { id: 12, nombre: "Mariana Gutiérrez Becerra", ficha: "3147201", fallas: 1, ultima: "2026-10-07" },
  { id: 19, nombre: "Kevin Alexander Mejía Prieto", ficha: "3147305", fallas: 1, ultima: "2026-10-06" },
];
