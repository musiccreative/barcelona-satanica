const DATA_URL = "data/lugares.json";
const BOUNDARY_URL = "data/barcelona-municipio.geojson";
const ICON_URL = "assets/icons/pentagrama.png";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";
const USNO_MOON_URL = "https://aa.usno.navy.mil/api/rstt/oneday";
const USNO_CELNAV_URL = "https://aa.usno.navy.mil/api/celnav";
const TIMEZONE = "Europe/Madrid";
const DEFAULT_CENTER = [41.3874, 2.1686];
const DEFAULT_ZOOM = 13;
const MAX_ZOOM_ON_FOCUS = 17;
const WALK_SPEED_KMH = 4.4;
const DEFAULT_PAUSE_MIN = 8;
const ASTRONOMY_REFRESH_MS = 30 * 60 * 1000;
const GPS_OFF_ROUTE_THRESHOLD_M = 120;
const GPS_ALERT_COOLDOWN_MS = 90 * 1000;
const GPS_MAX_TRAIL_POINTS = 500;
const ELEMENT_SENSOR_TOLERANCE_DEG = 24;
const SENSOR_STABILITY_ACCEL_MPS2 = 0.35;
const SENSOR_STABILITY_TILT_DEG = 18;
const SENSOR_RENDER_THROTTLE_MS = 180;
const TILE_ERROR_SWITCH_THRESHOLD = 12;

const TILE_PROVIDERS = [
  {
    id: "carto_voyager",
    label: "CARTO Voyager (libre)",
    url: "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
    options: {
      subdomains: "abcd",
      attribution: "&copy; OpenStreetMap contributors &copy; CARTO",
      maxZoom: 20
    }
  },
  {
    id: "osm_standard",
    label: "OpenStreetMap Standard (fallback)",
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    options: {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19
    }
  }
];

const ELEMENT_COMPASS_BEARINGS = {
  tierra: 0,
  aire: 90,
  fuego: 180,
  agua: 270,
  eter: null
};

const CHALDEAN_ORDER = ["Saturn", "Jupiter", "Mars", "Sun", "Venus", "Mercury", "Moon"];

const WEEKDAY_RULERS = {
  Sunday: "Sun",
  Monday: "Moon",
  Tuesday: "Mars",
  Wednesday: "Mercury",
  Thursday: "Jupiter",
  Friday: "Venus",
  Saturday: "Saturn"
};

const INTENTION_PLANET_PREF = {
  proteccion: ["Saturn", "Mars"],
  claridad: ["Mercury", "Sun"],
  duelo: ["Moon", "Saturn"],
  creatividad: ["Venus", "Mercury"],
  corte: ["Mars", "Saturn"],
  apertura: ["Jupiter", "Sun"]
};

const PLANET_NAME_ES = {
  Saturn: "Saturno",
  Jupiter: "Jupiter",
  Mars: "Marte",
  Sun: "Sol",
  Venus: "Venus",
  Mercury: "Mercurio",
  Moon: "Luna"
};

const PREDICTION_ALERT_WINDOW_MIN = 30;

const ELEMENT_LABELS = {
  tierra: "Tierra",
  agua: "Agua",
  aire: "Aire",
  fuego: "Fuego",
  eter: "Eter"
};

const INTENTION_LABELS = {
  proteccion: "Proteccion",
  claridad: "Claridad",
  duelo: "Duelo",
  creatividad: "Creatividad",
  corte: "Corte",
  apertura: "Apertura"
};

const INTENTION_WEIGHTS = {
  proteccion: { tierra: 0.32, agua: 0.1, aire: 0.08, fuego: 0.24, eter: 0.26 },
  claridad: { tierra: 0.1, agua: 0.1, aire: 0.34, fuego: 0.1, eter: 0.36 },
  duelo: { tierra: 0.34, agua: 0.42, aire: 0.05, fuego: 0.03, eter: 0.16 },
  creatividad: { tierra: 0.07, agua: 0.28, aire: 0.28, fuego: 0.27, eter: 0.1 },
  corte: { tierra: 0.22, agua: 0.07, aire: 0.14, fuego: 0.45, eter: 0.12 },
  apertura: { tierra: 0.1, agua: 0.2, aire: 0.23, fuego: 0.1, eter: 0.37 }
};

const CATEGORY_ELEMENT_PROFILE = {
  memoria_funeraria: { tierra: 0.7, agua: 0.2, aire: 0.05, fuego: 0.05, eter: 0.4 },
  arquitectura_religiosa: { tierra: 0.2, agua: 0.1, aire: 0.15, fuego: 0.05, eter: 0.8 },
  plaza_historica: { tierra: 0.2, agua: 0.1, aire: 0.6, fuego: 0.15, eter: 0.2 },
  patrimonio_cultural: { tierra: 0.15, agua: 0.2, aire: 0.55, fuego: 0.25, eter: 0.3 },
  arquitectura_historica: { tierra: 0.45, agua: 0.08, aire: 0.12, fuego: 0.58, eter: 0.22 },
  monumento_simbolico: { tierra: 0.3, agua: 0.05, aire: 0.15, fuego: 0.65, eter: 0.25 },
  patrimonio_escenico: { tierra: 0.08, agua: 0.62, aire: 0.2, fuego: 0.32, eter: 0.16 },
  patrimonio_urbano: { tierra: 0.2, agua: 0.45, aire: 0.25, fuego: 0.15, eter: 0.15 }
};

const CATEGORY_EXPOSURE = {
  memoria_funeraria: "baja",
  arquitectura_religiosa: "media",
  plaza_historica: "alta",
  patrimonio_cultural: "media",
  arquitectura_historica: "media",
  monumento_simbolico: "alta",
  patrimonio_escenico: "alta",
  patrimonio_urbano: "alta"
};

const CATEGORY_NOISE = {
  memoria_funeraria: 1,
  arquitectura_religiosa: 2,
  plaza_historica: 4,
  patrimonio_cultural: 3,
  arquitectura_historica: 3,
  monumento_simbolico: 4,
  patrimonio_escenico: 4,
  patrimonio_urbano: 5
};

const CATEGORY_ACCESSIBILITY = {
  memoria_funeraria: 3,
  arquitectura_religiosa: 3,
  plaza_historica: 5,
  patrimonio_cultural: 4,
  arquitectura_historica: 3,
  monumento_simbolico: 4,
  patrimonio_escenico: 4,
  patrimonio_urbano: 5
};

const CATEGORY_LEGAL_RISK = {
  memoria_funeraria: "memorial",
  arquitectura_religiosa: "sensible",
  plaza_historica: "publico",
  patrimonio_cultural: "restringido",
  arquitectura_historica: "restringido",
  monumento_simbolico: "sensible",
  patrimonio_escenico: "privado",
  patrimonio_urbano: "publico"
};

const CATEGORY_OUTDOOR = {
  memoria_funeraria: true,
  arquitectura_religiosa: false,
  plaza_historica: true,
  patrimonio_cultural: false,
  arquitectura_historica: true,
  monumento_simbolico: true,
  patrimonio_escenico: false,
  patrimonio_urbano: true
};

const LEGAL_RISK_SCORES = {
  publico: 1,
  memorial: 2,
  sensible: 3,
  restringido: 4,
  privado: 5
};

const ELEMENT_WINDOWS = {
  tierra: [
    { start: 6, end: 10 },
    { start: 18, end: 21 }
  ],
  agua: [
    { start: 7, end: 9 },
    { start: 20, end: 23 }
  ],
  aire: [
    { start: 9, end: 13 },
    { start: 17, end: 20 }
  ],
  fuego: [
    { start: 16, end: 19 },
    { start: 22, end: 24 }
  ],
  eter: [
    { start: 5, end: 7 },
    { start: 23, end: 24 },
    { start: 0, end: 1 }
  ]
};

const MOON_PHASE_NAMES = [
  "Luna nueva",
  "Luna creciente",
  "Cuarto creciente",
  "Gibosa creciente",
  "Luna llena",
  "Gibosa menguante",
  "Cuarto menguante",
  "Luna menguante"
];

const MOON_PHASE_TRANSLATIONS = {
  "New Moon": "Luna nueva",
  "Waxing Crescent": "Luna creciente",
  "First Quarter": "Cuarto creciente",
  "Waxing Gibbous": "Gibosa creciente",
  "Full Moon": "Luna llena",
  "Waning Gibbous": "Gibosa menguante",
  "Last Quarter": "Cuarto menguante",
  "Third Quarter": "Cuarto menguante",
  "Waning Crescent": "Luna menguante"
};

const PLANET_OBJECTS = new Set(["Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Moon", "Sun"]);

const INTENTION_MOON_BONUS = {
  proteccion: ["Cuarto creciente", "Luna llena"],
  claridad: ["Gibosa creciente", "Luna llena"],
  duelo: ["Luna menguante", "Cuarto menguante"],
  creatividad: ["Cuarto creciente", "Luna llena"],
  corte: ["Luna nueva", "Luna menguante"],
  apertura: ["Luna nueva", "Cuarto creciente"]
};

const WEATHER_CODE_LABELS = {
  0: "Despejado",
  1: "Mayormente despejado",
  2: "Parcialmente nuboso",
  3: "Nublado",
  45: "Niebla",
  48: "Niebla con escarcha",
  51: "Llovizna ligera",
  53: "Llovizna moderada",
  55: "Llovizna intensa",
  61: "Lluvia ligera",
  63: "Lluvia moderada",
  65: "Lluvia fuerte",
  66: "Lluvia helada ligera",
  67: "Lluvia helada fuerte",
  71: "Nieve ligera",
  73: "Nieve moderada",
  75: "Nieve intensa",
  80: "Chubascos ligeros",
  81: "Chubascos moderados",
  82: "Chubascos violentos",
  95: "Tormenta",
  96: "Tormenta con granizo",
  99: "Tormenta severa"
};

const PRE_RITUAL_BASE = [
  "Verifica permisos y no bloquees accesos ni pasos peatonales.",
  "Practica en silencio, sin fuego real, sin velas y sin residuos.",
  "Mantente en espacio publico permitido; nada de zonas cerradas.",
  "Si hay evento, ceremonia o duelo en curso, cancela la practica.",
  "Lleva agua, movil cargado y salida planificada."
];

const POST_RITUAL_BASE = [
  "Cierre respiratorio de 60 segundos y salida sin prisa.",
  "Retira cualquier objeto propio; deja el lugar igual o mejor.",
  "Anota una accion concreta para integrar la experiencia.",
  "Evita discutir la practica en el mismo punto para no saturar el espacio.",
  "Si hay incomodidad fisica o emocional, pausa y busca un lugar seguro."
];

const FORJA_SEQUENCES = {
  forja_3: ["tierra", "fuego", "eter"],
  forja_5: ["tierra", "agua", "aire", "fuego", "eter"],
  forja_7: ["tierra", "agua", "aire", "fuego", "eter", "aire", "tierra"]
};

const map = L.map("map", {
  zoomControl: true,
  preferCanvas: true
}).setView(DEFAULT_CENTER, DEFAULT_ZOOM);

const ui = {
  list: document.getElementById("place-list"),
  status: document.getElementById("dataset-status"),
  search: document.getElementById("search-input"),
  verification: document.getElementById("verification-filter"),
  category: document.getElementById("category-filter"),
  element: document.getElementById("element-filter"),
  intention: document.getElementById("intention-filter"),
  contextPanel: document.getElementById("context-panel"),
  planetaryOutput: document.getElementById("planetary-output"),
  predictionOutput: document.getElementById("prediction-output"),
  heatmapToggleBtn: document.getElementById("heatmap-toggle-btn"),
  heatmapOutput: document.getElementById("heatmap-output"),
  ritualInspector: document.getElementById("ritual-inspector"),
  routeType: document.getElementById("route-type"),
  buildRouteBtn: document.getElementById("build-route-btn"),
  clearRouteBtn: document.getElementById("clear-route-btn"),
  routeOutput: document.getElementById("route-output"),
  gpsStartBtn: document.getElementById("gps-start-btn"),
  gpsStopBtn: document.getElementById("gps-stop-btn"),
  gpsClearBtn: document.getElementById("gps-clear-btn"),
  gpsOutput: document.getElementById("gps-output"),
  astroOutput: document.getElementById("astro-output"),
  sensorStartBtn: document.getElementById("sensor-start-btn"),
  sensorStopBtn: document.getElementById("sensor-stop-btn"),
  compassOutput: document.getElementById("compass-output"),
  arTargetSelect: document.getElementById("ar-target-select"),
  arStartBtn: document.getElementById("ar-start-btn"),
  arStopBtn: document.getElementById("ar-stop-btn"),
  arOutput: document.getElementById("ar-output"),
  ceremonyDuration: document.getElementById("ceremony-duration"),
  ceremonyStartBtn: document.getElementById("ceremony-start-btn"),
  ceremonyPauseBtn: document.getElementById("ceremony-pause-btn"),
  ceremonyStopBtn: document.getElementById("ceremony-stop-btn"),
  ceremonyOutput: document.getElementById("ceremony-output"),
  compareA: document.getElementById("compare-a"),
  compareB: document.getElementById("compare-b"),
  compareBtn: document.getElementById("compare-btn"),
  compareOutput: document.getElementById("compare-output")
};

const state = {
  meta: null,
  boundary: null,
  geofenceRemoved: 0,
  places: [],
  filtered: [],
  assessments: new Map(),
  markers: new Map(),
  activeId: null,
  markerOptions: {},
  weather: null,
  weatherGuard: null,
  moon: null,
  astronomy: null,
  planetary: null,
  usnoCache: new Map(),
  now: new Date(),
  intention: "claridad",
  routeLayer: null,
  routeNodes: [],
  prediction: {
    lastAlertKey: null,
    message: null
  },
  heatmap: {
    enabled: true,
    layer: null,
    lastTop: []
  },
  ar: {
    active: false,
    stream: null,
    error: null
  },
  ceremony: {
    active: false,
    paused: false,
    completed: false,
    durationMin: 10,
    startMs: null,
    pauseStartedMs: null,
    pauseAccumMs: 0,
    phase: "idle",
    timerId: null
  },
  gps: {
    active: false,
    watchId: null,
    lastPosition: null,
    trail: [],
    trailLayer: null,
    userMarker: null,
    offRoute: false,
    offRouteDistanceM: null,
    lastAlertAt: 0,
    error: null
  },
  sensor: {
    active: false,
    supportOrientation: false,
    supportMotion: false,
    permission: "unknown",
    heading: null,
    headingSource: null,
    tiltBeta: null,
    tiltGamma: null,
    accel: null,
    stable: false,
    error: null,
    lastUpdate: null,
    lastRenderAt: 0
  },
  basemap: {
    layer: null,
    providerIndex: 0,
    tileErrors: 0
  }
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function normalizeCategory(value) {
  return String(value).replace(/_/g, " ");
}

function isHttpUrl(value) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch (_error) {
    return false;
  }
}

function getBarcelonaHour(date = new Date()) {
  const value = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    hour12: false,
    timeZone: TIMEZONE
  }).format(date);
  return Number.parseInt(value, 10);
}

function getBarcelonaClock(date = new Date()) {
  return new Intl.DateTimeFormat("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: TIMEZONE
  }).format(date);
}

function getDatePartsInTimeZone(date = new Date(), timeZone = TIMEZONE) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).formatToParts(date);

  const map = {};
  parts.forEach((part) => {
    if (part.type !== "literal") {
      map[part.type] = part.value;
    }
  });

  return map;
}

function getBarcelonaDateString(date = new Date()) {
  const parts = getDatePartsInTimeZone(date, TIMEZONE);
  return `${parts.year}-${parts.month}-${parts.day}`;
}

function getBarcelonaTimeString(date = new Date()) {
  const parts = getDatePartsInTimeZone(date, TIMEZONE);
  return `${parts.hour}:${parts.minute}`;
}

function getBarcelonaUtcOffsetHours(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIMEZONE,
    timeZoneName: "shortOffset"
  }).formatToParts(date);

  const token = parts.find((part) => part.type === "timeZoneName");
  if (!token || typeof token.value !== "string") {
    return 1;
  }

  const match = token.value.match(/GMT([+-]\d{1,2})(?::?(\d{2}))?/i);
  if (!match) {
    return 1;
  }

  const sign = match[1].startsWith("-") ? -1 : 1;
  const hours = Math.abs(Number.parseInt(match[1], 10)) || 0;
  const minutes = Number.parseInt(match[2] || "0", 10) || 0;
  return sign * Math.round(hours + minutes / 60);
}

function parseIsoDate(dateStr) {
  const [yearText, monthText, dayText] = String(dateStr).split("-");
  const year = Number.parseInt(yearText, 10);
  const month = Number.parseInt(monthText, 10);
  const day = Number.parseInt(dayText, 10);

  return { year, month, day };
}

function shiftIsoDate(dateStr, days) {
  const base = new Date(`${dateStr}T00:00:00Z`);
  base.setUTCDate(base.getUTCDate() + days);
  const y = base.getUTCFullYear();
  const m = String(base.getUTCMonth() + 1).padStart(2, "0");
  const d = String(base.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseClockToParts(timeStr) {
  const [hourText, minuteText] = String(timeStr || "").split(":");
  const hour = Number.parseInt(hourText, 10);
  const minute = Number.parseInt(minuteText, 10);
  return {
    hour: Number.isFinite(hour) ? hour : 0,
    minute: Number.isFinite(minute) ? minute : 0
  };
}

function createBarcelonaDateTime(dateStr, timeStr) {
  const { year, month, day } = parseIsoDate(dateStr);
  const { hour, minute } = parseClockToParts(timeStr);
  const probe = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  const offset = getBarcelonaUtcOffsetHours(probe);
  return new Date(Date.UTC(year, month - 1, day, hour - offset, minute, 0));
}

function formatTimeOnly(dateObj) {
  if (!(dateObj instanceof Date) || Number.isNaN(dateObj.getTime())) {
    return "n/d";
  }

  return new Intl.DateTimeFormat("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: TIMEZONE
  }).format(dateObj);
}

function formatDateTimeShort(dateObj) {
  if (!(dateObj instanceof Date) || Number.isNaN(dateObj.getTime())) {
    return "n/d";
  }

  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: TIMEZONE
  }).format(dateObj);
}

function minutesBetween(later, earlier) {
  return Math.max(0, Math.round((later.getTime() - earlier.getTime()) / 60000));
}

function normalizeHeading(value) {
  if (!Number.isFinite(value)) {
    return null;
  }

  let normalized = value % 360;
  if (normalized < 0) {
    normalized += 360;
  }

  return normalized;
}

function headingToCardinal(heading) {
  if (!Number.isFinite(heading)) {
    return "n/d";
  }

  const cardinals = ["N", "NE", "E", "SE", "S", "SO", "O", "NO"];
  const index = Math.round(heading / 45) % cardinals.length;
  return cardinals[index];
}

function angularDistanceDegrees(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    return null;
  }

  const raw = Math.abs(a - b) % 360;
  return raw > 180 ? 360 - raw : raw;
}

function isSecureContextForSensors() {
  if (typeof location === "undefined") {
    return false;
  }

  return (
    location.protocol === "https:" ||
    location.hostname === "localhost" ||
    location.hostname === "127.0.0.1"
  );
}

function detectSensorSupport() {
  if (typeof window === "undefined") {
    state.sensor.supportOrientation = false;
    state.sensor.supportMotion = false;
    return;
  }

  state.sensor.supportOrientation = "DeviceOrientationEvent" in window;
  state.sensor.supportMotion = "DeviceMotionEvent" in window;
}

function primaryElementForIntention(intention) {
  const weights = INTENTION_WEIGHTS[intention] || INTENTION_WEIGHTS.claridad;
  const sorted = Object.entries(weights).sort((a, b) => b[1] - a[1]);
  return sorted.length > 0 ? sorted[0][0] : "eter";
}

function getCompassTargetElement() {
  const activePlace = getPlaceById(state.activeId);
  if (activePlace) {
    const assessment = getAssessment(activePlace.id);
    if (assessment && assessment.dominantElement) {
      return assessment.dominantElement;
    }
  }

  return primaryElementForIntention(state.intention);
}

function getCompassTargetBearing(targetElement, heading) {
  const fixedBearing = ELEMENT_COMPASS_BEARINGS[targetElement];
  if (fixedBearing === null) {
    return Number.isFinite(heading) ? heading : 0;
  }

  return fixedBearing;
}

function getNearestPlaceFromGps() {
  if (!state.gps.lastPosition) {
    return null;
  }

  const source = state.filtered.length > 0 ? state.filtered : state.places;
  if (source.length === 0) {
    return null;
  }

  let bestPlace = null;
  let bestDistance = Infinity;

  source.forEach((place) => {
    const distanceKm = haversineLatLngKm(
      state.gps.lastPosition.lat,
      state.gps.lastPosition.lng,
      place.coordenadas.lat,
      place.coordenadas.lng
    );

    if (distanceKm < bestDistance) {
      bestDistance = distanceKm;
      bestPlace = place;
    }
  });

  if (!bestPlace || !Number.isFinite(bestDistance)) {
    return null;
  }

  return {
    place: bestPlace,
    distanceM: bestDistance * 1000
  };
}

function recomputeSensorStability() {
  const beta = state.sensor.tiltBeta;
  const gamma = state.sensor.tiltGamma;
  const accel = state.sensor.accel;

  const tiltOk =
    !Number.isFinite(beta) ||
    !Number.isFinite(gamma) ||
    (Math.abs(beta) <= SENSOR_STABILITY_TILT_DEG && Math.abs(gamma) <= SENSOR_STABILITY_TILT_DEG);

  const accelOk = !Number.isFinite(accel) || accel <= SENSOR_STABILITY_ACCEL_MPS2;
  state.sensor.stable = tiltOk && accelOk;
}

function getSensorOperativeStatus() {
  const targetElement = getCompassTargetElement();
  const heading = state.sensor.heading;
  const targetBearing = getCompassTargetBearing(targetElement, heading);
  const diff = angularDistanceDegrees(heading, targetBearing);
  const aligned =
    targetElement === "eter"
      ? state.sensor.stable
      : Number.isFinite(diff) && diff <= ELEMENT_SENSOR_TOLERANCE_DEG;
  const climateOk = state.weatherGuard ? !state.weatherGuard.blockedOutdoor : true;
  const geofenceOk = !state.gps.lastPosition || state.gps.lastPosition.inBoundary;
  const routeOk = state.routeNodes.length < 2 || !state.gps.offRoute;
  const headingOk = Number.isFinite(heading);
  const stabilityOk = state.sensor.stable;

  let score = 0;
  if (headingOk) {
    score += 25;
  }
  if (aligned) {
    score += 30;
  }
  if (stabilityOk) {
    score += 15;
  }
  if (geofenceOk) {
    score += 15;
  }
  if (climateOk) {
    score += 10;
  }
  if (routeOk) {
    score += 5;
  }

  let status = "bloqueo";
  let statusClass = "compass-status compass-status--alert";
  let message = "Ajusta rumbo, postura y contexto antes de operar.";

  if (score >= 80) {
    status = "canal_abierto";
    statusClass = "compass-status compass-status--ok";
    message = "Canal operativo estable. Ejecuta practica breve y precisa.";
  } else if (score >= 55) {
    status = "ajuste";
    statusClass = "compass-status compass-status--warn";
    message = "Potencia media. Falta calibracion fina para abrir canal.";
  }

  return {
    targetElement,
    targetBearing,
    heading,
    headingCardinal: headingToCardinal(heading),
    diff,
    aligned,
    climateOk,
    geofenceOk,
    routeOk,
    stabilityOk,
    score: Math.min(100, Math.max(0, score)),
    status,
    statusClass,
    message
  };
}

function scheduleSensorPanelRender() {
  const now = Date.now();
  if (now - state.sensor.lastRenderAt < SENSOR_RENDER_THROTTLE_MS) {
    return;
  }

  state.sensor.lastRenderAt = now;
  renderCompassPanel();
  renderHeatmapPanel();
  renderArPanel();
}

function getBasemapLabel() {
  const provider = TILE_PROVIDERS[state.basemap.providerIndex];
  return provider ? provider.label : "Sin mapa base";
}

function mountBasemapProvider(index = 0, reason = "init") {
  const safeIndex = Math.max(0, Math.min(index, TILE_PROVIDERS.length - 1));
  const provider = TILE_PROVIDERS[safeIndex];

  if (!provider) {
    return;
  }

  if (state.basemap.layer) {
    state.basemap.layer.off();
    map.removeLayer(state.basemap.layer);
  }

  state.basemap.providerIndex = safeIndex;
  state.basemap.tileErrors = 0;

  const layer = L.tileLayer(provider.url, provider.options);
  layer.on("tileerror", () => {
    state.basemap.tileErrors += 1;

    if (state.basemap.tileErrors < TILE_ERROR_SWITCH_THRESHOLD) {
      return;
    }

    const nextIndex = state.basemap.providerIndex + 1;
    if (nextIndex < TILE_PROVIDERS.length) {
      console.warn(
        `Mapa base con errores (${provider.id}). Cambio automatico a ${TILE_PROVIDERS[nextIndex].id}.`
      );
      mountBasemapProvider(nextIndex, "tileerror");
    }
  });

  layer.addTo(map);
  state.basemap.layer = layer;
  console.info(`Mapa base activo: ${provider.id}${reason === "init" ? "" : ` (${reason})`}.`);
}

function hasRequiredKeys(place) {
  const required = [
    "id",
    "nombre",
    "coordenadas",
    "zona",
    "categoria",
    "resumen",
    "lectura_esoterica",
    "nivel_verificacion",
    "fuentes"
  ];

  return required.every((key) => Object.prototype.hasOwnProperty.call(place, key));
}

function validatePlace(place) {
  if (!place || typeof place !== "object" || !hasRequiredKeys(place)) {
    return false;
  }

  if (
    !place.coordenadas ||
    typeof place.coordenadas.lat !== "number" ||
    typeof place.coordenadas.lng !== "number"
  ) {
    return false;
  }

  if (!Array.isArray(place.fuentes) || place.fuentes.length === 0) {
    return false;
  }

  if (place.nivel_verificacion !== "alta" && place.nivel_verificacion !== "media") {
    return false;
  }

  const datePattern = /^\d{4}-\d{2}-\d{2}$/;

  return place.fuentes.every((source) => {
    if (!source || typeof source !== "object") {
      return false;
    }

    return (
      typeof source.titulo === "string" &&
      source.titulo.trim().length > 0 &&
      typeof source.url === "string" &&
      isHttpUrl(source.url) &&
      typeof source.tipo === "string" &&
      source.tipo.trim().length > 0 &&
      typeof source.fecha_consulta === "string" &&
      datePattern.test(source.fecha_consulta)
    );
  });
}

function isPointInRing(point, ring) {
  let inside = false;
  const [px, py] = point;

  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0];
    const yi = ring[i][1];
    const xj = ring[j][0];
    const yj = ring[j][1];

    const intersects = yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi + Number.EPSILON) + xi;
    if (intersects) {
      inside = !inside;
    }
  }

  return inside;
}

function isPointInPolygon(point, polygon) {
  if (!polygon || polygon.length === 0) {
    return false;
  }

  if (!isPointInRing(point, polygon[0])) {
    return false;
  }

  for (let i = 1; i < polygon.length; i += 1) {
    if (isPointInRing(point, polygon[i])) {
      return false;
    }
  }

  return true;
}

function isPointInBoundary(lat, lng, geometry) {
  if (!geometry || !geometry.type || !geometry.coordinates) {
    return false;
  }

  const point = [lng, lat];

  if (geometry.type === "Polygon") {
    return isPointInPolygon(point, geometry.coordinates);
  }

  if (geometry.type === "MultiPolygon") {
    return geometry.coordinates.some((polygon) => isPointInPolygon(point, polygon));
  }

  return false;
}

function getMoonData(date = new Date()) {
  const lunarPeriod = 2551443;
  const referenceNewMoon = Date.UTC(2001, 0, 24, 13, 44, 0) / 1000;
  const seconds = date.getTime() / 1000;
  const age = ((seconds - referenceNewMoon) % lunarPeriod + lunarPeriod) % lunarPeriod;
  const phase = age / lunarPeriod;
  const index = Math.floor(phase * 8 + 0.5) % 8;
  const illumination = Math.round(((1 - Math.cos(phase * 2 * Math.PI)) / 2) * 100);

  return {
    phase,
    index,
    name: MOON_PHASE_NAMES[index],
    illumination,
    rise: null,
    set: null,
    transit: null,
    source: "fallback-local"
  };
}

function normalizeMoonName(value) {
  const raw = String(value || "").trim();
  if (!raw) {
    return "Luna nueva";
  }

  if (MOON_PHASE_NAMES.includes(raw)) {
    return raw;
  }

  if (Object.prototype.hasOwnProperty.call(MOON_PHASE_TRANSLATIONS, raw)) {
    return MOON_PHASE_TRANSLATIONS[raw];
  }

  const lowered = raw.toLowerCase();
  const translation = Object.entries(MOON_PHASE_TRANSLATIONS).find(([name]) => name.toLowerCase() === lowered);
  return translation ? translation[1] : raw;
}

function parsePercent(value) {
  const numeric = Number.parseInt(String(value || "").replace(/[^\d]/g, ""), 10);
  return Number.isFinite(numeric) ? numeric : 0;
}

function extractMoonEventTime(moonData, phenomenon) {
  if (!Array.isArray(moonData)) {
    return null;
  }

  const entry = moonData.find((item) => item && item.phen === phenomenon);
  return entry && typeof entry.time === "string" ? entry.time : null;
}

function extractSunEventTime(sunData, phenomenon) {
  if (!Array.isArray(sunData)) {
    return null;
  }

  const entry = sunData.find((item) => item && item.phen === phenomenon);
  return entry && typeof entry.time === "string" ? entry.time : null;
}

async function fetchUsnoDayData(dateStr) {
  const cacheKey = String(dateStr);
  if (state.usnoCache.has(cacheKey)) {
    return state.usnoCache.get(cacheKey);
  }

  const dateProbe = new Date(`${dateStr}T12:00:00Z`);
  const url = new URL(USNO_MOON_URL);
  url.searchParams.set("date", dateStr);
  url.searchParams.set("coords", `${DEFAULT_CENTER[0]},${DEFAULT_CENTER[1]}`);
  url.searchParams.set("tz", String(getBarcelonaUtcOffsetHours(dateProbe)));

  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`No se pudo consultar efemerides USNO (${dateStr}, HTTP ${response.status})`);
  }

  const payload = await response.json();
  const data = payload && payload.properties && payload.properties.data ? payload.properties.data : null;
  if (!data) {
    throw new Error(`Respuesta USNO incompleta para ${dateStr}`);
  }

  const normalized = {
    date: dateStr,
    weekday: String(data.day_of_week || ""),
    moonNameRaw: String(data.curphase || ""),
    moonIllumination: parsePercent(data.fracillum),
    moonRise: extractMoonEventTime(data.moondata, "Rise"),
    moonSet: extractMoonEventTime(data.moondata, "Set"),
    moonTransit: extractMoonEventTime(data.moondata, "Upper Transit"),
    sunRise: extractSunEventTime(data.sundata, "Rise"),
    sunSet: extractSunEventTime(data.sundata, "Set")
  };

  state.usnoCache.set(cacheKey, normalized);
  return normalized;
}

async function fetchMoonDataFromApi(date = new Date()) {
  const dateStr = getBarcelonaDateString(date);
  const data = await fetchUsnoDayData(dateStr);
  const normalizedMoon = normalizeMoonName(data.moonNameRaw);
  const fallbackMoon = getMoonData(date);
  const moonName = MOON_PHASE_NAMES.includes(normalizedMoon) ? normalizedMoon : fallbackMoon.name;
  const index = MOON_PHASE_NAMES.indexOf(moonName);

  return {
    phase: fallbackMoon.phase,
    index: index >= 0 ? index : fallbackMoon.index,
    name: moonName,
    illumination: data.moonIllumination,
    rise: data.moonRise,
    set: data.moonSet,
    transit: data.moonTransit,
    rawName: String(data.moonNameRaw),
    source: "usno",
    observedDate: dateStr
  };
}

function planetLabel(name) {
  const labels = {
    Mercury: "Mercurio",
    Venus: "Venus",
    Mars: "Marte",
    Jupiter: "Jupiter",
    Saturn: "Saturno",
    Uranus: "Urano",
    Neptune: "Neptuno",
    Moon: "Luna",
    Sun: "Sol"
  };

  return labels[name] || name;
}

function angularSeparationDegrees(a, b) {
  const decA = (a.dec * Math.PI) / 180;
  const decB = (b.dec * Math.PI) / 180;
  const delta = ((a.gha - b.gha) * Math.PI) / 180;

  const cosine = Math.sin(decA) * Math.sin(decB) + Math.cos(decA) * Math.cos(decB) * Math.cos(delta);
  const normalized = Math.min(1, Math.max(-1, cosine));
  return (Math.acos(normalized) * 180) / Math.PI;
}

function alignmentType(angle) {
  if (angle <= 3) {
    return "Conjuncion cerrada";
  }

  if (angle <= 6) {
    return "Conjuncion";
  }

  if (angle <= 12) {
    return "Alineacion abierta";
  }

  return "Separacion";
}

function computePlanetPairs(planets) {
  const pairs = [];

  for (let i = 0; i < planets.length; i += 1) {
    for (let j = i + 1; j < planets.length; j += 1) {
      const first = planets[i];
      const second = planets[j];
      const angle = angularSeparationDegrees(first, second);
      pairs.push({
        first,
        second,
        angle,
        type: alignmentType(angle)
      });
    }
  }

  return pairs.sort((a, b) => a.angle - b.angle);
}

async function fetchPlanetDataFromApi(date = new Date()) {
  const url = new URL(USNO_CELNAV_URL);
  url.searchParams.set("date", getBarcelonaDateString(date));
  url.searchParams.set("time", getBarcelonaTimeString(date));
  url.searchParams.set("coords", `${DEFAULT_CENTER[0]},${DEFAULT_CENTER[1]}`);

  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`No se pudo consultar planetas USNO (HTTP ${response.status})`);
  }

  const payload = await response.json();
  const rows = payload && payload.properties ? payload.properties.data : null;
  if (!Array.isArray(rows)) {
    throw new Error("Respuesta planetaria USNO incompleta");
  }

  return rows
    .filter((row) => row && PLANET_OBJECTS.has(row.object))
    .map((row) => {
      const almanac = row.almanac_data || {};
      const altitude = Number(almanac.hc);
      const dec = Number(almanac.dec);
      const gha = Number(almanac.gha);
      const azimuth = Number(almanac.zn);

      return {
        key: String(row.object),
        name: planetLabel(row.object),
        object: String(row.object),
        dec,
        gha,
        azimuth,
        altitude,
        visible: Number.isFinite(altitude) ? altitude > 0 : false
      };
    })
    .filter((planet) => Number.isFinite(planet.dec) && Number.isFinite(planet.gha));
}

async function fetchAstronomyContext(date = new Date()) {
  const [moonResult, planetsResult] = await Promise.allSettled([fetchMoonDataFromApi(date), fetchPlanetDataFromApi(date)]);

  const moon = moonResult.status === "fulfilled" ? moonResult.value : getMoonData(date);
  const planets = planetsResult.status === "fulfilled" ? planetsResult.value : [];
  const pairs = computePlanetPairs(planets);

  return {
    source: moonResult.status === "fulfilled" || planetsResult.status === "fulfilled" ? "USNO (API abierta)" : "Fallback local",
    moon,
    planets,
    alignments: pairs.filter((pair) => pair.angle <= 12).slice(0, 6),
    nearestPair: pairs.length > 0 ? pairs[0] : null,
    errors: [
      moonResult.status === "rejected" ? moonResult.reason?.message || "Error lunar" : null,
      planetsResult.status === "rejected" ? planetsResult.reason?.message || "Error planetario" : null
    ].filter(Boolean),
    fetchedAt: new Date().toISOString()
  };
}

async function refreshAstronomyContext(date = new Date()) {
  const astronomy = await fetchAstronomyContext(date);
  state.astronomy = astronomy;
  state.moon = astronomy.moon;
}

function planetNameEs(name) {
  return PLANET_NAME_ES[name] || planetLabel(name) || name;
}

function buildPlanetaryHours(dayDateStr, weekdayName, sunriseTime, sunsetTime, nextDayDateStr, nextSunriseTime) {
  if (!sunriseTime || !sunsetTime || !nextSunriseTime) {
    return null;
  }

  const sunrise = createBarcelonaDateTime(dayDateStr, sunriseTime);
  const sunset = createBarcelonaDateTime(dayDateStr, sunsetTime);
  const nextSunrise = createBarcelonaDateTime(nextDayDateStr, nextSunriseTime);

  if (sunset <= sunrise || nextSunrise <= sunset) {
    return null;
  }

  const dayRuler = WEEKDAY_RULERS[weekdayName] || "Sun";
  const startIndex = CHALDEAN_ORDER.indexOf(dayRuler);
  const planetOffset = startIndex >= 0 ? startIndex : 0;
  const dayHourMs = (sunset.getTime() - sunrise.getTime()) / 12;
  const nightHourMs = (nextSunrise.getTime() - sunset.getTime()) / 12;
  const hours = [];

  for (let i = 0; i < 24; i += 1) {
    const planet = CHALDEAN_ORDER[(planetOffset + i) % CHALDEAN_ORDER.length];
    const isDay = i < 12;
    const startMs = isDay ? sunrise.getTime() + i * dayHourMs : sunset.getTime() + (i - 12) * nightHourMs;
    const endMs = isDay ? sunrise.getTime() + (i + 1) * dayHourMs : sunset.getTime() + (i - 11) * nightHourMs;

    hours.push({
      index: i + 1,
      planet,
      planetLabel: planetNameEs(planet),
      phase: isDay ? "dia" : "noche",
      start: new Date(startMs),
      end: new Date(endMs)
    });
  }

  return {
    civilDate: dayDateStr,
    weekdayName,
    dayRuler,
    dayRulerLabel: planetNameEs(dayRuler),
    sunrise,
    sunset,
    nextSunrise,
    hours
  };
}

function findCurrentPlanetaryHour(planetary, now) {
  if (!planetary || !Array.isArray(planetary.hours)) {
    return null;
  }

  return (
    planetary.hours.find((item) => now.getTime() >= item.start.getTime() && now.getTime() < item.end.getTime()) || null
  );
}

function findNextPreferredPlanetaryHour(planetary, now, preferredPlanets) {
  if (!planetary || !Array.isArray(planetary.hours) || !Array.isArray(preferredPlanets)) {
    return null;
  }

  const current = findCurrentPlanetaryHour(planetary, now);
  if (current && preferredPlanets.includes(current.planet)) {
    return {
      ...current,
      startsInMin: 0,
      endsInMin: minutesBetween(current.end, now),
      active: true
    };
  }

  const next = planetary.hours.find((item) => item.start.getTime() > now.getTime() && preferredPlanets.includes(item.planet));
  if (!next) {
    return null;
  }

  return {
    ...next,
    startsInMin: minutesBetween(next.start, now),
    endsInMin: minutesBetween(next.end, now),
    active: false
  };
}

async function fetchPlanetaryContext(date = new Date()) {
  const todayStr = getBarcelonaDateString(date);
  const yesterdayStr = shiftIsoDate(todayStr, -1);
  const tomorrowStr = shiftIsoDate(todayStr, 1);

  const [yesterdayData, todayData, tomorrowData] = await Promise.all([
    fetchUsnoDayData(yesterdayStr),
    fetchUsnoDayData(todayStr),
    fetchUsnoDayData(tomorrowStr)
  ]);

  const todaySunrise = todayData.sunRise ? createBarcelonaDateTime(todayStr, todayData.sunRise) : null;
  const useYesterdayCycle = todaySunrise ? date.getTime() < todaySunrise.getTime() : false;
  const cycleDate = useYesterdayCycle ? yesterdayStr : todayStr;
  const cycleData = useYesterdayCycle ? yesterdayData : todayData;
  const nextCycleDate = useYesterdayCycle ? todayStr : tomorrowStr;
  const nextCycleData = useYesterdayCycle ? todayData : tomorrowData;

  const planetary = buildPlanetaryHours(
    cycleDate,
    cycleData.weekday,
    cycleData.sunRise,
    cycleData.sunSet,
    nextCycleDate,
    nextCycleData.sunRise
  );

  if (!planetary) {
    throw new Error("No se pudo construir horas planetarias con efemerides actuales.");
  }

  const currentHour = findCurrentPlanetaryHour(planetary, date);
  const preferredPlanets = INTENTION_PLANET_PREF[state.intention] || INTENTION_PLANET_PREF.claridad;
  const nextPreferred = findNextPreferredPlanetaryHour(planetary, date, preferredPlanets);

  return {
    source: "USNO",
    ...planetary,
    currentHour,
    preferredPlanets,
    nextPreferred,
    fetchedAt: new Date().toISOString()
  };
}

async function refreshPlanetaryContext(date = new Date()) {
  state.planetary = await fetchPlanetaryContext(date);
}

function moonBonusForIntention(intention, moonName) {
  const preferred = INTENTION_MOON_BONUS[intention] || [];
  if (preferred.includes(moonName)) {
    return 1.14;
  }

  if (moonName === "Luna llena") {
    return 1.04;
  }

  return 0.94;
}

function getWindowsForElement(element) {
  return ELEMENT_WINDOWS[element] || [];
}

function isHourInWindow(hour, window) {
  if (window.start <= window.end) {
    return hour >= window.start && hour < window.end;
  }

  return hour >= window.start || hour < window.end;
}

function isElementWindowOpen(element, hour) {
  return getWindowsForElement(element).some((window) => isHourInWindow(hour, window));
}

function formatWindows(element) {
  return getWindowsForElement(element)
    .map((window) => `${String(window.start).padStart(2, "0")}:00-${String(window.end).padStart(2, "0")}:00`)
    .join(" / ");
}

function weatherCodeLabel(code) {
  return WEATHER_CODE_LABELS[code] || `Codigo ${code}`;
}

async function fetchWeather() {
  const url = new URL(WEATHER_URL);
  url.searchParams.set("latitude", String(DEFAULT_CENTER[0]));
  url.searchParams.set("longitude", String(DEFAULT_CENTER[1]));
  url.searchParams.set("current", "temperature_2m,precipitation,wind_speed_10m,weather_code");
  url.searchParams.set("timezone", TIMEZONE);

  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`No se pudo consultar meteo (HTTP ${response.status})`);
  }

  const data = await response.json();
  const current = data.current || {};

  return {
    temperature: Number(current.temperature_2m || 0),
    precipitation: Number(current.precipitation || 0),
    windSpeed: Number(current.wind_speed_10m || 0),
    weatherCode: Number(current.weather_code || 0),
    label: weatherCodeLabel(Number(current.weather_code || 0)),
    observedAt: current.time || null
  };
}

function getWeatherGuard(weather) {
  if (!weather) {
    return {
      status: "desconocido",
      blockedOutdoor: false,
      recommendation: "Sin datos meteo. Mantener practica breve y conservadora.",
      elementFactor: { tierra: 1, agua: 1, aire: 1, fuego: 1, eter: 1 }
    };
  }

  const elementFactor = { tierra: 1, agua: 1, aire: 1, fuego: 1, eter: 1 };

  if (weather.precipitation > 0) {
    elementFactor.agua += 0.12;
    elementFactor.fuego -= 0.18;
    elementFactor.tierra -= 0.06;
  }

  if (weather.windSpeed >= 25) {
    elementFactor.aire += 0.1;
    elementFactor.fuego -= 0.12;
  }

  if (weather.temperature >= 30) {
    elementFactor.fuego += 0.08;
    elementFactor.agua -= 0.08;
  }

  const severeCode = [95, 96, 99].includes(weather.weatherCode);
  const blockedOutdoor = severeCode || weather.precipitation >= 6 || weather.windSpeed >= 45;

  if (blockedOutdoor) {
    return {
      status: "bloqueo",
      blockedOutdoor,
      recommendation: "Clima adverso: evitar rituales en exterior y posponer rutas largas.",
      elementFactor
    };
  }

  const caution = weather.precipitation >= 2 || weather.windSpeed >= 30 || [45, 48, 65, 71, 73, 75, 82].includes(weather.weatherCode);

  if (caution) {
    return {
      status: "cautela",
      blockedOutdoor,
      recommendation: "Condiciones inestables: reducir duracion y priorizar puntos cubiertos.",
      elementFactor
    };
  }

  return {
    status: "favorable",
    blockedOutdoor,
    recommendation: "Condiciones favorables para practica simbolica breve y respetuosa.",
    elementFactor
  };
}

function getCategoryProfile(category) {
  return (
    CATEGORY_ELEMENT_PROFILE[category] || {
      tierra: 0.2,
      agua: 0.2,
      aire: 0.2,
      fuego: 0.2,
      eter: 0.2
    }
  );
}

function getLegalRisk(category) {
  return CATEGORY_LEGAL_RISK[category] || "publico";
}

function getExposure(category) {
  return CATEGORY_EXPOSURE[category] || "media";
}

function getNoiseLevel(category) {
  return CATEGORY_NOISE[category] || 3;
}

function getAccessibility(category) {
  return CATEGORY_ACCESSIBILITY[category] || 3;
}

function isOutdoorCategory(category) {
  return CATEGORY_OUTDOOR[category] === true;
}

function legalRiskScore(risk) {
  return LEGAL_RISK_SCORES[risk] || 3;
}

function calculateAssessment(place) {
  const profile = getCategoryProfile(place.categoria);
  const intentionWeights = INTENTION_WEIGHTS[state.intention] || INTENTION_WEIGHTS.claridad;
  const moonBonus = moonBonusForIntention(state.intention, state.moon.name);
  const hour = getBarcelonaHour(state.now);
  const weatherElementFactor = state.weatherGuard.elementFactor;
  const risk = place.riesgoLegal;
  const riskPenalty = 1 - (legalRiskScore(risk) - 1) * 0.06;
  const scores = {};

  Object.keys(ELEMENT_LABELS).forEach((element) => {
    const base = profile[element] || 0.2;
    const intention = intentionWeights[element] || 0.2;
    let value = base * 0.55 + intention * 0.45;

    const inWindow = isElementWindowOpen(element, hour);
    value *= inWindow ? 1.16 : 0.91;

    value *= moonBonus;
    value *= weatherElementFactor[element] || 1;
    value *= riskPenalty;

    if (state.weatherGuard.blockedOutdoor && isOutdoorCategory(place.categoria)) {
      value *= 0.6;
    }

    if ((state.intention === "duelo" || state.intention === "corte") && place.exposicionSocial === "alta") {
      value *= 0.86;
    }

    scores[element] = Math.max(value, 0.01);
  });

  const dominantElement = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  const potency = Math.min(99, Math.max(15, Math.round(scores[dominantElement] * 100)));

  const inBestWindow = isElementWindowOpen(dominantElement, hour);
  const weatherBlocked = state.weatherGuard.blockedOutdoor && isOutdoorCategory(place.categoria);

  let blockedReason = null;
  if (weatherBlocked) {
    blockedReason = "Clima adverso para exterior";
  }

  return {
    scores,
    dominantElement,
    dominantLabel: ELEMENT_LABELS[dominantElement],
    potency,
    inBestWindow,
    windowsLabel: formatWindows(dominantElement),
    weatherBlocked,
    blockedReason,
    moonName: state.moon.name,
    moonBonus,
    legalRiskScore: legalRiskScore(risk),
    intentionScore:
      (scores.tierra + scores.agua + scores.aire + scores.fuego + scores.eter) /
      Object.keys(ELEMENT_LABELS).length
  };
}

function preChecklistFor(place, assessment) {
  const checklist = [...PRE_RITUAL_BASE];

  if (place.riesgoLegal === "memorial") {
    checklist.push("No fotografiar personas en duelo ni realizar actos llamativos.");
  }
  if (place.riesgoLegal === "privado" || place.riesgoLegal === "restringido") {
    checklist.push("Mantenerse en exterior permitido; no acceder a zonas cerradas.");
  }
  if (assessment.weatherBlocked) {
    checklist.push("Posponer practica exterior y usar alternativa interior segura.");
  }

  return checklist;
}

function postProtocolFor(place) {
  const protocol = [...POST_RITUAL_BASE];

  if (place.riesgoLegal === "memorial") {
    protocol.push("Cerrar en silencio absoluto y abandonar el punto sin detenerse.");
  }

  return protocol;
}

function enrichPlace(place) {
  return {
    ...place,
    exposicionSocial: getExposure(place.categoria),
    riesgoLegal: getLegalRisk(place.categoria),
    nivelRuido: getNoiseLevel(place.categoria),
    accesibilidad: getAccessibility(place.categoria),
    exterior: isOutdoorCategory(place.categoria)
  };
}

function setStatus(message) {
  ui.status.textContent = message;
}

function renderEmptyState(message) {
  ui.list.innerHTML = `<li class="empty-state">${escapeHtml(message)}</li>`;
}

function createSourceItem(source) {
  const safeTitle = escapeHtml(source.titulo);
  const safeType = escapeHtml(source.tipo);
  const safeUrl = escapeHtml(source.url);
  const consulted = source.fecha_consulta ? `, consultado ${escapeHtml(source.fecha_consulta)}` : "";

  return `<li><a href="${safeUrl}" target="_blank" rel="noopener noreferrer">${safeTitle}</a> (${safeType}${consulted})</li>`;
}

function createStepListHtml(steps) {
  return steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("");
}

function elementBadgeClass(element) {
  return `badge--element-${escapeHtml(element)}`;
}

function getPlaceById(placeId) {
  return state.places.find((place) => String(place.id) === String(placeId)) || null;
}

function getAssessment(placeId) {
  return state.assessments.get(String(placeId)) || null;
}

function ritualTemplateFor(place, assessment) {
  const element = assessment.dominantElement;
  const elementLabel = ELEMENT_LABELS[element];
  const windows = assessment.windowsLabel;

  const byElement = {
    tierra: {
      forja: "Forja de anclaje",
      porQue: "Consolida estabilidad, limites y decision material en el territorio.",
      pasos: [
        `En ${place.nombre}, apoya ambos pies y estabiliza respiracion durante 90 segundos.`,
        "Define una sola tarea concreta para hoy y una para manana.",
        "Visualiza raiz, estructura y cierre limpio de la accion elegida."
      ]
    },
    agua: {
      forja: "Forja de flujo",
      porQue: "Facilita transicion emocional, adaptacion y suavidad en procesos complejos.",
      pasos: [
        `En ${place.nombre}, regula respiracion y ritmo de paso durante 3 minutos.`,
        "Nombra una emocion principal y su accion de cuidado asociada.",
        "Cierra con gesto breve de gratitud y avance."
      ]
    },
    aire: {
      forja: "Forja de vision",
      porQue: "Potencia claridad mental, observacion y reorganizacion de prioridades.",
      pasos: [
        `Observa ${place.nombre} desde dos angulos distintos.`,
        "Escribe tres ideas y reduce a una accion ejecutable hoy.",
        "Respira profundo y verifica que la accion sea realista."
      ]
    },
    fuego: {
      forja: "Forja de voluntad",
      porQue: "Aumenta decision, impulso y capacidad de corte con lo que estanca.",
      pasos: [
        `En ${place.nombre}, define una renuncia y una afirmacion en una frase cada una.`,
        "Sella compromiso con postura firme durante 60 segundos.",
        "Ejecuta el primer paso antes de terminar el dia."
      ]
    },
    eter: {
      forja: "Forja de eje",
      porQue: "Ordena sentido, direccion interior y coherencia de largo plazo.",
      pasos: [
        `En ${place.nombre}, practica silencio activo durante 2 minutos.`,
        "Formula una intencion limpia, sin dano y verificable.",
        "Cierra alineando respiracion, postura y salida serena."
      ]
    }
  };

  const selected = byElement[element] || byElement.eter;

  return {
    elemento: element,
    elementoLabel,
    forja: selected.forja,
    porQue: selected.porQue,
    pasos: selected.pasos,
    potencia: assessment.potency,
    ventana: windows,
    momentoOk: assessment.inBestWindow,
    cierre: "Arquitecto Supremo Infinito, forja en mi una accion clara, limpia y responsable."
  };
}

function createPopupContent(place) {
  const assessment = getAssessment(place.id);
  if (!assessment) {
    return `<article class="popup"><h2>${escapeHtml(place.nombre)}</h2><p>Sin evaluacion ritual disponible.</p></article>`;
  }

  const ritual = ritualTemplateFor(place, assessment);
  const sourcesHtml = place.fuentes.map(createSourceItem).join("");

  return `
    <article class="popup">
      <h2>${escapeHtml(place.nombre)}</h2>
      <p><strong>Zona:</strong> ${escapeHtml(place.zona)}<br /><strong>Categoria:</strong> ${escapeHtml(
    normalizeCategory(place.categoria)
  )}</p>
      <p>${escapeHtml(place.resumen)}</p>
      <p><strong>Lectura esoterica:</strong> ${escapeHtml(place.lectura_esoterica)}</p>
      <h3>Motor ritual avanzado</h3>
      <p><strong>Intencion activa:</strong> ${escapeHtml(INTENTION_LABELS[state.intention])}<br />
      <strong>Elemento dominante:</strong> ${escapeHtml(ritual.elementoLabel)}<br />
      <strong>Potencia dinamica:</strong> ${escapeHtml(ritual.potencia)}/100<br />
      <strong>Ventana recomendada:</strong> ${escapeHtml(ritual.ventana)} (${ritual.momentoOk ? "activa" : "fuera de ventana"})</p>
      <p><strong>Fase lunar:</strong> ${escapeHtml(assessment.moonName)}<br />
      <strong>Meteo:</strong> ${escapeHtml(state.weather?.label || "sin datos")}</p>
      <p><strong>Riesgo legal:</strong> ${escapeHtml(place.riesgoLegal)}<br />
      <strong>Exposicion social:</strong> ${escapeHtml(place.exposicionSocial)}<br />
      <strong>Ruido:</strong> ${escapeHtml(place.nivelRuido)}/5<br />
      <strong>Accesibilidad:</strong> ${escapeHtml(place.accesibilidad)}/5</p>
      <p><strong>Por que es ideal:</strong> ${escapeHtml(ritual.porQue)}</p>
      <ul>${createStepListHtml(ritual.pasos)}</ul>
      <p class="popup-note"><strong>Cierre:</strong> ${escapeHtml(
        ritual.cierre
      )}<br />Practica simbolica, segura, no invasiva y respetuosa del espacio publico.</p>
      <h3>Fuentes verificables</h3>
      <ul>${sourcesHtml}</ul>
    </article>
  `;
}

function markerOptionsFromIcon(icon) {
  if (!icon) {
    return {};
  }

  return {
    icon
  };
}

function loadMarkerIcon() {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => {
      const icon = L.icon({
        iconUrl: ICON_URL,
        iconSize: [34, 34],
        iconAnchor: [17, 34],
        popupAnchor: [0, -30]
      });
      resolve(icon);
    };
    image.onerror = () => resolve(null);
    image.src = ICON_URL;
  });
}

function renderCategoryOptions(places) {
  const categories = [...new Set(places.map((place) => place.categoria))].sort();
  const options = ['<option value="all">Todas</option>'];

  categories.forEach((category) => {
    options.push(`<option value="${escapeHtml(category)}">${escapeHtml(normalizeCategory(category))}</option>`);
  });

  ui.category.innerHTML = options.join("");
}

function renderCompareOptions(places) {
  const options = places
    .map(
      (place) =>
        `<option value="${escapeHtml(place.id)}">${escapeHtml(place.nombre)} (${escapeHtml(place.zona)})</option>`
    )
    .join("");

  ui.compareA.innerHTML = options;
  ui.compareB.innerHTML = options;

  if (places.length >= 2) {
    ui.compareA.value = places[0].id;
    ui.compareB.value = places[1].id;
  }
}

function renderArTargetOptions(places) {
  if (!ui.arTargetSelect) {
    return;
  }

  const current = ui.arTargetSelect.value;
  const options = places
    .map(
      (place) =>
        `<option value="${escapeHtml(place.id)}">${escapeHtml(place.nombre)} (${escapeHtml(place.zona)})</option>`
    )
    .join("");

  ui.arTargetSelect.innerHTML = options;

  if (current && places.some((place) => String(place.id) === String(current))) {
    ui.arTargetSelect.value = current;
    return;
  }

  if (state.activeId && places.some((place) => String(place.id) === String(state.activeId))) {
    ui.arTargetSelect.value = state.activeId;
    return;
  }

  if (places.length > 0) {
    ui.arTargetSelect.value = places[0].id;
  }
}

function refreshAssessments() {
  state.assessments.clear();
  state.places.forEach((place) => {
    state.assessments.set(String(place.id), calculateAssessment(place));
  });
}

function getFilteredPlaces() {
  const query = ui.search.value.trim().toLowerCase();
  const verification = ui.verification.value;
  const category = ui.category.value;
  const selectedElement = ui.element.value;

  return state.places.filter((place) => {
    const assessment = getAssessment(place.id);
    if (!assessment) {
      return false;
    }

    const verificationOk = verification === "all" || place.nivel_verificacion === verification;
    const categoryOk = category === "all" || place.categoria === category;
    const elementOk = selectedElement === "all" || assessment.dominantElement === selectedElement;

    if (!verificationOk || !categoryOk || !elementOk) {
      return false;
    }

    if (!query) {
      return true;
    }

    const blob = [
      place.nombre,
      place.zona,
      place.categoria,
      place.resumen,
      place.lectura_esoterica,
      assessment.dominantLabel,
      place.riesgoLegal,
      place.exposicionSocial
    ]
      .join(" ")
      .toLowerCase();

    return blob.includes(query);
  });
}

function updateVisibleMarkers() {
  const visibleIds = new Set(state.filtered.map((place) => String(place.id)));

  state.places.forEach((place) => {
    const marker = state.markers.get(String(place.id));
    if (!marker) {
      return;
    }

    if (visibleIds.has(String(place.id))) {
      if (!map.hasLayer(marker)) {
        marker.addTo(map);
      }
      return;
    }

    if (map.hasLayer(marker)) {
      map.removeLayer(marker);
    }
  });
}

function renderList() {
  if (state.filtered.length === 0) {
    renderEmptyState("No hay resultados para los filtros actuales.");
    return;
  }

  const html = state.filtered
    .map((place) => {
      const assessment = getAssessment(place.id);
      const isActive = String(place.id) === String(state.activeId);
      const verificationClass = `badge--${escapeHtml(place.nivel_verificacion)}`;

      if (!assessment) {
        return "";
      }

      return `
        <li class="place-item${isActive ? " is-active" : ""}" data-place-id="${escapeHtml(place.id)}">
          <p class="place-name">${escapeHtml(place.nombre)}</p>
          <p class="place-meta">${escapeHtml(place.zona)}</p>
          <div class="badges">
            <span class="badge ${verificationClass}">Verificacion ${escapeHtml(place.nivel_verificacion)}</span>
            <span class="badge">${escapeHtml(normalizeCategory(place.categoria))}</span>
            <span class="badge ${elementBadgeClass(assessment.dominantElement)}">${escapeHtml(
              assessment.dominantLabel
            )}</span>
            <span class="badge">Potencia ${escapeHtml(assessment.potency)}/100</span>
            <span class="badge">Riesgo ${escapeHtml(place.riesgoLegal)}</span>
          </div>
        </li>
      `;
    })
    .join("");

  ui.list.innerHTML = html;
}

function renderContextPanel() {
  const geofenceText = `Geofencing BCN estricto activo${
    state.geofenceRemoved > 0 ? ` (${state.geofenceRemoved} excluidos)` : ""
  }`;

  const moonIllumination = Number.isFinite(state.moon.illumination) ? `${state.moon.illumination}%` : "n/d";
  const moonText = `${state.moon.name} (${moonIllumination} iluminacion)`;
  const weatherText = state.weather
    ? `${state.weather.label}, ${state.weather.temperature.toFixed(1)}C, lluvia ${state.weather.precipitation.toFixed(
        1
      )} mm, viento ${state.weather.windSpeed.toFixed(0)} km/h`
    : "Sin datos meteo";
  const astronomySummary = state.astronomy
    ? `${state.astronomy.source}, ${state.astronomy.planets.length} cuerpos`
    : "Sin datos astronomicos";
  const activePlanetaryHour = state.planetary ? findCurrentPlanetaryHour(state.planetary, state.now) : null;
  const planetarySummary = activePlanetaryHour
    ? `${activePlanetaryHour.planetLabel} (${activePlanetaryHour.phase})`
    : "Sin hora planetaria";

  ui.contextPanel.innerHTML = `
    <article class="context-card">
      <p><strong>Modo Intencion:</strong> ${escapeHtml(INTENTION_LABELS[state.intention])}</p>
      <p><strong>Mapa base:</strong> ${escapeHtml(getBasemapLabel())}</p>
      <p><strong>Hora BCN:</strong> ${escapeHtml(getBarcelonaClock(state.now))}</p>
      <p><strong>Hora planetaria:</strong> ${escapeHtml(planetarySummary)}</p>
      <p><strong>Luna:</strong> ${escapeHtml(moonText)}</p>
      <p><strong>Astronomia:</strong> ${escapeHtml(astronomySummary)}</p>
      <p><strong>Meteorologia:</strong> ${escapeHtml(weatherText)}</p>
      <p><strong>Protocolo clima:</strong> ${escapeHtml(state.weatherGuard.recommendation)}</p>
      <p><strong>Geofence:</strong> ${escapeHtml(geofenceText)}</p>
    </article>
  `;
}

function renderPlanetaryPanel() {
  if (!ui.planetaryOutput) {
    return;
  }

  if (!state.planetary) {
    ui.planetaryOutput.innerHTML = '<p class="ritual-empty">Sin datos planetarios por ahora.</p>';
    return;
  }

  const current = findCurrentPlanetaryHour(state.planetary, state.now);
  const preferredPlanets = INTENTION_PLANET_PREF[state.intention] || INTENTION_PLANET_PREF.claridad;
  const preferredList = preferredPlanets.map(planetNameEs).join(", ");
  const nextPreferred = findNextPreferredPlanetaryHour(state.planetary, state.now, preferredPlanets);
  const nextText = nextPreferred
    ? nextPreferred.active
      ? `Activa ahora: ${nextPreferred.planetLabel} (${nextPreferred.phase}), cierra en ${nextPreferred.endsInMin} min.`
      : `Siguiente afin: ${nextPreferred.planetLabel} en ${nextPreferred.startsInMin} min (${formatDateTimeShort(
          nextPreferred.start
        )}).`
    : "No hay hora afin en el ciclo actual.";

  const rowsHtml = state.planetary.hours
    .filter((hour) => hour.end.getTime() > state.now.getTime())
    .slice(0, 6)
    .map((hour) => {
      const isActive = current && current.index === hour.index;
      return `
        <tr class="${isActive ? "planetary-row--active" : ""}">
          <td>${hour.index}</td>
          <td>${escapeHtml(hour.planetLabel)}</td>
          <td>${escapeHtml(hour.phase)}</td>
          <td>${escapeHtml(formatTimeOnly(hour.start))}</td>
          <td>${escapeHtml(formatTimeOnly(hour.end))}</td>
        </tr>
      `;
    })
    .join("");

  ui.planetaryOutput.innerHTML = `
    <article class="planetary-card">
      <p><strong>Dia regente:</strong> ${escapeHtml(state.planetary.dayRulerLabel)} (${escapeHtml(
    state.planetary.weekdayName
  )})</p>
      <p><strong>Amanecer/Puesta:</strong> ${escapeHtml(formatTimeOnly(state.planetary.sunrise))} / ${escapeHtml(
    formatTimeOnly(state.planetary.sunset)
  )}</p>
      <p><strong>Afinidad para ${escapeHtml(INTENTION_LABELS[state.intention])}:</strong> ${escapeHtml(preferredList || "n/d")}</p>
      <p><strong>Estado actual:</strong> ${
        current
          ? `${escapeHtml(current.planetLabel)} (${escapeHtml(current.phase)}) hasta ${escapeHtml(formatTimeOnly(current.end))}`
          : "Sin hora activa"
      }</p>
      <p>${escapeHtml(nextText)}</p>
      <table class="planetary-table">
        <thead><tr><th>#</th><th>Regente</th><th>Fase</th><th>Inicio</th><th>Fin</th></tr></thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </article>
  `;
}

function livePowerColor(score) {
  if (score >= 85) {
    return "#ff5252";
  }
  if (score >= 70) {
    return "#ff8f4a";
  }
  if (score >= 55) {
    return "#f2c94c";
  }
  if (score >= 40) {
    return "#8bc34a";
  }
  return "#4aa8ff";
}

function computeLivePower(place, assessment, operative) {
  const riskPenalty = legalRiskScore(place.riesgoLegal) * 4;
  const noisePenalty = Math.max(0, place.nivelRuido - 1) * 3;
  const exposurePenalty = place.exposicionSocial === "alta" ? (state.intention === "duelo" || state.intention === "corte" ? 9 : 4) : 0;
  const weatherPenalty = assessment.weatherBlocked ? 15 : 0;
  const routeBoost = state.routeNodes.some((node) => String(node.id) === String(place.id)) ? 8 : 0;
  const alignmentBoost = operative.aligned ? 7 : -3;
  const stabilityBoost = operative.stabilityOk ? 4 : -4;
  const elementBoost = assessment.dominantElement === operative.targetElement ? 6 : 0;

  let score = assessment.potency * 0.58 + assessment.intentionScore * 28;
  score += routeBoost + alignmentBoost + stabilityBoost + elementBoost;
  score -= riskPenalty + noisePenalty + exposurePenalty + weatherPenalty;

  if (state.gps.lastPosition) {
    const distanceM =
      haversineLatLngKm(state.gps.lastPosition.lat, state.gps.lastPosition.lng, place.coordenadas.lat, place.coordenadas.lng) *
      1000;
    if (distanceM <= 600) {
      score += 5;
    }
  }

  return Math.round(Math.max(0, Math.min(100, score)));
}

function ensureHeatmapLayer() {
  if (!state.heatmap.layer) {
    state.heatmap.layer = L.layerGroup().addTo(map);
  }
}

function renderHeatmapLayer() {
  ensureHeatmapLayer();
  state.heatmap.layer.clearLayers();

  if (!state.heatmap.enabled) {
    return;
  }

  const operative = getSensorOperativeStatus();
  const source = state.filtered.length > 0 ? state.filtered : state.places;
  const ranked = [];

  source.forEach((place) => {
    const assessment = getAssessment(place.id);
    if (!assessment) {
      return;
    }

    const score = computeLivePower(place, assessment, operative);
    ranked.push({ place, score });

    const radius = 45 + score * 2.1;
    const circle = L.circle([place.coordenadas.lat, place.coordenadas.lng], {
      radius,
      color: livePowerColor(score),
      fillColor: livePowerColor(score),
      fillOpacity: 0.16,
      weight: 1
    });

    circle.bindTooltip(`${place.nombre} | potencia ${score}/100`, {
      direction: "top",
      sticky: true
    });

    circle.addTo(state.heatmap.layer);
    if (typeof circle.bringToBack === "function") {
      circle.bringToBack();
    }
  });

  state.heatmap.lastTop = ranked.sort((a, b) => b.score - a.score).slice(0, 3);
}

function renderHeatmapPanel() {
  if (!ui.heatmapOutput) {
    return;
  }

  renderHeatmapLayer();

  if (ui.heatmapToggleBtn) {
    ui.heatmapToggleBtn.textContent = state.heatmap.enabled ? "Ocultar Heatmap" : "Mostrar Heatmap";
  }

  const topRows =
    state.heatmap.lastTop.length > 0
      ? state.heatmap.lastTop
          .map(
            (item) =>
              `<li><span class="heatmap-badge">${escapeHtml(item.place.nombre)}</span> ${item.score}/100 (${escapeHtml(
                item.place.zona
              )})</li>`
          )
          .join("")
      : "<li>Sin datos de potencia.</li>";

  ui.heatmapOutput.innerHTML = `
    <article class="heatmap-card">
      <p><strong>Estado:</strong> ${state.heatmap.enabled ? "activo" : "detenido"}</p>
      <p><strong>Formula:</strong> luna + clima + ruido + aforo + brujula + ruta + riesgo legal.</p>
      <p><strong>Top nodos en vivo:</strong></p>
      <ul class="astro-list">${topRows}</ul>
    </article>
  `;
}

function getPredictionCandidate(targetDate) {
  const hourInBcn = getBarcelonaHour(targetDate);
  const candidates = state.filtered.length > 0 ? state.filtered : state.places;
  let best = null;

  candidates.forEach((place) => {
    const assessment = getAssessment(place.id);
    if (!assessment || assessment.weatherBlocked) {
      return;
    }

    let score = assessment.potency;
    score += state.routeNodes.some((node) => String(node.id) === String(place.id)) ? 6 : 0;
    score += isElementWindowOpen(assessment.dominantElement, hourInBcn) ? 14 : -6;
    score += place.accesibilidad * 2;
    score -= legalRiskScore(place.riesgoLegal) * 3;
    score -= place.nivelRuido * 1.8;
    if ((state.intention === "duelo" || state.intention === "corte") && place.exposicionSocial === "alta") {
      score -= 8;
    }

    if (!best || score > best.score) {
      best = { place, score, assessment };
    }
  });

  return best;
}

function maybeNotifyPrediction(prediction) {
  if (!prediction || !prediction.window || prediction.window.startsInMin > PREDICTION_ALERT_WINDOW_MIN) {
    return;
  }

  const key = `${prediction.window.index}-${prediction.place.id}-${state.intention}-${prediction.window.start.toISOString()}`;
  if (state.prediction.lastAlertKey === key) {
    return;
  }

  state.prediction.lastAlertKey = key;

  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
    navigator.vibrate([120, 80, 120, 80, 120]);
  }

  if (typeof window !== "undefined" && "Notification" in window && Notification.permission === "granted") {
    new Notification("Ventana ritual proxima", {
      body: `En ${prediction.window.startsInMin} min abre ${prediction.window.planetLabel} para ${prediction.place.nombre}.`
    });
  }
}

function buildPrediction() {
  if (!state.planetary) {
    return null;
  }

  const preferredPlanets = INTENTION_PLANET_PREF[state.intention] || INTENTION_PLANET_PREF.claridad;
  const window = findNextPreferredPlanetaryHour(state.planetary, state.now, preferredPlanets);
  if (!window) {
    return null;
  }
  const targetDate = window.active ? state.now : window.start;
  const candidate = getPredictionCandidate(targetDate);
  if (!candidate) {
    return null;
  }

  return {
    window,
    place: candidate.place,
    score: candidate.score,
    active: window.active
  };
}

function renderPredictionPanel() {
  if (!ui.predictionOutput) {
    return;
  }

  const prediction = buildPrediction();
  if (!prediction) {
    ui.predictionOutput.innerHTML = '<p class="ritual-empty">Sin ventana predictiva disponible ahora.</p>';
    return;
  }

  maybeNotifyPrediction(prediction);

  const message = prediction.active
    ? `Ventana activa ahora en ${escapeHtml(prediction.place.nombre)} bajo ${escapeHtml(
        prediction.window.planetLabel
      )}.`
    : `En ${prediction.window.startsInMin} min se abre ventana optima para ${escapeHtml(
        INTENTION_LABELS[state.intention]
      )} en ${escapeHtml(prediction.place.nombre)}.`;

  ui.predictionOutput.innerHTML = `
    <article class="prediction-card">
      <p><strong>${message}</strong></p>
      <p>Regente ${escapeHtml(prediction.window.planetLabel)} (${escapeHtml(prediction.window.phase)}), inicio ${escapeHtml(
    formatDateTimeShort(prediction.window.start)
  )}, cierre ${escapeHtml(formatDateTimeShort(prediction.window.end))}.</p>
      <p>Nodo recomendado: ${escapeHtml(prediction.place.nombre)} (${escapeHtml(prediction.place.zona)}), score ${Math.round(
    prediction.score
  )}/100.</p>
    </article>
  `;
}

function renderArPanel() {
  if (!ui.arOutput) {
    return;
  }

  if (ui.arStartBtn) {
    ui.arStartBtn.disabled = state.ar.active;
  }

  if (ui.arStopBtn) {
    ui.arStopBtn.disabled = !state.ar.active;
  }

  const target = getPlaceById(ui.arTargetSelect ? ui.arTargetSelect.value : null) || getPlaceById(state.activeId);
  const hasGps = Boolean(state.gps.lastPosition);
  let targetBearing = null;
  let distanceM = null;

  if (target && hasGps) {
    const user = state.gps.lastPosition;
    distanceM = haversineLatLngKm(user.lat, user.lng, target.coordenadas.lat, target.coordenadas.lng) * 1000;
    targetBearing = bearingBetween(user.lat, user.lng, target.coordenadas.lat, target.coordenadas.lng);
  }

  const heading = state.sensor.heading;
  const delta = angularDistanceDegrees(heading, targetBearing);
  const aligned = Number.isFinite(delta) && delta <= ELEMENT_SENSOR_TOLERANCE_DEG;
  const pointerAngle = Number.isFinite(heading) && Number.isFinite(targetBearing) ? normalizeHeading(targetBearing - heading) : 0;
  const alignmentText = aligned ? "alineado" : "ajustar rumbo";

  const videoHtml = state.ar.active
    ? `
      <div class="ar-shell">
        <video id="ar-video" class="ar-video" autoplay playsinline muted></video>
        <div class="ar-overlay" style="--ar-angle:${pointerAngle.toFixed(2)}deg;">
          <div class="ar-ring"></div>
          <div class="ar-pointer"></div>
          <div class="ar-hud">
            <span class="ar-chip">Rumbo ${Number.isFinite(heading) ? `${heading.toFixed(0)} deg` : "n/d"}</span>
            <span class="ar-chip">Objetivo ${Number.isFinite(targetBearing) ? `${targetBearing.toFixed(0)} deg` : "n/d"}</span>
            <span class="ar-chip">${alignmentText}</span>
          </div>
        </div>
      </div>
    `
    : '<p class="ritual-empty">Activa camara para HUD ritual en vivo.</p>';

  ui.arOutput.innerHTML = `
    <article class="ar-card">
      <p><strong>Nodo objetivo:</strong> ${target ? escapeHtml(target.nombre) : "sin nodo"}</p>
      <p><strong>Distancia:</strong> ${Number.isFinite(distanceM) ? `${Math.round(distanceM)} m` : "n/d"} | <strong>Delta:</strong> ${
    Number.isFinite(delta) ? `${delta.toFixed(1)} deg` : "n/d"
  }</p>
      ${videoHtml}
      ${state.ar.error ? `<p class="ritual-note"><strong>AR:</strong> ${escapeHtml(state.ar.error)}</p>` : ""}
    </article>
  `;

  if (state.ar.active && state.ar.stream) {
    const video = document.getElementById("ar-video");
    if (video && video.srcObject !== state.ar.stream) {
      video.srcObject = state.ar.stream;
    }
  }
}

function getCeremonyTimeline(durationMin) {
  const totalSec = Math.max(180, Math.round(durationMin * 60));
  const prepSec = 60;
  const closeSec = 60;
  const breathSec = Math.max(60, totalSec - prepSec - closeSec);
  return { totalSec, prepSec, breathSec, closeSec };
}

function getCeremonyElapsedSec(nowMs = Date.now()) {
  if (!state.ceremony.startMs) {
    return 0;
  }

  const effectiveNow = state.ceremony.paused && state.ceremony.pauseStartedMs ? state.ceremony.pauseStartedMs : nowMs;
  const elapsedMs = effectiveNow - state.ceremony.startMs - state.ceremony.pauseAccumMs;
  return Math.max(0, Math.floor(elapsedMs / 1000));
}

function formatSecondsAsClock(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function ceremonyBreathInstruction(secondInBreath) {
  const cycle = secondInBreath % 16;
  if (cycle < 4) {
    return "Inhala";
  }
  if (cycle < 8) {
    return "Sostiene";
  }
  if (cycle < 12) {
    return "Exhala";
  }
  return "Sostiene";
}

function getCeremonySnapshot() {
  const timeline = getCeremonyTimeline(state.ceremony.durationMin);
  const elapsed = getCeremonyElapsedSec();
  const remaining = Math.max(0, timeline.totalSec - elapsed);

  if (!state.ceremony.active) {
    return {
      phase: state.ceremony.completed ? "completada" : "idle",
      elapsed,
      remaining,
      timeline,
      breath: null
    };
  }

  if (elapsed < timeline.prepSec) {
    return {
      phase: "preparacion",
      elapsed,
      remaining,
      timeline,
      breath: "Enraiza postura y foco."
    };
  }

  if (elapsed < timeline.prepSec + timeline.breathSec) {
    const breathSecond = elapsed - timeline.prepSec;
    return {
      phase: "respiracion",
      elapsed,
      remaining,
      timeline,
      breath: ceremonyBreathInstruction(breathSecond)
    };
  }

  return {
    phase: "cierre",
    elapsed,
    remaining,
    timeline,
    breath: "Cierre consciente y salida limpia."
  };
}

function renderCeremonyPanel() {
  if (!ui.ceremonyOutput) {
    return;
  }

  if (ui.ceremonyStartBtn) {
    ui.ceremonyStartBtn.disabled = state.ceremony.active;
  }

  if (ui.ceremonyPauseBtn) {
    ui.ceremonyPauseBtn.disabled = !state.ceremony.active;
  }

  if (ui.ceremonyStopBtn) {
    ui.ceremonyStopBtn.disabled = !state.ceremony.active && !state.ceremony.completed;
  }

  const snapshot = getCeremonySnapshot();
  const phaseLabel = {
    idle: "inactivo",
    preparacion: "preparacion",
    respiracion: "respiracion guiada",
    cierre: "cierre",
    completada: "completada"
  }[snapshot.phase];

  const closeProtocol = POST_RITUAL_BASE.slice(0, 3).map((step) => `<li>${escapeHtml(step)}</li>`).join("");

  ui.ceremonyOutput.innerHTML = `
    <article class="ceremony-card">
      <p><strong>Estado:</strong> ${escapeHtml(phaseLabel || "inactivo")} ${
    state.ceremony.paused ? "(pausado)" : ""
  }</p>
      <p><strong>Tiempo restante:</strong> ${formatSecondsAsClock(snapshot.remaining)}</p>
      <div class="ceremony-breath"><strong>Guia:</strong> ${escapeHtml(snapshot.breath || "Define intencion y pulsa iniciar.")}</div>
      <p><strong>Protocolo cierre automatico:</strong></p>
      <ul class="astro-list">${closeProtocol}</ul>
    </article>
  `;
}

function renderAstronomyPanel() {
  if (!ui.astroOutput) {
    return;
  }

  if (!state.astronomy) {
    ui.astroOutput.innerHTML = '<p class="ritual-empty">Sin datos astronomicos por ahora.</p>';
    return;
  }

  const moon = state.astronomy.moon || getMoonData(state.now);
  const rise = moon.rise || "n/d";
  const set = moon.set || "n/d";
  const transit = moon.transit || "n/d";
  const illuminationValue = Number(moon.illumination);
  const illumination = Number.isFinite(illuminationValue) ? illuminationValue.toFixed(0) : "n/d";

  const planetsVisible = state.astronomy.planets.filter((planet) => planet.visible);
  const planetsHtml =
    planetsVisible.length > 0
      ? `<ul class="astro-list">${planetsVisible
          .slice(0, 7)
          .map(
            (planet) =>
              `<li><strong>${escapeHtml(planet.name)}</strong> alt ${Number(planet.altitude).toFixed(1)} deg, az ${Number(
                planet.azimuth
              ).toFixed(1)} deg</li>`
          )
          .join("")}</ul>`
      : "<p>Sin planetas/astros visibles para esta hora.</p>";

  let alignmentsHtml = "";
  if (state.astronomy.alignments.length > 0) {
    alignmentsHtml = `<ul class="astro-list">${state.astronomy.alignments
      .map(
        (pair) =>
          `<li><strong>${escapeHtml(pair.first.name)} + ${escapeHtml(pair.second.name)}</strong>: ${escapeHtml(
            pair.type
          )} (${pair.angle.toFixed(2)} deg)</li>`
      )
      .join("")}</ul>`;
  } else if (state.astronomy.nearestPair) {
    alignmentsHtml = `<p>Sin alineaciones cerradas (&le;12 deg). Par mas cercano: <strong>${escapeHtml(
      state.astronomy.nearestPair.first.name
    )} + ${escapeHtml(state.astronomy.nearestPair.second.name)}</strong> (${state.astronomy.nearestPair.angle.toFixed(
      2
    )} deg).</p>`;
  } else {
    alignmentsHtml = "<p>Sin datos de alineaciones por ahora.</p>";
  }

  const errors =
    state.astronomy.errors && state.astronomy.errors.length > 0
      ? `<p class="ritual-note"><strong>Fallback:</strong> ${escapeHtml(state.astronomy.errors.join(" | "))}</p>`
      : "";

  ui.astroOutput.innerHTML = `
    <article class="astro-card">
      <p><strong>Fuente:</strong> ${escapeHtml(state.astronomy.source)}</p>
      <p><strong>Luna:</strong> ${escapeHtml(moon.name)} (${escapeHtml(illumination)}% iluminacion), salida ${escapeHtml(
        rise
      )}, puesta ${escapeHtml(set)}, transito ${escapeHtml(transit)}</p>
      <p><strong>Planetas/astros visibles:</strong></p>
      ${planetsHtml}
      <p><strong>Alineaciones concretas:</strong></p>
      ${alignmentsHtml}
      ${errors}
    </article>
  `;
}

function renderGpsPanel() {
  if (!ui.gpsOutput) {
    return;
  }

  const gps = state.gps;
  const routeEnabled = state.routeNodes.length >= 2;

  if (ui.gpsStartBtn) {
    ui.gpsStartBtn.disabled = gps.active;
  }

  if (ui.gpsStopBtn) {
    ui.gpsStopBtn.disabled = !gps.active;
  }

  const hasTrail = gps.trail.length > 0;
  if (ui.gpsClearBtn) {
    ui.gpsClearBtn.disabled = !hasTrail;
  }

  const positionText = gps.lastPosition
    ? `${gps.lastPosition.lat.toFixed(5)}, ${gps.lastPosition.lng.toFixed(5)} (+/-${Math.round(
        gps.lastPosition.accuracy
      )} m)`
    : "Sin posicion fija";

  const boundaryText = gps.lastPosition
    ? gps.lastPosition.inBoundary
      ? "Dentro del municipio BCN"
      : "Fuera de municipio BCN"
    : "Sin verificacion geofence";

  let routeText = "Genera una ruta para activar aviso fuera de trayecto.";
  let statusClass = "gps-status";

  if (routeEnabled && gps.lastPosition) {
    if (gps.offRoute) {
      routeText = `ALERTA: fuera de ruta por ${Math.round(gps.offRouteDistanceM || 0)} m (umbral ${GPS_OFF_ROUTE_THRESHOLD_M} m).`;
      statusClass = "gps-status gps-status--alert";
    } else {
      routeText = `En ruta. Desvio al eje: ${Math.round(gps.offRouteDistanceM || 0)} m.`;
      statusClass = "gps-status gps-status--ok";
    }
  } else if (routeEnabled) {
    routeText = "Ruta activa. Esperando posicion GPS para control en vivo.";
    statusClass = "gps-status gps-status--warn";
  }

  if (gps.error) {
    statusClass = "gps-status gps-status--warn";
  }

  ui.gpsOutput.innerHTML = `
    <article class="gps-card">
      <p><strong>Estado:</strong> ${gps.active ? "Seguimiento activo" : "Seguimiento detenido"}</p>
      <p><strong>Posicion:</strong> ${escapeHtml(positionText)}</p>
      <p><strong>Geofence:</strong> ${escapeHtml(boundaryText)}</p>
      <p class="${statusClass}"><strong>Ruta:</strong> ${escapeHtml(routeText)}</p>
      ${gps.error ? `<p class="ritual-note"><strong>GPS:</strong> ${escapeHtml(gps.error)}</p>` : ""}
    </article>
  `;
}

function renderCompassPanel() {
  if (!ui.compassOutput) {
    return;
  }

  detectSensorSupport();

  if (ui.sensorStartBtn) {
    ui.sensorStartBtn.disabled = state.sensor.active;
  }

  if (ui.sensorStopBtn) {
    ui.sensorStopBtn.disabled = !state.sensor.active;
  }

  const operative = getSensorOperativeStatus();
  const nearest = getNearestPlaceFromGps();
  const heading = operative.heading;
  const headingText = Number.isFinite(heading)
    ? `${heading.toFixed(0)} deg (${operative.headingCardinal})`
    : "Sin rumbo disponible";
  const targetElementLabel = ELEMENT_LABELS[operative.targetElement] || "Eter";
  const targetBearingText =
    operative.targetElement === "eter"
      ? "Eje interior (cualquier rumbo)"
      : `${Number(operative.targetBearing).toFixed(0)} deg`;
  const diffText = Number.isFinite(operative.diff)
    ? `${operative.diff.toFixed(1)} deg`
    : operative.targetElement === "eter"
      ? "n/a"
      : "n/d";
  const headingDeg = Number.isFinite(heading) ? heading : 0;
  const targetDeg = Number.isFinite(operative.targetBearing) ? operative.targetBearing : headingDeg;
  const nearestText = nearest
    ? `${nearest.place.nombre} (${Math.round(nearest.distanceM)} m)`
    : "Sin fix GPS o sin nodos cercanos";
  const supportText = `${state.sensor.supportOrientation ? "orientacion OK" : "orientacion no disponible"} / ${
    state.sensor.supportMotion ? "movimiento OK" : "movimiento no disponible"
  }`;
  const permissionText =
    state.sensor.permission === "granted"
      ? "concedido"
      : state.sensor.permission === "denied"
        ? "denegado"
        : state.sensor.permission === "required"
          ? "requiere accion"
          : "pendiente";
  const tiltText =
    Number.isFinite(state.sensor.tiltBeta) && Number.isFinite(state.sensor.tiltGamma)
      ? `beta ${state.sensor.tiltBeta.toFixed(1)} / gamma ${state.sensor.tiltGamma.toFixed(1)}`
      : "n/d";
  const accelText = Number.isFinite(state.sensor.accel) ? `${state.sensor.accel.toFixed(2)} m/s2` : "n/d";
  const routeState =
    state.routeNodes.length < 2
      ? "sin ruta activa"
      : state.gps.lastPosition
        ? state.gps.offRoute
          ? "fuera de ruta"
          : "en ruta"
        : "ruta activa sin posicion";
  const secureText = isSecureContextForSensors() ? "OK (https/localhost)" : "bloqueado: requiere https";

  const baseNote = state.sensor.active
    ? ""
    : '<p class="ritual-note"><strong>Tip:</strong> activa sensores para modo operativo en tiempo real.</p>';
  const errorNote = state.sensor.error
    ? `<p class="ritual-note"><strong>Sensores:</strong> ${escapeHtml(state.sensor.error)}</p>`
    : "";

  ui.compassOutput.innerHTML = `
    <article class="compass-card">
      <div class="compass-shell">
        <div class="compass-rose" style="--heading:${headingDeg.toFixed(2)}deg; --target:${targetDeg.toFixed(2)}deg;">
          <div class="compass-target"></div>
          <div class="compass-needle"></div>
          <div class="compass-center"></div>
          <span class="compass-cardinal compass-cardinal--n">N</span>
          <span class="compass-cardinal compass-cardinal--e">E</span>
          <span class="compass-cardinal compass-cardinal--s">S</span>
          <span class="compass-cardinal compass-cardinal--w">W</span>
        </div>
        <div class="compass-metrics">
          <p><strong>Elemento objetivo:</strong> ${escapeHtml(targetElementLabel)} (${escapeHtml(targetBearingText)})</p>
          <p><strong>Rumbo actual:</strong> ${escapeHtml(headingText)}</p>
          <p><strong>Delta de alineacion:</strong> ${escapeHtml(diffText)} (tol ${ELEMENT_SENSOR_TOLERANCE_DEG} deg)</p>
          <p><strong>Nodo cercano:</strong> ${escapeHtml(nearestText)}</p>
        </div>
      </div>
      <div class="compass-grid">
        <div class="compass-chip"><strong>Soporte</strong><br />${escapeHtml(supportText)}</div>
        <div class="compass-chip"><strong>Permisos</strong><br />${escapeHtml(permissionText)}</div>
        <div class="compass-chip"><strong>Tilt</strong><br />${escapeHtml(tiltText)}</div>
        <div class="compass-chip"><strong>Movimiento</strong><br />${escapeHtml(accelText)}</div>
        <div class="compass-chip"><strong>Ruta</strong><br />${escapeHtml(routeState)}</div>
        <div class="compass-chip"><strong>Contexto web</strong><br />${escapeHtml(secureText)}</div>
      </div>
      <p class="${operative.statusClass}"><strong>Estado operativo:</strong> ${escapeHtml(operative.message)} (score ${operative.score}/100)</p>
      ${baseNote}
      ${errorNote}
    </article>
  `;
}

function refreshMarkerPopups() {
  state.places.forEach((place) => {
    const marker = state.markers.get(String(place.id));
    if (!marker) {
      return;
    }

    marker.setPopupContent(createPopupContent(place));
  });
}

function renderRitualInspector(place) {
  if (!place) {
    ui.ritualInspector.innerHTML =
      '<p class="ritual-empty">Selecciona un lugar para ver por que es ideal para ritual y como aprovecharlo.</p>';
    return;
  }

  const assessment = getAssessment(place.id);
  if (!assessment) {
    ui.ritualInspector.innerHTML = '<p class="ritual-empty">Sin datos rituales para este lugar.</p>';
    return;
  }

  const ritual = ritualTemplateFor(place, assessment);
  const preChecklist = preChecklistFor(place, assessment);
  const postProtocol = postProtocolFor(place);

  ui.ritualInspector.innerHTML = `
    <article class="ritual-card">
      <h3>Guia del Arquitecto Supremo Infinito</h3>
      <p class="ritual-place">${escapeHtml(place.nombre)}</p>
      <div class="badges">
        <span class="badge ${elementBadgeClass(ritual.elemento)}">Elemento ${escapeHtml(ritual.elementoLabel)}</span>
        <span class="badge">${escapeHtml(ritual.forja)}</span>
        <span class="badge">Potencia ${escapeHtml(ritual.potencia)}/100</span>
      </div>
      <p><strong>Por que este lugar:</strong> ${escapeHtml(ritual.porQue)}</p>
      <p><strong>Ventana temporal real:</strong> ${escapeHtml(ritual.ventana)} (${ritual.momentoOk ? "activa" : "fuera de ventana"})</p>
      <p><strong>Fase lunar aplicada:</strong> ${escapeHtml(assessment.moonName)}</p>
      <p><strong>Aforo/seguridad:</strong> exposicion ${escapeHtml(place.exposicionSocial)}, ruido ${escapeHtml(
        place.nivelRuido
      )}/5, accesibilidad ${escapeHtml(place.accesibilidad)}/5</p>
      <p><strong>Riesgo legal:</strong> ${escapeHtml(place.riesgoLegal)}</p>
      ${assessment.weatherBlocked ? '<p class="ritual-note"><strong>Bloqueo:</strong> clima adverso para exterior.</p>' : ""}
      <p><strong>Como aprovecharlo:</strong></p>
      <ol class="ritual-steps">${createStepListHtml(ritual.pasos)}</ol>
      <p><strong>Checklist pre-ritual:</strong></p>
      <ul class="ritual-steps">${createStepListHtml(preChecklist)}</ul>
      <p><strong>Protocolo post-ritual:</strong></p>
      <ul class="ritual-steps">${createStepListHtml(postProtocol)}</ul>
      <p class="ritual-cierre"><strong>Cierre de forja:</strong> ${escapeHtml(ritual.cierre)}</p>
      <p class="ritual-note">Practica simbolica, no invasiva, sin fuego real ni acciones ilegales.</p>
    </article>
  `;
}

function updateStatusCounter() {
  const total = state.places.length;
  const visible = state.filtered.length;
  const updated = state.meta && state.meta.actualizado ? state.meta.actualizado : "sin fecha";
  setStatus(`${visible}/${total} lugares visibles | intencion ${INTENTION_LABELS[state.intention]} | dataset ${updated}`);
}

function applyFilters() {
  refreshAssessments();
  refreshMarkerPopups();
  state.filtered = getFilteredPlaces();

  if (!state.filtered.some((place) => String(place.id) === String(state.activeId))) {
    state.activeId = state.filtered.length > 0 ? state.filtered[0].id : null;
  }

  updateVisibleMarkers();
  renderArTargetOptions(state.filtered.length > 0 ? state.filtered : state.places);
  renderList();
  renderContextPanel();
  renderPlanetaryPanel();
  renderPredictionPanel();
  renderHeatmapPanel();
  renderAstronomyPanel();
  renderGpsPanel();
  renderCompassPanel();
  renderArPanel();
  renderCeremonyPanel();
  renderRitualInspector(getPlaceById(state.activeId));
  updateStatusCounter();
  renderCompare();
}

function focusPlace(placeId, shouldFly = true) {
  const place = getPlaceById(placeId);
  if (!place) {
    return;
  }

  state.activeId = place.id;
  renderList();
  renderRitualInspector(place);
  renderCompassPanel();
  renderHeatmapPanel();
  renderPredictionPanel();
  renderArPanel();

  const marker = state.markers.get(String(place.id));
  if (!marker) {
    return;
  }

  if (!map.hasLayer(marker)) {
    marker.addTo(map);
  }

  if (shouldFly) {
    map.flyTo([place.coordenadas.lat, place.coordenadas.lng], MAX_ZOOM_ON_FOCUS, {
      duration: 0.5
    });
  }

  marker.openPopup();
}

function haversineLatLngKm(aLat, aLng, bLat, bLng) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const earth = 6371;
  const dLat = toRad(bLat - aLat);
  const dLng = toRad(bLng - aLng);
  const lat1 = toRad(aLat);
  const lat2 = toRad(bLat);

  const sinDLat = Math.sin(dLat / 2);
  const sinDLng = Math.sin(dLng / 2);
  const x = sinDLat * sinDLat + sinDLng * sinDLng * Math.cos(lat1) * Math.cos(lat2);
  return 2 * earth * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

function bearingBetween(aLat, aLng, bLat, bLng) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const toDeg = (rad) => (rad * 180) / Math.PI;

  const lat1 = toRad(aLat);
  const lat2 = toRad(bLat);
  const dLng = toRad(bLng - aLng);

  const y = Math.sin(dLng) * Math.cos(lat2);
  const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
  return normalizeHeading(toDeg(Math.atan2(y, x)));
}

function haversineKm(a, b) {
  return haversineLatLngKm(a.coordenadas.lat, a.coordenadas.lng, b.coordenadas.lat, b.coordenadas.lng);
}

function computeRouteMetrics(nodes, pauseMinutes = DEFAULT_PAUSE_MIN) {
  if (nodes.length <= 1) {
    return {
      distanceKm: 0,
      walkingMin: 0,
      pauseMin: 0,
      totalMin: 0
    };
  }

  let distance = 0;
  for (let i = 1; i < nodes.length; i += 1) {
    distance += haversineKm(nodes[i - 1], nodes[i]);
  }

  const walkingMin = (distance / WALK_SPEED_KMH) * 60;
  const pauseMin = pauseMinutes * Math.max(0, nodes.length - 1);

  return {
    distanceKm: distance,
    walkingMin,
    pauseMin,
    totalMin: walkingMin + pauseMin
  };
}

function orderByNearest(start, places) {
  const route = [start];
  const remaining = places.filter((candidate) => String(candidate.id) !== String(start.id));

  while (remaining.length > 0) {
    const last = route[route.length - 1];
    let bestIndex = 0;
    let bestDistance = Infinity;

    remaining.forEach((candidate, index) => {
      const distance = haversineKm(last, candidate);
      if (distance < bestDistance) {
        bestDistance = distance;
        bestIndex = index;
      }
    });

    route.push(remaining.splice(bestIndex, 1)[0]);
  }

  return route;
}

function getRouteCandidates() {
  return state.filtered.filter((place) => {
    const assessment = getAssessment(place.id);
    if (!assessment) {
      return false;
    }

    return !assessment.weatherBlocked;
  });
}

function selectTopCandidates(candidates, count, scorer) {
  return [...candidates]
    .sort((a, b) => scorer(b) - scorer(a))
    .slice(0, count);
}

function buildMagicaRoute(candidates) {
  const scored = selectTopCandidates(candidates, 5, (place) => {
    const assessment = getAssessment(place.id);
    return assessment ? assessment.potency + assessment.intentionScore * 20 : 0;
  });

  if (scored.length === 0) {
    return [];
  }

  return orderByNearest(scored[0], scored);
}

function buildNocturnaRoute(candidates) {
  const safe = candidates.filter((place) => {
    const riskScore = legalRiskScore(place.riesgoLegal);
    return riskScore <= 3 && place.exposicionSocial !== "alta" && place.nivelRuido <= 3;
  });

  const selected = selectTopCandidates(safe, 4, (place) => {
    const assessment = getAssessment(place.id);
    return assessment ? assessment.potency + place.accesibilidad * 6 : 0;
  });

  if (selected.length === 0) {
    return [];
  }

  return orderByNearest(selected[0], selected);
}

function buildSilenciosaRoute(candidates) {
  const quiet = candidates.filter((place) => place.nivelRuido <= 2 && place.exposicionSocial !== "alta");
  const selected = selectTopCandidates(quiet, 5, (place) => {
    const assessment = getAssessment(place.id);
    return assessment ? assessment.potency + (6 - place.nivelRuido) * 10 : 0;
  });

  if (selected.length === 0) {
    return [];
  }

  return orderByNearest(selected[0], selected);
}

function buildMultiobjectiveRoute(candidates) {
  if (candidates.length === 0) {
    return [];
  }

  const maxNodes = 6;
  const remaining = [...candidates];
  const route = [];

  const baseScore = (place) => {
    const assessment = getAssessment(place.id);
    if (!assessment) {
      return -Infinity;
    }

    const potency = assessment.potency * 0.52;
    const safety = (6 - legalRiskScore(place.riesgoLegal)) * 11;
    const silence = (6 - place.nivelRuido) * 6;
    const accessibility = place.accesibilidad * 4;
    return potency + safety + silence + accessibility;
  };

  const pickByUserDistance = () => {
    if (!state.gps.lastPosition) {
      return null;
    }

    let best = null;
    let bestScore = -Infinity;

    remaining.forEach((place) => {
      const distanceKm = haversineLatLngKm(
        state.gps.lastPosition.lat,
        state.gps.lastPosition.lng,
        place.coordenadas.lat,
        place.coordenadas.lng
      );
      const score = baseScore(place) - distanceKm * 8;
      if (score > bestScore) {
        bestScore = score;
        best = place;
      }
    });

    return best;
  };

  const first = pickByUserDistance() || [...remaining].sort((a, b) => baseScore(b) - baseScore(a))[0];
  if (!first) {
    return [];
  }

  route.push(first);
  remaining.splice(
    remaining.findIndex((place) => String(place.id) === String(first.id)),
    1
  );

  while (route.length < maxNodes && remaining.length > 0) {
    const last = route[route.length - 1];
    let bestIndex = -1;
    let bestScore = -Infinity;

    remaining.forEach((place, index) => {
      const distancePenalty = haversineKm(last, place) * 12;
      const score = baseScore(place) - distancePenalty;
      if (score > bestScore) {
        bestScore = score;
        bestIndex = index;
      }
    });

    if (bestIndex < 0) {
      break;
    }

    route.push(remaining.splice(bestIndex, 1)[0]);
  }

  return route;
}

function buildForjaRoute(candidates, type) {
  const sequence = FORJA_SEQUENCES[type] || FORJA_SEQUENCES.forja_3;
  const used = new Set();
  const nodes = [];

  sequence.forEach((targetElement) => {
    const options = candidates
      .filter((place) => !used.has(String(place.id)))
      .map((place) => {
        const assessment = getAssessment(place.id);
        const score = assessment ? assessment.scores[targetElement] || 0 : 0;
        return { place, score };
      })
      .sort((a, b) => b.score - a.score);

    if (options.length > 0) {
      const chosen = options[0].place;
      used.add(String(chosen.id));
      nodes.push(chosen);
    }
  });

  return nodes;
}

function projectLatLngMeters(lat, lng, referenceLat) {
  const y = lat * 110540;
  const x = lng * (111320 * Math.cos((referenceLat * Math.PI) / 180));
  return { x, y };
}

function pointToSegmentDistanceMeters(point, start, end) {
  const referenceLat = (point.lat + start.lat + end.lat) / 3;
  const p = projectLatLngMeters(point.lat, point.lng, referenceLat);
  const a = projectLatLngMeters(start.lat, start.lng, referenceLat);
  const b = projectLatLngMeters(end.lat, end.lng, referenceLat);
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lengthSquared = dx * dx + dy * dy;

  if (lengthSquared <= Number.EPSILON) {
    return Math.hypot(p.x - a.x, p.y - a.y);
  }

  let factor = ((p.x - a.x) * dx + (p.y - a.y) * dy) / lengthSquared;
  factor = Math.max(0, Math.min(1, factor));
  const projectionX = a.x + factor * dx;
  const projectionY = a.y + factor * dy;
  return Math.hypot(p.x - projectionX, p.y - projectionY);
}

function routeDistanceMeters(point, routeNodes) {
  if (!routeNodes || routeNodes.length === 0) {
    return null;
  }

  if (routeNodes.length === 1) {
    const target = routeNodes[0].coordenadas;
    return haversineLatLngKm(point.lat, point.lng, target.lat, target.lng) * 1000;
  }

  let minDistance = Infinity;

  for (let i = 1; i < routeNodes.length; i += 1) {
    const start = routeNodes[i - 1].coordenadas;
    const end = routeNodes[i].coordenadas;
    const distance = pointToSegmentDistanceMeters(point, start, end);
    if (distance < minDistance) {
      minDistance = distance;
    }
  }

  return Number.isFinite(minDistance) ? minDistance : null;
}

function updateGpsMarkerStyle() {
  if (!state.gps.userMarker) {
    return;
  }

  let color = "#49d186";

  if (state.gps.lastPosition && !state.gps.lastPosition.inBoundary) {
    color = "#f1b95b";
  }

  if (state.gps.offRoute) {
    color = "#f05b5b";
  }

  state.gps.userMarker.setStyle({
    color,
    fillColor: color,
    fillOpacity: 0.82,
    weight: 2,
    radius: state.gps.offRoute ? 8 : 7
  });
}

function ensureGpsLayers() {
  if (!state.gps.userMarker) {
    state.gps.userMarker = L.circleMarker(DEFAULT_CENTER, {
      color: "#49d186",
      fillColor: "#49d186",
      fillOpacity: 0.82,
      radius: 7,
      weight: 2
    }).addTo(map);
  }

  if (!state.gps.trailLayer) {
    state.gps.trailLayer = L.polyline([], {
      color: "#86d1ff",
      weight: 3,
      opacity: 0.86,
      dashArray: "5 6"
    }).addTo(map);
  }
}

function notifyOffRoute(distanceMeters) {
  const now = Date.now();
  if (now - state.gps.lastAlertAt < GPS_ALERT_COOLDOWN_MS) {
    return;
  }

  state.gps.lastAlertAt = now;

  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
    navigator.vibrate([180, 120, 180]);
  }

  if (typeof window !== "undefined" && "Notification" in window && Notification.permission === "granted") {
    const message = `Desvio de ${Math.round(distanceMeters)} m. Revisa rumbo de la ruta activa.`;
    new Notification("Barcelona Satanica | Aviso de ruta", { body: message });
  }
}

function updateGpsRouteState() {
  const gps = state.gps;

  if (!gps.lastPosition || state.routeNodes.length < 2) {
    gps.offRoute = false;
    gps.offRouteDistanceM = null;
    updateGpsMarkerStyle();
    return;
  }

  const distance = routeDistanceMeters(gps.lastPosition, state.routeNodes);
  gps.offRouteDistanceM = distance;
  const isOffRoute = Number.isFinite(distance) && distance > GPS_OFF_ROUTE_THRESHOLD_M;

  if (isOffRoute && !gps.offRoute) {
    notifyOffRoute(distance);
  }

  gps.offRoute = isOffRoute;
  updateGpsMarkerStyle();
}

function handleGpsPosition(position) {
  const lat = Number(position.coords.latitude);
  const lng = Number(position.coords.longitude);
  const accuracy = Number(position.coords.accuracy || 0);

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return;
  }

  state.gps.error = null;
  state.gps.lastPosition = {
    lat,
    lng,
    accuracy: Number.isFinite(accuracy) ? accuracy : 0,
    timestamp: Number(position.timestamp || Date.now()),
    inBoundary: state.boundary ? isPointInBoundary(lat, lng, state.boundary) : true
  };

  ensureGpsLayers();
  state.gps.userMarker.setLatLng([lat, lng]);

  state.gps.trail.push([lat, lng]);
  if (state.gps.trail.length > GPS_MAX_TRAIL_POINTS) {
    state.gps.trail.shift();
  }

  state.gps.trailLayer.setLatLngs(state.gps.trail);
  state.gps.userMarker.bringToFront();
  state.gps.trailLayer.bringToFront();

  updateGpsRouteState();
  renderGpsPanel();
  renderCompassPanel();
  renderHeatmapPanel();
  renderArPanel();
}

function handleGpsError(error) {
  const mapByCode = {
    1: "Permiso denegado para geolocalizacion.",
    2: "Posicion no disponible.",
    3: "Timeout al obtener posicion."
  };

  state.gps.error = mapByCode[error && error.code] || "Error de geolocalizacion.";
  renderGpsPanel();
  renderCompassPanel();
  renderArPanel();
}

function startGpsTracking() {
  if (typeof navigator === "undefined" || !navigator.geolocation) {
    state.gps.error = "Geolocalizacion no disponible en este navegador.";
    renderGpsPanel();
    renderCompassPanel();
    return;
  }

  if (state.gps.active) {
    return;
  }

  state.gps.error = null;
  state.gps.active = true;

  if (typeof window !== "undefined" && "Notification" in window && Notification.permission === "default") {
    Notification.requestPermission().catch(() => {});
  }

  state.gps.watchId = navigator.geolocation.watchPosition(handleGpsPosition, handleGpsError, {
    enableHighAccuracy: true,
    timeout: 12000,
    maximumAge: 2500
  });

  renderGpsPanel();
  renderCompassPanel();
  renderArPanel();
}

function stopGpsTracking() {
  if (typeof navigator !== "undefined" && navigator.geolocation && state.gps.watchId !== null) {
    navigator.geolocation.clearWatch(state.gps.watchId);
  }

  state.gps.watchId = null;
  state.gps.active = false;
  renderGpsPanel();
  renderCompassPanel();
  renderArPanel();
}

function clearGpsTrail() {
  state.gps.trail = [];
  if (state.gps.trailLayer) {
    state.gps.trailLayer.setLatLngs([]);
  }
  renderGpsPanel();
  renderCompassPanel();
  renderHeatmapPanel();
  renderArPanel();
}

function extractHeadingFromOrientation(event) {
  if (!event) {
    return null;
  }

  if (Number.isFinite(event.webkitCompassHeading)) {
    state.sensor.headingSource = "webkitCompassHeading";
    return normalizeHeading(Number(event.webkitCompassHeading));
  }

  if (Number.isFinite(event.alpha)) {
    state.sensor.headingSource = "alpha";
    return normalizeHeading(360 - Number(event.alpha));
  }

  return null;
}

function handleDeviceOrientation(event) {
  if (!state.sensor.active) {
    return;
  }

  const heading = extractHeadingFromOrientation(event);
  const beta = Number(event && event.beta);
  const gamma = Number(event && event.gamma);

  if (Number.isFinite(heading)) {
    state.sensor.heading = heading;
  }

  state.sensor.tiltBeta = Number.isFinite(beta) ? beta : state.sensor.tiltBeta;
  state.sensor.tiltGamma = Number.isFinite(gamma) ? gamma : state.sensor.tiltGamma;
  state.sensor.lastUpdate = Date.now();
  state.sensor.error = null;
  recomputeSensorStability();
  scheduleSensorPanelRender();
}

function handleDeviceMotion(event) {
  if (!state.sensor.active) {
    return;
  }

  const acceleration = event && event.acceleration ? event.acceleration : null;
  const ax = acceleration ? Number(acceleration.x) : NaN;
  const ay = acceleration ? Number(acceleration.y) : NaN;
  const az = acceleration ? Number(acceleration.z) : NaN;

  if (Number.isFinite(ax) && Number.isFinite(ay) && Number.isFinite(az)) {
    state.sensor.accel = Math.sqrt(ax * ax + ay * ay + az * az);
  }

  state.sensor.lastUpdate = Date.now();
  recomputeSensorStability();
  scheduleSensorPanelRender();
}

async function requestSensorPermissions() {
  if (
    typeof DeviceOrientationEvent !== "undefined" &&
    typeof DeviceOrientationEvent.requestPermission === "function"
  ) {
    const result = await DeviceOrientationEvent.requestPermission();
    if (result !== "granted") {
      state.sensor.permission = "denied";
      return false;
    }
  }

  if (typeof DeviceMotionEvent !== "undefined" && typeof DeviceMotionEvent.requestPermission === "function") {
    const result = await DeviceMotionEvent.requestPermission();
    if (result !== "granted") {
      state.sensor.permission = "denied";
      return false;
    }
  }

  state.sensor.permission = "granted";
  return true;
}

async function startSensorMode() {
  detectSensorSupport();

  if (!state.sensor.supportOrientation && !state.sensor.supportMotion) {
    state.sensor.error = "Este dispositivo no expone APIs de orientacion/movimiento.";
    state.sensor.permission = "denied";
    renderCompassPanel();
    return;
  }

  if (!isSecureContextForSensors()) {
    state.sensor.error = "Los sensores requieren HTTPS o localhost.";
    state.sensor.permission = "required";
    renderCompassPanel();
    return;
  }

  if (state.sensor.active) {
    return;
  }

  try {
    const granted = await requestSensorPermissions();
    if (!granted) {
      state.sensor.error = "Permisos de sensores denegados.";
      renderCompassPanel();
      return;
    }

    state.sensor.active = true;
    state.sensor.error = null;

    if (typeof window !== "undefined") {
      window.addEventListener("deviceorientation", handleDeviceOrientation, true);
      window.addEventListener("devicemotion", handleDeviceMotion, true);
    }

    renderCompassPanel();
  } catch (error) {
    state.sensor.error = `No se pudieron activar sensores: ${error.message}`;
    state.sensor.permission = "denied";
    renderCompassPanel();
  }
}

function stopSensorMode() {
  if (typeof window !== "undefined") {
    window.removeEventListener("deviceorientation", handleDeviceOrientation, true);
    window.removeEventListener("devicemotion", handleDeviceMotion, true);
  }

  state.sensor.active = false;
  renderCompassPanel();
}

function toggleHeatmap() {
  state.heatmap.enabled = !state.heatmap.enabled;
  renderHeatmapPanel();
}

async function startArMode() {
  if (!ui.arOutput) {
    return;
  }

  if (!isSecureContextForSensors()) {
    state.ar.error = "AR requiere HTTPS o localhost.";
    renderArPanel();
    return;
  }

  if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== "function") {
    state.ar.error = "Camara no disponible en este navegador.";
    renderArPanel();
    return;
  }

  if (state.ar.active) {
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: { facingMode: { ideal: "environment" } }
    });

    state.ar.stream = stream;
    state.ar.active = true;
    state.ar.error = null;
    renderArPanel();
  } catch (error) {
    state.ar.error = `No se pudo iniciar camara: ${error.message}`;
    renderArPanel();
  }
}

function stopArMode() {
  if (state.ar.stream) {
    state.ar.stream.getTracks().forEach((track) => track.stop());
  }

  state.ar.stream = null;
  state.ar.active = false;
  renderArPanel();
}

function stopCeremonyTicker() {
  if (state.ceremony.timerId) {
    clearInterval(state.ceremony.timerId);
    state.ceremony.timerId = null;
  }
}

function ceremonyTick() {
  const snapshot = getCeremonySnapshot();

  if (state.ceremony.active && snapshot.remaining <= 0) {
    state.ceremony.active = false;
    state.ceremony.paused = false;
    state.ceremony.completed = true;
    state.ceremony.phase = "completada";
    stopCeremonyTicker();
  }

  renderCeremonyPanel();
}

function startCeremonyMode() {
  const duration = ui.ceremonyDuration ? Number.parseInt(ui.ceremonyDuration.value, 10) : 10;
  state.ceremony.durationMin = Number.isFinite(duration) ? duration : 10;
  state.ceremony.active = true;
  state.ceremony.paused = false;
  state.ceremony.completed = false;
  state.ceremony.startMs = Date.now();
  state.ceremony.pauseStartedMs = null;
  state.ceremony.pauseAccumMs = 0;
  state.ceremony.phase = "preparacion";

  stopCeremonyTicker();
  state.ceremony.timerId = setInterval(ceremonyTick, 1000);
  renderCeremonyPanel();
}

function pauseOrResumeCeremonyMode() {
  if (!state.ceremony.active) {
    return;
  }

  if (!state.ceremony.paused) {
    state.ceremony.paused = true;
    state.ceremony.pauseStartedMs = Date.now();
  } else {
    state.ceremony.paused = false;
    if (state.ceremony.pauseStartedMs) {
      state.ceremony.pauseAccumMs += Date.now() - state.ceremony.pauseStartedMs;
    }
    state.ceremony.pauseStartedMs = null;
  }

  renderCeremonyPanel();
}

function stopCeremonyMode() {
  stopCeremonyTicker();
  state.ceremony.active = false;
  state.ceremony.paused = false;
  state.ceremony.completed = false;
  state.ceremony.startMs = null;
  state.ceremony.pauseStartedMs = null;
  state.ceremony.pauseAccumMs = 0;
  state.ceremony.phase = "idle";
  renderCeremonyPanel();
}

function clearRoute() {
  state.routeNodes = [];
  if (state.routeLayer) {
    map.removeLayer(state.routeLayer);
    state.routeLayer = null;
  }

  ui.routeOutput.innerHTML = '<p class="ritual-empty">Sin ruta activa.</p>';
  updateGpsRouteState();
  renderGpsPanel();
  renderCompassPanel();
  renderHeatmapPanel();
  renderPredictionPanel();
  renderArPanel();
}

function drawRoute(route, mode) {
  if (state.routeLayer) {
    map.removeLayer(state.routeLayer);
  }

  if (!route || route.length === 0) {
    state.routeLayer = null;
    return;
  }

  const colors = {
    magica: "#ff6f61",
    nocturna: "#4aa8ff",
    silenciosa: "#89d7c1",
    multiobjetivo: "#b8df7f",
    forja_3: "#efb66a",
    forja_5: "#efb66a",
    forja_7: "#efb66a"
  };

  const coords = route.map((place) => [place.coordenadas.lat, place.coordenadas.lng]);
  state.routeLayer = L.polyline(coords, {
    color: colors[mode] || "#ff6f61",
    weight: 4,
    opacity: 0.85,
    dashArray: mode === "silenciosa" ? "6 8" : null
  }).addTo(map);

  map.fitBounds(L.latLngBounds(coords), {
    padding: [28, 28],
    maxZoom: 15
  });

  updateGpsRouteState();
  renderGpsPanel();
  renderCompassPanel();
  renderHeatmapPanel();
  renderArPanel();
}

function renderRouteOutput(mode, route, metrics) {
  if (!route || route.length === 0) {
    ui.routeOutput.innerHTML = '<p class="ritual-empty">No se pudo construir ruta con los filtros actuales.</p>';
    return;
  }

  const titleByMode = {
    magica: "Ruta Magicka",
    nocturna: "Ruta Nocturna Segura",
    silenciosa: "Ruta Silenciosa",
    multiobjetivo: "Ruta Multiobjetivo",
    forja_3: "Ruta de Forja (3 nodos)",
    forja_5: "Ruta de Forja (5 nodos)",
    forja_7: "Ruta de Forja (7 nodos)"
  };

  const pauseLabel = mode === "nocturna" ? "Pausas seguras" : "Pausas sugeridas";

  const nodesHtml = route
    .map((place, index) => {
      const assessment = getAssessment(place.id);
      const element = assessment ? assessment.dominantLabel : "-";
      const pause = index < route.length - 1 ? `<span class="route-pause">+${DEFAULT_PAUSE_MIN} min pausa</span>` : "";
      return `<li><strong>${index + 1}. ${escapeHtml(place.nombre)}</strong> (${escapeHtml(element)}) ${pause}</li>`;
    })
    .join("");

  ui.routeOutput.innerHTML = `
    <article class="route-card">
      <p><strong>${escapeHtml(titleByMode[mode] || "Ruta")}</strong></p>
      <p>Distancia ${metrics.distanceKm.toFixed(2)} km | Caminata ${Math.round(metrics.walkingMin)} min | ${pauseLabel} ${Math.round(
    metrics.pauseMin
  )} min | Total ${Math.round(metrics.totalMin)} min</p>
      <ol class="ritual-steps">${nodesHtml}</ol>
    </article>
  `;
}

function generateRoute() {
  const mode = ui.routeType.value;
  const candidates = getRouteCandidates();

  let route = [];

  if (mode === "magica") {
    route = buildMagicaRoute(candidates);
  } else if (mode === "nocturna") {
    route = buildNocturnaRoute(candidates);
  } else if (mode === "silenciosa") {
    route = buildSilenciosaRoute(candidates);
  } else if (mode === "multiobjetivo") {
    route = buildMultiobjectiveRoute(candidates);
  } else {
    route = buildForjaRoute(candidates, mode);
  }

  state.routeNodes = route;
  const metrics = computeRouteMetrics(route, DEFAULT_PAUSE_MIN);

  renderRouteOutput(mode, route, metrics);
  drawRoute(route, mode);
  updateGpsRouteState();
  renderGpsPanel();
  renderCompassPanel();
  renderHeatmapPanel();
  renderPredictionPanel();
  renderArPanel();
}

function compareScore(place, assessment) {
  const risk = legalRiskScore(place.riesgoLegal);
  return assessment.potency * 0.55 + place.accesibilidad * 8 - risk * 8 - place.nivelRuido * 3;
}

function renderCompare() {
  const placeA = getPlaceById(ui.compareA.value);
  const placeB = getPlaceById(ui.compareB.value);

  if (!placeA || !placeB) {
    ui.compareOutput.innerHTML = '<p class="ritual-empty">Selecciona dos lugares para comparar.</p>';
    return;
  }

  const a = getAssessment(placeA.id);
  const b = getAssessment(placeB.id);

  if (!a || !b) {
    ui.compareOutput.innerHTML = '<p class="ritual-empty">No hay metricas para comparar.</p>';
    return;
  }

  const scoreA = compareScore(placeA, a);
  const scoreB = compareScore(placeB, b);
  const winner = scoreA >= scoreB ? placeA.nombre : placeB.nombre;

  ui.compareOutput.innerHTML = `
    <article class="compare-card">
      <p><strong>Comparativa ritual</strong></p>
      <table class="compare-table">
        <thead>
          <tr><th>Metrica</th><th>${escapeHtml(placeA.nombre)}</th><th>${escapeHtml(placeB.nombre)}</th></tr>
        </thead>
        <tbody>
          <tr><td>Potencia</td><td>${a.potency}</td><td>${b.potency}</td></tr>
          <tr><td>Riesgo legal</td><td>${escapeHtml(placeA.riesgoLegal)}</td><td>${escapeHtml(placeB.riesgoLegal)}</td></tr>
          <tr><td>Ruido</td><td>${placeA.nivelRuido}/5</td><td>${placeB.nivelRuido}/5</td></tr>
          <tr><td>Accesibilidad</td><td>${placeA.accesibilidad}/5</td><td>${placeB.accesibilidad}/5</td></tr>
          <tr><td>Exposicion</td><td>${escapeHtml(placeA.exposicionSocial)}</td><td>${escapeHtml(placeB.exposicionSocial)}</td></tr>
        </tbody>
      </table>
      <p><strong>Mejor ajuste para ${escapeHtml(INTENTION_LABELS[state.intention])}:</strong> ${escapeHtml(winner)}</p>
    </article>
  `;
}

function bindUiEvents() {
  ui.list.addEventListener("click", (event) => {
    const target = event.target.closest("[data-place-id]");
    if (!target) {
      return;
    }

    focusPlace(target.getAttribute("data-place-id"));
  });

  [ui.search, ui.verification, ui.category, ui.element].forEach((element) => {
    element.addEventListener("input", applyFilters);
    element.addEventListener("change", applyFilters);
  });

  ui.intention.addEventListener("change", () => {
    state.intention = ui.intention.value;
    applyFilters();
  });

  ui.buildRouteBtn.addEventListener("click", generateRoute);
  ui.clearRouteBtn.addEventListener("click", clearRoute);

  if (ui.gpsStartBtn) {
    ui.gpsStartBtn.addEventListener("click", startGpsTracking);
  }

  if (ui.gpsStopBtn) {
    ui.gpsStopBtn.addEventListener("click", stopGpsTracking);
  }

  if (ui.gpsClearBtn) {
    ui.gpsClearBtn.addEventListener("click", clearGpsTrail);
  }

  if (ui.heatmapToggleBtn) {
    ui.heatmapToggleBtn.addEventListener("click", toggleHeatmap);
  }

  if (ui.sensorStartBtn) {
    ui.sensorStartBtn.addEventListener("click", () => {
      startSensorMode();
    });
  }

  if (ui.sensorStopBtn) {
    ui.sensorStopBtn.addEventListener("click", stopSensorMode);
  }

  if (ui.arStartBtn) {
    ui.arStartBtn.addEventListener("click", () => {
      startArMode();
    });
  }

  if (ui.arStopBtn) {
    ui.arStopBtn.addEventListener("click", stopArMode);
  }

  if (ui.arTargetSelect) {
    ui.arTargetSelect.addEventListener("change", renderArPanel);
  }

  if (ui.ceremonyStartBtn) {
    ui.ceremonyStartBtn.addEventListener("click", startCeremonyMode);
  }

  if (ui.ceremonyPauseBtn) {
    ui.ceremonyPauseBtn.addEventListener("click", pauseOrResumeCeremonyMode);
  }

  if (ui.ceremonyStopBtn) {
    ui.ceremonyStopBtn.addEventListener("click", stopCeremonyMode);
  }

  if (typeof window !== "undefined") {
    window.addEventListener("pagehide", () => {
      stopSensorMode();
      stopArMode();
      stopCeremonyMode();
    });
  }

  ui.compareBtn.addEventListener("click", renderCompare);
  ui.compareA.addEventListener("change", renderCompare);
  ui.compareB.addEventListener("change", renderCompare);
}

async function fetchDataset() {
  const response = await fetch(DATA_URL, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`No se pudo cargar ${DATA_URL} (HTTP ${response.status})`);
  }

  return response.json();
}

async function fetchBoundary() {
  const response = await fetch(BOUNDARY_URL, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`No se pudo cargar ${BOUNDARY_URL} (HTTP ${response.status})`);
  }

  return response.json();
}

function createMarkers() {
  state.places.forEach((place) => {
    const marker = L.marker(
      [place.coordenadas.lat, place.coordenadas.lng],
      markerOptionsFromIcon(state.markerOptions.icon)
    ).addTo(map);

    marker.bindPopup(createPopupContent(place));
    marker.on("click", () => {
      state.activeId = place.id;
      renderList();
      renderRitualInspector(place);
      renderCompassPanel();
      renderHeatmapPanel();
      renderPredictionPanel();
      renderArPanel();
    });

    state.markers.set(String(place.id), marker);
  });
}

function fitBoundsToVisible() {
  if (state.filtered.length === 0) {
    return;
  }

  const bounds = L.latLngBounds(state.filtered.map((place) => [place.coordenadas.lat, place.coordenadas.lng]));
  map.fitBounds(bounds, {
    padding: [28, 28],
    maxZoom: 14
  });
}

function scheduleContextRefresh() {
  setInterval(async () => {
    state.now = new Date();

    try {
      await refreshPlanetaryContext(state.now);
    } catch (error) {
      console.warn("No se pudo refrescar horas planetarias:", error.message);
    }

    if (!state.astronomy || state.astronomy.source === "Fallback local") {
      state.moon = getMoonData(state.now);
      if (state.astronomy) {
        state.astronomy.moon = state.moon;
      }
    }
    applyFilters();
  }, 60 * 1000);

  setInterval(async () => {
    try {
      state.weather = await fetchWeather();
      state.weatherGuard = getWeatherGuard(state.weather);
      applyFilters();
    } catch (error) {
      console.warn("No se pudo refrescar meteo:", error.message);
    }
  }, 15 * 60 * 1000);

  setInterval(async () => {
    try {
      await refreshAstronomyContext(new Date());
      applyFilters();
    } catch (error) {
      console.warn("No se pudo refrescar astronomia:", error.message);
    }
  }, ASTRONOMY_REFRESH_MS);
}

async function init() {
  try {
    setStatus("Cargando dataset...");
    mountBasemapProvider(0, "init");

    const now = new Date();

    const [dataset, icon, boundary, weather, astronomy, planetary] = await Promise.all([
      fetchDataset(),
      loadMarkerIcon(),
      fetchBoundary(),
      fetchWeather().catch(() => null),
      fetchAstronomyContext(now).catch(() => null),
      fetchPlanetaryContext(now).catch(() => null)
    ]);

    state.markerOptions.icon = icon;
    state.meta = dataset.meta || null;
    state.boundary = boundary;
    state.now = now;
    state.weather = weather;
    state.weatherGuard = getWeatherGuard(weather);

    if (astronomy) {
      state.astronomy = astronomy;
      state.moon = astronomy.moon;
    } else {
      state.moon = getMoonData(state.now);
      state.astronomy = {
        source: "Fallback local",
        moon: state.moon,
        planets: [],
        alignments: [],
        nearestPair: null,
        errors: ["No se pudo conectar con APIs astronomicas en el arranque."],
        fetchedAt: new Date().toISOString()
      };
    }

    state.planetary = planetary;

    if (!dataset || !Array.isArray(dataset.lugares)) {
      throw new Error("Estructura de datos invalida: falta el array lugares.");
    }

    const validPlaces = dataset.lugares.filter(validatePlace).map(enrichPlace);
    const invalidCount = dataset.lugares.length - validPlaces.length;

    if (validPlaces.length === 0) {
      throw new Error("No hay lugares validos en el dataset.");
    }

    const geofencedPlaces = validPlaces.filter((place) =>
      isPointInBoundary(place.coordenadas.lat, place.coordenadas.lng, state.boundary)
    );

    state.geofenceRemoved = validPlaces.length - geofencedPlaces.length;
    state.places = geofencedPlaces;

    if (invalidCount > 0) {
      console.warn(`Se omitieron ${invalidCount} lugares por no cumplir el esquema.`);
    }

    if (state.geofenceRemoved > 0) {
      console.warn(`Geofencing estricto: ${state.geofenceRemoved} lugares fuera del municipio de Barcelona.`);
    }

    detectSensorSupport();
    state.sensor.permission = "unknown";

    renderCategoryOptions(state.places);
    renderCompareOptions(state.places);
    renderArTargetOptions(state.places);
    createMarkers();
    bindUiEvents();
    applyFilters();
    fitBoundsToVisible();
    clearRoute();
    scheduleContextRefresh();
  } catch (error) {
    console.error(error);
    setStatus("Error de carga");
    renderEmptyState(`Error: ${error.message}`);
    ui.contextPanel.innerHTML = `<p class="ritual-empty">Error de contexto: ${escapeHtml(error.message)}</p>`;
    if (ui.astroOutput) {
      ui.astroOutput.innerHTML = `<p class="ritual-empty">Error astronomico: ${escapeHtml(error.message)}</p>`;
    }
    if (ui.gpsOutput) {
      ui.gpsOutput.innerHTML = `<p class="ritual-empty">GPS no inicializado: ${escapeHtml(error.message)}</p>`;
    }
    if (ui.compassOutput) {
      ui.compassOutput.innerHTML = `<p class="ritual-empty">Brujula no inicializada: ${escapeHtml(error.message)}</p>`;
    }
    if (ui.planetaryOutput) {
      ui.planetaryOutput.innerHTML = `<p class="ritual-empty">Horas planetarias no inicializadas: ${escapeHtml(
        error.message
      )}</p>`;
    }
    if (ui.predictionOutput) {
      ui.predictionOutput.innerHTML = `<p class="ritual-empty">Prediccion no disponible: ${escapeHtml(error.message)}</p>`;
    }
    if (ui.heatmapOutput) {
      ui.heatmapOutput.innerHTML = `<p class="ritual-empty">Heatmap no inicializado: ${escapeHtml(error.message)}</p>`;
    }
    if (ui.arOutput) {
      ui.arOutput.innerHTML = `<p class="ritual-empty">AR no inicializado: ${escapeHtml(error.message)}</p>`;
    }
    if (ui.ceremonyOutput) {
      ui.ceremonyOutput.innerHTML = `<p class="ritual-empty">Ceremonia no inicializada: ${escapeHtml(error.message)}</p>`;
    }
    renderRitualInspector(null);
  }
}

init();
