const jugador = {
    nombre: 'Juanca',
    edad: 20,
    equipo: 'Real Madrid',
    posicion: 'EI',
};

console.log(jugador.nombre);
console.log(jugador["equipo"]);
jugador["goles"] = 20;
jugador.goles ++;
console.log(jugador);
delete jugador["posicion"];
console.log("goles" in jugador);
console.log("posicion" in jugador);
console.log(jugador);

for(const key in jugador){
    console.log(`${key}: ${jugador[key]}`);
}

jugador = {hola: 67}