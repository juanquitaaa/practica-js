//Splice borra un elemento y reajusta el arreglo
let arr = ["Yo", "estudio", "JavaScript"];

arr.splice(1, 1); // desde el índice 1, remover 1 elemento

console.log( arr ); // ["Yo", "JavaScript"]

let arr1 = ["Yo", "estudio", "JavaScript", "ahora", "mismo"];

// remueve los primeros 3 elementos y los reemplaza con otros
arr1.splice(0, 3, "a", "bailar");

console.log( arr1 ) // ahora ["a", "bailar", "ahora", "mismo"]

let arr2 = ["Yo", "estudio", "JavaScript", "ahora", "mismo"];

// remueve los 2 primeros elementos
let removed = arr2.splice(0, 2);

console.log( removed ); // "Yo", "estudio" <-- array de los elementos removidos

let arr3 = ["Yo", "estudio", "JavaScript"];

// desde el index 2
// remover 0
// después insertar "el", "complejo" y "language"
arr3.splice(2, 0,"el", "complejo", "language");

console.log( arr3 ); // "Yo", "estudio","el", "complejo", "language", "JavaScript"

//Slice hace cortes en el arreglo (lo devuelve)
let arr4 = ["t", "e", "s", "t"];

console.log( arr4.slice(1, 3) ); // e,s (copia desde 1 hasta 3)

console.log( arr4.slice(-2) ); // s,t (copia desde -2 hasta el final)

//Esto es util para generar copia de un arreglo sin que queden referenciadas ambas variables
let copia = arr4.slice();

//El metodo concat concatena dos arreglos (lo devuelve, no modifica el original)
const unido = arr4.concat(arr1,arr2);
console.log(unido);

//El metodo arr.forEach permite aplicar una funcion a cada elemento del arreglo
/*
arr.forEach(function(item, index, array) {
  // ... hacer algo con un elemento
});
*/

//Para cada elemento ejecuta el console.log
["Hola", "como", "estas?"].forEach(elemento => console.log(elemento));
["Hola", "como"].forEach((palabra, i) => console.log(`${i + 1}. ${palabra}`));
["Bilbo", "Gandalf", "Nazgul"].forEach((item, index, array) => {
  console.log(`${item} is at index ${index} in ${array}`);
});

//Estos metodos es para buscar elementos en un arreglo
let arr5 = [1, 0, false, 1];

console.log(arr5.indexOf(1)); //0
console.log(arr5.indexOf(0)); //1
console.log(arr5.lastIndexOf(1)); //3
console.log(arr5.includes(false)); //true
console.log(arr5.includes(67)); //false

//Find sirve para buscar en un arreglo de objetos con una condicion especifica
/*
let result = arr.find(function(item, index, array) {
  // si true es devuelto aquí, find devuelve el ítem y la iteración se detiene
  // para el caso en que sea false, devuelve undefined
});
*/

let users = [
  {id: 1, name: "Celina"},
  {id: 2, name: "David"},
  {id: 3, name: "Federico"},
  {id: 4, name: "Federico"}
];

let user = users.find(item => item.id == 1);

console.log(user.name); // Celina
// Encontrar el índice del primer John
console.log(users.findIndex(user => user.name == 'Federico')); // 2
// Encontrar el índice del último John
console.log(users.findLastIndex(user => user.name == 'Federico')); // 3

//filter es similar a find, pero devuelve una copia del arreglo con todos los elementos que cumplan una condicion
let users1 = [
  {id: 1, name: "Celina"},
  {id: 2, name: "David"},
  {id: 3, name: "Federico"}
];

// devuelve un array con los dos primeros usuarios
let someUsers = users1.filter(item => item.id < 3);

console.log(someUsers.length); // 2

//El metodo arr.map devuelve un arreglo con una funcion aplicada a todos sus elementos
/*
let result = arr.map(function(item, index, array) {
  // devuelve el nuevo valor en lugar de item
});
*/

let lengths = ["Bilbo", "Gandalf", "Nazgul"].map(item => item.length);
console.log(lengths); // 5,7,6