export const sumar = (a, b) => {
  try {
    if (isNaN(a)) {
      throw new Error("El primer número no tiene el formato requerido");
    }
    if (isNaN(b)) {
      throw new Error("El segundo número no tiene el formato requerido");
    }
    return a + b;

  } catch (error) {
    console.error(error.message);
    return 0
  }
}