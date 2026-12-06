# Previa 90 · Radar Universal de Equipos

App en React + TypeScript + Tailwind para previas de partidos de fútbol: buscador de equipos, siguiente partido, cara a cara, últimos partidos y modelo de probabilidades (Poisson). Puede usar datos en vivo de la API v3 de Sportmonks.

## Uso

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # compila a index.html + assets/ en la raíz (lo que sirve GitHub Pages)
```

## Datos reales

- **ESPN (principal, gratis, sin token):** calendario y resultados reales de Premier League, LaLiga, Bundesliga, Serie A, Ligue 1, Primeira Liga, Eredivisie, Scottish Premiership, Süper Lig, Liga Argentina, Brasileirão, Liga MX, MLS, Primera División de Costa Rica, Champions League y Europa League. La app consulta la API pública de ESPN directamente desde el navegador.
- **Sportmonks (opcional):** si ESPN no tiene el equipo y hay un token en Configuración, se usa Sportmonks.
- Si no hay datos reales, la app lo avisa y muestra la base de ejemplo incluida.

Con datos reales, goles a favor/en contra, balance y forma son reales. Remates, córners, faltas, tarjetas y árbitros siguen siendo estimaciones.

## API de Sportmonks

El código fuente está en `app/`. Después de cambiarlo, ejecuta `npm run build` y sube también `index.html` y `assets/`.

El token se introduce en **Configuración** dentro de la app y se guarda solo en el navegador. No subas tu token al repositorio. Si el navegador bloquea las peticiones por CORS, la app incluye un ejemplo de proxy serverless que lee el token de la variable de entorno `SPORTMONKS_API_TOKEN`.
