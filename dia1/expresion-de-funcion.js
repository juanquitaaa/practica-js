//A esto se le llama expresion de funcion, se omite el nombre en las expresiones de funcion, la funcion es un valor

let sayHi = function() {
  console.log( "Hola" );
};

//Se puede copiar la funcion

let func = sayHi;

func();

console.log(sayHi);

function ask(question, yes, no, respuesta) {
    console.log(question);
  if (respuesta) yes()
  else no();
}

function showOk() {
  console.log( "Estás de acuerdo." );
}

function showCancel() {
  console.log( "Cancelaste la ejecución." );
}

// uso: las funciones showOk, showCancel son pasadas como argumentos de ask
ask("Estás de acuerdo?", showOk, showCancel, respuesta);
ask(
  "Estás de acuerdo?",
  function() { console.log("Estás de acuerdo"); },
  function() { console.log("Cancelaste la ejecución."); },
  respuesta
);

//Se asigna welcome a dos cosas distintas
let welcome = (age < 18) ?
  function() { console.log("¡Hola!"); } :
  function() { console.log("¡Saludos!"); };

welcome(); // ahora ok