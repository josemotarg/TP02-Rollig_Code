// Realizar una página con un script que calcule el valor de la letra de un número
// de DNI (Documento nacional de identidad).

// El algoritmo para calcular la letra del dni es el siguiente :

// El número debe ser entre 0 y 99999999
// Debemos calcular el resto de la división entera entre el número y el número 23.
// Según el resultado, de 0 a 22, le corresponderá una letra de las siguientes: 
// (T, R, W, A, G, M, Y, F, P, D, X, B, N, J, Z, S, Q, V, H, L, C, K, E) 
// Si lo introducido no es un número deberá indicarse con un alert y volver a preguntar.
// Deberá de repetirse el proceso hasta que el usuario pulse «cancelar».

const letras = "TRWAGMYFPDXBNJZSQVHLCKE";

while (true) {
    let entrada = prompt("Introduce tu número de DNI (sin puntos ni letras):");

    if (entrada === null) {
        alert("Programa finalizado.");
        break;
    }

    let numero = Number(entrada);

    if (isNaN(numero) || entrada === "" || numero < 0 || numero > 99999999) {
        alert("Error: Debes introducir un número válido entre 0 y 99999999.");
    } else {
        let resto = numero % 23;
        
        // Reemplaza los 23 casos del switch en una sola línea:
        let letra = letras.charAt(resto);

        alert("El DNI completo es: " + numero + "-" + letra);
    }
}