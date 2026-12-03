// Ejercicio 10: Aggregation pipeline de dos etapas
// Etapa 1 ($match): solo libros que tengan el campo "temas".
// Etapa 2 ($group): agrupa por autor ("$autor") y cuenta sumando 1 por documento.
db.libros.aggregate([
  { $match: { temas: { $exists: true } } },
  { $group: { _id: "$autor", total_obras: { $sum: 1 } } }
]);
