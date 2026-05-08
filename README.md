# Portfolio TNM Solutions - Renovado

## Características

✅ **Imágenes optimizadas** - Renderizado nítido y profesional
✅ **Sistema de rutas** - Cada proyecto tiene su propia URL (`/menumaster`, `/viandify`, etc.)
✅ **Diseño moderno** - Tarjetas con logos, descripciones y botones de acción
✅ **Páginas individuales** - Información completa de cada proyecto con galería
✅ **Navegación fluida** - Botón para volver al inicio
✅ **Responsive** - Funciona perfecto en móvil, tablet y desktop

## Estructura de URLs

- `/` - Página principal con todos los proyectos
- `/menumaster` - Página del proyecto MenuMaster
- `/viandify` - Página del proyecto Viandify
- `/vitrino` - Página del proyecto Vitrino
- `/vendora` - Página del proyecto Vendora
- `/vendora-scp` - Página del proyecto Vendora SCP
- `/gestium` - Página del proyecto Gestium

## Cómo agregar un nuevo proyecto

Edita el archivo `app.js` y agrega un nuevo objeto al array `projects`:

```javascript
{
    id: 'nombre-proyecto', // URL del proyecto
    name: 'Nombre del Proyecto',
    tagline: 'Descripción breve',
    description: 'Descripción completa del proyecto...',
    tech: ['React', 'Firebase', 'TailwindCSS'],
    year: '2026',
    images: [
        'imagenes/proyecto/imagen-1.png',
        'imagenes/proyecto/imagen-2.png'
    ],
    logo: '🚀' // Emoji que representa el proyecto
}
```

## Cómo agregar un nuevo cliente

Edita el archivo `app.js` y agrega un nuevo objeto al array `clients`:

```javascript
{
    nombre: "NOMBRE DEL CLIENTE",
    sistemas: [
        { nombre: "Sistema 1", url: "https://url-opcional.com" },
        { nombre: "Sistema 2" }
    ],
    logo: "imagenes/Clientes/logo.png", // O un emoji/iniciales
    descripcion: "Descripción del negocio"
}
```

## Implementación

Para usar este portfolio:

1. Sube todos los archivos a tu hosting
2. Configura el servidor para que todas las rutas apunten a `index.html` (para el sistema de rutas)
3. ¡Listo!

### Configuración de servidor (ejemplos)

**Netlify** - Crea un archivo `_redirects`:
```
/*    /index.html   200
```

**Vercel** - Crea un archivo `vercel.json`:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

**Apache** - En tu `.htaccess`:
```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

## Tecnologías utilizadas

- HTML5
- CSS3 (Variables CSS, Grid, Flexbox)
- JavaScript Vanilla (ES6+)
- Sistema de rutas SPA (Single Page Application)
- Diseño responsive
