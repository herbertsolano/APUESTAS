# Previa 90 · Radar Universal de Equipos

App en React + TypeScript + Tailwind para previas de partidos de fútbol: buscador de equipos, siguiente partido, cara a cara, últimos partidos y modelo de probabilidades (Poisson). Puede usar datos en vivo de la API v3 de Sportmonks.

## Uso

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # compila a index.html + assets/ en la raíz (lo que sirve GitHub Pages)
```

## API de Sportmonks

El código fuente está en `app/`. Después de cambiarlo, ejecuta `npm run build` y sube también `index.html` y `assets/`.

El token se introduce en **Configuración** dentro de la app y se guarda solo en el navegador. No subas tu token al repositorio. Si el navegador bloquea las peticiones por CORS, la app incluye un ejemplo de proxy serverless que lee el token de la variable de entorno `SPORTMONKS_API_TOKEN`.
