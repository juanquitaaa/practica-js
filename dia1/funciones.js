//La funcion tiene acceso a las variables externas y solo se usa si no hay local
function showMessage() {
  console.log( '¡Hola a todos!' );
}

showMessage();
showMessage();

//Si a la funcion no se le pasan mas parametros se puede setear una por defecto
function prueba(from, text = "sin texto") {
  console.log( from + ": " + text );
}

prueba("Ann"); // Ann: sin texto

// Un return vacio es undefined