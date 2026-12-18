# Nuestro diciembre ❤️ — Calendario de Adviento & Nuestra Historia

Página web interactiva, romántica y *mobile-first* diseñada como regalo de Navidad. Comienza con una línea de tiempo estilo Polaroid de su historia y termina con un calendario de Adviento de cuatro regalos sorpresa.

---

## 📁 Estructura del proyecto

```text
├── index.html          # Estructura principal de la página
├── css/
│   └── style.css       # Estilos mobile-first y paleta romántica navideña
├── js/
│   ├── config.js       # ⭐ Archivo principal donde editas textos, fotos y regalos
│   ├── timeline.js     # Renderiza la línea de tiempo Polaroid
│   ├── advent.js       # Lógica de los 4 regalos, sobre animado, vale y LocalStorage
│   └── main.js         # Navegación suave, nieve, música y pantalla final
├── assets/
│   ├── images/         # Tus fotografías reales (reemplaza los .svg de ejemplo)
│   └── music/          # Tu canción de fondo opcional (cancion.mp3)
└── README.md
```

---

## 🖼️ 1. Cómo cambiar las fotografías

1. Copia tus fotos (`.jpg`, `.png` o `.webp`, idealmente ligeras para móvil) dentro de la carpeta `assets/images/`.
2. Abre `js/config.js` y cambia las rutas de ejemplo (`assets/images/....svg`) por los nombres de tus fotos reales:
   - **Portada**: `hero.photo`
   - **Línea de tiempo**: cada `photo` dentro de `memories`
   - **Regalo 2 (Galería)**: cada `photo` dentro de `gifts[1].gallery`
   - **Pantalla final**: `finale.photo`

> **Consejo para móviles:** Si tus fotos pesan más de 2 MB, puedes comprimirlas antes (por ejemplo en TinyPNG o Squoosh) para que carguen rápido desde datos móviles.

---

## 📅 2. Cómo modificar fechas, recuerdos y textos

Todo se edita en **`js/config.js`**:
- **Portada**: edita `hero.title`, `hero.subtitle` y `hero.caption`.
- **Recuerdos**: dentro de `memories`, puedes editar `date`, `title`, `caption` (nota manuscrita debajo de la Polaroid) y `description`. También puedes añadir o quitar bloques `{ ... }` si quieres más o menos recuerdos.
- **Transición**: edita `transition.message` y `transition.buttonText`.
- **Pantalla final**: edita `finale.heading`, `finale.caption`, `finale.message` y `finale.signature`.

---

## 🎁 3. Cómo cambiar el contenido de los cuatro regalos

En **`js/config.js`**, busca la sección `gifts`:
1. **Regalo 1 (`type: 'letter'`)**: Edita los párrafos en `letterParagraphs` y la firma en `letterSignature`. Al tocar la cajita se abre un sobre animado con sello de corazón.
2. **Regalo 2 (`type: 'gallery'`)**: Edita las fotos y notas en `gallery`.
3. **Regalo 3 (`type: 'voucher'`)**: Edita `voucherBadge`, `voucherTitle`, `voucherDescription` y `voucherMeta`. Tu novia podrá presionar **"Canjear vale ❤️"** y quedará guardado.
4. **Regalo 4 (`type: 'surprise'`)**: Edita `surpriseText`. Si quieres incluir un video personalizado, coloca tu archivo `.mp4` en `assets/images/sorpresa.mp4` y escribe `'assets/images/sorpresa.mp4'` en `videoSrc`.

---

## 🔓 4. Cómo configurar el desbloqueo de regalos

En **`js/config.js`**, busca `advent`:

- **Modo por defecto (`'daily'`)**: desbloquea 1 regalo por día a partir de `startDate` (`AAAA-MM-DD`).
  ```js
  advent: {
    unlockMode: 'daily',
    startDate: '2026-12-21', // Regalo 1 el 21 dic, Regalo 2 el 22 dic, etc.
  }
  ```
- **Abrir los cuatro desde el inicio (`'all'`)**:
  ```js
  advent: {
    unlockMode: 'all',
  }
  ```

> **Nota:** El progreso de los regalos abiertos se guarda automáticamente en el navegador (`LocalStorage`). Si estás probando y quieres reiniciar el progreso, abre las herramientas de desarrollo del navegador y ejecuta `localStorage.clear()`.

---

## 🎬 5. Video corto de fondo (15 segundos) y música

### Video de fondo inicial
1. Coloca un video corto de ustedes (máximo 15 segundos, formato `.mp4` vertical para móvil) en `assets/video/fondo.mp4` (o cambia la ruta en `backgroundVideo.src` dentro de `js/config.js`).
2. Se reproducirá en silencio al abrir la página y, al terminar (o al cumplirse los 15 segundos), se desvanecerá suavemente para mostrar el fondo pastel original.
3. Si no colocas ningún archivo o lo desactivas (`enabled: false`), se mostrará directamente el fondo pastel.

### Música de fondo opcional

1. Coloca tu canción en formato MP3 dentro de `assets/music/` con el nombre `cancion.mp3` (o cambia la ruta `music.src` en `js/config.js`).
2. La música **nunca** se reproduce sola; solo suena cuando ella toca el botón **"Música"** en la esquina superior derecha.

---

## 🚀 6. Cómo publicar gratis en GitHub Pages

1. Crea un repositorio nuevo en [GitHub](https://github.com) (por ejemplo, `nuestro-diciembre`).
2. Sube todos los archivos de este proyecto al repositorio (asegurándote de que `index.html` quede en la raíz).
3. Ve a **Settings → Pages** en tu repositorio.
4. En **Source / Build and deployment**, selecciona **Deploy from a branch**, elige la rama `main` y la carpeta `/ (root)`, y haz clic en **Save**.
5. En 1–2 minutos GitHub te dará un enlace público (`https://tu-usuario.github.io/nuestro-diciembre/`) listo para enviárselo a su celular. ❤️
