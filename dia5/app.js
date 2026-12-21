// ===== Elementos del DOM =====
const formularioBuscar = document.querySelector('#form-pokemon');
const inputNombre = document.querySelector('#nombre-pokemon');
const estado = document.querySelector('#estado');
const resultado = document.querySelector('#resultado');

// ===== Funciones =====
async function obtenerPokemon(nombre){
    const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);
    if(respuesta.ok){
        const datos = await respuesta.json();
        return datos;
    } else {
        throw new Error("No se pudo obtener el pokémon");
    }
}

async function buscarPokemon(evento){
    evento.preventDefault();
    estado.textContent = "Cargando...";
    const nombre = inputNombre.value.trim().toLowerCase();
    try {
        const datos = await obtenerPokemon(nombre);
        estado.textContent = "";
        mostrarPokemon(datos);
    } catch (error){
        estado.textContent = error.message;
    }
}

function mostrarPokemon(datos){

    resultado.replaceChildren();

    const elementoNombre = document.createElement('h2');  
    const elementoImagen = document.createElement('img');   
    const elementoTipos = document.createElement('p'); 
    const elementoAltura = document.createElement('p');
    const elementoPeso = document.createElement('p');

    elementoNombre.textContent = datos.name;
    elementoImagen.src = datos.sprites.front_default;
    elementoImagen.alt = datos.name;
    elementoTipos.textContent = datos.types.map(t => t.type.name).join(", ");
    elementoAltura.textContent = `Altura: ${datos.height /10} m`;
    elementoPeso.textContent = `Peso: ${datos.weight / 10} kg`;

    resultado.append(elementoNombre, elementoImagen, elementoTipos, elementoAltura, elementoPeso);

}

// ===== Eventos =====
formularioBuscar.addEventListener("submit", buscarPokemon);