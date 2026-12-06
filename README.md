# Hermaneando · rueda de recuerdos

Página estática adaptable a celular y computadora. La rueda avanza una cabina con **Siguiente parada**; al tocar una foto, el mensaje se despliega como una carta y vuelve a plegarse al cerrarla.

## 1. Añade tus recuerdos

El ZIP trae seis copias de la imagen de fondo como marcadores visuales. Reemplázalas por tus fotos en `assets/fotos/` con estos nombres:

- `foto1.jpg` hasta `foto6.jpg` (también se aceptan `.jpeg`, `.png` y `.webp`).
- Edita `assets/mensajes/mensaje1.txt` hasta `mensaje6.txt`, un mensaje por foto.

No necesitas pegar los textos en el HTML. El generador los toma de los `.txt`.

## 2. Añade la canción

Guarda tu archivo de audio como `assets/musica/musica.mp3`. El botón **Activar música** inicia la reproducción; los navegadores requieren una interacción del visitante antes de reproducir audio.

## 3. Prepara la página

Con Python 3, desde esta carpeta, ejecuta:

```bash
python generate_site.py
```

Esto crea/actualiza `memories.js` con las rutas de fotos y el texto de los mensajes.

Para probarla localmente, ejecuta:

```bash
python -m http.server 8000
```

Abre `http://localhost:8000` en el navegador. El servidor local evita las restricciones que aparecen al abrir `index.html` directamente como archivo.

## 4. Publícala en GitHub Pages

Sube el contenido de esta carpeta a la rama que usarás para GitHub Pages. Ejecuta `python generate_site.py` antes de subir cambios a fotos o mensajes y asegúrate de incluir el `memories.js` generado. En GitHub, entra a **Settings → Pages**, elige la rama y la carpeta raíz (`/`) y guarda.

GitHub Pages publica archivos estáticos: Python se usa para generar `memories.js` en tu computadora; el sitio publicado funciona con HTML, CSS y JavaScript.

## Archivos principales

- `index.html`: estructura de la página.
- `styles.css`: diseño, rueda y animaciones de giro y carta.
- `script.js`: interacción y movimiento.
- `generate_site.py`: carga los seis `.txt` y asigna cada uno a su foto.
- `assets/fondo-rueda.jpg`: imagen de fondo que compartiste.
