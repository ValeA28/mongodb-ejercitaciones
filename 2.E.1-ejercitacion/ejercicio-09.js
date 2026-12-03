// Ejercicio 9: Capped collection
// capped: true -> colección de tamaño fijo.
// size: 5000 -> límite en bytes. max: 3 -> máximo de documentos.
db.createCollection("registro_acciones", {
  capped: true,
  size: 5000,
  max: 3
});

db.registro_acciones.insertOne({ evento: "Login" });
db.registro_acciones.insertOne({ evento: "Búsqueda" });
db.registro_acciones.insertOne({ evento: "Descarga" });
db.registro_acciones.insertOne({ evento: "Logout" });

db.registro_acciones.find();

// Explicación del resultado:
// Al insertar el 4° documento se supera el tope de max: 3, así que MongoDB
// descarta automáticamente el más antiguo ("Login"), como una cola circular
// (FIFO). Quedan solo "Búsqueda", "Descarga" y "Logout", en orden de inserción.
// Esto sirve para logs: el espacio nunca crece y siempre se conserva lo último.
