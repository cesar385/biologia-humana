# Biología Humana

Plan de estudio interactivo y material en PDF para el final de Biología Humana.

https://cesar385.github.io/biologia-humana/

El avance se guarda en el navegador de cada dispositivo.

## Créditos de las láminas

- BodyParts3D, © The Database Center for Life Science, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), preparado por [Human Atlas](https://github.com/vinaysingh-05/human-atlas) y [Dagno](https://github.com/dagno-labs).
- Hígado y aparato reproductor femenino: [open-anatomy-3d](https://github.com/MervinR07/open-anatomy-3d), CC BY 4.0, con órganos del Human Reference Atlas (HuBMAP), CC BY 4.0.
- Cambios: colores, cortes, encuadres y numeración. La tiroides y el contorno de los pulmones son reconstrucciones aproximadas.

`cuerpo3d.html` usa los mismos modelos, simplificados, y [three.js](https://threejs.org) (licencia MIT).

La médula espinal y los nervios provienen de [Z-Anatomy](https://www.z-anatomy.com/) (Gauthier Kervyn y Marcin Zielinski, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)), derivado de BodyParts3D, tomados de [Anatomed](https://github.com/pitfa19/anatomed-obsidian) (Fabijan Pitlović). Se simplificaron y se deformaron para encajar en este cuerpo. Por eso `3d/cuerpo.bin.gz`, `3d/examen.bin.gz` y los archivos `3d/ar/nervioso.glb` y `3d/ar/capas/nervioso.glb` se comparten con licencia CC BY-SA 4.0.

`ar.html` muestra los modelos en tamaño real con [model-viewer](https://modelviewer.dev) (licencia Apache 2.0).

Los códigos QR de la página usan [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (licencia MIT).

El nervio frénico (`3d/`) está dibujado para este sitio, con recorrido aproximado. `interior.html` muestra el corazón de BodyParts3D y un alvéolo esquemático propio.

`holograma.html` detecta las manos con [MediaPipe Hands](https://github.com/google-ai-edge/mediapipe) (licencia Apache 2.0, archivos en `3d/manos/`).
