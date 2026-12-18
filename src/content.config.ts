import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Campos comunes a todas las facetas. Cada archivo .md de src/content/<faceta>/
// empieza con un bloque entre "---" que completa estos datos.
const base = z.object({
  titulo: z.string(),
  resumen: z.string(),
  fecha: z.coerce.date(),
  imagen: z.string().optional(), // ruta dentro de /public, ej. "/img/foto.webp"
  destacado: z.boolean().default(false), // aparece en la home
  etiquetas: z.array(z.string()).default([]),
  enlaces: z
    .array(z.object({ texto: z.string(), url: z.string() }))
    .default([]),
  borrador: z.boolean().default(false), // true = no se publica
});

const md = (carpeta: string) => glob({ pattern: '**/*.md', base: `./src/content/${carpeta}` });

export const collections = {
  ciencia: defineCollection({
    loader: md('ciencia'),
    schema: base.extend({
      autores: z.string().optional(),
      revista: z.string().optional(),
      doi: z.string().optional(),
      pdf: z.string().optional(),
    }),
  }),
  simulaciones: defineCollection({
    loader: md('simulaciones'),
    // "embed": dirección de la simulación (una carpeta en /public/simulaciones/ o una URL externa)
    schema: base.extend({ embed: z.string().optional(), alto: z.number().default(520) }),
  }),
  juegos: defineCollection({
    loader: md('juegos'),
    // "embed": iframe jugable (itch.io HTML5 o carpeta en /public/juegos/)
    schema: base.extend({ embed: z.string().optional(), alto: z.number().default(540), equipo: z.string().optional() }),
  }),
  musica: defineCollection({
    loader: md('musica'),
    // "embed": reproductor de Bandcamp, Spotify o YouTube (URL de "embed")
    schema: base.extend({ embed: z.string().optional(), alto: z.number().default(152) }),
  }),
};
