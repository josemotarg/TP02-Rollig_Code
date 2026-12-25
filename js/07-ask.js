// Haz un script que escriba una pirámide inversa
//  de los números del 1 al número que indique el usuario
//  (no mayor de 50)  de la siguiente forma : (suponiendo que indica 30).

// 1) Pedir el número al usuario
let numero = parseInt(prompt("Ingresa un número (máximo 50):"));

// 2) Validar que sea un número válido y no mayor a 50
if (isNaN(numero) || numero < 1 || numero > 50) {
  console.log("Error: debes ingresar un número entre 1 y 50.");
} else {
  // 3) Pirámide inversa: desde 'numero' hasta 1
  for (let i = numero; i >= 1; i--) {
    let linea = "";
    for (let j = 1; j <= i; j++) {
      linea += i;
    }
    console.log(linea);
  }
}