# Barcelona Satanica

Mapa interactivo en Leaflet con lugares reales de Barcelona y trazabilidad por fuente.

## Estado

- Frontend estatico (`index.html`, `style.css`, `script.js`)
- Dataset curado en `data/lugares.json`
- Esquema de referencia en `data/lugares.schema.json`
- Validador local en `scripts/validate-data.mjs`
- Generador masivo en `scripts/generate-lugares-55.mjs`
- Complemento ritual elemental en sidebar y popups

## Estructura de datos

Cada lugar debe incluir:

- `id`, `nombre`, `coordenadas.lat/lng`, `zona`, `categoria`
- `resumen` factual + `lectura_esoterica` narrativa
- `nivel_verificacion` (`alta` o `media`)
- `fuentes[]` con `tipo`, `titulo`, `url`, `fecha_consulta`

## Ejecutar local

Con servidor estatico simple (evita abrir `index.html` directo por `fetch`):

```bash
cd /Users/andermpcestudio/barcelona-satanica
python3 -m http.server 8080
# abrir http://localhost:8080
```

## Validar dataset

```bash
cd /Users/andermpcestudio/barcelona-satanica
node scripts/validate-data.mjs
```

## Regenerar 55 lugares

```bash
cd /Users/andermpcestudio/barcelona-satanica
node scripts/generate-lugares-55.mjs
```

## Criterio de calidad

- Coordenadas verificadas con OpenStreetMap.
- Al menos una fuente institucional o documental por lugar.
- Fecha de consulta explicita para auditar vigencia.

## Complemento ritual

- Cada lugar muestra una guia ritual: por que es ideal + como aprovecharlo.
- Se usa un marco elemental (`tierra`, `agua`, `aire`, `fuego`, `eter`) y una lectura de forja simbolica.
- Hay filtro por elemento en la barra lateral.
- La practica esta planteada en formato simbolico, seguro y no invasivo.
- Geofencing estricto del municipio (`data/barcelona-municipio.geojson`) para excluir puntos fuera de Barcelona.
- Modo Intencion (`proteccion`, `claridad`, `duelo`, `creatividad`, `corte`, `apertura`) con pesos dinamicos.
- Motor ritual avanzado con ventanas horarias, fase lunar y meteo en tiempo real.
- Integracion de APIs abiertas:
  - Meteo en tiempo real: Open-Meteo.
  - Luna/planetas/alineaciones: USNO API (`rstt/oneday` y `celnav`) con fallback local.
- Aforo/seguridad y riesgo legal por lugar (`publico`, `restringido`, `sensible`, `memorial`, `privado`).
- Checklist pre-ritual y protocolo post-ritual integrados.
- Rutas automaticas: magicka, nocturna segura, silenciosa y forja progresiva (3/5/7 nodos).
- Ruta multiobjetivo para equilibrar potencia, seguridad, silencio y tiempo.
- Comparador de lugares por potencia, riesgo, ruido y accesibilidad.
- Modo Campo GPS:
  - Seguimiento en vivo por `watchPosition`.
  - Traza de recorrido en mapa.
  - Aviso al salir de ruta activa (umbral configurable).
- Horas planetarias reales:
  - Calculo por amanecer/atardecer y amanecer siguiente (USNO).
  - Regente de cada hora planetaria segun dia de la semana.
- Heatmap de potencia en vivo:
  - Fusiona luna + clima + ruido + aforo + brujula + ruta + riesgo legal.
- Alertas predictivas:
  - Aviso de apertura de ventana optima por intencion y nodo recomendado.
- Brujula Magicka (sensores web):
  - Orientacion (`deviceorientation`) + movimiento (`devicemotion`) para operativa elemental.
  - Alineacion en tiempo real con elemento objetivo, estabilidad, geofence y estado de ruta.
  - Disenada para funcionar en frontend estatico (HTML/CSS/JS) sin backend.
- Modo AR ritual:
  - Camara web con HUD de rumbo, distancia al nodo y anillo de alineacion.
- Modo ceremonia:
  - Cuenta regresiva, respiracion guiada y protocolo de cierre automatico.

## Publicacion online (GitHub Pages)

- El proyecto es 100% estatico y apto para GitHub Pages.
- Para sensores del telefono y geolocalizacion, abre en `https://` (o `localhost` en desarrollo).
- En iOS/Safari, los permisos de sensores se piden al tocar `Activar Sensores`.
- El mapa base no requiere API key:
  - Proveedor principal: `CARTO Voyager` (libre).
  - Fallback automatico: `OpenStreetMap Standard` si el principal falla.
- Deploy continuo:
  - Workflow en `.github/workflows/deploy-pages.yml` publica `main` a GitHub Pages.
  - En GitHub: Settings → Pages → Source = “GitHub Actions”.
  - Push a `main` dispara el deploy; salida en la URL de Pages.
