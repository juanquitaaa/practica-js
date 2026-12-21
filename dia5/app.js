// ===== Elementos del DOM =====
const formularioBuscar = document.querySelector('#form-pokemon');
const inputNombre = document.querySelector('#nombre-pokemon');
const estado = document.querySelector('#estado');
const resultado = document.querySelector('#resultado');
const botonBuscar = document.querySelector('#buscar');
const botonAleatorio = document.querySelector('#aleatorio');

// ===== Funciones =====
function enteroAleatorio(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min) + min);
}

async function obtenerPokemon(nombreOId){
    const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombreOId}`);
    if(respuesta.ok){
        const datos = await respuesta.json();
        return datos;
    } else {
        throw new Error("No se pudo obtener el pokémon");
    }
}

async function cargarPokemon(nombreOId){
    botonBuscar.disabled = true;
    botonAleatorio.disabled = true;
    estado.textContent = "Cargando...";
    try {
        const datos = await obtenerPokemon(nombreOId);
        estado.textContent = "";
        mostrarPokemon(datos);
    } catch (error){
        estado.textContent = error.message;
        resultado.replaceChildren();
    } finally {
        botonBuscar.disabled = false;
        botonAleatorio.disabled = false;
    }
}

function buscarPokemon(evento){
    evento.preventDefault();
    const nombre = inputNombre.value.trim().toLowerCase();
    cargarPokemon(nombre);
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
botonAleatorio.addEventListener("click", () => cargarPokemon(enteroAleatorio(1,1026)));