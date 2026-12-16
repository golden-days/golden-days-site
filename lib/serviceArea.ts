/**
 * ZIP codes Golden Days usually drives to, grouped by the towns listed on the
 * Transportation page. Used by the ZIP checker and the ride-area map.
 *
 * Positions are ZIP code centers (from api.zippopotam.us, checked 2026-12-16),
 * not addresses. Do not add participant addresses or counts here.
 * To add or remove a ZIP, edit this list only. Town names stay in Latin
 * letters in every language, like the rest of the site.
 */

export const centerPosition = { lat: 38.5793, lng: -121.5238 };

export type ServiceZip = {
  zip: string;
  town: string;
  lat: number;
  lng: number;
  /** West Sacramento ZIPs are shown in a different color on the map. */
  westSac?: boolean;
};

export const serviceZips: ServiceZip[] = [
  { zip: "95691", town: "West Sacramento", lat: 38.5673, lng: -121.5516, westSac: true },
  { zip: "95605", town: "West Sacramento", lat: 38.5927, lng: -121.5325, westSac: true },
  { zip: "95811", town: "Sacramento", lat: 38.5762, lng: -121.488 },
  { zip: "95814", town: "Sacramento", lat: 38.5804, lng: -121.4922 },
  { zip: "95815", town: "Sacramento", lat: 38.6093, lng: -121.4443 },
  { zip: "95816", town: "Sacramento", lat: 38.5728, lng: -121.4675 },
  { zip: "95817", town: "Sacramento", lat: 38.5498, lng: -121.4583 },
  { zip: "95818", town: "Sacramento", lat: 38.5568, lng: -121.4929 },
  { zip: "95819", town: "Sacramento", lat: 38.5683, lng: -121.4366 },
  { zip: "95820", town: "Sacramento", lat: 38.5347, lng: -121.4451 },
  { zip: "95821", town: "Sacramento", lat: 38.6239, lng: -121.3837 },
  { zip: "95822", town: "Sacramento", lat: 38.5091, lng: -121.4935 },
  { zip: "95823", town: "Sacramento", lat: 38.4797, lng: -121.4438 },
  { zip: "95824", town: "Sacramento", lat: 38.5178, lng: -121.4419 },
  { zip: "95825", town: "Sacramento", lat: 38.5892, lng: -121.4057 },
  { zip: "95826", town: "Sacramento", lat: 38.5539, lng: -121.3693 },
  { zip: "95827", town: "Sacramento", lat: 38.5662, lng: -121.3286 },
  { zip: "95828", town: "Sacramento", lat: 38.4826, lng: -121.4006 },
  { zip: "95829", town: "Sacramento", lat: 38.4689, lng: -121.344 },
  { zip: "95831", town: "Sacramento", lat: 38.4962, lng: -121.5297 },
  { zip: "95832", town: "Sacramento", lat: 38.4695, lng: -121.4883 },
  { zip: "95833", town: "Sacramento (Natomas)", lat: 38.6157, lng: -121.5053 },
  { zip: "95834", town: "Sacramento (Natomas)", lat: 38.6383, lng: -121.5072 },
  { zip: "95835", town: "Sacramento (Natomas)", lat: 38.6626, lng: -121.4834 },
  { zip: "95838", town: "Sacramento", lat: 38.6406, lng: -121.444 },
  { zip: "95841", town: "Sacramento", lat: 38.6627, lng: -121.3406 },
  { zip: "95842", town: "Sacramento", lat: 38.6865, lng: -121.3494 },
  { zip: "95864", town: "Sacramento", lat: 38.5878, lng: -121.3769 },
  { zip: "95670", town: "Rancho Cordova", lat: 38.6072, lng: -121.2761 },
  { zip: "95742", town: "Rancho Cordova", lat: 38.5981, lng: -121.2153 },
  { zip: "95655", town: "Mather", lat: 38.5579, lng: -121.291 },
  { zip: "95608", town: "Carmichael", lat: 38.6284, lng: -121.3287 },
  { zip: "95660", town: "North Highlands", lat: 38.6707, lng: -121.3781 },
  { zip: "95843", town: "Antelope", lat: 38.7159, lng: -121.3648 },
  { zip: "95673", town: "Rio Linda", lat: 38.6895, lng: -121.4479 },
  { zip: "95661", town: "Roseville", lat: 38.7346, lng: -121.234 },
  { zip: "95678", town: "Roseville", lat: 38.7609, lng: -121.2867 },
  { zip: "95747", town: "Roseville", lat: 38.7703, lng: -121.3372 },
  { zip: "95624", town: "Elk Grove", lat: 38.4232, lng: -121.3599 },
  { zip: "95757", town: "Elk Grove", lat: 38.4081, lng: -121.4294 },
  { zip: "95758", town: "Elk Grove", lat: 38.4243, lng: -121.437 },
];

/**
 * ZIPs farther than this (straight line from the center) get "call us, it
 * depends on the day's route" instead of "yes". Wyatt 2026-12-16: keep rides
 * under 60 minutes; past about 12 miles they start to go over.
 */
export const coreRadiusMiles = 12;

export function milesFromCenter(entry: { lat: number; lng: number }): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(entry.lat - centerPosition.lat);
  const dLng = toRad(entry.lng - centerPosition.lng);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(centerPosition.lat)) * Math.cos(toRad(entry.lat)) * Math.sin(dLng / 2) ** 2;
  return 3958.8 * 2 * Math.asin(Math.sqrt(a));
}

/**
 * A town is all one answer: if any of its ZIPs is past the radius, every ZIP in
 * that town gets "call us" (so one Elk Grove ZIP never says yes while the next
 * says maybe). Sacramento itself is too big for that, so it goes by ZIP.
 */
const outerTowns = new Set(
  serviceZips
    .filter((entry) => !entry.town.startsWith("Sacramento") && milesFromCenter(entry) > coreRadiusMiles)
    .map((entry) => entry.town),
);

export function isCoreZip(entry: ServiceZip): boolean {
  return milesFromCenter(entry) <= coreRadiusMiles && !outerTowns.has(entry.town);
}

export function findServiceZip(zip: string): ServiceZip | undefined {
  return serviceZips.find((entry) => entry.zip === zip);
}
