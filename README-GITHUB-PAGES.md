# TNM Solutions — GitHub Pages

Esta versión utiliza **hash routing** para que las páginas de proyectos funcionen en GitHub Pages sin reglas de reescritura del servidor.

## Publicar

1. Subí el contenido de esta carpeta a la raíz de un repositorio de GitHub (por ejemplo, `tnm-portfolio`).
2. En GitHub, abrí **Settings → Pages**.
3. En **Build and deployment**, elegí **Deploy from a branch**.
4. Seleccioná la rama `main` y la carpeta `/(root)`, y guardá.
5. Esperá a que termine el despliegue. GitHub mostrará la URL pública en esa misma sección.

No hace falta configurar un build ni instalar dependencias: es un sitio estático.

## Navegación

- Inicio: `https://USUARIO.github.io/REPOSITORIO/`
- Proyecto: `https://USUARIO.github.io/REPOSITORIO/#/menumaster`

Los nombres de usuario y repositorio son ejemplos; reemplazalos por los tuyos.

## Dominio personalizado (opcional)

En **Settings → Pages → Custom domain**, ingresá tu dominio y configurá los registros DNS que indica GitHub. Activá **Enforce HTTPS** cuando esté disponible.
