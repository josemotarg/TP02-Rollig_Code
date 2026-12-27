// Realiza un script que pida por teclado 3 edades y 3 nombres
//  e indique el nombre del mayor. *

// Nota: ver funcion Math()


let nombres = [];
let edades = [];

for (let i = 0; i < 3; i++) {
    nombres[i] = prompt("Introduce el nombre de la persona " + (i + 1) + ":");
    edades[i] = parseInt(prompt("Introduce la edad de " + nombres[i] + ":"));
}

// Usamos Math.max() para obtener la edad mayor
let edadMayor = Math.max(edades[0], edades[1], edades[2]);

// Buscamos el índice de la persona con esa edad
let indiceMayor = edades.indexOf(edadMayor);

console.log("La persona mayor es: " + nombres[indiceMayor] + " con " + edadMayor + " años.");