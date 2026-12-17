//Variables
const legajo=150850;
let alumno = prompt("Escribe tu nombre");
let edad = prompt("Ingresa tu edad");
let añoActual = parseInt(prompt("Ingresa el año actual"));

//Console
console.log("la edad es Variable tipo: " + typeof(edad));
edad=parseInt(edad);
console.log("Luego de convertir el string a numero se logra trabajar con el " + edad + " como " + typeof(edad));

//Mensaje
alert("El alumno " + alumno + " con el legajo " + legajo + " tiene " + edad + " años y estamos en " + añoActual + " por lo tanto naciste en " + (añoActual-edad));

