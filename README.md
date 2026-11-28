# Video publicitario: Nativa Café (marca ficticia)

Anuncio vertical 1080x1920, 30 fps, 25,5 s, hecho con [Remotion](https://www.remotion.dev/).

Escenas: intro con logo → gancho ("¿Otra vez haciendo fila?") → app en un teléfono 3D (menú, personalización, pedido) → tarjetas flotantes con reseñas y tiempo de espera → seguimiento del pedido y notificación → cierre con logo y llamado a la acción.

## Uso

```bash
npm i
npm run dev                                 # vista previa en Remotion Studio
npx remotion render NativaCafe out/nativa-cafe.mp4   # exportar MP4
```

Para cambiar textos, precios o colores: `src/theme.ts` (paleta y tipografía) y `src/scenes/*.tsx` (cada escena). La duración de cada escena está en `src/Ad.tsx`.

## Spec ad: Starbucks (no oficial)

Composición `StarbucksSpec` (1080x1920, 25 s, 30 fps), código en `src/starbucks/`.
Concepto: "del grano a tu taza" con un mapa 3D, ruta animada, tarjetas flotantes,
cartel de navegación y pin de destino. Audio generado con ElevenLabs
(voz "Mari", música y whoosh) en `public/starbucks/`.

Es un anuncio de práctica: usa el nombre y los verdes de la marca, pero no el logo de la sirena.

```bash
npx remotion render StarbucksSpec out/starbucks.mp4 --gl=swangle
```

`--gl=swangle` evita cuadros corruptos del mapa 3D al renderizar en la nube.

### Versión rock (`StarbucksRock`)

Mismo recorrido en modo nocturno (verde #006341 y negro #242221 de starbucks.com.ar),
con música rock original de ElevenLabs a 120 BPM. Los cortes, palabras gigantes,
tarjetas y efectos caen en el beat (un golpe cada 15 frames, el primero en el frame 14; ver `src/starbucks/Rock.tsx`).

```bash
npx remotion render StarbucksRock out/starbucks-rock.mp4 --gl=swangle
```

## StarbucksKinetic (UI Kinetic Typography, 15s, 1080x1920 @ 60fps)

Spec ad (no oficial). Código en `src/kinetic/`: `LogoGlow`, `OrderWidget`, `ChatBubble`, `ImpactWord`, `LyricsCard`, `EndLogo`, y `MotionBlur` (un `<feGaussianBlur>` SVG cuyo `stdDeviation` sale de la velocidad del frame, más un stretch en el eje del movimiento). Los videos de fondo `public/kinetic/bg-pour.mp4` y `bg-hand.mp4` son placeholders (fotos generadas con zoom lento): reemplazalos por footage real con el mismo nombre.

```
npx remotion render StarbucksKinetic out/kinetic.mp4 --gl=swangle
```
