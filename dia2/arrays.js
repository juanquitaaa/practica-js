//Formas de declarar arreglos
let arr1 = new Array();
let arr2 = [];

let fruits = ["Apple", "Orange", "Plum"];

//Se modifica un elemento
fruits[2] = 'Pear';
//Se agrega un elementos
fruits[3] = 'Lemon';

let largo = fruits.length;

//Acceso al ultimo elemento
console.log(fruits.at(-1));

//Pop
let arreglo = [1,2,3];

//Saca el 3 y modifica el arreglo
console.log(arreglo.pop());

//Agrega un elemento al final del arreglo
arreglo.push(4);

//Saca el primer elemento del arreglo y lo muestra
console.log(arreglo.shift());

//Agrega un elemento al principio del arreglo
arreglo.unshift(99);

//El arreglo se copia por referencia

let copiaArreglo = arreglo;

arreglo.pop();

console.log(copiaArreglo, arreglo);

for(let numero of arreglo){
    console.log(numero);
}

for(let key in arreglo){
    console.log(arreglo[key]);
}

//Forma simple de limpiar un array
arreglo.length = 0;

console.log(arreglo);

//Ejercicio
let styles = ["Jazz", "Blues"];
styles.push("Rock-n-Roll");
styles[1] = "Classics";
styles.shift();
styles.unshift("Rap", "Reggae");
console.log(styles);