//Tarea1
let user = {};
user.name = 'Jhon';
user.surname = 'Smith';
user.name = 'Pete';
delete user.name;

//Tarea 2
function isEmpty(obj){
    for(let key in obj){
        return false;
    }
    return true;
}

let schedule = {};
console.log(isEmpty(schedule));
schedule["8:30"] = "Hora de despertase";
console.log(isEmpty(schedule));

//Tarea 3
let salaries = {
  John: 100,
  Ann: 160,
  Pete: 130
};

let suma = 0;

for(let key in salaries){
    suma+=salaries[key];
}

console.log(suma);

//Tarea 4
function multiplyNumeric(obj){
    for(let key in obj){
        let tipo = typeof obj[key];
        if(tipo === 'number'){
            obj[key] = obj[key] * 2;
        }
    }
}

let menu = {
  width: 200,
  height: 300,
  title: "Mi menú"
};

multiplyNumeric(menu);

console.log(menu);