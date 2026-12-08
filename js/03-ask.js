// 3- Realiza un script que pida cadenas de texto  hasta que se pulse “cancelar”.
//  Al salir con “cancelar” deben mostrarse todas las cadenas
//  concatenadas con un guión -.
let resultado = "";
let primero = true;

let texto = prompt("Escribe un texto (pulsa Cancelar para terminar):");

while (texto !== null) {
  if (primero === true) {
    resultado = resultado + texto;
    primero = false;
  } else {
    resultado = resultado + "-" + texto;
  }
  texto = prompt("Escribe otro texto (pulsa Cancelar para terminar):");
}

alert(resultado);