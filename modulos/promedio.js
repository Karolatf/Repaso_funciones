const promedio = (a, b, c) => {
  return a + b + c / 3;
}

export const validarPositivo = (numero) => {
  if (numero >= 0) {
    return true
  }
  return false;
} 

export default promedio;