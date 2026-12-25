// Realiza un script que escriba una pirámide del 1 al 30
//  de la siguiente forma :

let filas = 30;

for (let i = 1; i <= filas; i++) {
  let linea = "";
  for (let j = 1; j <= i; j++) {
    linea += i; // agregamos el número de la fila, no un "*"
  }
  console.log(linea);
}
