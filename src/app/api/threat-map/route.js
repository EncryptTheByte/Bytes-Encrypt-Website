import { readFile } from "node:fs/promises";
import path from "node:path";
import { connection } from "next/server";

const REMOTE_THREAT_MAP_URL =
  "https://raw.githubusercontent.com/EncryptTheByte/Bytes-Encrypt-Website/threat-map-data/public/threat-map.svg";

const SVG_HEADERS = {
  "Content-Type": "image/svg+xml; charset=utf-8",
  "Cache-Control": "public, max-age=300, s-maxage=1800, stale-while-revalidate=3600",
};

const SVG_WIDTH = 2000;
const SVG_HEIGHT = 1280;
const CACHE_TTL_MS = 5 * 60 * 1000;
const IPS_PER_CONTINENT = 10;

const CONTINENT_TARGETS = {
  "North America": [41.8781, -87.6298],
  Europe: [50.1109, 8.6821],
  Asia: [22.3193, 114.1694],
  "South America": [-23.5505, -46.6333],
  Africa: [6.5244, 3.3792],
  Oceania: [-33.8688, 151.2093],
};

const COUNTRY_TO_CONTINENT = {
  US: "North America", CA: "North America", MX: "North America", GL: "North America",
  GT: "North America", CR: "North America", PA: "North America",
  AR: "South America", BR: "South America", BO: "South America", CL: "South America",
  CO: "South America", EC: "South America", PY: "South America", PE: "South America",
  UY: "South America", VE: "South America",
  AL: "Europe", AD: "Europe", AM: "Europe", AT: "Europe", BY: "Europe",
  BE: "Europe", BA: "Europe", BG: "Europe", CH: "Europe", CY: "Europe",
  CZ: "Europe", DE: "Europe", DK: "Europe", EE: "Europe", ES: "Europe",
  FI: "Europe", FR: "Europe", GB: "Europe", GE: "Europe", GR: "Europe",
  HR: "Europe", HU: "Europe", IE: "Europe", IS: "Europe", IT: "Europe",
  LT: "Europe", LU: "Europe", LV: "Europe", MC: "Europe", MK: "Europe",
  MT: "Europe", NO: "Europe", NL: "Europe", PL: "Europe", PT: "Europe",
  RO: "Europe", RS: "Europe", RU: "Europe", SE: "Europe", SI: "Europe",
  SK: "Europe", SM: "Europe", UA: "Europe", VA: "Europe",
  CN: "Asia", HK: "Asia", IN: "Asia", ID: "Asia", IR: "Asia",
  IQ: "Asia", JP: "Asia", KG: "Asia", KH: "Asia", KP: "Asia",
  KR: "Asia", KZ: "Asia", LA: "Asia", LK: "Asia", MM: "Asia",
  MN: "Asia", MY: "Asia", NP: "Asia", PH: "Asia", PK: "Asia",
  SA: "Asia", SG: "Asia", TH: "Asia", TJ: "Asia", TM: "Asia",
  TR: "Asia", TW: "Asia", UZ: "Asia", VN: "Asia", AE: "Asia",
  IL: "Asia", QA: "Asia", OM: "Asia",
  AU: "Oceania", NZ: "Oceania", FJ: "Oceania", PG: "Oceania",
  DZ: "Africa", AO: "Africa", BW: "Africa", BI: "Africa", CM: "Africa",
  CF: "Africa", TD: "Africa", CG: "Africa", CD: "Africa", DJ: "Africa",
  EG: "Africa", GQ: "Africa", ET: "Africa", GA: "Africa", GM: "Africa",
  GH: "Africa", GN: "Africa", KE: "Africa", LS: "Africa", LR: "Africa",
  LY: "Africa", MG: "Africa", MW: "Africa", ML: "Africa", MR: "Africa",
  MA: "Africa", MZ: "Africa", NA: "Africa", NE: "Africa", NG: "Africa",
  RW: "Africa", SN: "Africa", SL: "Africa", SO: "Africa", ZA: "Africa",
  SS: "Africa", SD: "Africa", TZ: "Africa", TG: "Africa", TN: "Africa",
  UG: "Africa", ZM: "Africa", ZW: "Africa",
};

const MARKER_COLORS = ["#00D26A", "#EC4899", "#06B6D4", "#F59E0B", "#F97316", "#0B4FF0"];
const THEME_ROW_COLORS = ["#0B4FF0", "#0284C7", "#4338CA", "#059669", "#D97706", "#0891B2"];

let cachedSvg = null;
let cachedAt = 0;

function escapeXml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function latlonToSvg(lat, lon) {
  const x = Math.max(40, Math.min(SVG_WIDTH - 40, (lon + 180) * (SVG_WIDTH / 360)));
  const y = Math.max(40, Math.min(SVG_HEIGHT - 40, (90 - lat) * (SVG_HEIGHT / 180)));
  return [Number(x.toFixed(2)), Number(y.toFixed(2))];
}

function renderLiveThreatSvg(baseSvg, threatsByContinent, updatedIso) {
  let svg = baseSvg
    .replace(
      /<svg\s+xmlns="http:\/\/www\.w3\.org\/2000\/svg"/,
      '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"'
    )
    .replaceAll("rgb(0, 0, 0)", "#E4EDFC")
    .replaceAll("rgb(0, 163, 41)", "#94B0E3")
    .replace(
      /<path id="outline"([^>]*)>/,
      '<path id="outline" fill="#E4EDFC" stroke="#B8CDF0" stroke-width="1.2"$1>'
    );

  const defsAndBg = `
    <defs>
      <filter id="be-marker-glow" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="4" result="blur"/>
        <feMerge>
          <feMergeNode in="blur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
      <linearGradient id="be-bg-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="100%" stop-color="#F4F8FF"/>
      </linearGradient>
    </defs>
    <style>
      #outline { fill: #E4EDFC !important; fill-rule: evenodd !important; stroke: #B8CDF0 !important; stroke-width: 1.2px !important; }
      #boundaries { fill: none !important; stroke: #94B0E3 !important; stroke-width: 1.4px !important; stroke-opacity: 0.9 !important; }
    </style>
    <rect x="0" y="0" width="${SVG_WIDTH}" height="${SVG_HEIGHT}" fill="url(#be-bg-grad)"/>
  `;

  svg = svg.replace(/(<svg[^>]*>)/, `$1\n${defsAndBg}`);

  const allThreats = Object.values(threatsByContinent).flat();
  const countries = Array.from(
    new Set(allThreats.map((t) => t.country).filter((c) => c && c !== "Unknown"))
  ).sort();

  let injection = `
    <g transform="translate(36, 54)">
      <text x="0" y="0" fill="#0B4FF0" font-family="Inter, Plus Jakarta Sans, sans-serif" font-size="52" font-weight="900" letter-spacing="1.2">LIVE THREAT MAP</text>
      <text x="0" y="44" fill="#081C44" font-family="Inter, Plus Jakarta Sans, sans-serif" font-size="31" font-weight="700">Last updated: <tspan fill="#0284C7">${escapeXml(updatedIso.slice(0, 19).replace("T", " "))} UTC</tspan></text>
      <text x="0" y="92" fill="#081C44" font-family="Inter, Plus Jakarta Sans, sans-serif" font-size="34" font-weight="800">Threat Origins:</text>
  `;

  if (countries.length === 1) {
    injection += `<text x="0" y="134" fill="#DC2626" font-family="Inter, Plus Jakarta Sans, sans-serif" font-size="30" font-weight="800">${escapeXml(countries[0])}</text>`;
  } else if (countries.length > 1) {
    const num = countries.length;
    const totalDur = (num * 2.4).toFixed(2);
    countries.forEach((countryName, idx) => {
      const t0 = idx / num;
      const tIn = (idx + 0.15) / num;
      const tOut = (idx + 0.85) / num;
      const t1 = (idx + 1) / num;
      const vals =
        idx === 0 ? "0;1;1;0;0" : idx === num - 1 ? "0;0;1;1;0" : "0;0;1;1;0;0";
      const kts =
        idx === 0
          ? `0;${tIn.toFixed(5)};${tOut.toFixed(5)};${t1.toFixed(5)};1`
          : idx === num - 1
          ? `0;${t0.toFixed(5)};${tIn.toFixed(5)};${tOut.toFixed(5)};1`
          : `0;${t0.toFixed(5)};${tIn.toFixed(5)};${tOut.toFixed(5)};${t1.toFixed(5)};1`;

      injection += `<text x="0" y="134" fill="#DC2626" font-family="Inter, Plus Jakarta Sans, sans-serif" font-size="30" font-weight="800" opacity="0">${escapeXml(countryName)}<animate attributeName="opacity" values="${vals}" keyTimes="${kts}" dur="${totalDur}s" repeatCount="indefinite"/></text>`;
    });
  }
  injection += "</g>";

  if (allThreats.length > 0) {
    const listX = SVG_WIDTH - 708;
    const listY = 14;
    const listW = 680;
    const listH = 360;
    const itemHeight = 36;
    const sortedThreats = [...allThreats].sort((a, b) => a.ip.localeCompare(b.ip));
    const totalScrollHeight = sortedThreats.length * itemHeight;
    const animationDuration = Math.max(12, sortedThreats.length * 1.4);

    injection += `
      <defs>
        <clipPath id="be-recent-clip">
          <rect x="${listX + 20}" y="${listY + 56}" width="${listW - 40}" height="${listH - 68}" rx="6"/>
        </clipPath>
      </defs>
      <rect x="${listX}" y="${listY}" width="${listW}" height="${listH}" rx="16" fill="#FFFFFF" fill-opacity="0.96" stroke="#CBD5E1" stroke-width="2"/>
      <circle cx="${listX + 30}" cy="${listY + 27}" r="6.5" fill="#DC2626"/>
      <text x="${listX + 48}" y="${listY + 36}" fill="#0B4FF0" font-family="Inter, Plus Jakarta Sans, sans-serif" font-size="30" font-weight="900" letter-spacing="0.9">RECENT THREATS</text>
      <line x1="${listX + 20}" y1="${listY + 50}" x2="${listX + listW - 20}" y2="${listY + 50}" stroke="#E2E8F0" stroke-width="1.5"/>
      <g clip-path="url(#be-recent-clip)"><g>
    `;

    const doubled = [...sortedThreats, ...sortedThreats];
    doubled.forEach((t, i) => {
      const hostLabel = t.port && t.port !== "N/A" ? `${t.ip}:${t.port}` : t.ip;
      const cve = t.cve || "Exposed Service";
      const cveColor = THEME_ROW_COLORS[i % THEME_ROW_COLORS.length];
      const textY = listY + 82 + i * itemHeight;
      injection += `<text x="${listX + 22}" y="${textY}" font-family="Inter, Plus Jakarta Sans, sans-serif" font-size="23" font-weight="700"><tspan fill="#081C44">${escapeXml(hostLabel)}</tspan><tspan fill="#64748B"> - </tspan><tspan fill="${cveColor}">${escapeXml(cve)}</tspan><tspan fill="#64748B"> - </tspan><tspan fill="#DC2626">${escapeXml(t.country)}</tspan></text>`;
    });

    injection += `<animateTransform attributeName="transform" type="translate" from="0 0" to="0 -${totalScrollHeight}" dur="${animationDuration}s" repeatCount="indefinite"/></g></g>`;
  }

  const continentNames = Object.keys(CONTINENT_TARGETS);
  let pathCounter = 0;

  for (const [continent, items] of Object.entries(threatsByContinent)) {
    for (const item of items) {
      const others = continentNames.filter((c) => c !== continent);
      const targetContinent =
        others.length > 0 && pathCounter % 2 === 0
          ? others[pathCounter % others.length]
          : continent;
      const [targetLat, targetLon] = CONTINENT_TARGETS[targetContinent];
      const [targetX, targetY] = latlonToSvg(targetLat, targetLon);
      const [sourceX, sourceY] = latlonToSvg(item.lat, item.lon);
      const color = MARKER_COLORS[pathCounter % MARKER_COLORS.length];

      const factor = 0.22 + (pathCounter % 5) * 0.04;
      const ctrlX = Number(((sourceX + targetX) / 2 + (targetY - sourceY) * factor).toFixed(2));
      const ctrlY = Number(((sourceY + targetY) / 2 - (targetX - sourceX) * factor).toFixed(2));
      const pathData = `M${sourceX},${sourceY} Q${ctrlX},${ctrlY} ${targetX},${targetY}`;
      const pathId = `be-path-${pathCounter}`;

      injection += `
        <path d="${pathData}" stroke="${color}" stroke-opacity="0.22" stroke-width="1.5" fill="none"/>
        <path id="${pathId}" d="${pathData}" stroke="none" fill="none"/>
        <circle cx="${sourceX}" cy="${sourceY}" r="11" fill="${color}" fill-opacity="0.22">
          <animate attributeName="opacity" values="0.9;0.35;0.9" dur="3.2s" repeatCount="indefinite"/>
        </circle>
        <circle cx="${sourceX}" cy="${sourceY}" r="5.5" fill="${color}" stroke="#FFFFFF" stroke-width="1.6"/>
      `;

      if (pathCounter < 18) {
        const delay = ((pathCounter * 0.21) % 3.4).toFixed(2);
        const duration = (3.4 + (pathCounter % 4) * 0.4).toFixed(2);
        [0, 1].forEach((pIdx) => {
          const r = pIdx === 0 ? 4.8 : 3.2;
          const opacity = pIdx === 0 ? 0.95 : 0.55;
          const pDelay = (Number(delay) + pIdx * 0.08).toFixed(2);
          injection += `<circle r="${r}" fill="${color}" opacity="${opacity}"><animateMotion dur="${duration}s" repeatCount="indefinite" begin="${pDelay}s" calcMode="spline" keyTimes="0;1" keySplines="0.4 0 0.2 1"><mpath xlink:href="#${pathId}"/></animateMotion></circle>`;
        });
      }

      pathCounter += 1;
    }
  }

  return svg.replace("</svg>", `${injection}\n</svg>`);
}

async function fetchLiveShodanSvg() {
  const apiKey = process.env.SHODAN_API_KEY?.trim();
  if (!apiKey) return null;

  if (cachedSvg && Date.now() - cachedAt < CACHE_TTL_MS) {
    return cachedSvg;
  }

  const shodanUrl = `https://api.shodan.io/shodan/host/search?key=${encodeURIComponent(
    apiKey
  )}&query=${encodeURIComponent("has_vuln:true")}`;

  const res = await fetch(shodanUrl, {
    cache: "no-store",
    signal: AbortSignal.timeout(9000),
  });

  if (!res.ok) {
    console.warn(`Shodan API returned status ${res.status}`);
    return null;
  }

  const payload = await res.json();
  const matches = Array.isArray(payload?.matches) ? payload.matches : [];
  if (matches.length === 0) return null;

  const threatsByContinent = Object.fromEntries(
    Object.keys(CONTINENT_TARGETS).map((k) => [k, []])
  );

  for (const match of matches) {
    const loc = match?.location || {};
    const continent = COUNTRY_TO_CONTINENT[loc.country_code];
    if (!continent || threatsByContinent[continent].length >= IPS_PER_CONTINENT) {
      continue;
    }

    const ip = match.ip_str;
    const lat = Number(loc.latitude);
    const lon = Number(loc.longitude);
    if (!ip || Number.isNaN(lat) || Number.isNaN(lon)) continue;
    if (threatsByContinent[continent].some((d) => d.ip === ip)) continue;

    const vulns = match.vulns ? Object.keys(match.vulns) : [];
    threatsByContinent[continent].push({
      ip,
      port: match.port ?? "N/A",
      cve: vulns[0] || "Exposed Service",
      country: loc.country_name || "Unknown",
      lat,
      lon,
    });
  }

  const totalCount = Object.values(threatsByContinent).reduce(
    (sum, list) => sum + list.length,
    0
  );
  if (totalCount === 0) return null;

  let baseSvg;
  try {
    baseSvg = await readFile(path.join(process.cwd(), "public", "map-base.svg"), "utf8");
  } catch {
    baseSvg = await readFile(path.join(process.cwd(), "scripts", "threat-map", "map.svg"), "utf8");
  }

  const updatedIso = new Date().toISOString();
  const rendered = renderLiveThreatSvg(baseSvg, threatsByContinent, updatedIso);

  cachedSvg = rendered;
  cachedAt = Date.now();
  return rendered;
}

/**
 * Serves live Shodan threat-map telemetry when SHODAN_API_KEY is configured,
 * falling back to the remote threat-map branch or bundled `public/threat-map.svg`.
 */
export async function GET() {
  await connection();
  try {
    const liveSvg = await fetchLiveShodanSvg();
    if (liveSvg) {
      return new Response(liveSvg, { status: 200, headers: SVG_HEADERS });
    }
  } catch (err) {
    console.warn("Live Shodan fetch failed, falling back:", err);
  }

  try {
    const res = await fetch(REMOTE_THREAT_MAP_URL, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });

    if (res.ok) {
      const svg = await res.text();
      if (svg.includes("<svg")) {
        return new Response(svg, { status: 200, headers: SVG_HEADERS });
      }
    }
  } catch {
    // Fall back cleanly to the bundled static SVG on disk
  }

  try {
    const fallbackPath = path.join(process.cwd(), "public", "threat-map.svg");
    const fallbackSvg = await readFile(fallbackPath, "utf8");
    return new Response(fallbackSvg, { status: 200, headers: SVG_HEADERS });
  } catch (err) {
    console.error("Failed to serve threat map SVG:", err);
    return new Response("Threat map unavailable", { status: 404 });
  }
}
