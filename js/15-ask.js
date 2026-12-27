// Realiza un script que cuente el número de vocales que tiene un texto.

let texto = prompt("Introduce un texto:");
let contador = 0;

// Convertimos a minúsculas para contar tanto mayúsculas como minúsculas
texto = texto.toLowerCase();

for (let i = 0; i < texto.length; i++) {
    let caracter = texto[i];
    if (caracter === "a" || caracter === "e" || caracter === "i" ||
        caracter === "o" || caracter === "u") {
        contador++;
    }
}

console.log("El texto tiene " + contador + " vocales.");