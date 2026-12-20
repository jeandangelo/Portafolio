---
titulo: MyCinema
resumen: Mi "Netflix personal" de escritorio para curar mi biblioteca de películas y marcar escenas.
tipo: escritorio
estado: en-uso
tecnologias: [C#, .NET 8, WPF, MVVM, SQLite, LibVLC]
repo: https://github.com/jeandangelo/MyCinema
destacado: true
anio: 2025
orden: 2
---

## El problema

Mis películas estaban repartidas en carpetas, sin saber cuáles había visto, qué me pareció cada una ni dónde iba. Además necesitaba una forma cómoda de marcar escenas para mis reels.

## Qué decidí

- **Tres preguntas, tres pantallas:** lo que tengo (biblioteca), lo que vi (diario) y lo que quiero ver (mi lista). Antes estaban mezcladas.
- **Marcar escenas sin interrumpir la película:** dos teclas marcan inicio y fin, y el etiquetado se hace después, en lote.
- **Perfiles con contraseña** guardada como hash, nunca en texto plano.
- **Datos de películas desde TMDB**, con la clave de la API fuera del código.

## Qué descarté

- Reescribir el historial de git para borrar una clave antigua: preferí invalidarla en TMDB, que es más simple y más seguro.

## Lo que aprendí y lo que falta

Aprendí a ordenar una app con MVVM e inyección de dependencias, y a integrar un reproductor nativo. Faltan tests y un flujo de compilación automática.

<!-- Capturas: agregar aquí la biblioteca y el reproductor. -->
