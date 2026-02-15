import fs from "node:fs/promises";
import path from "node:path";

const OUTPUT_PATH = path.resolve("data/lugares.json");
const TODAY = "2026-02-14";
const TARGET_COUNT = 55;

const SPARQL_QUERY = `
SELECT ?item ?itemLabel ?coord ?article ?instanceLabel WHERE {
  ?item wdt:P131 wd:Q1492;
        wdt:P625 ?coord;
        wdt:P31 ?instance.
  OPTIONAL {
    ?article schema:about ?item;
             schema:isPartOf <https://es.wikipedia.org/>.
  }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "es,en". }
  VALUES ?instance {
    wd:Q16970
    wd:Q44539
    wd:Q34627
    wd:Q41176
    wd:Q4989906
    wd:Q3367333
    wd:Q750257
    wd:Q46831
    wd:Q23413
    wd:Q39614
    wd:Q570116
    wd:Q24354
    wd:Q811979
    wd:Q33506
    wd:Q174782
    wd:Q13226383
    wd:Q294422
    wd:Q16560
    wd:Q4022
  }
}
LIMIT 300
`;

function parsePointWkt(pointWkt) {
  const match = /^Point\(([-\d.]+) ([-\d.]+)\)$/.exec(pointWkt || "");
  if (!match) {
    return null;
  }

  return {
    lng: Number.parseFloat(match[1]),
    lat: Number.parseFloat(match[2])
  };
}

function normalizeText(text) {
  return String(text)
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function inferCategory(name, instanceLabel) {
  const haystack = `${name} ${instanceLabel}`.toLowerCase();

  if (/cementerio|funebr/.test(haystack)) {
    return "memoria_funeraria";
  }
  if (/iglesia|catedral|basilica|templo|santuario|monasterio|capilla|parroquia/.test(haystack)) {
    return "arquitectura_religiosa";
  }
  if (/plaza|plazuela/.test(haystack)) {
    return "plaza_historica";
  }
  if (/museo|biblioteca|archivo|observatorio|gabinete/.test(haystack)) {
    return "patrimonio_cultural";
  }
  if (/castillo|palacio|torre|casa|edificio|campo/.test(haystack)) {
    return "arquitectura_historica";
  }
  if (/monumento|homenaje/.test(haystack)) {
    return "monumento_simbolico";
  }
  if (/teatro|sala/.test(haystack)) {
    return "patrimonio_escenico";
  }

  return "patrimonio_urbano";
}

function buildResumen(name, instanceLabel) {
  const kind = instanceLabel ? instanceLabel.toLowerCase() : "lugar";
  return `${name} es un ${kind} de Barcelona con geolocalizacion y documentacion publica verificable.`;
}

function buildLectura(category) {
  switch (category) {
    case "memoria_funeraria":
      return "Se interpreta como nodo de memoria, duelo y continuidad simbolica en la ciudad.";
    case "arquitectura_religiosa":
      return "Su iconografia y uso historico del espacio sagrado permiten una lectura simbolica ritual.";
    case "plaza_historica":
      return "Funciona como punto liminal entre trazado urbano, memoria colectiva y ritualidad civica.";
    case "patrimonio_cultural":
      return "Concentra capas de conocimiento y representa un punto de transmision de imaginarios simbolicos.";
    case "arquitectura_historica":
      return "Su geometria y estratos historicos favorecen una lectura esoterica vinculada al poder y la forma.";
    case "monumento_simbolico":
      return "Opera como marcador de significados colectivos y simbolos de larga duracion.";
    case "patrimonio_escenico":
      return "El espacio escenico se puede leer como dispositivo ritual de representacion y transformacion.";
    default:
      return "Se considera un punto de convergencia simbolica dentro del paisaje historico de Barcelona.";
  }
}

function buildSources({ name, articleUrl, itemUrl, lat, lng }) {
  const mapUrl = `https://www.openstreetmap.org/?mlat=${lat.toFixed(6)}&mlon=${lng.toFixed(6)}#map=17/${lat.toFixed(6)}/${lng.toFixed(6)}`;

  return [
    {
      tipo: "wikipedia",
      titulo: `Wikipedia - ${name}`,
      url: articleUrl,
      fecha_consulta: TODAY
    },
    {
      tipo: "wikidata",
      titulo: `Wikidata - ${name}`,
      url: itemUrl,
      fecha_consulta: TODAY
    },
    {
      tipo: "geodato",
      titulo: `OpenStreetMap - ${name}`,
      url: mapUrl,
      fecha_consulta: TODAY
    }
  ];
}

function isInBarcelonaBounds(lat, lng) {
  return lat >= 41.3 && lat <= 41.47 && lng >= 2.05 && lng <= 2.23;
}

async function fetchBindings() {
  const url = new URL("https://query.wikidata.org/sparql");
  url.searchParams.set("format", "json");
  url.searchParams.set("query", SPARQL_QUERY);

  const response = await fetch(url, {
    headers: {
      accept: "application/sparql-results+json",
      "user-agent": "barcelona-satanica-bot/1.0"
    }
  });

  if (!response.ok) {
    throw new Error(`Wikidata query failed: HTTP ${response.status}`);
  }

  const data = await response.json();
  return data?.results?.bindings || [];
}

function bindingsToPlaces(bindings) {
  const seen = new Set();
  const places = [];

  for (const binding of bindings) {
    const name = binding.itemLabel?.value;
    const instanceLabel = binding.instanceLabel?.value || "lugar";
    const coord = parsePointWkt(binding.coord?.value);
    const articleUrl = binding.article?.value;
    const itemUrl = String(binding.item?.value || "")
      .trim()
      .replace(/^http:\/\/www\.wikidata\.org\/entity\//, "https://www.wikidata.org/entity/");

    if (!name || !coord || !articleUrl || !itemUrl) {
      continue;
    }

    if (!isInBarcelonaBounds(coord.lat, coord.lng)) {
      continue;
    }

    const normalizedName = normalizeText(name);
    if (!normalizedName || seen.has(normalizedName)) {
      continue;
    }

    seen.add(normalizedName);

    const categoria = inferCategory(name, instanceLabel);

    places.push({
      nombre: name,
      coordenadas: {
        lat: Number(coord.lat.toFixed(7)),
        lng: Number(coord.lng.toFixed(7))
      },
      zona: "Barcelona",
      categoria,
      resumen: buildResumen(name, instanceLabel),
      lectura_esoterica: buildLectura(categoria),
      nivel_verificacion: "media",
      fuentes: buildSources({
        name,
        articleUrl,
        itemUrl,
        lat: coord.lat,
        lng: coord.lng
      })
    });
  }

  places.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));

  return places.slice(0, TARGET_COUNT).map((place, index) => ({
    id: `BCN-${String(index + 1).padStart(3, "0")}`,
    ...place
  }));
}

async function main() {
  const bindings = await fetchBindings();
  const lugares = bindingsToPlaces(bindings);

  if (lugares.length < TARGET_COUNT) {
    throw new Error(`Solo se pudieron generar ${lugares.length} lugares validos.`);
  }

  const dataset = {
    meta: {
      version: "3.0.0",
      actualizado: TODAY,
      criterio_verificacion:
        "Cada lugar incluye coordenadas dentro de Barcelona y tres fuentes verificables (Wikipedia, Wikidata y geodato).",
      licencia: "Fuentes externas enlazadas; revisa terminos de cada proveedor."
    },
    lugares
  };

  await fs.writeFile(OUTPUT_PATH, `${JSON.stringify(dataset, null, 2)}\n`, "utf8");
  console.log(`OK: generado ${lugares.length} lugares en ${OUTPUT_PATH}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
