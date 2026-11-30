// Solicitar datos al usuario
const nombre = prompt("Ingrese su nombre:");
const apellido = prompt("Ingrese su apellido:");
const anioNacimiento = parseInt(prompt("Ingrese su año de nacimiento:"));

// Procesar la información
const anioActual = 2026;
const edad = anioActual - anioNacimiento;

let mensaje = "Hola " + nombre + " " + apellido;
mensaje = mensaje + ", este año cumplís " + edad + " años.";

// Mostrar los resultados
alert(mensaje);
console.log(mensaje);