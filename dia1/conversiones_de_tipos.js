//Importante que todo lo que se lea desde el usuario llega en string
let value = true;
console.log(typeof value); // boolean

value = String(value); // ahora value es el string "true"
console.log(typeof value); // string

let str = "123";
console.log(typeof str); // string

let num = Number(str); // se convierte en 123

console.log(typeof num); // number

let age = Number("un texto arbitrario en vez de un número");

console.log(age); // NaN, conversión fallida