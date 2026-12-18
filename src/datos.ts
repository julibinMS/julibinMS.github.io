import { getCollection } from 'astro:content';
import { ordenFacetas, type Faceta } from './facetas';

export async function items(faceta: Faceta) {
  const lista = await getCollection(faceta, ({ data }) => !data.borrador);
  return lista.sort((a, b) => b.data.fecha.valueOf() - a.data.fecha.valueOf());
}

export async function todos() {
  const grupos = await Promise.all(
    ordenFacetas.map(async (f) => (await items(f)).map((e) => ({ ...e, faceta: f }))),
  );
  return grupos.flat().sort((a, b) => b.data.fecha.valueOf() - a.data.fecha.valueOf());
}
