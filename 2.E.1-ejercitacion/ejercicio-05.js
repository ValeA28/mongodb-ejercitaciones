// Ejercicio 5: Criterios múltiples
// Dos condiciones en el mismo objeto = AND implícito.
// temas: "Bases de Datos" busca ese valor DENTRO del arreglo.
// $exists: true valida que el campo esté presente (sin comparar contra null).
db.libros.find({
  temas: "Bases de Datos",
  edicion_digital: { $exists: true }
});
