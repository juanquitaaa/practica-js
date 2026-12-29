export const ULTIMO_ID = 1025;

export async function obtenerPokemon(nombreOId) {
  const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombreOId}`);
  if (!respuesta.ok) {
    throw new Error("No se pudo obtener el pokémon");
  }
  return await respuesta.json();
}

export async function obtenerNombresPorTipo(tipo){
  const respuesta = await fetch(`https://pokeapi.co/api/v2/type/${tipo}`);
  if (!respuesta.ok) {
    throw new Error("No se pudieron obtener los pokemones.")
  }
  const cuerpo = await respuesta.json();
  return cuerpo.pokemon.map(t => t.pokemon.name);
}