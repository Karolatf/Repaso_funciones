import {
  esPrimo,
  soloNumeros,
  sumar,
} from './modulos/index.js';



for (let i = 1; i <= 2; i++) {
  let bandera = esPrimo(i)
  if (bandera) {
    console.log(`El número ${i} es primo`);
  }
}

// while (true) {
//   let numeroB = parseInt(prompt(`Ingrese el número B`))
//   if (!isNaN(numeroB)) {
//     break;
//   }
// }

let numeroA = soloNumeros()
let numeroB = soloNumeros()

// while (true) {
//   let numeroA = parseInt(prompt(`Ingrese el número A`))
//   if (!isNaN(numeroA)) {
//     break;
//   }
// }


let suma = sumar(numeroA, numeroB);

alert(suma)


