# Publicar TNM Solutions en GitHub Pages

Este repositorio se publica como **sitio de proyecto** desde `main` / raíz.

URL: https://tnm-solutions-dev.github.io/pagina-tnm/

## Publicación
1. Mantener `index.html`, `app.js`, `styles.css`, `.nojekyll` y `imagenes/` en la raíz del repositorio `pagina-tnm`.
2. En Settings → Pages, elegir **Deploy from a branch**.
3. Seleccionar `main` y `/(root)`.
4. Guardar y esperar que el workflow de Pages termine correctamente.

El `<base href="/pagina-tnm/">` es intencional: hace que CSS, JavaScript e imágenes se resuelvan dentro del subdirectorio del proyecto. El enrutamiento de proyectos usa hash (`#/menumaster`) para que recargar no solicite rutas inexistentes al servidor.

No publicar este proyecto en `https://tnm-solutions-dev.github.io/` salvo que se copie a un repositorio llamado `tnm-solutions-dev.github.io`.
