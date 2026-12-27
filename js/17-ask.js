// Realiza un script que muestre la posición 
// de la primera vocal de un texto introducido por teclado.

let texto = prompt("Introduce un texto:");
let posicion = -1;

texto = texto.toLowerCase();

for (let i = 0; i < texto.length; i++) {
    let caracter = texto[i];
    if ("aeiouáéíóúü".includes(caracter)) {
        posicion = i;
        break; // Salimos del bucle al encontrar la primera vocal
    }
}

if (posicion === -1) {
    console.log("No se ha encontrado ninguna vocal en el texto.");
} else {
    console.log("La primera vocal está en la posición: " + posicion);
}