// Ejercicio 7: Proyección
// Primer argumento {} = sin filtro (todos los libros).
// Segundo argumento = proyección: 1 incluye, 0 excluye.
// Solo _id puede mezclarse con 0 cuando el resto son inclusiones.
db.libros.find({}, { titulo: 1, autor: 1, _id: 0 });
