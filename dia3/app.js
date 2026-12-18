const mensaje = document.getElementById('mensaje');
mensaje.textContent = 'Trolete jejejej';

const prueba = document.getElementsByClassName('juego');
console.log(prueba);

const juegos = document.querySelectorAll('.juego');
console.log(`Son ${juegos.length} juegos.`);
juegos[0].textContent = "Super MeatBoy";

const parrafo = document.querySelector('p');
parrafo.innerHTML = "<strong>Hola</strong>";