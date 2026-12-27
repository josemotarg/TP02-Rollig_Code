// Realiza un script que pida número de filas y columnas
//  y escriba una tabla. Dentro de cada una de las celdas
//  deberá escribirse un número consecutivo en orden
//  descendente. Si, por ejemplo, la tabla es de 7×5
//  los números irán del 35 al 1.

// Ejercicios con Math


let filas = Math.floor(Number(prompt("Introduce el número de filas:")));
let columnas = Math.floor(Number(prompt("Introduce el número de columnas:")));

if (isNaN(filas) || isNaN(columnas) || filas <= 0 || columnas <= 0) {
    console.log("Debes introducir números enteros positivos.");
} else {
    let numero = filas * columnas;

    for (let f = 0; f < filas; f++) {
        let fila = "";
        for (let c = 0; c < columnas; c++) {
            fila += String(numero).padStart(5, " ");
            numero--;
        }
        console.log(fila);
    }
}