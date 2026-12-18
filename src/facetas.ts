// Las cuatro facetas del sitio: nombre, color y descripción.
// Cambiar acá se refleja en todo el sitio.
export const facetas = {
  ciencia: {
    nombre: 'Ciencia',
    color: 'var(--c-ciencia)',
    lema: 'Ecología de bosques, regeneración y uso del suelo.',
    detalle: 'Publicaciones y proyectos de investigación en ecología vegetal.',
  },
  simulaciones: {
    nombre: 'Simulaciones',
    color: 'var(--c-simulaciones)',
    lema: 'Modelos interactivos para entender y enseñar ecología.',
    detalle: 'Simulaciones educativas y de divulgación que podés usar desde el navegador.',
  },
  juegos: {
    nombre: 'Juegos',
    color: 'var(--c-juegos)',
    lema: 'Videojuegos que hacemos entre amigos.',
    detalle: 'Proyectos de videojuegos, prototipos y experimentos.',
  },
  musica: {
    nombre: 'Música',
    color: 'var(--c-musica)',
    lema: 'Nubila y otros proyectos sonoros.',
    detalle: 'Canciones, discos y fechas de Nubila.',
  },
} as const;

export type Faceta = keyof typeof facetas;
export const ordenFacetas: Faceta[] = ['ciencia', 'simulaciones', 'juegos', 'musica'];

export const fechaCorta = (d: Date) =>
  d.toLocaleDateString('es-AR', { year: 'numeric', month: 'short', timeZone: 'UTC' });
