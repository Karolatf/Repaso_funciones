
export function esPrimo(numero) {
  let esUnprimo = true;
  for (let i = 2; i < numero; i++) {
    if (numero % i === 0) {
      esUnprimo = false;
      break;
    }
  }
  return esUnprimo;
}

