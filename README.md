# julibinms.github.io

Web personal de Julián Medrano: ciencia, simulaciones, juegos y música. Hecha con [Astro](https://astro.build)
y publicada automáticamente en GitHub Pages cada vez que se sube un cambio a `main`.

## Cómo agregar contenido

Cada cosa que publicás es un archivo `.md` (texto) dentro de `src/content/<faceta>/`:

| Carpeta | Qué va |
| --- | --- |
| `src/content/ciencia/` | Papers y proyectos de investigación |
| `src/content/simulaciones/` | Simulaciones interactivas |
| `src/content/juegos/` | Videojuegos |
| `src/content/musica/` | Nubila, discos, fechas |

La forma más fácil: copiá uno de los archivos de ejemplo, cambiale el nombre (el nombre del archivo es la
dirección de la página) y editá los datos de arriba:

```yaml
---
titulo: "Título"
resumen: "Una o dos líneas."
fecha: 2026-12-18
imagen: /img/mi-foto.webp   # opcional, guardada en public/img/
destacado: true             # aparece en la home
etiquetas: [educación]
borrador: false             # true = no se publica todavía
---
Texto libre en Markdown.
```

Campos extra según la faceta:

- **ciencia:** `autores`, `revista`, `doi`, `pdf` (PDFs en `public/papers/`).
- **simulaciones / juegos / música:** `embed` (la dirección de lo que se muestra en un recuadro) y `alto` (en píxeles).
  - Una simulación propia: poné su carpeta en `public/simulaciones/<nombre>/` (con un `index.html`) y usá `embed: /simulaciones/<nombre>/`.
  - Un juego HTML5 en itch.io: la dirección del iframe de "Embed game".
  - Música: el enlace de "Insertar" de Spotify, Bandcamp o YouTube.

Los colores, nombres y frases de cada faceta están en `src/facetas.ts`. La home está en `src/pages/index.astro`.

## Probarlo en tu computadora

Necesitás [Node.js](https://nodejs.org) 22 o más nuevo.

```sh
npm install
npm run dev      # abre http://localhost:4321 y se actualiza al guardar
```

## Publicación

El archivo `.github/workflows/deploy.yml` construye y publica el sitio solo. Una única vez hay que ir a
**Settings → Pages** del repositorio y elegir **Source: GitHub Actions**.

## Archivos pesados

GitHub Pages permite hasta 1 GB de sitio y archivos de hasta 100 MB. Música y video conviene embeberlos
desde Spotify, Bandcamp o YouTube; juegos grandes, desde itch.io; datasets, desde Zenodo.
