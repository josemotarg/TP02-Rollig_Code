// Crea un script que escriba los números del 1 al 500,
//  que indique cuáles son múltiplos de 4 y de 9
//  y que cada 5 líneas muestre una línea horizontal. Por ejemplo :

for (let i = 1; i <= 500; i++) {
    let linea = String(i);

    if (i % 4 === 0 && i % 9 === 0) {
        linea += " (Múltiplo de 4 y de 9)";
    } else if (i % 4 === 0) {
        linea += " (Múltiplo de 4)";
    } else if (i % 9 === 0) {
        linea += " (Múltiplo de 9)";
    }

    console.log(linea);

    if (i % 5 === 0) {
        console.log("—".repeat(60));
    }
}