# Plan de referencia: Next.js + EmulatorJS + Vercel

## Resumen

Crear una web personal con Next.js, TypeScript y Tailwind CSS para listar juegos retro y abrirlos con EmulatorJS. La integracion se ejecuta en una ruta aislada dentro de un iframe, como recomienda la documentacion de EmulatorJS para React y single page apps.

## Arquitectura

- `/` muestra la biblioteca con busqueda, filtros por sistema y tarjetas de juegos.
- `/play/[slug]` muestra la ficha del juego y el iframe del emulador.
- `/embed/[slug]` carga EmulatorJS con variables globales `EJS_*` y el loader CDN.
- `lib/games.ts` es el catalogo tipado de juegos.
- `public/roms/` guarda ROMs propias.
- `public/covers/` guarda portadas locales.

## EmulatorJS

La ruta `/embed/[slug]` configura:

```js
window.EJS_player = "#game";
window.EJS_core = game.core;
window.EJS_gameUrl = game.romUrl;
window.EJS_gameName = game.title;
window.EJS_pathtodata = "https://cdn.emulatorjs.org/stable/data/";
window.EJS_startOnLoaded = true;
window.EJS_threads = false;
```

`EJS_threads` queda en `false` para evitar requisitos adicionales de cross-origin isolation mientras se consume el CDN oficial.

## Catalogo

Cada juego debe tener:

- `slug`: identificador de URL.
- `title`: nombre visible.
- `system`: sistema o consola.
- `core`: core/sistema para EmulatorJS.
- `romUrl`: ruta publica de la ROM.
- `coverUrl`: ruta publica de la portada.
- `description`: texto corto de ficha.
- `year`: ano del sistema o juego.
- `players`: jugadores.
- `status`: `missing-rom` o `ready`.

## Flujo para agregar un juego

1. Copiar la ROM a `public/roms/<sistema>/`.
2. Copiar una portada a `public/covers/`.
3. Crear o editar la entrada en `lib/games.ts`.
4. Usar un core valido de EmulatorJS.
5. Cambiar `status` a `ready`.
6. Probar `/play/<slug>`.

## Deploy

- Ejecutar `npm run lint`.
- Ejecutar `npm run build`.
- Subir el repositorio a GitHub.
- Importar el proyecto en Vercel.
- Mantener las ROMs dentro de `public/roms/` solo si el proyecto es pequeno.

## Riesgos y decisiones

- Sin login: cualquiera con la URL podria acceder al sitio y a los archivos publicos.
- `robots.txt` reduce indexacion, pero no es seguridad.
- ROMs grandes pueden hacer lento el deploy; para una biblioteca grande conviene moverlas a Vercel Blob, R2 o S3.
- No se incluye ninguna ROM comercial en el repositorio.

## Fuentes

- https://emulatorjs.org/docs/embed/
- https://emulatorjs.org/docs/getting-started/
- https://emulatorjs.org/docs/options/
- https://emulatorjs.org/docs/cdn/
- https://emulatorjs.org/docs4devs/cores/
- https://github.com/EmulatorJS/EmulatorJS
