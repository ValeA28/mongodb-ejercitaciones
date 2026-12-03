// Ejercicio 8: Actualización atómica
// updateOne (NO replaceOne): modifica solo los campos indicados.
// $set agrega/modifica "categoria"; $inc suma 50 a "paginas" (1200 -> 1250).
db.libros.updateOne(
  { titulo: "El Modelo Relacional de Codd" },
  {
    $set: { categoria: "Clásicos de la Computación" },
    $inc: { paginas: 50 }
  }
);
