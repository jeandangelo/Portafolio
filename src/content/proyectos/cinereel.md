---
titulo: CineReel
resumen: Genera reels de cine para Instagram a partir de un banco de escenas que marco mientras veo películas.
tipo: video
estado: en-uso
tecnologias: [Python, FFmpeg, OpenCV, Pydantic]
repo: https://github.com/jeandangelo/CineReel
destacado: true
anio: 2024
orden: 1
---

## El problema

Armar un reel de cine a mano significa buscar la escena, cortarla, ajustar formato, color y audio, y repetir eso para cada clip. Quería dedicar el tiempo a **elegir** las escenas, no a editarlas.

## Qué decidí

- **Separar la curaduría del montaje.** Las escenas se marcan en MyCinema mientras veo la película y quedan en un banco de escenas. CineReel lee ese banco y arma el reel.
- **Un contrato de datos versionado** entre las dos apps: un formato JSON documentado, con número de versión, en vez de que una app llame a la otra.
- **Composición única:** cada clip va a su aspecto original, centrado sobre negro, sin recortar la imagen de la película.
- **Audio normalizado** a un volumen estándar para redes, antes de los fundidos.

## Qué descarté

- Plantillas con fondos difuminados: se veían genéricas y recortaban la composición original.
- Editar en un programa de video tradicional: no escala cuando el banco crece.

## Lo que aprendí y lo que falta

Aprendí cómo funciona FFmpeg por dentro: filtros, códecs y exportación. Falta un asistente para armar un reel desde MyCinema sin usar la terminal.

<!-- Capturas: agregar aquí una imagen o GIF de un reel generado. -->
