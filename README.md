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
