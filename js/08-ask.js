// Crea script para generar pirámide siguiente con los números
//  del 1 al número que indique el usuario
//  (no mayor de 50) 
// 1) Pedir el número al usuario

// 1) Pedir el número al usuario
let numero = parseInt(prompt("Ingresa un número (máximo 50):"));

// 2) Validar que sea un número válido y no mayor a 50
if (isNaN(numero) || numero < 1 || numero > 50) {
  console.log("Error: debes ingresar un número entre 1 y 50.");
} else {
  // 3) Pirámide: desde 1 hasta 'numero'
  for (let i = 1; i <= numero; i++) {
    let linea = "";
    for (let j = 1; j <= i; j++) {
      linea += j;          // ✅ imprimimos 'j', no 'i'
    }
    console.log(linea);
  }
}