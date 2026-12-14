# Publicar en GitHub Pages con tnmsolutions.dev.ar

## Repositorio
1. Subir el contenido de esta carpeta a la raíz del repositorio (incluidos `CNAME`, `404.html` y `.nojekyll`).
2. Settings → Pages → Deploy from a branch → `main` / `(root)`.
3. En "Custom domain" escribir `tnmsolutions.dev.ar` y guardar.
4. Cuando termine el chequeo DNS, activar "Enforce HTTPS".

## DNS
| Tipo  | Nombre | Valor |
|-------|--------|-------|
| A     | @      | 185.199.108.153 |
| A     | @      | 185.199.109.153 |
| A     | @      | 185.199.110.153 |
| A     | @      | 185.199.111.153 |
| CNAME | www    | tnm-solutions-dev.github.io |

Borrar cualquier otro registro A, AAAA, ALIAS o redirección web en `@` y `www`.
