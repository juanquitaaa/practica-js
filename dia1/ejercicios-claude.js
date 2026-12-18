//Ejercicio 3

function saludo(nombre, edad){
    return `Hola ${nombre}, el proximo año tendrás ${edad+1} años.`;
}

const product = "coffee";
const price = 1500;

const str = `El ${product} cuesta ${price}`;

console.log(str);

console.log(saludo("Ana", 20));
console.log(saludo("Juan", 21));

//Ejercicio 4
function esPar1(n){
    return n%2 === 0;
}

const esPar2 = function(n){
    return n%2 === 0;
};

const esPar3 = (n) => n%2 === 0;

console.log(esPar1(4), esPar2(4), esPar3(4)); // true true true
console.log(esPar1(7), esPar2(7), esPar3(7)); // false false false

//Ejercicio 5
const calcularDV = (RUT) =>{

    const largo = RUT.length;
    let suma = 0;
    let serie = 2;

    for(let i=largo-1; i>=0; i--){
        suma += serie*Number(RUT[i]);
        serie+=1;
        if(serie === 8){
            serie = 2;
        }
    }

    const calculo = 11 - (suma % 11);

    if(calculo === 11){
        return "0";
    } else if(calculo === 10){
        return "K";
    } else {
        return String(calculo);
    }
}

console.log(calcularDV("12345678")); // "5"
console.log(calcularDV("11111111")); // "1"