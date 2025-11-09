import {
  esPrimo,
  //   soloNumeros,
  //   sumar,
} from './modulos/index.js';
import promedio, { validarPositivo } from './modulos/promedio.js';

let contador = 1;
let nota1 = 0;
let nota2 = 0;
let nota3 = 0;
while (contador < 3) {
  if (contador == 1) {
    nota1 = parseFloat(prompt("Ingrese la nota 1"));
    if (validarPositivo(nota1)) {
      contador++;
    }
  }
  if (contador == 2) {
    nota2 = parseFloat(prompt("Ingrese la nota 2"));
    if (validarPositivo(nota2)) {
      contador++;
    }
  }
  if (contador == 3) {
    nota3 = parseFloat(prompt("Ingrese la nota 3"));
    if (validarPositivo(nota3)) {
      contador++;
    }
  }
}

let resultado = promedio(nota1, nota2, nota3);

console.log(resultado);







// for (let i = 1; i <= 2; i++) {
//   let bandera = esPrimo(i)
//   if (bandera) {
//     console.log(`El número ${i} es primo`);
//   }
// }

// let numeroA = soloNumeros()
// let numeroB = soloNumeros()

// let suma = sumar(numeroA, numeroB);

// alert(suma)


// const multiplicar = (a, b) => {
//   return a * b;
// }

// console.log(multiplicar(2,5));





