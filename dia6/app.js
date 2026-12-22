// ===== Elementos del DOM =====
const formularioBuscar = document.querySelector('#form-pokemon');
const inputNombre = document.querySelector('#nombre-pokemon');
const estado = document.querySelector('#estado');
const resultado = document.querySelector('#resultado');
const botonBuscar = document.querySelector('#buscar');
const botonAleatorio = document.querySelector('#aleatorio');
const listaEquipo = document.querySelector('#equipo');
const contadorEquipo = document.querySelector('#contador-equipo');

// ===== Constantes =====
const TAMANO_MAXIMO_EQUIPO = 6;

// ===== Estado =====
let equipo = cargarEquipoGuardado();
let botonAgregarPokemon = null;
let idPokemonMostrado = null;

// ===== Funciones =====
function cargarEquipoGuardado(){
    const itemEquipo = localStorage.getItem('equipo');

    if(itemEquipo === null){
        return [];
    }

    try{
        const equipoCargado = JSON.parse(itemEquipo);
        return Array.isArray(equipoCargado) ? equipoCargado : [];
    } catch(error){
        idPokemonMostrado = null;
        botonAgregarPokemon = null;
        console.warn(error.message);
        return [];
    }
}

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

function actualizarBotonAgregar(){

    if(botonAgregarPokemon === null){
        return;
    }

    const equipoLleno = equipo.length >= TAMANO_MAXIMO_EQUIPO;
    const yaEstaEnEquipo = equipo.some(pokemon => pokemon.id === idPokemonMostrado);

    botonAgregarPokemon.disabled = equipoLleno || yaEstaEnEquipo;

}

function actualizarEquipo(nuevoEquipo){
    equipo = nuevoEquipo;
    localStorage.setItem('equipo', JSON.stringify(equipo));
    actualizarBotonAgregar();
    renderizarEquipo();
}

function quitarPokemon(id){
    actualizarEquipo(equipo.filter(pokemon => pokemon.id!==id));
}

function renderizarEquipo(){

    listaEquipo.replaceChildren();

    if(equipo.length >= 1){
        contadorEquipo.textContent = `Tamaño de equipo: (${equipo.length}/${TAMANO_MAXIMO_EQUIPO})`;
    } else {
        contadorEquipo.textContent = '';
    }

    for(const pokemon of equipo){

        const elementoPokemon = document.createElement('li');
        const elementoNombrePokemon = document.createElement('h3');
        const elementoImagenPokemon = document.createElement('img');
        const botonQuitarPokemon = document.createElement('button');

        elementoNombrePokemon.textContent = pokemon.nombre;
        elementoImagenPokemon.src = pokemon.imagen;
        elementoImagenPokemon.alt = pokemon.nombre;
        botonQuitarPokemon.textContent = "Quitar";
        botonQuitarPokemon.type = "button";

        botonQuitarPokemon.addEventListener("click", () => quitarPokemon(pokemon.id));

        elementoPokemon.append(elementoNombrePokemon, elementoImagenPokemon, botonQuitarPokemon);
        listaEquipo.append(elementoPokemon);

    }

}

function agregarAlEquipo(datos){

    if(equipo.length >= TAMANO_MAXIMO_EQUIPO){
        estado.textContent = "El equipo ya está completo.";
        return;
    }

    const pokemonNuevo = {
        id: datos.id,
        nombre: datos.name,
        imagen: datos.sprites.front_default
    };

    if(equipo.some(elemento => elemento.id === pokemonNuevo.id)){
        estado.textContent = `${pokemonNuevo.nombre} ya está en el equipo.`;
        return;
    }
    
    estado.textContent = '';
    actualizarEquipo([...equipo, pokemonNuevo]);
     
}

function mostrarPokemon(datos){

    resultado.replaceChildren();

    const elementoNombre = document.createElement('h2');  
    const elementoImagen = document.createElement('img');   
    const elementoTipos = document.createElement('p'); 
    const elementoAltura = document.createElement('p');
    const elementoPeso = document.createElement('p');
    const botonAgregar = document.createElement('button');

    elementoNombre.textContent = datos.name;
    elementoImagen.src = datos.sprites.front_default;
    elementoImagen.alt = datos.name;
    elementoTipos.textContent = datos.types.map(t => t.type.name).join(", ");
    elementoAltura.textContent = `Altura: ${datos.height /10} m`;
    elementoPeso.textContent = `Peso: ${datos.weight / 10} kg`;
    botonAgregar.type = 'button';
    botonAgregar.textContent = 'Agregar al equipo';
    botonAgregar.addEventListener("click", () => agregarAlEquipo(datos));

    botonAgregarPokemon = botonAgregar; 
    idPokemonMostrado = datos.id;

    resultado.append(elementoNombre, elementoImagen, elementoTipos, elementoAltura, elementoPeso, botonAgregar);

    actualizarBotonAgregar();

}

// ===== Eventos =====
formularioBuscar.addEventListener("submit", buscarPokemon);
botonAleatorio.addEventListener("click", () => cargarPokemon(enteroAleatorio(1,1026)));

// ===== Inicio =====
renderizarEquipo();