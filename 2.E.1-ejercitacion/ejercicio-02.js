// Ejercicio 2: Flexibilidad de esquema (schema-less)
// Mismo documento en la MISMA colección "libros", pero con otra estructura:
// no tiene paginas ni disponible_fisico, y sí un subdocumento edicion_digital.
db.libros.insertOne({
  titulo: "MongoDB y el movimiento NoSQL",
  autor: "10gen",
  temas: ["NoSQL", "Bases de Datos", "Tecnología"],
  edicion_digital: {
    formato: "PDF",
    tamanio_mb: Double(5.2)
  }
});
