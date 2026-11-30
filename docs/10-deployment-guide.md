# 10. Guía de Despliegue - Director Consulting Group

## 1. Requisitos del Entorno
- Node.js >= 18.0.0 (Recomendado Node 20 LTS o 24).
- Gestor de paquetes: `npm` >= 9.0.0.

## 2. Proceso de Build Local y Verificación
```bash
# 1. Instalar dependencias
npm install

# 2. Ejecutar validación de tipos y linting
npm run typecheck
npm run lint

# 3. Compilar bundle de producción optimizado
npm run build

# 4. Previsualizar bundle localmente
npm run preview
```

## 3. Despliegue en Plataformas Cloud / CDN
- **Vercel / Netlify / Cloudflare Pages:**
  - Build command: `npm run build`
  - Output directory: `dist`
  - Node version: `20.x` o superior.
- **Servidor Nginx / Contenedor Docker:**
  - Servir la carpeta `dist/` con directivas SPA (fallback a `index.html`).
  - Configuración de caché estática: `Cache-Control: public, max-age=31536000, immutable` para `/assets/*`.
