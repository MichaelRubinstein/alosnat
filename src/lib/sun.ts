// Copied from Skyward Solar (src/lib/sun.ts) for the Alosnat live-day hero.
// Sun position and sunrise/sunset from the NOAA solar calculator equations (accurate to about a minute
// for these latitudes). Runs in the browser, so every "live" line on the page is computed, never typed in.
const rad = Math.PI / 180;

function solar(date: Date) {
  const jd = date.getTime() / 86400000 + 2440587.5;
  const t = (jd - 2451545) / 36525;
  const l0 = (280.46646 + t * (36000.76983 + t * 0.0003032)) % 360;
  const m = 357.52911 + t * (35999.05029 - 0.0001537 * t);
  const e = 0.016708634 - t * (0.000042037 + 0.0000001267 * t);
  const c = Math.sin(m * rad) * (1.914602 - t * (0.004817 + 0.000014 * t)) + Math.sin(2 * m * rad) * (0.019993 - 0.000101 * t) + Math.sin(3 * m * rad) * 0.000289;
  const omega = 125.04 - 1934.136 * t;
  const lambda = l0 + c - 0.00569 - 0.00478 * Math.sin(omega * rad);
  const eps0 = 23 + (26 + (21.448 - t * (46.815 + t * (0.00059 - t * 0.001813))) / 60) / 60;
  const eps = eps0 + 0.00256 * Math.cos(omega * rad);
  const decl = Math.asin(Math.sin(eps * rad) * Math.sin(lambda * rad)) / rad;
  const y = Math.tan((eps / 2) * rad) ** 2;
  const eqTime = (4 / rad) * (y * Math.sin(2 * l0 * rad) - 2 * e * Math.sin(m * rad) + 4 * e * y * Math.sin(m * rad) * Math.cos(2 * l0 * rad) - 0.5 * y * y * Math.sin(4 * l0 * rad) - 1.25 * e * e * Math.sin(2 * m * rad));
  return { decl, eqTime };
}

/** Sun altitude in degrees above the horizon at a place and moment. */
export function altitude(date: Date, lat: number, lon: number) {
  const { decl, eqTime } = solar(date);
  const utcMin = date.getUTCHours() * 60 + date.getUTCMinutes() + date.getUTCSeconds() / 60;
  const ha = ((utcMin + eqTime + 4 * lon) / 4 - 180) * rad;
  const s = Math.sin(lat * rad) * Math.sin(decl * rad) + Math.cos(lat * rad) * Math.cos(decl * rad) * Math.cos(ha);
  return Math.asin(Math.max(-1, Math.min(1, s))) / rad;
}

/** Sunrise, solar noon and sunset (as Dates) for the UTC day that contains `date` at that longitude. */
export function sunTimes(date: Date, lat: number, lon: number) {
  const noonGuess = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), 12) - lon * 4 * 60000);
  const { decl, eqTime } = solar(noonGuess);
  const noonMin = 720 - 4 * lon - eqTime;
  const cosH = (Math.cos(90.833 * rad) - Math.sin(lat * rad) * Math.sin(decl * rad)) / (Math.cos(lat * rad) * Math.cos(decl * rad));
  const base = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  const at = (min: number) => new Date(base + min * 60000);
  if (cosH > 1 || cosH < -1) return { rise: null, noon: at(noonMin), set: null };
  const h = Math.acos(cosH) / rad;
  return { rise: at(noonMin - 4 * h), noon: at(noonMin), set: at(noonMin + 4 * h) };
}

/** Sun times for the local calendar day (in `tz`) that contains `now`. */
export function localDay(now: Date, lat: number, lon: number, tz: string) {
  // Minutes are counted from UTC midnight of the local date, so solar noon lands on that local day
  // for places west of Greenwich (Honolulu to San Juan) and east of it alike.
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now);
  const get = (k: string) => Number(parts.find((p) => p.type === k)!.value);
  return sunTimes(new Date(Date.UTC(get('year'), get('month') - 1, get('day'))), lat, lon);
}

export const fmtTime = (d: Date, tz: string) =>
  new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit' }).format(d).replace(' AM', ' am').replace(' PM', ' pm');

/** Sky phase from altitude, used to grade the hero: night, twilight, golden, day. */
export function phase(alt: number) {
  if (alt < -6) return 'night';
  if (alt < 0) return 'twilight';
  if (alt < 10) return 'golden';
  return 'day';
}
