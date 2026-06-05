# Agregar juegos

## Ejemplo NES

1. Copia tu ROM a:

```text
public/roms/nes/mi-juego.nes
```

2. Copia una portada a:

```text
public/covers/mi-juego.svg
```

3. Agrega una entrada en `lib/games.ts`:

```ts
{
  slug: "mi-juego",
  title: "Mi juego",
  system: "NES",
  core: "nes",
  romUrl: "/roms/nes/mi-juego.nes",
  coverUrl: "/covers/mi-juego.svg",
  description: "Juego de mi biblioteca personal.",
  year: "1985",
  players: "1-2",
  status: "ready",
}
```

4. Abre:

```text
/play/mi-juego
```

## Cores comunes

- NES: `nes`
- SNES: `snes`
- Game Boy: `gb`
- Game Boy Advance: `gba`
- Nintendo 64: `n64`
- Nintendo DS: `nds`
- Sega Mega Drive: `segaMD`
- Sega Master System: `segaMS`
- Sega Game Gear: `segaGG`
- PlayStation: `psx`
- Arcade: `arcade`
- MAME 2003: `mame2003`
- Atari 2600: `atari2600`
