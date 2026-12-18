const estudiantes = [
  { nombre: "Ana", notas: [6.5, 5.8, 7.0] },
  { nombre: "Benja", notas: [3.5, 4.2, 3.9] },
  { nombre: "Caro", notas: [5.0, 4.0, 4.5] },
  { nombre: "Diego", notas: [2.8, 3.1, 4.0] },
];

function promedio(notas){
    let suma = 0;
    for(const nota of notas){
        suma+=nota;
    }
    return Number((suma/notas.length).toFixed(1));
}

console.log(promedio(estudiantes[0]["notas"]));

const resultados = estudiantes.map(item => {

    const promedio1 = promedio(item.notas);

    return {
        nombre: item.nombre,
        promedio: promedio1,
        aprobado: promedio1>=4.0? true: false
    }

});

console.log(resultados);

const reprobados = resultados
.filter(item => {
    return !item.aprobado;
})
.map(item => {
    return item.nombre;
});

console.log(reprobados);

const reprobados1 = resultados
  .filter(item => !item.aprobado)
  .map(item => item.nombre);

console.log(reprobados1);

const destacado = resultados.find(item => item.promedio>=6.0);

if(destacado === undefined){
    console.log('No hay estudiantes destacados');
} else {
    console.log(`Estudiante destacado: ${destacado.nombre} (${destacado.promedio})`);
}

for(const estudiante of resultados){
    estudiante.aprobado ? console.log(`${estudiante.nombre}: ${estudiante.promedio} Aprobado`) : console.log(`${estudiante.nombre}: ${estudiante.promedio} Reprobado`);
}

for (const estudiante of resultados) {
  console.log(`${estudiante.nombre}: ${estudiante.promedio} ${estudiante.aprobado ? "✅ Aprobado" : "❌ Reprobado"}`);
}