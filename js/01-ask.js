// 1- Escribir un programa que solicite la edad
//  y si es mayor de 18 años mostrar un mensaje que ya puede conducir,
//  si la edad ingresada no es un número válido indicarlo en un mensaje.

const edad = parseInt(prompt("Escribe tu edad:"), 10);

if (edad >= 18) {
  alert("Puedes conducir");
} else if (edad < 18) {
  alert("No Puedes conducir");
} else if (isNaN(edad)) {
  alert("Por favor, ingresa un número válido.");
}
