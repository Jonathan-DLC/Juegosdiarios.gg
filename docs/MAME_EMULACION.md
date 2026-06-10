# 🕹️ Emulación MAME / Arcade — Guía de referencia

Documento creado tras resolver los errores de emulación de juegos NeoGeo (Metal Slug 2, KOF98) y Cadillacs & Dinosaurs en EmulatorJS v4.x.

---

## 📋 Resumen del problema

Los tres juegos de arcade dejaron de funcionar tras una actualización automática del CDN de EmulatorJS (`stable`). Los errores que aparecieron fueron:

| Juego | Error |
|-------|-------|
| Metal Slug 2 | FBNeo Error: "None of those archives was found in your paths" |
| KOF98 | `RuntimeError: unreachable` (crash de WebAssembly) |
| Cadillacs & Dinosaurs | `RuntimeError: unreachable` |

---

## 🔍 Causas raíz

### 1. El core `"mame2003"` fue renombrado a `"mame"` en EmulatorJS v4.0.10

`EJS_core = "mame2003"` ya no mapea a ningún sistema conocido. Hay que usar `"mame"`.

```typescript
// ❌ Antes (roto desde v4.0.10)
core: "mame2003"

// ✅ Correcto
core: "mame"
```

### 2. Hay DOS cores diferentes para juegos arcade

| Core | Nombre | Emulador | Formato de ROM |
|------|--------|----------|----------------|
| `"arcade"` | FBNeo (Final Burn Neo) | FinalBurn Neo | ROMs formato FBNeo |
| `"mame"` | MAME 2003 Plus | MAME 0.78 | ROMs formato MAME 0.78 |

**Son incompatibles entre sí.** Un ROM descargado para FBNeo no funciona en MAME y viceversa.  
Usar el core equivocado para el formato de ROM = pantalla negra o RetroArch menu.

### 3. EmulatorJS extrae los archivos ZIP del BIOS

EmulatorJS detecta automáticamente el formato ZIP (magic bytes `PK`) y extrae su contenido antes de escribirlo al sistema de archivos virtual. Esto rompe el BIOS de NeoGeo porque:

- **MAME y FBNeo necesitan `neogeo.zip` intacto** como archivo ZIP
- Sin `EJS_dontExtractBIOS = true`, los archivos individuales del BIOS se extraen y el emulador no puede encontrar `neogeo.zip`

### 4. El path del BIOS importa

Con `EJS_dontExtractBIOS = true`, EmulatorJS escribe el BIOS en la ruta exacta que tiene el `biosUrl`. El archivo virtual del juego se escribe en `/mslug2.zip` (raíz del FS virtual), por lo tanto el BIOS también debe quedar en `/neogeo.zip`.

Si `biosUrl` tiene subdirectorios (ej. `/roms/mame/neogeo.zip`), el directorio `/roms/mame/` no existe en el FS virtual → `ErrnoError`.

---

## ✅ Solución aplicada

### Regla general para juegos arcade

```typescript
// Juegos NeoGeo (Metal Slug, KOF, Fatal Fury, etc.)
{
  core: "arcade",        // FBNeo — si los ROMs son formato FBNeo
  biosUrl: "/neogeo.zip" // path raíz, sin subdirectorios
}

// O bien:
{
  core: "mame",          // MAME 2003 Plus — si los ROMs son formato MAME 0.78
  biosUrl: "/neogeo.zip"
}

// Juegos sin BIOS (CPS1, CPS2, etc. como Cadillacs)
{
  core: "mame",          // o "arcade", depende del formato del ROM
  // sin biosUrl
}
```

### Configuración en el embed (`app/embed/[slug]/page.tsx`)

```javascript
window.EJS_biosUrl = "/neogeo.zip";
window.EJS_dontExtractBIOS = true;  // OBLIGATORIO para MAME/arcade con BIOS ZIP
```

### Rewrite en `next.config.ts`

`biosUrl` debe ser siempre `/neogeo.zip` (path corto de raíz). El rewrite se encarga de servir el archivo real, ya sea local o desde R2:

```typescript
async rewrites() {
  return [
    {
      source: "/neogeo.zip",
      // Si el archivo está en local (desarrollo):
      destination: "/roms/mame/neogeo.zip",
      // Si el archivo está en R2 (producción):
      // destination: "https://pub-XXXXX.r2.dev/mame/neogeo.zip",
    },
  ];
},
```

---

## 🚀 Despliegue en Vercel — ROMs de MAME

### Por qué los juegos funcionan en localhost pero no en Vercel

Vercel sirve los archivos estáticos de `public/` a través de su CDN, que trata los `.zip` de forma diferente al servidor de desarrollo de Next.js. Los síntomas son:

- Juegos NeoGeo (FBNeo): error "None of those archives found in your paths"
- Juegos MAME sin BIOS (Cadillacs): menú de RetroArch en lugar del juego

### Solución: servir los ROMs desde Cloudflare R2

Igual que los ROMs de PS1, los archivos `.zip` de MAME deben subirse a R2 y NO estar en git.

**Subir a R2:**
```bash
aws s3 cp "public/roms/mame/mslug2.zip" s3://juegosdiarios-roms/mame/mslug2.zip \
  --endpoint-url https://792bf36d444f0fdf46bf39a1616e86c2.r2.cloudflarestorage.com --profile r2

aws s3 cp "public/roms/mame/kof98.zip" s3://juegosdiarios-roms/mame/kof98.zip \
  --endpoint-url https://792bf36d444f0fdf46bf39a1616e86c2.r2.cloudflarestorage.com --profile r2

aws s3 cp "public/roms/mame/dino.zip" s3://juegosdiarios-roms/mame/dino.zip \
  --endpoint-url https://792bf36d444f0fdf46bf39a1616e86c2.r2.cloudflarestorage.com --profile r2

aws s3 cp "public/roms/mame/neogeo.zip" s3://juegosdiarios-roms/mame/neogeo.zip \
  --endpoint-url https://792bf36d444f0fdf46bf39a1616e86c2.r2.cloudflarestorage.com --profile r2
```

**`romUrl` en `games.ts` debe usar la URL pública de R2:**
```typescript
romUrl: "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/mame/mslug2.zip",
```

**`biosUrl` NO puede usar la URL de R2 directamente.** `dontExtractBIOS` escribe el archivo en el path exacto de la URL dentro del FS virtual. Una URL completa (`https://...`) no es un path válido en ese FS y provoca `ErrnoError`. Solución: mantener `biosUrl: "/neogeo.zip"` y hacer que el rewrite apunte a R2:

```typescript
async rewrites() {
  return [
    {
      source: "/neogeo.zip",
      destination: "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/mame/neogeo.zip",
    },
  ];
},
```

**Agregar al `.gitignore`:**
```
public/roms/mame/mslug2.zip
public/roms/mame/kof98.zip
public/roms/mame/dino.zip
public/roms/mame/neogeo.zip
```

---

## 📁 Cómo saber qué core usar

### ¿Tengo ROMs FBNeo o MAME?

La forma más fácil: **probar con `arcade` primero**. Si el juego carga → ROMs son FBNeo. Si muestra el menú de RetroArch → ROMs son MAME 0.78, usar `mame`.

También puedes verificar de dónde descargaste los ROMs:
- Sitios que mencionan "FBNeo" o "FinalBurn" → usar `core: "arcade"`
- Sitios que mencionan "MAME 0.78" o "mame2003" → usar `core: "mame"`

---

## ⚠️ Errores comunes y soluciones

| Error | Causa | Solución |
|-------|-------|----------|
| `RuntimeError: unreachable` | `core: "mame2003"` (ya no válido) | Cambiar a `core: "mame"` |
| FBNeo: "None of those archives found in your paths" | Core equivocado o BIOS no encontrado | Verificar que el core sea `arcade` y que `biosUrl` sea `/neogeo.zip` |
| RetroArch menu en lugar del juego | ROM incompatible con el core elegido | Cambiar entre `arcade` y `mame` según el formato del ROM |
| `ErrnoError` al cargar | `biosUrl` con subdirectorios + `dontExtractBIOS` | Usar `biosUrl: "/neogeo.zip"` (sin subdirectorios) |
| Funciona en localhost pero no en Vercel | ROMs `.zip` servidos desde `public/` (Vercel los trata diferente) | Mover ROMs a R2, usar URL de R2 en `romUrl` |
| `ErrnoError` con `biosUrl` apuntando a R2 | `dontExtractBIOS` escribe en la URL literal como path del FS virtual | Usar `biosUrl: "/neogeo.zip"` + rewrite a R2 en `next.config.ts` |
| Pantalla negra, BIOS extraído | Falta `EJS_dontExtractBIOS = true` | Agregar esa línea en el embed para juegos con biosUrl |

---

## 🗂️ Estado actual de los juegos arcade

| Juego | Core | BIOS | Formato ROM | Origen del archivo |
|-------|------|------|-------------|--------------------|
| Metal Slug 2 (`mslug2.zip`) | `arcade` (FBNeo) | `neogeo.zip` | FBNeo | R2 |
| KOF98 (`kof98.zip`) | `arcade` (FBNeo) | `neogeo.zip` | FBNeo | R2 |
| Cadillacs & Dinosaurs (`dino.zip`) | `mame` | — | MAME | R2 |

---

## 🔗 Referencias

- [EmulatorJS CDN versión actual](https://cdn.emulatorjs.org/stable/data/version.json)
- [Documentación EmulatorJS](https://emulatorjs.org/docs)
- [mame2003-plus libretro](https://docs.libretro.com/library/mame2003_plus/)
- [FBNeo libretro](https://docs.libretro.com/library/fbneo/)
