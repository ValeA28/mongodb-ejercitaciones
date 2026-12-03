// Ejercicio 1: Inserción del documento primario
// NumberInt() fuerza el tipo entero Int32 (restricción técnica del enunciado).
// true (sin comillas) es un booleano nativo, no un texto.
db.libros.insertOne({
  titulo: "El Modelo Relacional de Codd",
  autor: "Edgar Frank Codd",
  paginas: NumberInt(1200),
  disponible_fisico: true,
  temas: ["Bases de Datos", "Historia", "Física"]
});
