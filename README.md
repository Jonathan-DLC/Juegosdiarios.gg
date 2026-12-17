# Juegosdiarios.gg

Aplicacion web personal para organizar y jugar una biblioteca retro en el navegador usando Next.js y EmulatorJS.

## Estado actual

El catalogo vive en `lib/games.ts` y tiene 38 juegos:

| Sistema | Juegos |
| --- | --- |
| Arcade (MAME / FBNeo) | 11 |
| SNES | 9 |
| PlayStation | 7 |
| NES | 3 |
| Game Boy Advance | 3 |
| Nintendo 64 | 3 |
| Nintendo DS | 2 |

Las ROMs pequenas estan en `public/roms/` y las caratulas en `public/covers/`. Las ROMs pesadas (arcade, PS1, PSP) se sirven desde Cloudflare R2 y estan excluidas del repo en `.gitignore`.

## Stack

- Next.js 16 con App Router
- TypeScript
- Tailwind CSS
- EmulatorJS cargado desde CDN estable
- Lucide React para iconos
- Vercel como objetivo de deploy

## Uso local

Instala dependencias:

```bash
npm install
```

Levanta el servidor:

```bash
npm run dev
```

Abre:

```text
http://localhost:3000
```

## Agregar juegos

1. Copia la ROM a una carpeta por sistema:

```text
public/roms/nes/
public/roms/snes/
public/roms/gba/
public/roms/mame/
```

2. Copia la caratula a la carpeta equivalente:

```text
public/covers/nes/
public/covers/snes/
public/covers/gba/
public/covers/mame/
```

3. Edita `lib/games.ts` y agrega o actualiza una entrada:

```ts
{
  slug: "mi-juego",
  title: "Mi juego",
  system: "NES",
  core: "nes",
  romUrl: "/roms/nes/mi-juego.nes",
  coverUrl: "/covers/nes/mi-juego.jpg",
  description: "Descripcion corta del juego.",
  year: "1988",
  players: "1-2",
  status: "ready",
}
```

4. Abre la ruta del juego:

```text
http://localhost:3000/play/mi-juego
```

## Integracion de EmulatorJS

La pagina `/play/[slug]` muestra la ficha del juego y carga el emulador en un `iframe`.

La pagina `/embed/[slug]` configura EmulatorJS con:

- `EJS_player`
- `EJS_core`
- `EJS_gameUrl`
- `EJS_gameName`
- `EJS_pathtodata`

Esta separacion evita que EmulatorJS manipule directamente el arbol React de la aplicacion.

## Deploy en Vercel

Antes de desplegar:

```bash
npm run lint
npm run build
```

Luego importa este repositorio desde Vercel. Vercel detecta Next.js automaticamente.

## Notas importantes

- Los archivos dentro de `public/` son accesibles por URL cuando el sitio esta desplegado.
- `robots.txt` bloquea indexacion, pero no protege el acceso.
- Si la biblioteca crece mucho, conviene mover ROMs pesadas a un storage externo como Vercel Blob, R2 o S3.
- Usa solo ROMs y caratulas que tengas derecho a usar.

## Documentacion interna

- `docs/PLAN_EMULATORJS_NEXTJS.md`
- `docs/ADDING_GAMES.md`
