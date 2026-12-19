// ===== Elementos del DOM =====
const mensaje = document.querySelector("#mensaje");
const primerParrafo = document.querySelector("p");
const botonMensaje = document.querySelector("#boton");

const juegos = document.querySelectorAll(".juego");
const juegosColeccionViva = document.getElementsByClassName("juego");

const textoContador = document.querySelector("#contador");
const botonSumar = document.querySelector("#sumar");
const botonRestar = document.querySelector("#restar");
const aviso = document.querySelector("#aviso");

const entrada = document.querySelector("#entrada");
const eco = document.querySelector("#eco");

const listaJuegos = document.querySelector("#lista-juegos");
const botonToggleLista = document.querySelector("#toggle-lista");
const botonModoOscuro = document.querySelector("#modo-oscuro");

// ===== Estado =====
let cuenta = 0;

// ===== Pruebas del bloque 1 (se ejecutan al cargar) =====
mensaje.textContent = "Trolete jejejej";
primerParrafo.innerHTML = "<strong>Hola</strong>";

console.log(juegosColeccionViva);
console.log(`Son ${juegos.length} juegos.`);
juegos[0].textContent = "Super MeatBoy";

// ===== Funciones =====
function mostrarMensajeClic() {
  mensaje.textContent = "Me hiciste click!";
}

function sumar() {
  if (cuenta === 0) {
    aviso.textContent = "";
  }
  cuenta++;
  textoContador.textContent = cuenta;
}

function restar() {
  if (cuenta === 0) {
    aviso.textContent = "No puedes bajar de 0.";
  } else {
    cuenta--;
    textoContador.textContent = cuenta;
  }
}

function mostrarTextoEscrito() {
  const texto = entrada.value;
  if (texto.trim() === "") {
    eco.textContent = "Vamos, escribe algo...";
  } else {
    eco.textContent = texto;
  }
}

function alternarListaJuegos() {
  const estaOculta = listaJuegos.classList.toggle("oculto");
  if (estaOculta) {
    botonToggleLista.textContent = "Mostrar juegos";
  } else {
    botonToggleLista.textContent = "Ocultar juegos";
  }
}

function alternarModoOscuro() {
  document.body.classList.toggle("oscuro");
}

// ===== Eventos =====
botonMensaje.addEventListener("click", mostrarMensajeClic);
botonSumar.addEventListener("click", sumar);
botonRestar.addEventListener("click", restar);
entrada.addEventListener("input", mostrarTextoEscrito);
botonToggleLista.addEventListener("click", alternarListaJuegos);
botonModoOscuro.addEventListener("click", alternarModoOscuro);

/*
// ===== BUSCAR UN ELEMENTO =====

// Por id → el elemento, o null si no existe
console.log(document.getElementById("mensaje"));

// Por selector CSS → el PRIMER elemento que coincide, o null
console.log(document.querySelector("#mensaje"));
console.log(document.querySelector(".juego"));
console.log(document.querySelector("li"));
console.log(document.querySelector(".no-existe"));

// ===== BUSCAR VARIOS ELEMENTOS =====

// Por selector CSS → NodeList con TODOS los que coinciden (vacía si no hay ninguno, nunca null)
const todosLosJuegos = document.querySelectorAll(".juego");
console.log(todosLosJuegos.length);
console.log(todosLosJuegos[1]);
todosLosJuegos.forEach(j => console.log(j.textContent));

// La NodeList no tiene map ni filter → conviértela en array con [...] o Array.from()
const nombres = [...todosLosJuegos].map(j => j.textContent);
console.log(nombres);

// Forma antigua → HTMLCollection "viva" (se actualiza sola si cambia la página, no tiene forEach)
console.log(document.getElementsByClassName("juego"));
console.log(document.getElementsByTagName("li"));

// ===== SELECTORES COMBINADOS (sirven en querySelector y querySelectorAll) =====

// Los <li> que están dentro de un <ul>
console.log(document.querySelectorAll("ul li"));
// Los <li> que además tienen class="juego"
console.log(document.querySelectorAll("li.juego"));
// Por atributo
console.log(document.querySelector('input[type="text"]'));
// Varios selectores a la vez
console.log(document.querySelectorAll("h1, p"));

// ===== BUSCAR DENTRO DE UN ELEMENTO =====

// Sobre un elemento, querySelector y querySelectorAll buscan solo adentro de él
const lista = document.querySelector("ul");
console.log(lista.querySelectorAll("li"));

// ===== DESDE UN ELEMENTO HACIA AFUERA =====

const primerJuego = document.querySelector(".juego");

// closest → el ancestro más cercano (o él mismo) que coincide con el selector, o null
console.log(primerJuego.closest("ul"));
// matches → true o false: ¿este elemento coincide con el selector?
console.log(primerJuego.matches(".juego"));

// ===== MOVERSE POR EL ÁRBOL (capítulo "Recorriendo el DOM") =====

// El padre → elemento o null
console.log(primerJuego.parentElement);
// Los hijos → HTMLCollection
console.log(lista.children);
// El primer hijo → elemento o null
console.log(lista.firstElementChild);
// El hermano siguiente → elemento o null
console.log(primerJuego.nextElementSibling);
*/