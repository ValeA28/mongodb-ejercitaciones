# 2.E.1 - Ejercitación MongoDB

Colección principal: `libros` (base `biblioteca`). Colección extra: `registro_acciones` (capped).

| Ejercicio | Tema | Archivo |
|---|---|---|
| 1 | Inserción con tipos (Int32, Boolean) | `ejercicio-01.js` |
| 2 | Esquema flexible / subdocumentos | `ejercicio-02.js` |
| 3 | Búsqueda por coincidencia exacta | `ejercicio-03.js` |
| 4 | Operador de comparación `$gt` | `ejercicio-04.js` |
| 5 | Criterios múltiples y `$exists` | `ejercicio-05.js` |
| 6 | Dot notation | `ejercicio-06.js` |
| 7 | Proyección de campos | `ejercicio-07.js` |
| 8 | Actualización atómica `$set` + `$inc` | `ejercicio-08.js` |
| 9 | Capped collections | `ejercicio-09.js` |
| 10 | Aggregation pipeline | `ejercicio-10.js` |

## Cómo ejecutar

Correr los archivos **en orden** dentro de `mongosh`, empezando por `00-setup.js`
(los ejercicios dependen de los documentos insertados en el 1 y el 2):

```
mongosh
load("00-setup.js")
load("ejercicio-01.js")
...
```

O copiar y pegar el contenido de cada archivo en la consola.

> Nota: los `ObjectId` generados serán distintos a los del enunciado; eso es normal,
> MongoDB los crea únicos en cada inserción.

## Capturas

Las capturas de la salida de cada ejercicio están en la carpeta `capturas/`.
