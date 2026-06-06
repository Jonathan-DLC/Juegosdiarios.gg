# 🎮 Cómo agregar juegos al sitio

Guía paso a paso, sin complicaciones.

---

## 🗂️ Antes de empezar

Necesitas tener listo:
- El archivo del juego (ROM)
- La imagen de portada (cover)
- El programa `chdman.exe` (está en la carpeta `tools/`)

---

## 📋 Pasos según el sistema

---

### 🔵 PlayStation 1 (PS1)

Los juegos de PS1 vienen normalmente como `.bin + .cue` o dentro de un `.7z`. Hay que convertirlos a formato `.chd` antes de subirlos.

#### Paso 1 — Extraer el archivo si viene en `.7z`

Abre la terminal en la raíz del proyecto y escribe:

```bash
"/c/Program Files/AMD/CIM/Bin64/7z.exe" x "public/roms/ps1/NOMBRE-DEL-JUEGO.7z" -o"public/roms/ps1/" -y
```

> Reemplaza `NOMBRE-DEL-JUEGO.7z` con el nombre real del archivo.

Esto generará un `.bin` y un `.cue` en la misma carpeta.

---

#### Paso 2 — Convertir a CHD

```bash
tools/chdman.exe createcd -i "public/roms/ps1/NOMBRE-DEL-JUEGO.cue" -o "public/roms/ps1/Nombre-Limpio.chd"
```

> Usa el archivo `.cue` como entrada. El `.chd` es el resultado final.

✅ El `.chd` suele pesar un 40-60% menos que el `.bin` original.

---

#### Paso 3 — Subir el `.chd` a Cloudflare R2

```bash
aws s3 cp "public/roms/ps1/Nombre-Limpio.chd" s3://juegosdiarios-roms/ps1/Nombre-Limpio.chd \
  --endpoint-url https://792bf36d444f0fdf46bf39a1616e86c2.r2.cloudflarestorage.com \
  --profile r2
```

---

#### Paso 4 — Poner la portada

Copia la imagen del juego a:
```
public/covers/ps1/Nombre-Del-Juego.jpg
```

> Formatos aceptados: `.jpg`, `.jpeg`, `.png`
> Tamaño ideal: proporción vertical (3:4), mínimo 200×300px

---

#### Paso 5 — Agregar el juego en `lib/games.ts`

Abre el archivo `lib/games.ts` y agrega una entrada nueva dentro del array `games`:

```typescript
{
  slug: "nombre-del-juego",          // URL del juego (sin espacios, con guiones)
  title: "Nombre del Juego",         // Nombre que se muestra
  system: "PlayStation",             // Sistema
  core: "psx",                       // Core del emulador
  romUrl: "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/ps1/Nombre-Limpio.chd",
  coverUrl: "/covers/ps1/Nombre-Del-Juego.jpg",
  biosUrl: "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/ps1/psx.zip",
  description: "Descripción corta del juego.",
  year: "1999",
  players: "1-2",
  status: "ready",
},
```

---

### 🟢 Game Boy Advance (GBA)

Los juegos de GBA son un archivo `.gba` suelto. No necesitan conversión.

#### Paso 1 — Poner la ROM

Copia el archivo `.gba` en:
```
public/roms/gba/Nombre-Del-Juego.gba
```

#### Paso 2 — Poner la portada

```
public/covers/gba/Nombre-Del-Juego.jpg
```

#### Paso 3 — Agregar en `games.ts`

```typescript
{
  slug: "nombre-del-juego",
  title: "Nombre del Juego",
  system: "GBA",
  core: "gba",
  romUrl: "/roms/gba/Nombre-Del-Juego.gba",
  coverUrl: "/covers/gba/Nombre-Del-Juego.jpg",
  description: "Descripción del juego.",
  year: "2001",
  players: "1",
  status: "ready",
},
```

> ⚠️ Los juegos de GBA se sirven **desde la carpeta `public/`** (no desde R2) porque pesan poco.

---

### 🔴 NES / 🟣 SNES

Igual que GBA, pero con extensión `.nes` o `.sfc`.

```
public/roms/nes/Nombre.nes
public/roms/snes/Nombre.sfc
```

```typescript
// NES
core: "nes",
romUrl: "/roms/nes/Nombre.nes",

// SNES
core: "snes",
romUrl: "/roms/snes/Nombre.sfc",
```

---

### 🟡 Arcade (MAME)

Los juegos de arcade van en formato `.zip` con el nombre exacto de MAME.

```
public/roms/mame/mslug2.zip   ← el nombre tiene que ser exacto
```

```typescript
{
  slug: "metal-slug-2",
  title: "Metal Slug 2",
  system: "Arcade",
  core: "mame2003",
  romUrl: "/roms/mame/mslug2.zip",
  coverUrl: "/covers/mame/Metal-Slug-2.jpg",
  description: "...",
  year: "1998",
  players: "1-2",
  status: "ready",
},
```

---

## 📐 Tabla de cores por sistema

| Sistema | `core` | Formato de ROM | ¿Necesita BIOS? |
|---------|--------|---------------|----------------|
| NES | `nes` | `.nes` | No |
| SNES | `snes` | `.sfc`, `.smc` | No |
| Game Boy | `gb` | `.gb` | No |
| Game Boy Color | `gbc` | `.gbc` | No |
| Game Boy Advance | `gba` | `.gba` | No |
| Sega Mega Drive | `segaMD` | `.md`, `.bin` | No |
| PlayStation 1 | `psx` | `.chd` | ✅ Sí (`psx.zip`) |
| Arcade (MAME) | `mame2003` | `.zip` | Depende |

---

## 🚀 Subir los cambios a Vercel

Una vez que probaste el juego en `localhost:3000` y funciona:

```bash
git add .
git commit -m "Agregar [Nombre del Juego]"
git push origin main
```

Vercel despliega automáticamente en ~1-2 minutos.

---

## ⚠️ Cosas importantes

- **No subas ROMs de PS1 a git** — están en `.gitignore`. Se sirven desde R2.
- **Los juegos de GBA/NES/SNES sí van a git** porque pesan poco.
- **El BIOS de PS1 (`psx.zip`) ya está en R2** — no hace falta volverlo a subir.
- **El `slug`** es la URL del juego. Usa solo letras minúsculas y guiones. Ejemplo: `crash-bandicoot`.
- **El `status`** tiene que ser `"ready"` para que el juego aparezca disponible.

---

## 🆘 Errores comunes

| Error | Causa | Solución |
|-------|-------|----------|
| Pantalla negra en PS1 | Falta el BIOS o mal formato | Verificar `biosUrl` y que sea `.chd` |
| Cover no se ve | Nombre del archivo incorrecto | Verificar que `coverUrl` coincida exactamente con el archivo |
| El juego no aparece | `status: "missing-rom"` | Cambiar a `status: "ready"` |
| Error 500 | Syntax error en `games.ts` | Revisar comas y llaves en el archivo |
