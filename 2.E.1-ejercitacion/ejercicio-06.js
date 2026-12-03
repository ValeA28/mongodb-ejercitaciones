// Ejercicio 6: Dot notation
// Para entrar a un campo de un subdocumento se usa "padre.hijo".
// Las comillas son OBLIGATORIAS: sin ellas el punto da error de sintaxis.
db.libros.find({ "edicion_digital.formato": "PDF" });
