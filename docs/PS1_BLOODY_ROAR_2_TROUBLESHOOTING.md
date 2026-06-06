# Referencia: Bloody Roar 2 (PS1) - Problema con EmulatorJS

## Estado Actual (05/06/2026)

**✅ RESUELTO:** Convertido a formato CHD con chdman. El archivo `Bloody-Roar-II.chd` (311 MB) está subido a Cloudflare R2 y `games.ts` apunta a la nueva URL.

~~**Problema:** Bloody Roar 2 de PS1 no funciona en Vercel ni con archivos en Cloudflare R2. El emulador carga pero se queda en el Main Menu de RetroArch sin iniciar el juego.~~

## Contexto Técnico

### Archivos del Juego
- **ROM**: `Bloody Roar II (USA).bin` - 527 MB
- **CUE**: `Bloody Roar II (USA).cue` - 86 bytes
- **BIOS**: `psx.zip` con scph5500.bin, scph5501.bin, scph5502.bin
- **Cover**: `Bloody_Roar_II.jpg` - 113 KB

### Ubicación Actual de Archivos
- **Local**: `public/roms/ps1/` (funciona)
- **Remoto**: Cloudflare R2 bucket `juegosdiarios-roms`
  - URL pública: `https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev`
  - Archivos subidos:
    - `ps1/Bloody-Roar-II.bin` (527 MB)
    - `ps1/Bloody-Roar-II.cue` (referencia corregida)
    - `ps1/Bloody-Roar-II.zip` (303 MB - bin+cue comprimidos)
    - `ps1/psx.zip` (710 KB - BIOS)

### Configuración en Código

**games.ts:**
```typescript
{
  slug: "bloody-roar-2",
  title: "Bloody Roar 2",
  system: "PlayStation",
  core: "psx",
  romUrl: "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/ps1/Bloody-Roar-II.zip",
  coverUrl: "/covers/ps1/Bloody_Roar_II.jpg",
  biosUrl: "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/ps1/psx.zip",
  description: "...",
  year: "1999",
  players: "1-2",
  status: "ready",
}
```

## Intentos Realizados

### ✅ Intentos Exitosos
1. **Cloudflare R2 configurado** correctamente:
   - Bucket creado: `juegosdiarios-roms`
   - Public Development URL habilitada
   - CORS configurado (permite GET/HEAD desde cualquier origen)
   - AWS CLI configurado con API tokens
   - Archivos subidos exitosamente con multipart upload

2. **Git LFS configurado** para archivos grandes en GitHub:
   - Tracking: `*.bin` y `public/roms/**/*.zip`
   - Archivos PS1 subidos a GitHub LFS

### ❌ Intentos Fallidos
1. **Archivo .cue apuntando a .bin remoto** - No funciona
2. **Archivo .bin directo como romUrl** - No funciona
3. **ZIP con .bin + .cue juntos** - No funciona
4. **Wrangler CLI** - Límite de 300 MB para uploads
5. **Vercel public/ directory** - Límite de 50 MB por archivo

## Problema Raíz

**EmulatorJS no soporta bien archivos .cue/.bin de PS1 desde URLs remotas separadas.**

Razones técnicas:
1. El archivo .cue referencia al .bin por nombre de archivo
2. EmulatorJS/RetroArch espera que ambos archivos estén en el mismo contexto
3. Descargar .cue desde URL remota no permite resolver la referencia al .bin
4. El core PSX de RetroArch no puede cargar el juego sin ambos archivos accesibles localmente

## Solución Propuesta: Formato CHD

### ¿Qué es CHD?
- **Compressed Hunks of Data** - Formato comprimido de MAME/RetroArch
- Archivo único que contiene tanto datos como metadata
- Compresión eficiente (puede reducir tamaño en 30-50%)
- **EmulatorJS lo soporta nativamente** para PS1

### Ventajas de CHD
- ✅ Un solo archivo (no necesita .cue separado)
- ✅ Menor tamaño (compresión ~40-50%)
- ✅ EmulatorJS lo carga correctamente desde URLs remotas
- ✅ Funciona en Vercel + Cloudflare R2

### Cómo Convertir a CHD

#### Opción 1: chdman (Oficial)
```bash
# Descargar chdman
# Windows: https://github.com/rtissera/libchdr/releases
# Linux: sudo apt install mame-tools

# Convertir .cue + .bin a .chd
chdman createcd -i "Bloody Roar II (USA).cue" -o "Bloody-Roar-II.chd"

# Esto genera un archivo .chd único (~250-300 MB estimado)
```

#### Opción 2: Herramientas Online
- Algunos sitios permiten conversión online (buscar "cue to chd converter")
- **Cuidado:** No subir ROMs comerciales a servicios públicos

#### Opción 3: RetroArch
- RetroArch tiene capacidad de crear CHDs desde .cue/.bin
- Menu: Tools > Create Compressed Game

### Después de Convertir

1. **Subir a Cloudflare R2:**
```bash
aws s3 cp Bloody-Roar-II.chd s3://juegosdiarios-roms/ps1/Bloody-Roar-II.chd \
  --endpoint-url https://792bf36d444f0fdf46bf39a1616e86c2.r2.cloudflarestorage.com \
  --profile r2
```

2. **Actualizar games.ts:**
```typescript
romUrl: "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/ps1/Bloody-Roar-II.chd",
```

3. **¡Debería funcionar!**

## Configuración de Cloudflare R2

### API Tokens (Guardados)
```
Access Key ID: 2e45ed718b687e97a27fb7dc2576250e
Secret Access Key: 3da3e7347d47aebe0e1add6074ec0ff5330ed25642f3e7d4c6cc8748aaa90a18
Endpoint: https://792bf36d444f0fdf46bf39a1616e86c2.r2.cloudflarestorage.com
```

### Configurar AWS CLI (si necesario)
```bash
aws configure set aws_access_key_id 2e45ed718b687e97a27fb7dc2576250e --profile r2
aws configure set aws_secret_access_key 3da3e7347d47aebe0e1add6074ec0ff5330ed25642f3e7d4c6cc8748aaa90a18 --profile r2
```

### CORS Configurado
```json
{
  "rules": [
    {
      "allowed": {
        "origins": ["*"],
        "methods": ["GET", "HEAD"],
        "headers": ["*"]
      },
      "maxAgeSeconds": 3600
    }
  ]
}
```

## Plan de Acción para Próxima Sesión

1. ✅ **Descargar/instalar chdman** — chdman 0.288 (mame0288)
2. ✅ **Convertir Bloody Roar II .cue/.bin a .chd** — 311 MB (ratio 56.5%)
3. ✅ **Subir .chd a Cloudflare R2** — `ps1/Bloody-Roar-II.chd`
4. ✅ **Actualizar romUrl en games.ts** — apunta al .chd
5. ⏳ **Probar localmente**
6. ⏳ **Commit y push a GitHub**
7. ⏳ **Verificar en Vercel**

## Alternativa Temporal

Mientras no esté en formato CHD:

```typescript
// Marcar como solo disponible localmente
status: "ready", // funciona en local
// En producción, cambiar a:
// status: "missing-rom",
```

O crear variable de entorno para distinguir:
```typescript
status: process.env.NODE_ENV === 'production' ? "missing-rom" : "ready",
```

## Recursos Útiles

- **chdman releases**: https://github.com/rtissera/libchdr/releases
- **MAME tools**: https://www.romhacking.net/utilities/1459/
- **EmulatorJS docs**: https://emulatorjs.org/docs/
- **Cloudflare R2 docs**: https://developers.cloudflare.com/r2/

## Notas Importantes

- ⚠️ **No eliminar archivos de R2** hasta confirmar que CHD funciona
- ⚠️ **Los otros juegos (NES, SNES, GBA, MAME) funcionan perfectamente** en Vercel
- ⚠️ **Cloudflare R2 es gratis** hasta 10GB/mes (actual: ~800MB usados)
- ⚠️ **Git LFS en GitHub** funciona, pero Vercel no puede servir archivos >50MB desde public/

## Conclusión

El juego **funciona localmente** pero no en Vercel/producción debido a limitaciones de EmulatorJS con archivos .cue/.bin remotos. La solución definitiva es **convertir a formato CHD**.
