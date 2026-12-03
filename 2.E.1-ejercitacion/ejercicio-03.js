// Ejercicio 3: Coincidencia exacta
// La igualdad simple en MongoDB ya es case-sensitive:
// "edgar frank codd" (en minúsculas) NO devolvería resultados.
db.libros.find({ autor: "Edgar Frank Codd" });
