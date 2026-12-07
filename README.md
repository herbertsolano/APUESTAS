# Radar de Partidos

App web (React + TypeScript + Tailwind) para analizar el próximo partido de un equipo de fútbol con datos reales.

Publicada en GitHub Pages: https://herbertsolano.github.io/APUESTAS/

## Qué hace

- Busca un equipo de 23 ligas (Premier, LaLiga, Bundesliga, Serie A, Ligue 1, Portugal, Holanda, Escocia, Turquía, Argentina, Brasil, Liga MX, MLS, Costa Rica, Arabia Saudí, Japón, China, Australia, Tailandia, India, Malasia, Indonesia y Singapur) o de Champions / Europa League y AFC Champions League Elite / Two.
- Muestra sus próximos partidos, con fecha en tu hora local y estadio.
- **Previa:** probabilidades 1X2, marcadores más probables, más de 1.5 / 2.5 / 3.5 goles, ambos marcan, remates, córners y tarjetas.
- **Cuotas vs modelo:** cuotas reales de la casa de apuestas (vía ESPN) frente a la probabilidad del modelo, con la cuota justa y aviso de "posible valor".
- **Cara a cara:** estadísticas comparadas y enfrentamientos directos reales.
- **Últimos partidos:** resultados con remates, córners, tarjetas y posesión.
- Simular otro rival, invertir local/visita y ajustar a mano las entradas del modelo.

## Datos

Todo sale de la API pública de ESPN (gratis, sin token, no oficial; puede cambiar sin aviso). ESPN no publica el árbitro designado, y en algunas ligas (p. ej. Costa Rica) no hay estadísticas por partido: la app lo indica con "—" o "sin datos".

## Modelo

Poisson con fuerzas de ataque y defensa relativas a la media de goles de cada liga, en su condición de local o visitante, con suavizado para muestras pequeñas y un ajuste por nivel de liga en cruces internacionales. Córners, remates y tarjetas usan medias reales de los últimos partidos. No conoce lesiones ni alineaciones: es una referencia, no una garantía.

## Código

```
app/index.html          página de entrada
app/src/App.tsx         estado y pantalla principal
app/src/lib/espn.ts     acceso a ESPN y cachés
app/src/lib/stats.ts    perfil estadístico de cada equipo
app/src/lib/model.ts    modelo de Poisson
app/src/lib/names.ts    búsqueda de equipos por nombre
app/src/components/     secciones de la interfaz
```

## Uso

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # compila a index.html + assets/ en la raíz (lo que sirve GitHub Pages)
```

Después de cambiar el código, ejecuta `npm run build` y sube también `index.html` y `assets/` (o deja que el flujo de GitHub Actions lo publique).
