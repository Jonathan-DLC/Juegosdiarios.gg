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

El archivo `neogeo.zip` vive en `public/roms/mame/neogeo.zip` pero debe servirse desde `/neogeo.zip`:

```typescript
async rewrites() {
  return [
    {
      source: "/neogeo.zip",
      destination: "/roms/mame/neogeo.zip",
    },
  ];
},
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
| Pantalla negra, BIOS extraído | Falta `EJS_dontExtractBIOS = true` | Agregar esa línea en el embed para juegos con biosUrl |

---

## 🗂️ Estado actual de los juegos arcade

| Juego | Core | BIOS | Formato ROM |
|-------|------|------|-------------|
| Metal Slug 2 (`mslug2.zip`) | `arcade` (FBNeo) | `neogeo.zip` | FBNeo |
| KOF98 (`kof98.zip`) | `arcade` (FBNeo) | `neogeo.zip` | FBNeo |
| Cadillacs & Dinosaurs (`dino.zip`) | `mame` | — | MAME |

---

## 🔗 Referencias

- [EmulatorJS CDN versión actual](https://cdn.emulatorjs.org/stable/data/version.json)
- [Documentación EmulatorJS](https://emulatorjs.org/docs)
- [mame2003-plus libretro](https://docs.libretro.com/library/mame2003_plus/)
- [FBNeo libretro](https://docs.libretro.com/library/fbneo/)
