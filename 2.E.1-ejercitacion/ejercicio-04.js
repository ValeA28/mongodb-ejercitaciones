// Ejercicio 4: Operador de comparación
// $gt = "greater than" (estrictamente mayor). Los documentos sin el campo
// "paginas" (como el e-book) quedan afuera automáticamente.
db.libros.find({ paginas: { $gt: 1000 } });
