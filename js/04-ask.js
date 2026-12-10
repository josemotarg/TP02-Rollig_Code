// 4- Realiza un script que pida números hasta que se pulse “cancelar”.
//  Si no es un número deberá indicarse con un «alert»
//  y seguir pidiendo números. Al salir con “cancelar”
//  deberá indicarse la suma total de los números introducidos.

let suma = 0;
let respuesta;

do {
  respuesta = prompt("Dame un número (o pulsa Cancelar para salir):");

  if (respuesta === null) {
    break;
  }

  if (isNaN(respuesta)) {
    alert("¡Eso no es un número!");
    continue;
  }

  let numero = Number(respuesta);
  suma = suma + numero; 

} while (respuesta !== null);

alert("La suma total es: " + suma);