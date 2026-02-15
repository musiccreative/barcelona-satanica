import fs from "node:fs";
import path from "node:path";

const dataPath = path.resolve("data/lugares.json");

const requiredKeys = [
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

function isHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch (_error) {
    return false;
  }
}

function validateSource(source) {
  if (!source || typeof source !== "object") {
    return "fuente no es objeto";
  }

  if (typeof source.titulo !== "string" || source.titulo.trim().length < 3) {
    return "fuente.titulo invalido";
  }

  if (typeof source.tipo !== "string" || source.tipo.trim().length < 2) {
    return "fuente.tipo invalido";
  }

  if (typeof source.url !== "string" || !isHttpUrl(source.url)) {
    return "fuente.url invalida";
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(source.fecha_consulta || ""))) {
    return "fuente.fecha_consulta invalida";
  }

  return null;
}

function validatePlace(place) {
  if (!place || typeof place !== "object") {
    return ["lugar no es objeto"];
  }

  const errors = [];

  for (const key of requiredKeys) {
    if (!(key in place)) {
      errors.push(`falta ${key}`);
    }
  }

  if (typeof place.coordenadas?.lat !== "number" || typeof place.coordenadas?.lng !== "number") {
    errors.push("coordenadas invalidas");
  }

  if (!Array.isArray(place.fuentes) || place.fuentes.length === 0) {
    errors.push("fuentes vacias");
  } else {
    place.fuentes.forEach((source, index) => {
      const sourceError = validateSource(source);
      if (sourceError) {
        errors.push(`fuentes[${index}] ${sourceError}`);
      }
    });
  }

  return errors;
}

function main() {
  const raw = fs.readFileSync(dataPath, "utf8");
  const dataset = JSON.parse(raw);

  if (!Array.isArray(dataset?.lugares)) {
    console.error("ERROR: data.lugares debe ser un array");
    process.exit(1);
  }

  const placeIds = new Set();
  let errorCount = 0;

  dataset.lugares.forEach((place, index) => {
    const errors = validatePlace(place);

    if (placeIds.has(place.id)) {
      errors.push("id duplicado");
    }
    placeIds.add(place.id);

    if (errors.length > 0) {
      errorCount += errors.length;
      errors.forEach((error) => {
        console.error(`ERROR lugar[${index}] (${place.id || "sin-id"}): ${error}`);
      });
    }
  });

  if (errorCount > 0) {
    process.exit(1);
  }

  console.log(`OK: ${dataset.lugares.length} lugares validados en ${dataPath}`);
}

main();
