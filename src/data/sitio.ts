// Datos generales del sitio en UN solo lugar.
// Si eliges un nombre de marca, se cambia aquí y se actualiza todo el sitio.
export const sitio = {
  nombre: "Jean D'Angelo",
  titular: 'Estudiante de Ingeniería Civil Informática',
  descripcion:
    'Portafolio de Jean D’Angelo: proyectos personales que combinan programación, cine y video.',
  links: {
    github: 'https://github.com/jeandangelo',
    linkedin: 'https://www.linkedin.com/in/jean-dangelo-navarrete',
    // correo: 'tu-correo@ejemplo.com', // descomentar solo si decides mostrarlo
  } as { github: string; linkedin: string; correo?: string },
};

// Arma un link interno respetando la base del sitio (/Portafolio).
// Usar SIEMPRE esto en vez de escribir "/proyectos/" a mano.
export function ruta(camino = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const limpio = camino.replace(/^\//, '');
  return `${base}/${limpio}`;
}

// Etiquetas legibles para los valores de las fichas.
export const tipos = {
  escritorio: 'Escritorio',
  web: 'Web',
  movil: 'Móvil',
  video: 'Video',
  backend: 'Backend',
} as const;

export const estados = {
  'en-uso': 'En uso',
  'en-desarrollo': 'En desarrollo',
  terminado: 'Terminado',
} as const;
