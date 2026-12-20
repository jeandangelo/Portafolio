---
titulo: MyCinemaServer
resumen: Servidor de streaming personal para ver mi biblioteca de MyCinema desde el celular, la tele o la PS4.
tipo: backend
estado: en-uso
tecnologias: [C#, .NET 8, ASP.NET Core, SQLite, FFmpeg, JavaScript]
repo: https://github.com/jeandangelo/mycinemaserver
destacado: true
anio: 2026
orden: 3
---

## El problema

Mi biblioteca vivía en el computador. Quería verla desde el celular o la tele de la casa sin copiar archivos ni pagar un servicio.

## Qué decidí

- **Servir el video sin recomprimirlo:** si el formato no es compatible, se reempaqueta al vuelo, lo que casi no usa CPU.
- **Leer la misma base de datos de MyCinema** con un contrato documentado, y escribir lo mínimo.
- **Cuentas propias:** el dueño y los invitados tienen su progreso por separado, con sesiones seguras.
- **Una persona por película a la vez**, decisión de uso real en la casa.
- **Compatibilidad con navegadores viejos**, porque la PS4 usa uno de 2018.

## Qué descarté

- Publicarlo en internet: solo funciona en la red local o en una red privada, por seguridad.
- Transcodificar siempre: costaría mucha CPU para algo que casi nunca hace falta.

## Lo que aprendí y lo que falta

Aprendí cómo se sirve video por HTTP y cómo manejar procesos externos sin colgar el servidor. Falta transcodificar los formatos que hoy no se pueden ver.

<!-- Capturas: agregar aquí la grilla y el reproductor en el celular. -->
